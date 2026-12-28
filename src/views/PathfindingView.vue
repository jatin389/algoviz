<script setup lang="ts">
import { computed, watch } from 'vue';
import { usePathfinder } from '@/composables/usePathfinder';
import { algorithms } from '@/algorithms/pathfinding';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import TransportBar from '@/components/TransportBar.vue';
import { describePath } from '@/narration';
import AvAlgorithmSelector from '@/components/ui/AvAlgorithmSelector.vue';
import PathfindingControls from '../components/pathfinding/PathfindingControls.vue';
import GridCanvas from '../components/pathfinding/GridCanvas.vue';
import PathfindingStats from '../components/pathfinding/PathfindingStats.vue';

const finder = usePathfinder();

// Switching algorithms mid-view resets any finished run to a clean state so
// the grid isn't left painted from a previous algorithm's run.
watch(finder.algoKey, () => {
  if (finder.isDone.value) finder.reset();
});

const caption = computed(() => {
  const step = finder.current.value;
  return step && describePath(step, finder.algoKey.value);
});
</script>

<template>
  <AvWorkbench>
    <template #stage>
      <GridCanvas
        :rows="finder.rows"
        :cols="finder.cols"
        :walls="finder.walls"
        :start="finder.start"
        :end="finder.end"
        :visited="finder.visited.value"
        :frontier="finder.frontier.value"
        :path="finder.path.value"
        :can-edit="finder.canEdit.value"
        @toggle-wall="finder.toggleWall($event.row, $event.col)"
        @place-start="finder.placeStart($event.row, $event.col)"
        @place-end="finder.placeEnd($event.row, $event.col)"
      />
    </template>

    <template #transport>
      <TransportBar v-model:speed="finder.speed.value" :player="finder" :caption="caption" />
    </template>

    <template #readout>
      <PathfindingStats
        :visited-count="finder.stats.visitedCount"
        :path-length="finder.stats.pathLength"
        :elapsed-ms="finder.elapsedMs.value"
        :status="finder.status.value"
      />
    </template>

    <template #setup>
      <AvAlgorithmSelector
        v-model="finder.algoKey.value"
        :algorithms="algorithms"
        :columns="3"
        :disabled="!finder.canEdit.value"
      />
      <PathfindingControls
        :can-edit="finder.canEdit.value"
        @clear-walls="finder.clearWalls()"
        @randomize-walls="finder.shuffleWalls()"
        @new-maze="finder.newMaze()"
      />
    </template>
  </AvWorkbench>
</template>
