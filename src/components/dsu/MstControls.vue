<script setup lang="ts">
// This category's own settings: node count and seed (with randomize). Playback
// lives in TransportBar, under the picture. Pure presentational component —
// all state lives in useMst and is passed down via props, actions bubble up
// as events.
//
// Node count and seed are BOTH dataset-shaping inputs, unlike SearchControls
// where only size is. Kruskal and Prim need a graph; the standalone DSU mode
// needs an element count for its forest. `useMst` deliberately reuses one
// `nodeCount` ref for both (see its own comment), so one slider here drives
// either an 8-node graph or an 8-element forest depending on which algorithm
// is selected — the control never needs to know which.
//
// Seed lives directly on this panel rather than behind a separate
// DatasetPanel.vue the way sorting/searching do. DatasetPanel also offers a
// free-text custom array, which has no equivalent here — a graph is not
// something a learner types in by hand — so pulling in that whole component
// for one field it doesn't need would mean carrying dead props. A plain seed
// field, styled the same way ConcurrencyControls.vue does its own, is the
// smaller and more honest shape.

import { MST_NODE_MIN, MST_NODE_MAX } from '@/composables/useMst';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';
import AvSlider from '@/components/ui/AvSlider.vue';
import AvTextField from '@/components/ui/AvTextField.vue';

defineProps<{
  nodeCount: number;
  seed: number;
  canEdit: boolean;
}>();

const emit = defineEmits<{
  'update:nodeCount': [value: number];
  'update:seed': [value: number];
  randomize: [];
}>();

// Seed is typed as text (so a partial keystroke doesn't get clobbered) but
// the model underneath is a number — same non-negotiable rule DatasetPanel
// and ConcurrencyControls both already enforce: a non-integer keystroke is
// swallowed rather than propagated as NaN, and the field snaps back to the
// last valid value via its `seed` prop.
function onSeedInput(value: string) {
  const parsed = Number(value);
  if (Number.isInteger(parsed)) emit('update:seed', parsed);
}
</script>

<template>
  <AvPanel title="Options">
    <div class="space-y-4">
      <AvSlider
        label="Node count"
        :model-value="nodeCount"
        :min="MST_NODE_MIN"
        :max="MST_NODE_MAX"
        :disabled="!canEdit"
        @update:model-value="emit('update:nodeCount', $event)"
      />

      <AvTextField
        label="Seed"
        monospace
        :model-value="String(seed)"
        :disabled="!canEdit"
        @update:model-value="onSeedInput"
      />
    </div>

    <AvButton
      variant="neutral"
      class="mt-4 w-full"
      :disabled="!canEdit"
      @click="emit('randomize')"
    >
      <AvIcon name="shuffle" />
      Shuffle
    </AvButton>

    <p class="mt-3 text-center text-xs text-ink-faint">
      Node count, seed &amp; algorithm lock while a run is in progress.
    </p>
  </AvPanel>
</template>
