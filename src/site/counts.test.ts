import { expect, it } from 'vitest';
import { algorithms as sorting } from '@/algorithms';
import { algorithms as searching } from '@/algorithms/search';
import { algorithms as pathfinding } from '@/algorithms/pathfinding';
import { algorithms as graph } from '@/algorithms/graph';
import { algorithms as dp } from '@/algorithms/dp';
import { algorithms as mst } from '@/algorithms/dsu';
import { algorithms as hashing } from '@/algorithms/hashtable';
import { scenarios as concurrency } from '@/concurrency/scenarios';
import { ALGORITHM_COUNTS } from './counts';

it('matches the registries', () => {
  const registries = { sorting, searching, dp, pathfinding, graph, mst, hashing, concurrency };
  const counted = Object.fromEntries(
    Object.entries(registries).map(([name, registry]) => [name, Object.keys(registry).length]),
  );
  expect(ALGORITHM_COUNTS).toEqual(counted);
});
