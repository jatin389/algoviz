/**
 * How many algorithms each category has, keyed by route name.
 *
 * Written down rather than counted, because counting means importing every
 * algorithm in the app to show a number on the home page. `counts.test.ts`
 * counts them and fails when this is out of date.
 */
export const ALGORITHM_COUNTS = {
  sorting: 10,
  searching: 5,
  dp: 8,
  pathfinding: 6,
  graph: 4,
  mst: 3,
  hashing: 4,
  concurrency: 2,
} as const;
