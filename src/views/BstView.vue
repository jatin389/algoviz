<script setup lang="ts">
import { computed } from 'vue';
import { useBST } from '@/composables/useBST';
import type { BSTNode, BSTPhase } from '@/types';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvStatCell from '@/components/ui/AvStatCell.vue';
import AvStatusPill from '@/components/ui/AvStatusPill.vue';
import BstControls from '../components/datastructures/BstControls.vue';
import TreeDiagram from '../components/datastructures/TreeDiagram.vue';

/** The paint states TreeDiagram understands, keyed off the current BST phase. */
type NodeState = 'default' | 'visiting' | 'inserted' | 'removing';

/** One positioned node handed to TreeDiagram. */
interface DiagramNode {
  id: number;
  x: number;
  y: number;
  value: number;
  state: NodeState;
}

/** A parent -> child link, referenced by node id. */
interface DiagramEdge {
  from: number;
  to: number;
}

/** Layout bookkeeping: `node`/`depth` are used here and dropped before render. */
interface LayoutNode {
  id: number;
  x: number;
  y: number;
  value: number;
  node: BSTNode;
  depth: number;
}

// Self-contained root: no props in, no changes to any other file needed to
// render this view standalone.
const bst = useBST();

const X_SPACING = 50;
const Y_SPACING = 60;
const X_MARGIN = 40;
const Y_MARGIN = 40;

// Classic simple tree layout: an in-order walk assigns each node an
// increasing x slot (so left-subtree nodes always sit left of their parent),
// while y is just depth * spacing. Not balanced-aware, but predictable and
// cheap, which is all a live-editable visualizer needs.
function layoutTree(root: BSTNode | null) {
  const nodes: LayoutNode[] = [];
  const edges: DiagramEdge[] = [];
  let nextSlot = 0;

  function walk(node: BSTNode | null, depth: number) {
    if (!node) return;
    walk(node.left, depth + 1);
    const x = X_MARGIN + nextSlot * X_SPACING;
    const y = Y_MARGIN + depth * Y_SPACING;
    nextSlot += 1;
    nodes.push({ id: node.id, x, y, value: node.value, node, depth });
    walk(node.right, depth + 1);
    if (node.left) edges.push({ from: node.id, to: node.left.id });
    if (node.right) edges.push({ from: node.id, to: node.right.id });
  }

  walk(root, 0);
  return { nodes, edges, slotCount: nextSlot };
}

const layout = computed(() => layoutTree(bst.tree.value));

const nodes = computed<DiagramNode[]>(() =>
  layout.value.nodes.map((n) => ({
    id: n.id,
    x: n.x,
    y: n.y,
    value: n.value,
    state: n.id === bst.visiting.value ? stateForPhase(bst.phase.value) : 'default',
  })),
);

function stateForPhase(phase: BSTPhase | null): NodeState {
  if (phase === 'searching') return 'visiting';
  if (phase === 'removing') return 'removing';
  if (phase === 'inserted' || phase === 'deleted' || phase === 'found') return 'inserted';
  return 'default';
}

const edges = computed(() => layout.value.edges);

const viewBoxWidth = computed(() =>
  // The last slot has no gap after it; counting one pushed the tree off centre.
  Math.max(X_MARGIN * 2, X_MARGIN * 2 + (layout.value.slotCount - 1) * X_SPACING),
);
const viewBoxHeight = computed(() => {
  const maxDepth = layout.value.nodes.reduce((max, n) => Math.max(max, n.depth), 0);
  return Math.max(200, Y_MARGIN * 2 + maxDepth * Y_SPACING);
});

/** What the last operation came to, in words. Null while nothing has finished. */
const result = computed(() => {
  const value = bst.operand.value;
  if (bst.status.value !== 'done' || value === null) return null;
  const compared = `${bst.stats.comparisons} ${bst.stats.comparisons === 1 ? 'comparison' : 'comparisons'}`;
  if (bst.phase.value === 'found') return `Found ${value} after ${compared}.`;
  if (bst.phase.value === 'not-found') return `${value} is not in the tree (${compared}).`;
  if (bst.phase.value === 'inserted') return `Inserted ${value} after ${compared}.`;
  if (bst.phase.value === 'deleted') return `Deleted ${value}.`;
  return null;
});

const isEmpty = computed(() => bst.tree.value === null);
</script>

<template>
  <AvWorkbench>
    <template #stage>
      <AvPanel title="Tree">
        <div class="av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3">
          <p v-if="isEmpty" class="text-sm text-ink-faint">
            The tree is empty — insert a value to get started.
          </p>
          <TreeDiagram
            v-else
            :nodes="nodes"
            :edges="edges"
            :view-box-width="viewBoxWidth"
            :view-box-height="viewBoxHeight"
          />
        </div>
      </AvPanel>
    </template>

    <template #readout>
      <AvPanel title="Stats">
        <template #header>
          <AvStatusPill :status="bst.status.value" />
        </template>
        <div class="grid grid-cols-2 gap-2">
          <AvStatCell label="Comparisons" :value="String(bst.stats.comparisons)" />
          <AvStatCell label="Steps" :value="String(bst.stats.steps)" />
        </div>
        <p v-if="result" class="mt-3 text-center text-sm font-semibold text-ink" role="status">
          {{ result }}
        </p>
      </AvPanel>
    </template>

    <template #setup>
      <BstControls
        :can-edit="bst.canEdit.value"
        :speed="bst.speed.value"
        @insert="bst.insert($event)"
        @search="bst.search($event)"
        @remove="bst.remove($event)"
        @seed="bst.seed($event)"
        @reset="bst.reset()"
        @update:speed="bst.speed.value = $event"
      />
    </template>
  </AvWorkbench>
</template>
