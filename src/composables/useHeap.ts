import { computed, ref, watch } from 'vue';
import { insertHeap, extractRootHeap, buildHeap } from '@/algorithms/datastructures/heap';
import type { HeapStep } from '@/types';
import { createRng, randomSeed } from '@/utils/rng';
import { playbackOf, useOperationPlayer } from './useOperationPlayer';
import { useUrlState } from './useUrlState';
import { heapUrlParams, HEAP_DEFAULTS } from './urlParams/trees';

const NONE: readonly number[] = [];

/**
 * useHeap: a binary heap you change one operation at a time.
 *
 * Same shape as useBST. `useOperationPlayer` owns the playback; what is left here
 * is the two operations, the min/max mode, and random or shared contents.
 */
export function useHeap() {
  const isMinHeap = ref(true);
  /** The settled heap, in array order. This is what the URL carries. */
  const values = ref<number[]>([...HEAP_DEFAULTS.values]);
  const speed = ref(60);

  // Hydrate BEFORE the first heap is built, or a shared link shows the default.
  useUrlState(heapUrlParams({ values, isMinHeap, speed }));

  const ops = useOperationPlayer<number[], HeapStep>(buildHeap(values.value, isMinHeap.value), {
    speed,
    read: (step) => step.heap,
    comparing: (step) => step.comparing.length > 0,
    swapping: (step) => step.swapping.length > 0,
  });
  const { player, step } = ops;

  // `value` is raw user input, validated here rather than trusted, hence
  // `unknown` instead of `number`.
  function insert(value: unknown) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return;
    const min = isMinHeap.value;
    ops.start((heap) => insertHeap(heap, value, min));
  }

  function extractRoot() {
    const min = isMinHeap.value;
    ops.start((heap) => extractRootHeap(heap, min));
  }

  function toggleMode() {
    if (!ops.canEdit.value) return;
    ops.commit();
    isMinHeap.value = !isMinHeap.value;
    // The values have to be re-heaped, not just relabelled: a min-heap's array
    // is not a max-heap, and "Extract Max" on it would hand back the smallest.
    ops.install(buildHeap(ops.shown.value, isMinHeap.value));
  }

  function clear() {
    if (ops.canEdit.value) ops.install([]);
  }

  /** Replace the heap with one built from `count` random values, without animating. */
  function seed(count: number) {
    if (!ops.canEdit.value) return;
    const target = Math.min(Math.max(0, Math.floor(count)), 200);
    // A fresh seed per call, so pressing the button again gives a different heap.
    const rng = createRng(randomSeed());
    ops.install(
      buildHeap(
        Array.from({ length: target }, () => rng.int(1, 99)),
        isMinHeap.value,
      ),
    );
  }

  // Only a settled heap is worth a link. Mid-operation snapshots would rewrite
  // the address bar on every step.
  watch(ops.settled, (heap) => {
    values.value = [...heap];
  });

  return {
    heap: ops.shown,
    isMinHeap,
    speed,
    comparing: computed(() => step.value?.comparing ?? NONE),
    swapping: computed(() => step.value?.swapping ?? NONE),
    stats: ops.stats,
    step,
    canEdit: ops.canEdit,
    hasOperation: ops.hasOperation,
    insert,
    extractRoot,
    toggleMode,
    clear,
    seed,
    ...playbackOf(player),
  };
}
