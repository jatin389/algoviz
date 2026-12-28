<script setup lang="ts">
import { computed } from 'vue';
import { useHeap } from '@/composables/useHeap';
import AvWorkbench from '@/components/ui/AvWorkbench.vue';
import TransportBar from '@/components/TransportBar.vue';
import { describeHeap } from '@/narration';
import AvPanel from '@/components/ui/AvPanel.vue';
import AvStatCell from '@/components/ui/AvStatCell.vue';
import AvStatusPill from '@/components/ui/AvStatusPill.vue';
import HeapControls from '../components/datastructures/HeapControls.vue';
import TreeDiagram from '../components/datastructures/TreeDiagram.vue';
import { TONE_BORDER, TONE_SOFT_BG } from '@/theme/tones';

/** The paint states TreeDiagram understands. Mirrors the union in BstView. */
type NodeState = 'default' | 'visiting' | 'inserted' | 'removing';

// Backing-array cell colouring: comparing maps to the `probe` tone, an active
// swap to `settled` (see the comment on stateForIndex below), default to `idle`.
// Whole class names only, indexed from the shared tone tables — never built
// with template-string interpolation.
const CELL_BORDER: Record<NodeState, string> = {
  visiting: TONE_BORDER.probe,
  inserted: TONE_BORDER.settled,
  removing: TONE_BORDER.rejected,
  default: 'border-line',
};
const CELL_BG: Record<NodeState, string> = {
  visiting: TONE_SOFT_BG.probe,
  inserted: TONE_SOFT_BG.settled,
  removing: TONE_SOFT_BG.rejected,
  default: 'bg-surface-alt',
};

/** One positioned node handed to TreeDiagram; `id` is the backing array index. */
interface DiagramNode {
  id: number;
  x: number;
  y: number;
  value: number;
  state: NodeState;
}

/** A parent -> child link, referenced by backing array index. */
interface DiagramEdge {
  from: number;
  to: number;
}

/** Layout bookkeeping: `depth` is used here and dropped before render. */
interface LayoutNode {
  id: number;
  x: number;
  y: number;
  value: number;
  depth: number;
}

// Self-contained root: no props in, no changes to any other file needed to
// render this view standalone.
const heap = useHeap();

const X_SPACING = 50;
const Y_SPACING = 60;
const X_MARGIN = 40;
const Y_MARGIN = 40;

// The heap array IS a complete binary tree (child i -> 2i+1 / 2i+2), so the
// same in-order-slot layout technique used for the BST applies directly to
// indices instead of node references.
function layoutHeap(a: number[]) {
  const nodes: LayoutNode[] = [];
  const edges: DiagramEdge[] = [];
  let nextSlot = 0;
  const n = a.length;

  function walk(i: number, depth: number) {
    if (i >= n) return;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    walk(left, depth + 1);
    const x = X_MARGIN + nextSlot * X_SPACING;
    const y = Y_MARGIN + depth * Y_SPACING;
    nextSlot += 1;
    nodes.push({ id: i, x, y, value: a[i], depth });
    walk(right, depth + 1);
    if (left < n) edges.push({ from: i, to: left });
    if (right < n) edges.push({ from: i, to: right });
  }

  walk(0, 0);
  return { nodes, edges, slotCount: nextSlot };
}

const layout = computed(() => layoutHeap(heap.heap.value));

// Heap operations don't have a per-node insert/remove "phase" the way BST
// does — comparing maps to the amber "visiting" state and an active swap
// maps to the emerald "inserted" state, since a swap means this pair is
// settling into its resting position for this step.
function stateForIndex(i: number): NodeState {
  if (heap.comparing.value.includes(i)) return 'visiting';
  if (heap.swapping.value.includes(i)) return 'inserted';
  return 'default';
}

const nodes = computed<DiagramNode[]>(() =>
  layout.value.nodes.map((n) => ({
    id: n.id,
    x: n.x,
    y: n.y,
    value: n.value,
    state: stateForIndex(n.id),
  })),
);

const edges = computed(() => layout.value.edges);

const viewBoxWidth = computed(() =>
  // The last slot has no gap after it; counting one pushed the tree off centre.
  Math.max(X_MARGIN * 2, X_MARGIN * 2 + (layout.value.slotCount - 1) * X_SPACING),
);
const viewBoxHeight = computed(() => {
  const maxDepth = layout.value.nodes.reduce((max, n) => Math.max(max, n.depth), 0);
  return Math.max(200, Y_MARGIN * 2 + maxDepth * Y_SPACING);
});

const isEmpty = computed(() => heap.heap.value.length === 0);

const caption = computed(() => {
  const step = heap.step.value;
  return step && describeHeap(step, heap.isMinHeap.value);
});
</script>

<template>
  <AvWorkbench setup-first>
    <template #stage>
      <AvPanel title="Heap">
        <div class="av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3">
          <p v-if="isEmpty" class="text-sm text-ink-faint">
            The heap is empty — insert a value to get started.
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

    <template #transport>
      <TransportBar
        v-model:speed="heap.speed.value"
        :player="heap"
        :caption="caption"
        :blocked="!heap.hasOperation.value"
        hint="Insert a value, or take the top one, to see the heap repair itself."
      />
    </template>

    <template #readout>
      <div class="flex flex-col gap-4">
        <!-- The array under the picture, where a phone shows both at once: seeing the
           two change together is what says a heap IS an array. -->
        <AvPanel title="Backing Array">
          <div v-if="isEmpty" class="text-sm text-ink-faint">Empty.</div>
          <div v-else class="flex flex-wrap gap-1.5">
            <div
              v-for="(value, i) in heap.heap.value"
              :key="i"
              class="flex w-12 flex-col items-center overflow-hidden rounded-lg border transition-colors"
              :class="[CELL_BORDER[stateForIndex(i)], CELL_BG[stateForIndex(i)]]"
            >
              <div
                class="w-full bg-surface-raised/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"
              >
                {{ i }}
              </div>
              <div class="nums py-1 font-mono text-sm font-semibold text-ink">
                {{ value }}
              </div>
            </div>
          </div>
        </AvPanel>
        <AvPanel title="Stats">
          <template #header>
            <AvStatusPill :status="heap.status.value" />
          </template>
          <div class="grid grid-cols-3 gap-2">
            <AvStatCell label="Comparisons" :value="String(heap.stats.comparisons)" />
            <AvStatCell label="Swaps" :value="String(heap.stats.swaps)" />
            <AvStatCell label="Steps" :value="String(heap.stepCount.value)" />
          </div>
        </AvPanel>
      </div>
    </template>

    <template #setup>
      <HeapControls
        :can-edit="heap.canEdit.value"
        :is-min-heap="heap.isMinHeap.value"
        @insert="heap.insert($event)"
        @extract="heap.extractRoot()"
        @toggle-mode="heap.toggleMode()"
        @seed="heap.seed($event)"
        @clear="heap.clear()"
      />
    </template>
  </AvWorkbench>
</template>
