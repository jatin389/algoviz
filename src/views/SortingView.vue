<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useSorter } from '@/composables/useSorter';
import { usePairedPlayback } from '@/composables/usePairedPlayback';
import { useAudioCues } from '@/composables/useAudioCues';
import { algorithms } from '@/algorithms';
import { parseArrayInput } from '@/utils/parseArray';
import { decodeKey } from '@/utils/urlCodec';
import { useUrlState } from '@/composables/useUrlState';
import { pseudocode } from '@/algorithms/pseudocode';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import AvAlgorithmSelector from '@/components/ui/AvAlgorithmSelector.vue';
import ControlsPanel from '../components/ControlsPanel.vue';
import TransportBar from '@/components/TransportBar.vue';
import { describeSort } from '@/narration';
import CodePanel from '../components/CodePanel.vue';
import DatasetPanel from '../components/DatasetPanel.vue';
import SortStage from '@/components/sorting/SortStage.vue';
import SkinPicker from '@/components/sorting/SkinPicker.vue';
import { DEFAULT_SKIN, sortSkins } from '@/components/sorting/skins';
import type { SortSkinKey } from '@/components/sorting/skins';
import StatsDisplay from '../components/StatsDisplay.vue';

const sorter = useSorter();
const audio = useAudioCues();

// The challenger in compare mode. syncUrl is off because two instances writing
// `algo` would fight over the query string; the view owns `algo2` instead.
// audio is off too: two instances ticking into one engine make a muddle, not
// a duet — only the primary sorter drives sound.
const rival = useSorter({ syncUrl: false, audio: false });
const compare = ref(false);

// View-owned, like `cmp`/`algo2` above: skin is a rendering preference, not a
// property useSorter or its rival owns, and a race is only meaningful when
// both charts share one presentation, so one ref drives both.
const skin = ref<SortSkinKey>(DEFAULT_SKIN);

useUrlState({
  cmp: {
    ref: compare,
    encode: (on) => (on ? '1' : null),
    decode: (raw) => raw === '1',
  },
  algo2: {
    ref: rival.algoKey,
    encode: (key) => key,
    decode: (raw) => decodeKey(algorithms, raw),
  },
  skin: {
    ref: skin,
    encode: (key) => (key === DEFAULT_SKIN ? null : key),
    decode: (raw) => decodeKey(sortSkins, raw),
  },
});

// One dataset, two players — a race is only meaningful on identical input.
watch(
  [sorter.baseArray, compare],
  () => {
    if (compare.value) rival.setArray([...sorter.baseArray.value]);
  },
  { immediate: true },
);

// Both charts animate at the same rate, so what differs is purely the algorithm.
watch(sorter.speed, (value) => (rival.speed.value = value), { immediate: true });

// Leaving compare mode clears the challenger rather than leaving it mid-run.
watch(compare, (on) => {
  if (!on) rival.reset();
});

// One transport for however many sorters are on screen. The two tick
// independently and deliberately do NOT stay in step-for-step lockstep:
// different algorithms take different numbers of steps for the same array, and
// watching one finish first is the entire point.
const playback = usePairedPlayback(sorter, rival, compare);

// Parsing lives here rather than in DatasetPanel, so that component stays a
// dumb renderer like every other one in this repo.
const customArray = ref('');
const customError = ref<string | null>(null);

function applyCustomArray() {
  const { values, error } = parseArrayInput(customArray.value);
  customError.value = error;
  if (!error) sorter.setArray(values);
}

// Changing the size slider (only possible while editable) rebuilds the dataset.
watch(sorter.size, () => {
  if (sorter.canEdit.value) sorter.generate();
});

// Typing a seed rebuilds from it, which is what makes a seed reproducible:
// the same number always yields the same bars.
watch(sorter.seed, () => {
  if (sorter.canEdit.value) sorter.generate();
});

// Switching algorithms mid-view resets any finished run to a clean state so the
// bars aren't left painted green from a previous algorithm.
watch(sorter.algoKey, () => {
  if (sorter.isDone.value) sorter.reset();
});

// In a race each side does something different on the same tick, so each gets
// its own sentence, named.
const caption = computed(() => {
  const mine = sorter.current.value;
  const own = mine && describeSort(mine, sorter.algoKey.value);
  if (!compare.value) return own;
  const theirs = rival.current.value;
  const other = theirs && describeSort(theirs, rival.algoKey.value);
  return own && other
    ? `${sorter.currentAlgo.value.name}: ${own} ${rival.currentAlgo.value.name}: ${other}`
    : null;
});
</script>

