<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import { useSandbox } from '@/composables/useSandbox';
import { useIsEmbed } from '@/composables/useIsEmbed';
import CodeEditor from '@/components/sandbox/CodeEditor.vue';
import SandboxGuide from '@/components/sandbox/SandboxGuide.vue';
import SandboxControls from '@/components/sandbox/SandboxControls.vue';
import SandboxStatus from '@/components/sandbox/SandboxStatus.vue';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import TransportBar from '@/components/TransportBar.vue';
import { describeSort } from '@/narration';
import SortStage from '@/components/sorting/SortStage.vue';
import StatsDisplay from '@/components/StatsDisplay.vue';

const sandbox = useSandbox();

// The guide is the only thing hidden when embedded. The shared-link banner in
// SandboxStatus deliberately stays: an embed's code always arrives via `src`, so
// `fromSharedLink` is already true, and a reader running a stranger's code on a
// third-party page is exactly who that banner exists for.
const isEmbed = useIsEmbed();

// Changing the dataset invalidates whatever tape was collected against the old
// one: the steps still reference the previous array, so replaying them would
// paint bars that never existed.
watch([sandbox.size, sandbox.seed], () => {
  if (sandbox.phase.value !== 'executing') sandbox.regenerate();
});

// A shared link's whole promise is that opening it shows you the thing. The
// banner in SandboxStatus is what makes that honest rather than silent.
onMounted(() => {
  if (sandbox.fromSharedLink) sandbox.execute();
});

// Before anything has been collected, Run means "execute the code". After that
// it replays the steps, and "Run in sandbox" beside the editor executes again.
const playback = {
  ...sandbox,
  canStepForward: computed(() => sandbox.stepsCollected.value > 0 && sandbox.canStepForward.value),
  run: () => {
    if (sandbox.stepsCollected.value > 0) sandbox.run();
    else sandbox.execute();
  },
};

const elapsed = computed(() => sandbox.lastRun.value?.elapsedMs ?? null);
const rejected = computed(() => sandbox.lastRun.value?.rejected ?? 0);
const firstRejectReason = computed(() => sandbox.lastRun.value?.firstRejectReason ?? null);

const caption = computed(() => {
  const step = sandbox.current.value;
  return step && describeSort(step, null);
});
</script>

<template>
  <AvWorkbench wide-setup>
    <template #stage>
      <SortStage
        title="Your algorithm"
        :array="sandbox.array.value"
        :comparing="sandbox.highlights.comparing"
        :swapping="sandbox.highlights.swapping"
        :sorted="sandbox.highlights.sorted"
        :max-value="sandbox.maxValue.value"
      />
    </template>

    <template #transport>
      <TransportBar
        v-model:speed="sandbox.speed.value"
        :player="playback"
        :caption="caption"
        :blocked="sandbox.phase.value === 'executing'"
      />
    </template>

    <template #readout>
      <div class="flex flex-col gap-4">
        <SandboxStatus
          :phase="sandbox.phase.value"
          :error="sandbox.error.value"
          :stop-label="sandbox.stopLabel.value"
          :steps-collected="sandbox.stepsCollected.value"
          :rejected="rejected"
          :first-reject-reason="firstRejectReason"
          :elapsed-ms="elapsed"
          :from-shared-link="sandbox.fromSharedLink"
        />
        <StatsDisplay
          :comparisons="sandbox.stats.comparisons"
          :swaps="sandbox.stats.swaps"
          :steps="sandbox.stepCount.value"
          :elapsed-ms="sandbox.elapsedMs.value"
          :status="sandbox.status.value"
        />
      </div>
    </template>

    <template #setup>
      <CodeEditor v-model="sandbox.source.value" :disabled="sandbox.phase.value === 'executing'" />
      <SandboxControls
        v-model:size="sandbox.size.value"
        :executing="sandbox.phase.value === 'executing'"
        :can-edit="sandbox.canEdit.value"
        :seed="sandbox.seed.value"
        @execute="sandbox.execute()"
        @cancel="sandbox.cancel()"
        @randomize="sandbox.randomizeSeed()"
        @reset-source="sandbox.resetSource()"
        @update:seed="sandbox.seed.value = $event"
      />
      <SandboxGuide v-if="!isEmbed" />
    </template>
  </AvWorkbench>
</template>
