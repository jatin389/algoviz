import type { Rng } from './rng';

export type ArrayShape = 'random' | 'nearly' | 'reversed' | 'few' | 'sorted';

export const DEFAULT_SHAPE: ArrayShape = 'random';

/**
 * How the values are arranged before a sort starts.
 *
 * The same algorithm can be the best or the worst choice depending only on this,
 * which no complexity table shows. Each note says what to look for, and
 * `arrayShapes.test.ts` checks that it is true of the sorts in this app.
 */
export const ARRAY_SHAPES: Record<ArrayShape, { name: string; note: string }> = {
  random: {
    name: 'Shuffled',
    note: 'No order at all, which is what an average case looks like.',
  },
  nearly: {
    name: 'Nearly sorted',
    note: 'A few neighbours have traded places. Insertion sort hardly has to work here.',
  },
  reversed: {
    name: 'Reversed',
    note: 'Largest first. This is the worst case for bubble and insertion sort.',
  },
  few: {
    name: 'Few values',
    note: 'Only five different values. Quick sort compares more than usual, because equal values all land on one side of its pivot.',
  },
  sorted: {
    name: 'Already sorted',
    note: 'Bubble and insertion sort finish in one pass. Quick sort struggles, because its pivot is the last value and never splits the array.',
  },
};

const MIN = 1;
const MAX = 99;

/** The same shape, length and random source always give the same array. */
export function buildArray(shape: ArrayShape, length: number, rng: Rng): number[] {
  // Drawn first and the same way for every shape: links made before shapes
  // existed carry a seed and no shape, and must keep giving the same array.
  const values = Array.from({ length }, () => rng.int(MIN, MAX));

  switch (shape) {
    case 'random':
      return values;
    case 'sorted':
      return values.sort((a, b) => a - b);
    case 'reversed':
      return values.sort((a, b) => b - a);
    case 'nearly': {
      values.sort((a, b) => a - b);
      const trades = Math.max(1, Math.round(length / 10));
      for (let i = 0; i < trades && length > 1; i++) {
        const at = rng.int(0, length - 2);
        [values[at], values[at + 1]] = [values[at + 1], values[at]];
      }
      return values;
    }
    case 'few': {
      const palette = [15, 35, 55, 75, 95];
      return values.map((value) => palette[value % palette.length]);
    }
  }
}
