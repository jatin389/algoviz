<script setup lang="ts">
// The graph itself. Playback lives in TransportBar, under the picture.

import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';

defineProps<{ canEdit: boolean }>();

const emit = defineEmits<{ generate: [] }>();
</script>

<template>
  <AvPanel title="Options">
    <AvButton variant="neutral" class="w-full" :disabled="!canEdit" @click="emit('generate')">
      <AvIcon name="shuffle" />
      New graph
    </AvButton>
    <p class="mt-3 text-center text-xs text-ink-faint">
      Pick a node in the diagram to set the start point.
    </p>
  </AvPanel>
</template>
