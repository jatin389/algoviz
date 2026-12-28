import { describe, expect, it } from 'vitest';
import { algorithms as sorts } from '@/algorithms';
import type { SortAlgoKey } from '@/algorithms';
import { algorithms as searches } from '@/algorithms/search';
import type { SearchAlgoKey } from '@/algorithms/search';
import { algorithms as paths } from '@/algorithms/pathfinding';
import type { PathAlgoKey } from '@/algorithms/pathfinding';
import { algorithms as graphs } from '@/algorithms/graph';
import type { GraphAlgoKey } from '@/algorithms/graph';
import { buildBST, deleteBST, insertBST, searchBST } from '@/algorithms/datastructures/bst';
import { buildHeap, extractRootHeap, insertHeap } from '@/algorithms/datastructures/heap';
import type { NodeId } from '@/types';
import {
  describeBst,
  describeGraph,
  describeHeap,
  describePath,
  describeSearch,
  describeSort,
} from '.';

const DATA = [42, 7, 19, 7, 88, 3];

/** A sentence someone would read out: no hole where a value should be, and it ends. */
function expectSentence(text: string) {
  expect(text).not.toMatch(/undefined|null|NaN|\[object/);
  expect(text).toMatch(/^[A-Z0-9-].*\.$/);
}

describe('every step of every algorithm reads as a sentence', () => {
  it.each(Object.keys(sorts) as SortAlgoKey[])('sort: %s', (key) => {
    for (const step of sorts[key].generator(DATA)) expectSentence(describeSort(step, key));
  });

  it.each(Object.keys(searches) as SearchAlgoKey[])('search: %s', (key) => {
    const data = [...DATA].sort((a, b) => a - b);
    for (const target of [3, 19, 88, 50]) {
      const lines = [...searches[key].generator(data, target)].map((s) => describeSearch(s, key));
      lines.forEach(expectSentence);
      const verdict = lines[lines.length - 1];
      expect(verdict).toContain(data.includes(target) ? `Found ${target}` : 'is not in the array');
    }
  });

  it.each(Object.keys(paths) as PathAlgoKey[])('path: %s', (key) => {
    const open = [
      [0, 0, 0],
      [1, 1, 0],
      [0, 0, 0],
    ];
    const lines = [...paths[key].generator(open, { row: 0, col: 0 }, { row: 2, col: 0 })].map((s) =>
      describePath(s, key),
    );
    lines.forEach(expectSentence);
    expect(lines[lines.length - 1]).toContain('Found a path of 6 steps');

    const walled = [[0, 1, 0]];
    const blocked = [...paths[key].generator(walled, { row: 0, col: 0 }, { row: 0, col: 2 })];
    expect(describePath(blocked[blocked.length - 1], key)).toContain('no way through');
  });

  it.each(Object.keys(graphs) as GraphAlgoKey[])('graph: %s', (key) => {
    const triangle = new Map<NodeId, NodeId[]>([
      [0, [1, 2]],
      [1, [0, 2]],
      [2, [0, 1]],
    ]);
    const lines = [...graphs[key].generator(triangle, 0)].map((s) =>
      describeGraph(s, key, (id) => `N${id}`),
    );
    lines.forEach(expectSentence);
    const verdict = lines[lines.length - 1];
    if (key === 'cycle-detection') expect(verdict).toContain('Found a cycle');
    if (key === 'bipartite-check') expect(verdict).toContain('Not bipartite');
  });
});

describe('sentences say what happened', () => {
  it('names a swap by the values that moved, and a write as a write', () => {
    const swap = [...sorts.bubble.generator([9, 4])].find((s) => s.swapping.length > 0)!;
    expect(describeSort(swap, 'bubble')).toBe('Swapped 9 and 4, at positions 0 and 1.');
    const write = [...sorts.merge.generator([9, 4])].find((s) => s.swapping.length > 0)!;
    expect(describeSort(write, 'merge')).toBe('Wrote 4 into position 0.');
  });

  it('says that counting sort never compares', () => {
    const steps = [...sorts.counting.generator([2, 1])];
    expect(describeSort(steps[steps.length - 1], 'counting')).toBe(
      'Finished after 2 writes, without comparing any two values.',
    );
  });

  it('follows a search down the tree', () => {
    const tree = buildBST([50, 30, 70]);
    const say = [...searchBST(tree, 70)].map((s) => describeBst(s, 70, 'search'));
    expect(say).toEqual([
      'Comparing 70 with 50. It is larger, so go right.',
      'Comparing 70 with 70. They match.',
      'Found 70.',
    ]);
    for (const step of insertBST(tree, 50)) expectSentence(describeBst(step, 50, 'insert'));
    for (const step of deleteBST(tree, 50)) expectSentence(describeBst(step, 50, 'delete'));
    for (const step of deleteBST(tree, 9)) expectSentence(describeBst(step, 9, 'delete'));
  });

  it('describes a heap repairing itself', () => {
    const heap = buildHeap([5, 9, 7], true);
    for (const step of insertHeap(heap, 1, true)) expectSentence(describeHeap(step, true));
    const taken = [...extractRootHeap(heap, true)].map((s) => describeHeap(s, true));
    taken.forEach(expectSentence);
    expect(taken[taken.length - 1]).toBe('Took 5. 7 is now at the top.');
    for (const step of extractRootHeap([], true)) expectSentence(describeHeap(step, true));
  });
});
