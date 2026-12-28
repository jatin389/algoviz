<script setup lang="ts">
// Wall-editing shortcuts. Playback lives in TransportBar, under the grid.

import AvPanel from '@/components/ui/AvPanel.vue';
import AvButton from '@/components/ui/AvButton.vue';
import AvIcon from '@/components/ui/AvIcon.vue';

defineProps<{ canEdit: boolean }>();

const emit = defineEmits<{
  'clear-walls': [];
  'randomize-walls': [];
  'new-maze': [];
}>();
</script>

<template>
  <AvPanel title="Options">
    <div class="grid grid-cols-2 gap-2">
      <AvButton variant="neutral" class="col-span-2" :disabled="!canEdit" @click="emit('new-maze')">
        <AvIcon name="shuffle" />
        New maze
      </AvButton>
      <AvButton variant="neutral" :disabled="!canEdit" @click="emit('randomize-walls')">
        <AvIcon name="shuffle" />
        Random walls
      </AvButton>
      <AvButton variant="neutral" :disabled="!canEdit" @click="emit('clear-walls')">
        <AvIcon name="trash" />
        Clear walls
      </AvButton>
    </div>

    <p class="mt-3 text-center text-xs text-ink-faint">
      Walls, start and end lock while a search is running.
    </p>
  </AvPanel>
</template>
