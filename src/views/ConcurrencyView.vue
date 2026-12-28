<script setup lang="ts">
import { computed } from 'vue';
import { useConcurrency } from '@/composables/useConcurrency';
import { useIsEmbed } from '@/composables/useIsEmbed';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import TransportBar from '@/components/TransportBar.vue';
import { describeConcurrency } from '@/narration';
import ConcurrencyControls from '@/components/concurrency/ConcurrencyControls.vue';
import ConcurrencyGuide from '@/components/concurrency/ConcurrencyGuide.vue';
import ScheduleList from '@/components/concurrency/ScheduleList.vue';
import ThreadLanes from '@/components/concurrency/ThreadLanes.vue';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvStatCell from '@/components/ui/AvStatCell.vue';
import AvStatusPill from '@/components/ui/AvStatusPill.vue';

const concurrency = useConcurrency();
const isEmbed = useIsEmbed();

const selected = computed(() => concurrency.selected.value);

const verdict = computed(() => {
  const outcome = selected.value;
  if (!outcome) return 'No interleaving selected.';
  if (!outcome.violates) return 'This ordering is safe — the invariant holds at every step.';
  return `This ordering breaks the invariant, first at step ${outcome.firstViolationIndex + 1}.`;
});

// Not a run-status pill — a two-way search verdict — but it shares the same
// pill shape, so it borrows AvStatusPill rather than re-declaring its own
// class record. `running`/`error` are picked only for their colour (green vs
// rose, matching the original emerald/rose), with the wording overridden.
const verdictStatus = computed(() => (selected.value?.violates ? 'error' : 'running'));
const verdictLabel = computed(() =>
  selected.value?.violates ? 'Buggy ordering' : 'Safe ordering',
);

const cells = computed(() => [
  { label: 'Step', value: `${concurrency.stats.executed} / ${concurrency.stats.total}` },
  { label: 'Broken', value: (concurrency.search.value?.violatingCount ?? 0).toLocaleString() },
  { label: 'Checked', value: (concurrency.search.value?.checkedCount ?? 0).toLocaleString() },
  {
    label: 'Coverage',
    value: concurrency.search.value?.mode === 'exhaustive' ? 'all' : 'sampled',
  },
]);

const caption = computed(() => {
  const step = concurrency.current.value;
  return step && describeConcurrency(step);
});
</script>

<template>
  <AvWorkbench>
    <template #stage>
      <ThreadLanes
        :scenario="concurrency.scenario.value"
        :threads="concurrency.threads.value"
        :shared-mem="concurrency.sharedMem.value"
        :lock-owners="concurrency.lockOwners.value"
        :last-action="concurrency.lastAction.value"
        :violated="concurrency.violatedNow.value"
      />
    </template>

    <template #transport>
      <TransportBar
        v-model:speed="concurrency.speed.value"
        :player="concurrency"
        :caption="caption"
        :blocked="concurrency.schedule.value.length === 0"
      />
    </template>

    <template #readout>
      <AvPanel title="Search">
        <template #header>
          <AvStatusPill :status="verdictStatus" :label="verdictLabel" />
        </template>
        <div class="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <AvStatCell
            v-for="cell in cells"
            :key="cell.label"
            :label="cell.label"
            :value="cell.value"
          />
        </div>
        <p class="text-sm text-ink-muted">{{ verdict }}</p>
      </AvPanel>
    </template>

    <template #setup>
      <ConcurrencyControls
        v-model:scenario="concurrency.scenarioKey.value"
        :can-edit="concurrency.canEdit.value"
        :seed="concurrency.seed.value"
        @randomize="concurrency.randomizeSeed()"
        @update:seed="concurrency.seed.value = $event"
      />
      <ConcurrencyGuide v-if="!isEmbed" />
    </template>

    <template #details>
      <ScheduleList
        :outcomes="concurrency.search.value?.outcomes ?? []"
        :selected="concurrency.schedule.value"
        :summary="concurrency.summary.value"
        @select="concurrency.selectSchedule($event)"
      />
    </template>
  </AvWorkbench>
</template>