<template>
  <AvWorkbench>
    <!-- In compare mode the stage splits into two independent columns, each a
         full chart and stats stack, so the race reads top to bottom. -->
    <template #stage>
      <div v-if="compare" class="grid gap-4 sm:grid-cols-2">
        <div class="flex min-w-0 flex-col gap-4">
          <SortStage
            compact
            :title="sorter.currentAlgo.value.name"
            :array="sorter.array.value"
            :comparing="sorter.highlights.comparing"
            :swapping="sorter.highlights.swapping"
            :sorted="sorter.highlights.sorted"
            :max-value="sorter.maxValue.value"
            :skin="skin"
          />
          <StatsDisplay
            compact
            :comparisons="sorter.stats.comparisons"
            :swaps="sorter.stats.swaps"
            :steps="sorter.stepCount.value"
            :elapsed-ms="sorter.elapsedMs.value"
            :status="sorter.status.value"
          />
        </div>
        <div class="flex min-w-0 flex-col gap-4">
          <SortStage
            compact
            :title="rival.currentAlgo.value.name"
            :array="rival.array.value"
            :comparing="rival.highlights.comparing"
            :swapping="rival.highlights.swapping"
            :sorted="rival.highlights.sorted"
            :max-value="rival.maxValue.value"
            :skin="skin"
          />
          <StatsDisplay
            compact
            :comparisons="rival.stats.comparisons"
            :swaps="rival.stats.swaps"
            :steps="rival.stepCount.value"
            :elapsed-ms="rival.elapsedMs.value"
            :status="rival.status.value"
          />
        </div>
      </div>
      <SortStage
        v-else
        :title="sorter.currentAlgo.value.name"
        :array="sorter.array.value"
        :comparing="sorter.highlights.comparing"
        :swapping="sorter.highlights.swapping"
        :sorted="sorter.highlights.sorted"
        :max-value="sorter.maxValue.value"
        :skin="skin"
      />
    </template>

    <template #transport>
      <TransportBar v-model:speed="sorter.speed.value" :player="playback" :caption="caption" />
    </template>

    <template v-if="!compare" #readout>
      <StatsDisplay
        :comparisons="sorter.stats.comparisons"
        :swaps="sorter.stats.swaps"
        :steps="sorter.stepCount.value"
        :elapsed-ms="sorter.elapsedMs.value"
        :status="sorter.status.value"
      />
    </template>

    <template #setup>
      <AvAlgorithmSelector
        v-model="sorter.algoKey.value"
        :algorithms="algorithms"
        :columns="3"
        :disabled="!sorter.canEdit.value"
      />
      <AvAlgorithmSelector
        v-if="compare"
        v-model="rival.algoKey.value"
        title="Compare against"
        :algorithms="algorithms"
        :columns="3"
        :disabled="!sorter.canEdit.value"
      />
      <!-- @update:sound calls audio.toggle() rather than binding v-model:sound,
           so the click handler that satisfies the autoplay unlock stays an
           explicit call site instead of hiding behind two-way binding sugar. -->
      <ControlsPanel
        v-model:size="sorter.size.value"
        v-model:compare="compare"
        :can-edit="sorter.canEdit.value"
        :sound="audio.enabled.value"
        :volume="audio.volume.value"
        :has-sound-cues="sorter.hasSoundCues.value"
        @generate="sorter.randomizeSeed()"
        @update:sound="audio.toggle()"
        @update:volume="audio.setVolume($event)"
      />
      <DatasetPanel
        v-model:custom="customArray"
        :seed="sorter.seed.value"
        :error="customError"
        :can-edit="sorter.canEdit.value"
        @update:seed="sorter.seed.value = $event"
        @apply="applyCustomArray()"
        @randomize="sorter.randomizeSeed()"
      />
      <SkinPicker v-model="skin" :count="sorter.array.value.length" />
    </template>

    <template #details>
      <CodePanel
        :lines="pseudocode[sorter.algoKey.value] ?? []"
        :active-line="sorter.activeLine.value"
        :source="sorter.sourceCode.value.text"
        :source-file="sorter.sourceCode.value.file"
        :active-source-lines="sorter.activeSourceLines.value"
      />
    </template>
  </AvWorkbench>
</template>
