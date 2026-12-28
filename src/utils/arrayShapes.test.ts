import { describe, expect, it } from 'vitest';
import { algorithms } from '@/algorithms';
import type { SortAlgoKey } from '@/algorithms';
import { ARRAY_SHAPES, buildArray } from './arrayShapes';
import type { ArrayShape } from './arrayShapes';
import { createRng } from './rng';

const make = (shape: ArrayShape, n = 40, seed = 7) => buildArray(shape, n, createRng(seed));

/** Comparisons plus moves: the work a run does, whatever the machine. */
function work(key: SortAlgoKey, input: number[]) {
  let last = { comparisons: 0, swaps: 0 };
  for (const step of algorithms[key].generator(input)) last = step;
  return last.comparisons + last.swaps;
}

describe('buildArray', () => {
  it.each(Object.keys(ARRAY_SHAPES) as ArrayShape[])('%s repeats for the same seed', (shape) => {
    expect(make(shape)).toEqual(make(shape));
    expect(make(shape)).toHaveLength(40);
    expect(make(shape, 1)).toHaveLength(1);
    expect(make(shape, 0)).toEqual([]);
  });

  it('gives the array old links expect when no shape is named', () => {
    const rng = createRng(7);
    expect(make('random')).toEqual(Array.from({ length: 40 }, () => rng.int(1, 99)));
  });
});

describe('what each shape is said to show', () => {
  // Several seeds, so a note cannot be true by luck.
  const seeds = [1, 2, 3, 4, 5];

  it('nearly sorted: insertion sort does a fraction of its usual work', () => {
    for (const s of seeds) {
      expect(work('insertion', make('nearly', 40, s))).toBeLessThan(
        work('insertion', make('random', 40, s)) / 4,
      );
    }
  });

  it('reversed: bubble and insertion sort do the most work of any shape', () => {
    for (const s of seeds) {
      for (const key of ['bubble', 'insertion'] as const) {
        const others = (['random', 'nearly', 'few', 'sorted'] as const).map((shape) =>
          work(key, make(shape, 40, s)),
        );
        expect(work(key, make('reversed', 40, s))).toBeGreaterThan(Math.max(...others));
      }
    }
  });

  /** Quick sort's comparisons on 100 values, over every seed. */
  const quickComparisons = (shape: ArrayShape) =>
    seeds.reduce((total, s) => {
      let comparisons = 0;
      for (const step of algorithms.quick.generator(make(shape, 100, s))) {
        comparisons = step.comparisons;
      }
      return total + comparisons;
    }, 0);

  it('few values: quick sort compares more than on a shuffled array', () => {
    expect(quickComparisons('few')).toBeGreaterThan(quickComparisons('random') * 1.5);
  });

  it('already sorted: one pass for bubble and insertion sort, a struggle for quick sort', () => {
    for (const s of seeds) {
      expect(work('bubble', make('sorted', 40, s))).toBe(39);
      expect(work('insertion', make('sorted', 40, s))).toBe(39);
    }
    expect(quickComparisons('sorted')).toBeGreaterThan(quickComparisons('random') * 3);
  });
});
