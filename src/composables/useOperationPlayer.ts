import { computed, reactive, shallowRef, watch } from 'vue';
import type { Ref } from 'vue';
import type { StepGenerator } from '@/types';
import { useStepPlayer } from './useStepPlayer';
import type { StepPlayer } from './useStepPlayer';

/** A step plus the totals up to it, so showing step N never depends on what came before. */
interface Counted<TStep> {
  step: TStep;
  comparisons: number;
  swaps: number;
  done: boolean;
}

export interface OperationPlayerOptions<S, TStep extends { done: boolean }> {
  speed: Ref<number>;
  /** The structure as this step shows it. */
  read: (step: TStep) => S;
  comparing: (step: TStep) => boolean;
  swapping?: (step: TStep) => boolean;
}

/**
 * Playback for a structure you change one operation at a time.
 *
 * The other categories run one algorithm over one input. A tree or a heap has no
 * such run: it sits there until you insert, search or delete, and each of those
 * is a short run of its own that starts from wherever the last one ended. This
 * keeps the structure from before the current operation, plays the operation on
 * the shared step player, and folds the result in when the next one starts. So
 * an insert can be paused, stepped and scrubbed like a sort, and Reset undoes it.
 */
export function useOperationPlayer<S, TStep extends { done: boolean }>(
  initial: S,
  options: OperationPlayerOptions<S, TStep>,
) {
  /** Before the current operation. */
  const base = shallowRef<S>(initial);
  /** What the step under the cursor shows. */
  const shown = shallowRef<S>(initial);
  /** The last structure that was not mid-operation. */
  const settled = shallowRef<S>(initial);
  const stats = reactive({ comparisons: 0, swaps: 0 });
  const operation = shallowRef<((from: S) => StepGenerator<TStep>) | null>(null);
  const hasOperation = computed(() => operation.value !== null);

  function* counted(steps: StepGenerator<TStep>): StepGenerator<Counted<TStep>> {
    let comparisons = 0;
    let swaps = 0;
    for (const step of steps) {
      if (options.comparing(step)) comparisons += 1;
      if (options.swapping?.(step)) swaps += 1;
      yield { step, comparisons, swaps, done: step.done };
    }
  }

  const player = useStepPlayer<Counted<TStep>>({
    speed: options.speed,
    createGenerator: () => (operation.value ? counted(operation.value(base.value)) : null),
    applyStep: ({ step, comparisons, swaps }) => {
      shown.value = options.read(step);
      stats.comparisons = comparisons;
      stats.swaps = swaps;
    },
    clearStep: () => {
      shown.value = base.value;
      stats.comparisons = 0;
      stats.swaps = 0;
    },
  });

  // A new operation may begin whenever nothing is moving. One that is paused
  // half way is finished first, so its value is not lost.
  const canEdit = computed(() => !player.isRunning.value);

  function commit() {
    if (player.isPaused.value) player.skipToEnd();
    base.value = shown.value;
  }

  function start(next: (from: S) => StepGenerator<TStep>) {
    if (!canEdit.value) return;
    commit();
    operation.value = next;
    player.reset();
    player.run();
  }

  /** Replace the structure outright, with no operation to replay. */
  function install(next: S) {
    operation.value = null;
    base.value = next;
    player.reset();
  }

  watch(
    [shown, player.status],
    () => {
      if (player.status.value === 'idle' || player.status.value === 'done') {
        settled.value = shown.value;
      }
    },
    { flush: 'sync' },
  );

  return {
    shown,
    settled,
    stats,
    canEdit,
    hasOperation,
    /** The snapshot under the cursor, without the running totals. */
    step: computed(() => player.current.value?.step ?? null),
    start,
    commit,
    install,
    player,
  };
}

/** The part of a player a view hands to the transport bar, plus the step count. */
export function playbackOf<TStep extends { done: boolean }>(player: StepPlayer<TStep>) {
  const { status, isRunning, isPaused, isDone, cursor, bufferedCount, stepCount } = player;
  const { canStepBack, canStepForward, run, pause, reset, seek } = player;
  const { stepBack, stepForward, skipToEnd } = player;
  return {
    status,
    isRunning,
    isPaused,
    isDone,
    cursor,
    bufferedCount,
    stepCount,
    canStepBack,
    canStepForward,
    run,
    pause,
    reset,
    seek,
    stepBack,
    stepForward,
    skipToEnd,
  };
}
