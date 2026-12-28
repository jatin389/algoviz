<script setup lang="ts">
// Searching's own settings: array size, the target, and quick picks for it.
// Playback lives in TransportBar, under the chart. Pure presentational
// component — state comes down as props, actions go up as events.

import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';
import AvSlider from '@/components/ui/AvSlider.vue';

defineProps<{
  size: number;
  target: number;
  canEdit: boolean;
}>();

const emit = defineEmits<{
  'update:size': [value: number];
  'update:target': [value: number];
  'pick-present-target': [];
  'pick-missing-target': [];
  generate: [];
}>();

// The inputs' `$event.target` is `EventTarget | null` once this block is
// type-checked, so the DOM narrowing lives here rather than in the template.
const onTarget = (e: Event) => emit('update:target', Number((e.target as HTMLInputElement).value));
</script>

<template>
  <AvPanel title="Options">
    <!-- Sliders -->
    <div class="space-y-4">
      <AvSlider
        label="Array size"
        :model-value="size"
        :min="10"
        :max="50"
        :disabled="!canEdit"
        @update:model-value="emit('update:size', $event)"
      />

      <label class="block">
        <div class="mb-1.5 flex items-center justify-between text-sm">
          <span class="font-medium text-ink-muted">Target</span>
        </div>
        <input
          type="number"
          :value="target"
          :disabled="!canEdit"
          class="nums w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"
          @input="onTarget"
        />
      </label>
    </div>

    <!-- Quick-pick target buttons -->
    <div class="mt-3 grid grid-cols-2 gap-2">
      <AvButton variant="quiet" :disabled="!canEdit" @click="emit('pick-present-target')">
        Random present target
      </AvButton>
      <AvButton variant="quiet" :disabled="!canEdit" @click="emit('pick-missing-target')">
        Random missing target
      </AvButton>
    </div>

    <AvButton
      variant="neutral"
      class="mt-2 w-full"
      :disabled="!canEdit"
      @click="emit('generate')"
    >
      <AvIcon name="shuffle" />
      Shuffle
    </AvButton>

    <p class="mt-3 text-center text-xs text-ink-faint">
      Size, algorithm and target lock while a search is running.
    </p>
  </AvPanel>
</template>
