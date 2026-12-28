import { describe, it, expect } from 'vitest';
import { effectScope, ref } from 'vue';
import type { StepGenerator } from '@/types';
import { useStepPlayer } from './useStepPlayer';
import { usePairedPlayback } from './usePairedPlayback';

function player(length: number) {
  return useStepPlayer<{ done: boolean }>({
    speed: ref(100),
    createGenerator: function* (): StepGenerator<{ done: boolean }> {
      for (let i = 0; i < length; i++) yield { done: i === length - 1 };
    },
    applyStep: () => {},
    clearStep: () => {},
  });
}

function setup(paired = true) {
  return effectScope().run(() => {
    const short = player(3);
    const long = player(6);
    return { short, long, both: usePairedPlayback(short, long, ref(paired)) };
  })!;
}

describe('usePairedPlayback', () => {
  it('is as long as the longer run', () => {
    const { both, short, long } = setup();
    both.skipToEnd();
    expect(both.cursor.value).toBe(5);
    expect([short.cursor.value, long.cursor.value]).toEqual([2, 5]);
    expect(both.status.value).toBe('done');
  });

  it('rests the finished run on its last step while the other is stepped back', () => {
    const { both, short, long } = setup();
    both.skipToEnd();
    both.stepBack();
    expect([short.cursor.value, long.cursor.value]).toEqual([2, 4]);
    both.seek(1);
    expect([short.cursor.value, long.cursor.value]).toEqual([1, 1]);
  });

  it('does not restart a finished run when the race resumes', () => {
    const { both, short } = setup();
    for (let i = 0; i < 4; i++) both.stepForward();
    expect(short.status.value).toBe('done');
    expect(both.status.value).toBe('paused');
    both.run();
    expect(short.cursor.value).toBe(2);
    expect(both.status.value).toBe('running');
    both.pause();
  });

  it('leaves the second player alone when not comparing', () => {
    const { both, long } = setup(false);
    both.skipToEnd();
    expect(long.cursor.value).toBe(-1);
    expect(both.cursor.value).toBe(2);
  });
});
