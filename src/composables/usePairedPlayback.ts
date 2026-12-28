import { computed } from 'vue';
import type { ComputedRef, Ref } from 'vue';
import type { AlgoStatus } from '@/types';

/**
 * The playback surface the transport bar binds to. Every category composable
 * already returns these under these names, straight off its `useStepPlayer`, so
 * a view hands the composable over whole.
 */
export interface Playback {
  status: Readonly<Ref<AlgoStatus>>;
  isRunning: ComputedRef<boolean>;
  isPaused: ComputedRef<boolean>;
  cursor: Readonly<Ref<number>>;
  bufferedCount: Readonly<Ref<number>>;
  canStepBack: ComputedRef<boolean>;
  canStepForward: ComputedRef<boolean>;
  run(): void;
  pause(): void;
  reset(): void;
  seek(index: number): void;
  stepBack(): void;
  stepForward(): void;
  skipToEnd(): void;
}

/**
 * Two players behind one transport, for compare mode.
 *
 * The runs keep their own lengths, because one finishing first is the point of
 * a race, so the shared timeline is as long as the longer one and the shorter
 * simply rests on its last step. While `paired` is false this is `a`, untouched.
 */
export function usePairedPlayback(
  a: Playback,
  b: Playback,
  paired: Readonly<Ref<boolean>>,
): Playback {
  const players = () => (paired.value ? [a, b] : [a]);
  const each = (act: (player: Playback) => void) => () => players().forEach(act);
  const any = (test: (player: Playback) => boolean) => computed(() => players().some(test));
  const most = (read: (player: Playback) => number) =>
    computed(() => Math.max(...players().map(read)));

  const isRunning = any((p) => p.isRunning.value);
  const isPaused = computed(() => !isRunning.value && players().some((p) => p.isPaused.value));

  return {
    status: computed<AlgoStatus>(() => {
      if (isRunning.value) return 'running';
      if (isPaused.value) return 'paused';
      return players().every((p) => p.status.value === 'done') ? 'done' : 'idle';
    }),
    isRunning,
    isPaused,
    cursor: most((p) => p.cursor.value),
    bufferedCount: most((p) => p.bufferedCount.value),
    canStepBack: any((p) => p.canStepBack.value),
    canStepForward: any((p) => p.canStepForward.value),
    // Resuming a race must not restart the side that has already finished.
    run: () => {
      const resuming = isPaused.value;
      players().forEach((p) => {
        if (!resuming || p.status.value !== 'done') p.run();
      });
    },
    pause: each((p) => p.pause()),
    reset: each((p) => p.reset()),
    stepForward: each((p) => p.stepForward()),
    // From the shared cursor, not each player's own: a run that ended at step 40
    // must stay there until the longer one has been stepped back to it.
    stepBack: () => {
      const target = Math.max(...players().map((p) => p.cursor.value)) - 1;
      players().forEach((p) => p.seek(target));
    },
    seek: (index) => players().forEach((p) => p.seek(index)),
    skipToEnd: each((p) => p.skipToEnd()),
  };
}
