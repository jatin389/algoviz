import { ref, reactive, computed, onScopeDispose, watch } from 'vue';
import { insertHeap, extractRootHeap, buildHeap } from '@/algorithms/datastructures/heap';
import type { AlgoStatus, HeapStep, StepGenerator } from '@/types';
import { createRng, randomSeed } from '@/utils/rng';
import { useStepDelay } from './useStepDelay';
import { useUrlState } from './useUrlState';
import { heapUrlParams, HEAP_DEFAULTS } from './urlParams';

/** Index buckets the array view paints for the step currently on screen. */
interface HeapHighlights {
  comparing: number[];
  swapping: number[];
}

/**
 * useHeap — the heap operation-playback engine.
 *
 * Same one-operation-at-a-time model as useBST: insert/extractRoot each drive
 * a generator to completion on a timer, then the array-backed heap just sits
 * there until the next command.
 */
export function useHeap() {
  const heap = ref<number[]>([]);
  const isMinHeap = ref(true);
  /** The settled heap, in array order. This is what the URL carries. */
  const values = ref<number[]>([...HEAP_DEFAULTS.values]);
  const status = ref<AlgoStatus>('idle'); // this engine never pauses: idle | running | done
  const speed = ref(60);
  const highlights = reactive<HeapHighlights>({ comparing: [], swapping: [] });
  const stats = reactive({ comparisons: 0, swaps: 0, steps: 0 });
  const lastExtracted = ref<number | null>(null);

  let timer: ReturnType<typeof setTimeout> | null = null;

  // Shared with every other engine so heap stepping stays visually in step with
  // them; this composable keeps its own driver, though — see the note above.
  const delayMs = useStepDelay(speed);
  const canEdit = computed(() => status.value !== 'running');

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function resetStats() {
    stats.comparisons = 0;
    stats.swaps = 0;
    stats.steps = 0;
  }

  function resetHighlights() {
    highlights.comparing = [];
    highlights.swapping = [];
  }

  function applyStep(step: HeapStep) {
    heap.value = step.heap;
    highlights.comparing = step.comparing;
    highlights.swapping = step.swapping;
    if (step.comparing.length > 0) stats.comparisons += 1;
    if (step.swapping.length > 0) stats.swaps += 1;
    stats.steps += 1;
  }

  function driveGenerator(generator: StepGenerator<HeapStep>, onDone?: () => void) {
    resetStats();
    resetHighlights();
    status.value = 'running';

    function tick() {
      const { value, done: exhausted } = generator.next();
      if (exhausted || !value) {
        status.value = 'done';
        onDone?.();
        return;
      }
      applyStep(value);
      if (value.done) {
        // `extracted` is optional (insert steps omit it), and an `in` check
        // proves the key is present but does not remove `undefined` from the
        // declared type — hence the cast rather than a `??` fallback, which
        // would change what gets stored.
        if ('extracted' in value) lastExtracted.value = value.extracted as number | null;
        resetHighlights();
        status.value = 'done';
        onDone?.();
        return;
      }
      timer = setTimeout(tick, delayMs.value);
    }

    tick();
  }

  // `value` is raw user input, validated below rather than trusted — hence
  // `unknown` instead of `number`.
  function insert(value: unknown) {
    if (!canEdit.value) return;
    if (typeof value !== 'number' || !Number.isFinite(value)) return;
    driveGenerator(insertHeap(heap.value, value, isMinHeap.value));
  }

  function extractRoot() {
    if (!canEdit.value) return;
    driveGenerator(extractRootHeap(heap.value, isMinHeap.value));
  }

  function toggleMode() {
    if (!canEdit.value) return;
    isMinHeap.value = !isMinHeap.value;
    // The values have to be re-heaped, not just relabelled: a min-heap's array
    // is not a max-heap, and "Extract Max" on it would hand back the smallest.
    install(buildHeap(heap.value, isMinHeap.value));
  }

  /** Show `next` immediately, with nothing highlighted and the counters at zero. */
  function install(next: number[]) {
    clearTimer();
    heap.value = next;
    lastExtracted.value = null;
    resetHighlights();
    resetStats();
    status.value = 'idle';
  }

  function reset() {
    install([]);
  }

  /** Replace the heap with one built from `count` random values, without animating. */
  function seed(count: number) {
    if (!canEdit.value) return;
    const target = Math.min(Math.max(0, Math.floor(count)), 200);
    // A fresh seed per call, so pressing the button again gives a different heap.
    const rng = createRng(randomSeed());
    install(
      buildHeap(
        Array.from({ length: target }, () => rng.int(1, 99)),
        isMinHeap.value,
      ),
    );
  }

  // Hydrate BEFORE the first heap is built, or a shared link shows the default.
  useUrlState(heapUrlParams({ values, isMinHeap, speed }));
  install(buildHeap(values.value, isMinHeap.value));

  // Only a settled heap is worth a link. Mid-operation snapshots would rewrite
  // the address bar on every step.
  watch([heap, status], () => {
    if (status.value !== 'running') values.value = [...heap.value];
  });

  // Stop the timer chain if the owning component unmounts mid-run; otherwise
  // tick() keeps recursing against a detached view forever.
  onScopeDispose(clearTimer);

  return {
    heap,
    isMinHeap,
    status,
    speed,
    highlights,
    stats,
    lastExtracted,
    canEdit,
    insert,
    extractRoot,
    toggleMode,
    reset,
    seed,
  };
}
