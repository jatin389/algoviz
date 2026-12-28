<script setup lang="ts">
import { scenarios } from '@/concurrency/scenarios';
import type { ScenarioKey } from '@/concurrency/scenarios';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvTextField from '@/components/ui/AvTextField.vue';

defineProps<{
  canEdit: boolean;
  seed: number;
}>();

const scenarioKey = defineModel<ScenarioKey>('scenario', { required: true });

const emit = defineEmits<{
  randomize: [];
  'update:seed': [value: number];
}>();

const entries = Object.entries(scenarios) as [ScenarioKey, (typeof scenarios)[ScenarioKey]][];

function onSeedInput(value: string) {
  const parsed = Number(value);
  if (Number.isInteger(parsed)) emit('update:seed', parsed);
}
</script>

<template>
  <AvPanel title="Scenario">
    <div class="flex flex-col gap-2">
      <AvButton
        v-for="[key, scenario] in entries"
        :key="key"
        variant="selector"
        class="text-left"
        :active="scenarioKey === key"
        :disabled="!canEdit"
        @click="scenarioKey = key"
      >
        <span class="block">
          <span class="block font-semibold">{{ scenario.name }}</span>
          <span class="block text-[11px] opacity-80">{{ scenario.description }}</span>
        </span>
      </AvButton>
    </div>

    <p class="mt-3 rounded-lg bg-warn-soft px-3 py-2 text-xs text-warn-ink">
      {{ scenarios[scenarioKey].bug }}
    </p>

    <div class="mt-4 flex flex-col gap-3">
      <AvTextField
        label="Seed"
        monospace
        :model-value="String(seed)"
        :disabled="!canEdit"
        @update:model-value="onSeedInput"
      />
      <AvButton variant="quiet" :disabled="!canEdit" @click="emit('randomize')">New seed</AvButton>
      <p class="text-[11px] text-ink-faint">
        The seed only matters once a scenario is too large to check exhaustively — then it picks
        which interleavings get sampled.
      </p>
    </div>
  </AvPanel>
</template>
