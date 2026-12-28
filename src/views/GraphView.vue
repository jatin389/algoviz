<script setup lang="ts">
import { watch } from 'vue';
import { useGraphTraversal } from '@/composables/useGraphTraversal';
import { algorithms } from '@/algorithms/graph';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import TransportBar from '@/components/TransportBar.vue';
import AvAlgorithmSelector from '@/components/ui/AvAlgorithmSelector.vue';
import GraphControls from '../components/graph/GraphControls.vue';
import GraphCanvas from '../components/graph/GraphCanvas.vue';
import GraphStats from '../components/graph/GraphStats.vue';

const traversal = useGraphTraversal();

// Switching algorithms mid-view resets a finished run to a clean state so the
// graph isn't left painted from a previous algorithm's traversal.
watch(traversal.algoKey, () => {
  if (traversal.isDone.value) traversal.reset();
});
</script>

<template>
  <AvWorkbench>
    <template #stage>
      <GraphCanvas
        :nodes="traversal.graph.value.nodes"
        :edges="traversal.graph.value.edges"
        :node-tone="traversal.nodeTone.value"
        :edge-tone="traversal.edgeTone.value"
        :start-id="traversal.startId.value"
        :can-edit="traversal.canEdit.value"
        @set-start="traversal.setStart($event)"
      />
    </template>

    <template #transport>
      <TransportBar
        v-model:speed="traversal.speed.value"
        :player="traversal"
        :blocked="traversal.startId.value === null"
      />
    </template>

    <template #readout>
      <GraphStats
        :visited-count="traversal.stats.visitedCount"
        :total-nodes="traversal.stats.totalNodes"
        :steps="traversal.stepCount.value"
        :elapsed-ms="traversal.elapsedMs.value"
        :status="traversal.status.value"
      />
    </template>

    <template #setup>
      <AvAlgorithmSelector
        v-model="traversal.algoKey.value"
        :algorithms="algorithms"
        title="Traversal Algorithm"
        :disabled="!traversal.canEdit.value"
      />
      <GraphControls
        :can-edit="traversal.canEdit.value"
        @generate="traversal.randomizeSeed()"
      />
    </template>
  </AvWorkbench>
</template>
