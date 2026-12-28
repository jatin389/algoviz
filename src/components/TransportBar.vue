<script setup lang="ts">
// Everything that moves a run through time, in one bar under the picture:
// start, pause, step either way, jump to the end, scrub, and set the speed.
//
// These used to be split across a Controls panel and a History panel in the
// settings column, repeated per category. The player is passed whole rather
// than as twelve props and seven events, because every category's composable
// already exposes the same surface (see `Playback`) and nothing here is
// specific to any of them.

import { computed } from 'vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';
import AvSlider from '@/components/ui/AvSlider.vue';
import { usePlaybackKeys } from '@/composables/usePlaybackKeys';
import type { Playback } from '@/composables/usePairedPlayback';

const props = withDefaults(
  defineProps<{
    player: Playback;
    /** Set while there is nothing valid to run, e.g. a malformed input. */
    blocked?: boolean;
    /** What the main button says before a run starts. */
    runLabel?: string;
    /** The step on screen as a sentence; null before the first one. */
    caption?: string | null;
    /** Shown in the caption's place until there is a step to describe. */
    hint?: string;
  }>(),
  {
    blocked: false,
    runLabel: 'Run',
    caption: null,
    hint: 'Press Run to watch it, or use the arrow keys to go one step at a time.',
  },
);

const speed = defineModel<number>('speed', { required: true });

const isRunning = computed(() => props.player.isRunning.value);
const hasSteps = computed(() => props.player.bufferedCount.value > 0);

const playLabel = computed(() => {
  if (isRunning.value) return 'Pause';
  if (props.player.isPaused.value) return 'Resume';
  return props.player.status.value === 'done' ? 'Run again' : props.runLabel;
});

function toggle() {
  if (isRunning.value) props.player.pause();
  else if (!props.blocked) props.player.run();
}
function stepForward() {
  if (!props.blocked && props.player.canStepForward.value) props.player.stepForward();
}
function stepBack() {
  if (props.player.canStepBack.value) props.player.stepBack();
}
function skipToEnd() {
  if (!props.blocked && props.player.canStepForward.value) props.player.skipToEnd();
}
function reset() {
  props.player.reset();
}

usePlaybackKeys({ toggle, stepBack, stepForward, reset, skipToEnd });
</script>

<template>
  <section aria-label="Playback" class="av-card p-3 shadow-lg sm:p-4 lg:shadow-none">
    <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
      <div class="flex flex-1 items-center gap-2 sm:flex-none">
        <AvButton variant="icon" aria-label="Reset" title="Reset (Shift + ←)" @click="reset">
          <AvIcon name="reset" />
        </AvButton>
        <AvButton
          variant="icon"
          aria-label="Step back"
          title="Step back (←)"
          :disabled="!player.canStepBack.value"
          @click="stepBack"
        >
          <AvIcon name="back" />
        </AvButton>
        <!-- One button whose label changes, not two swapped with v-if: swapping
             drops keyboard focus on every press. -->
        <AvButton
          :variant="isRunning ? 'warning' : 'primary'"
          class="h-11 flex-1 whitespace-nowrap sm:w-36 sm:flex-none"
          title="Play or pause (Space)"
          :disabled="blocked && !isRunning"
          @click="toggle"
        >
          <AvIcon :name="isRunning ? 'pause' : 'play'" />
          {{ playLabel }}
        </AvButton>
        <AvButton
          variant="icon"
          aria-label="Step forward"
          title="Step forward (→)"
          :disabled="blocked || !player.canStepForward.value"
          @click="stepForward"
        >
          <AvIcon name="forward" />
        </AvButton>
        <AvButton
          variant="icon"
          aria-label="Skip to end"
          title="Skip to end (Shift + →)"
          :disabled="blocked || !player.canStepForward.value"
          @click="skipToEnd"
        >
          <AvIcon name="end" />
        </AvButton>
      </div>

      <div class="grid w-full min-w-0 grid-cols-[2fr_1fr] gap-4 sm:w-auto sm:flex-1">
        <!-- The end of the track is the last RECORDED step, never a projected
             total. AvSlider emits on every drag frame, so if it could address
             steps that have not been played yet, one flick to the right would
             pump the generator through all of them in a single frame. Skip to
             end is the deliberate, unbounded version of that.

             Counted from 1, so it agrees with the Steps figure in the stats, and
             0 is the moment before the first step. -->
        <AvSlider
          label="Step"
          :min="0"
          :max="player.bufferedCount.value"
          :suffix="` / ${player.bufferedCount.value}`"
          :disabled="!hasSteps"
          :model-value="player.cursor.value + 1"
          @update:model-value="player.seek($event - 1)"
        />
        <AvSlider v-model="speed" label="Speed" :min="1" :max="100" suffix="%" />
      </div>
    </div>

    <!-- Two lines tall whatever it says, so the page does not jump on every step.
         A screen reader hears it when someone steps or stops, and not while it is
         playing, when a new sentence would cut off the last one many times a
         second. -->
    <p
      class="nums mt-3 line-clamp-3 min-h-[2.5rem] border-t border-line pt-2.5 text-sm"
      :class="caption ? 'text-ink' : 'text-ink-faint'"
      :aria-live="isRunning ? 'off' : 'polite'"
      data-testid="step-caption"
    >
      {{ caption ?? hint }}
    </p>
  </section>
</template>
