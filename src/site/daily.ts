import { algorithms } from '@/algorithms';
import type { SortAlgoKey } from '@/algorithms';
import { buildArray, DEFAULT_SHAPE } from '@/utils/arrayShapes';
import type { ArrayShape } from '@/utils/arrayShapes';
import { createRng } from '@/utils/rng';

/** Counting and radix sort never compare, so they would win every day. */
const CONTENDERS: readonly SortAlgoKey[] = [
  'bubble',
  'selection',
  'insertion',
  'merge',
  'quick',
  'heap',
  'shell',
  'comb',
];

/** Shuffled twice, because it is the case where the answer is least obvious. */
const SHAPES: readonly ArrayShape[] = ['random', 'random', 'nearly', 'reversed', 'few', 'sorted'];

export const DAILY_SIZE = 40;

export interface Racer {
  key: SortAlgoKey;
  name: string;
  comparisons: number;
}

export interface DailyRace {
  day: number;
  seed: number;
  shape: ArrayShape;
  array: number[];
  /** In the order they are offered, which says nothing about who wins. */
  racers: Racer[];
  /** Fewest comparisons first. */
  ranking: Racer[];
}

/** Days since 1 January 1970 in UTC, so everyone changes over at the same moment. */
export function dayNumber(date: Date): number {
  return Math.floor(date.getTime() / 86_400_000);
}

function countComparisons(key: SortAlgoKey, array: number[]): number {
  let comparisons = 0;
  for (const step of algorithms[key].generator(array)) comparisons = step.comparisons;
  return comparisons;
}

/** The same three sorts on the same array for everyone, all day. */
export function dailyRace(day: number): DailyRace {
  const rng = createRng(day);
  const seed = rng.int(1, 999_999);
  const shape = rng.pick(SHAPES) ?? DEFAULT_SHAPE;
  // Built the way the sorting page builds it, so the link opens this very array.
  const array = buildArray(shape, DAILY_SIZE, createRng(seed));

  const pool = [...CONTENDERS];
  const racers: Racer[] = [];
  while (racers.length < 3 && pool.length > 0) {
    const [key] = pool.splice(rng.int(0, pool.length - 1), 1);
    const comparisons = countComparisons(key, array);
    // A tie would make a right answer look wrong.
    if (racers.some((racer) => racer.comparisons === comparisons)) continue;
    racers.push({ key, name: algorithms[key].name, comparisons });
  }

  const ranking = [...racers].sort((a, b) => a.comparisons - b.comparisons);
  return { day, seed, shape, array, racers, ranking };
}
