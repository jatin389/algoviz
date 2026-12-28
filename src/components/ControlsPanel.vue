<script setup lang="ts">
// Sorting's own settings: how many bars, and the two ways to change what a run
// looks and sounds like. Playback lives in TransportBar, under the chart.
// Pure presentational component — state comes down as props, actions go up.

import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';
import AvSlider from '@/components/ui/AvSlider.vue';

withDefaults(
  defineProps<{
    size: number;
    canEdit: boolean;
    compare?: boolean;
    sound?: boolean;
    /** 0..1, gain-shaped to match the audio composable's ref. */
    volume?: number;
    hasSoundCues?: boolean;
  }>(),
  {
    compare: false,
    sound: false,
    volume: 0.4,
    hasSoundCues: true,
  },
);

const emit = defineEmits<{
  'update:size': [value: number];
  'update:compare': [value: boolean];
  'update:sound': [value: boolean];
  'update:volume': [value: number];
  generate: [];
}>();
</script>

<template>
  <AvPanel title="Options">
    <AvSlider
      label="Array size"
      :model-value="size"
      :min="10"
      :max="100"
      :disabled="!canEdit"
      @update:model-value="emit('update:size', $event)"
    />

    <div class="mt-4 grid grid-cols-2 gap-2">
      <AvButton variant="neutral" class="col-span-2" :disabled="!canEdit" @click="emit('generate')">
        <AvIcon name="shuffle" />
        Shuffle
      </AvButton>
      <AvButton
        variant="selector"
        :active="compare"
        :disabled="!canEdit"
        @click="emit('update:compare', !compare)"
      >
        Compare two
      </AvButton>
      <!-- No :disabled, unlike compare. Compare mode locks because it changes
           what is being run; sound is exactly the kind of thing you want to
           flip mid-run, to hear (or silence) the sort in progress. -->
      <AvButton variant="selector" :active="sound" @click="emit('update:sound', !sound)">
        Sound
      </AvButton>
    </div>

    <!-- AvSlider's step defaults to 1 (whole percent), while the audio
         composable keeps volume gain-shaped in 0..1 — so the value is scaled
         both ways at this boundary. -->
    <AvSlider
      v-if="sound"
      label="Volume"
      class="mt-3"
      :model-value="Math.round(volume * 100)"
      :min="0"
      :max="100"
      suffix="%"
      @update:model-value="emit('update:volume', $event / 100)"
    />
    <p v-if="sound && !hasSoundCues" class="mt-2 text-center text-xs text-ink-faint">
      Sound cues aren't mapped for this algorithm yet.
    </p>

    <p class="mt-3 text-center text-xs text-ink-faint">
      Size and algorithm lock while a sort is running.
    </p>
  </AvPanel>
</template>
