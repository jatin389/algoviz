import type { AnyComplexity } from '@/types';
import { algorithms as sorts } from '@/algorithms';
import { algorithms as searches } from '@/algorithms/search';
import { algorithms as paths } from '@/algorithms/pathfinding';
import { algorithms as graphs } from '@/algorithms/graph';
import { algorithms as dps } from '@/algorithms/dp';
import { algorithms as dsus } from '@/algorithms/dsu';
import { algorithms as hashes } from '@/algorithms/hashtable';

export interface CheatRow {
  name: string;
  category: string;
  /** Null where one bound covers every case and the table shows it as the average. */
  best: string | null;
  average: string;
  worst: string | null;
  space: string;
  /** Sorting only: whether equal values keep their order. */
  stable: boolean | null;
  to: { path: string; query?: Record<string, string> };
}

interface Entry {
  name: string;
  complexity: AnyComplexity;
  stable?: boolean;
}

function rows(
  category: string,
  path: string,
  registry: Record<string, Entry>,
  param = 'algo',
): CheatRow[] {
  return Object.entries(registry).map(([key, { name, complexity, stable }]) => ({
    name,
    category,
    ...('time' in complexity
      ? { best: null, average: complexity.time, worst: null }
      : { best: complexity.best, average: complexity.average, worst: complexity.worst }),
    space: complexity.space,
    stable: stable ?? null,
    to: { path, query: { [param]: key } },
  }));
}

/** Trees and heaps have operations rather than algorithms, so no registry lists them. */
const structure = (
  category: string,
  path: string,
  name: string,
  best: string,
  average: string,
  worst: string,
): CheatRow => ({
  name,
  category,
  best,
  average,
  worst,
  space: 'O(1)',
  stable: null,
  to: { path },
});

/** Every algorithm in the app, read from the registries that run them. */
export const CHEAT_SHEET: readonly CheatRow[] = [
  ...rows('Sorting', '/sorting', sorts),
  ...rows('Searching', '/searching', searches),
  ...rows('Pathfinding', '/pathfinding', paths),
  ...rows('Graph', '/graph', graphs),
  ...rows('Union-Find & MST', '/mst', dsus),
  ...rows('Dynamic programming', '/dp', dps),
  ...rows('Hashing', '/hashing', hashes, 'strategy'),
  structure('Search tree', '/bst', 'Insert, search or delete', 'O(1)', 'O(log n)', 'O(n)'),
  structure('Heap', '/heap', 'Insert', 'O(1)', 'O(1)', 'O(log n)'),
  structure('Heap', '/heap', 'Take the top value', 'O(1)', 'O(log n)', 'O(log n)'),
];

/**
 * Slowest-growing first, so a column of bounds can be sorted.
 *
 * Bounds over different things (`n`, `V + E`, `rows×cols`) have no true order
 * between them. Each is placed by its shape, which is what someone sorting the
 * column is after: constant, then logarithmic, then linear, and so on up.
 */
const GROWTH: readonly (readonly string[])[] = [
  ['O(1)'],
  ['O(α(n)) amortized per op', 'O(1 + α)', 'O(1 / (1 - α))'],
  ['O(log log n)'],
  ['O(log n)'],
  ['O(√n)'],
  [
    'O(n)',
    'O(m)',
    'O(V)',
    'O(amount)',
    'O(n + m)',
    'O(n + k)',
    'O(n + b)',
    'O(V + E)',
    'O(rows×cols)',
    'O(d·(n + b))',
  ],
  ['O(n log n)', 'O(E log E)'],
  ['O(n^1.5)', 'O((rows+cols)×rows×cols)'],
  ['O(n²/2ᵖ)'],
  [
    'O(n²)',
    'O(m × n)',
    'O(n × target)',
    'O(n × capacity)',
    'O(amount × coins)',
    'O(V · E)',
    'O((rows×cols)²)',
  ],
  ['O(n³)', 'O((rows×cols)³)'],
];

const RANK = new Map(GROWTH.flatMap((group, rank) => group.map((bound) => [bound, rank] as const)));

/** Where a bound falls in `GROWTH`, or null for one that is missing from it. */
export function growthRank(bound: string): number | null {
  return RANK.get(bound) ?? null;
}

export type SortColumn = 'name' | 'category' | 'best' | 'average' | 'worst' | 'space';

export function sortRows(
  list: readonly CheatRow[],
  column: SortColumn,
  descending: boolean,
): CheatRow[] {
  const sign = descending ? -1 : 1;
  // A single bound covers all three cases, so it stands in for the missing ones.
  const read = (row: CheatRow) => row[column] ?? row.average;
  return [...list].sort((a, b) => {
    const order =
      column === 'name' || column === 'category'
        ? read(a).localeCompare(read(b))
        : (growthRank(read(a)) ?? 99) - (growthRank(read(b)) ?? 99);
    return order * sign || a.name.localeCompare(b.name);
  });
}
