<script setup lang="ts">
import { ref, computed } from 'vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvSlider from '@/components/ui/AvSlider.vue';

const props = defineProps<{
  canEdit: boolean;
  speed: number;
}>();

const emit = defineEmits<{
  insert: [value: number];
  search: [value: number];
  remove: [value: number];
  seed: [count: number];
  reset: [];
  'update:speed': [value: number];
}>();

// `v-model` on an `<input type="number">` assigns a *number*, not a string —
// Vue coerces numeric inputs. The ref still starts as '' and is cleared to ''
// after a submit, so it genuinely holds either type.
const inputValue = ref<string | number>('');

const isValidInput = computed(() => {
  if (String(inputValue.value).trim() === '') return false;
  return Number.isFinite(Number(inputValue.value));
});

function submitInsert() {
  if (!isValidInput.value || !props.canEdit) return;
  emit('insert', Number(inputValue.value));
  inputValue.value = '';
}

// The value stays in the box after a search, so the natural next step (insert it
// if it was missing, delete it if it was there) does not mean retyping it.
function submitSearch() {
  if (!isValidInput.value || !props.canEdit) return;
  emit('search', Number(inputValue.value));
}

function submitRemove() {
  if (!isValidInput.value || !props.canEdit) return;
  emit('remove', Number(inputValue.value));
  inputValue.value = '';
}
</script>

<template>
  <AvPanel title="BST Controls">
    <label class="block">
      <span class="mb-1.5 block text-sm font-medium text-ink-muted">Value</span>
      <input
        v-model="inputValue"
        type="number"
        placeholder="e.g. 42"
        :disabled="!canEdit"
        class="w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50"
        @keyup.enter="submitInsert"
      />
    </label>

    <div class="mt-3 grid grid-cols-3 gap-2">
      <AvButton variant="primary" :disabled="!canEdit || !isValidInput" @click="submitInsert">
        Insert
      </AvButton>
      <AvButton variant="neutral" :disabled="!canEdit || !isValidInput" @click="submitSearch">
        Search
      </AvButton>
      <AvButton variant="danger" :disabled="!canEdit || !isValidInput" @click="submitRemove">
        Delete
      </AvButton>
    </div>

    <AvSlider
      label="Speed"
      class="mt-4"
      :model-value="speed"
      :min="1"
      :max="100"
      suffix="%"
      @update:model-value="emit('update:speed', $event)"
    />

    <div class="mt-4 grid grid-cols-2 gap-2">
      <AvButton variant="neutral" :disabled="!canEdit" @click="emit('seed', 10)">
        Random tree
      </AvButton>
      <AvButton variant="neutral" :disabled="!canEdit" @click="emit('reset')"> Clear </AvButton>
    </div>

    <p class="mt-3 text-center text-xs text-ink-faint">
      Controls lock while an operation is playing.
    </p>
  </AvPanel>
</template>
