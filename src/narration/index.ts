import type {
  BSTNode,
  BSTStep,
  ConcurrencyStep,
  Coord,
  DpStep,
  GraphStep,
  HeapStep,
  NodeId,
  PathStep,
  SearchStep,
  SortStep,
} from '@/types';
import type { SortAlgoKey } from '@/algorithms';
import type { SearchAlgoKey } from '@/algorithms/search';
import type { PathAlgoKey } from '@/algorithms/pathfinding';
import type { GraphAlgoKey } from '@/algorithms/graph';

/**
 * One sentence per step, from the step's own snapshot.
 *
 * These are what the line under the playback bar shows, and what a screen reader
 * says when someone steps through a run, so each one has to make sense without
 * the picture. They are pure functions of a snapshot for the same reason
 * `applyStep` is: a sentence that depended on the steps before it would be wrong
 * the moment someone stepped backwards.
 *
 * Dynamic programming, union-find, spanning trees and hashing already carry an
 * `explain` string on their snapshots, written where the arithmetic happens, so
 * their views show that instead of describing the step a second time here.
 */

const plural = (n: number, one: string, many = `${one}s`) =>
  `${n.toLocaleString()} ${n === 1 ? one : many}`;

const list = (items: readonly (string | number)[], max = 6) =>
  items.length > max
    ? `${items.slice(0, max).join(', ')} and ${items.length - max} more`
    : items.join(', ');

// ---- sorting ----------------------------------------------------------------

/**
 * These overwrite positions instead of exchanging two values, so "swap" would be
 * the wrong word for them. `swaps` counts their writes.
 */
const WRITES: ReadonlySet<SortAlgoKey> = new Set(['merge', 'counting', 'radix']);

/** `algo` is null for a sandbox run, whose author decides what the counters mean. */
export function describeSort(step: SortStep, algo: SortAlgoKey | null): string {
  const { array, comparing, swapping, comparisons, swaps } = step;
  const at = (i: number) => array[i];

  if (step.done) {
    const moves = algo && WRITES.has(algo) ? plural(swaps, 'write') : plural(swaps, 'swap');
    return comparisons > 0
      ? `Finished after ${plural(comparisons, 'comparison')} and ${moves}.`
      : `Finished after ${moves}, without comparing any two values.`;
  }
  if (swapping.length === 2) {
    const [i, j] = swapping;
    return `Swapped ${at(j)} and ${at(i)}, at positions ${i} and ${j}.`;
  }
  if (swapping.length > 0) {
    const [i] = swapping;
    return swapping.length === 1
      ? `Wrote ${at(i)} into position ${i}.`
      : `Moved the values at positions ${list(swapping)}.`;
  }
  if (comparing.length === 2) {
    const [i, j] = comparing;
    const [a, b] = [at(i), at(j)];
    const verdict = a === b ? 'They are equal' : `${Math.max(a, b)} is larger`;
    return `Comparing ${a} and ${b}, at positions ${i} and ${j}. ${verdict}.`;
  }
  if (comparing.length === 1) return `Reading ${at(comparing[0])} at position ${comparing[0]}.`;
  if (comparing.length > 2) return `Comparing the values at positions ${list(comparing)}.`;
  return 'Working through the array.';
}

// ---- searching --------------------------------------------------------------

export function describeSearch(step: SearchStep, algo: SearchAlgoKey): string {
  const { array, target, checking, foundIndex, comparisons } = step;
  const checks = plural(comparisons, 'check');
  if (step.done || checking === null) {
    return foundIndex === null
      ? `${target} is not in the array. That took ${checks}.`
      : `Found ${target} at position ${foundIndex}, after ${checks}.`;
  }
  const value = array[checking];
  const checked = `Checking position ${checking}, which holds ${value}.`;
  if (value === target) return `${checked} That is the one.`;
  // Linear search learns nothing about direction, and its array need not be sorted.
  if (algo === 'linear') return `${checked} Not ${target}.`;
  return value < target
    ? `${checked} Too small, so ${target} can only be further right.`
    : `${checked} Too large, so ${target} can only be further left.`;
}

// ---- pathfinding ------------------------------------------------------------

/** Counted from 1, the way the grid's own cell labels are. */
const cell = ({ row, col }: Coord) => `row ${row + 1}, column ${col + 1}`;

export function describePath(step: PathStep, algo: PathAlgoKey): string {
  const { current, frontier, visited, path } = step;
  if (step.done || !current) {
    if (path.length === 0) return 'There is no way through. Every route is blocked.';
    // The path lists the cells, start included, so it has one fewer move.
    return `Found a path of ${plural(path.length - 1, 'step')}, after visiting ${plural(visited.length, 'cell')}.`;
  }
  if (algo === 'floydWarshall') {
    // The first frontier entry is the pivot cell itself.
    const improved = frontier.length - 1;
    return `Trying routes through ${cell(current)}. ${improved === 0 ? 'None got shorter' : `${plural(improved, 'distance')} got shorter`}.`;
  }
  if (algo === 'bellmanFord') {
    return `Found a shorter way to ${cell(current)}. That is ${plural(frontier.length, 'improvement')} in this pass.`;
  }
  return `Visiting ${cell(current)}. ${plural(visited.length, 'cell')} visited, ${frontier.length.toLocaleString()} waiting.`;
}

// ---- graphs -----------------------------------------------------------------

export function describeGraph(
  step: GraphStep,
  algo: GraphAlgoKey,
  label: (id: NodeId) => string,
): string {
  const { current, visited, frontier } = step;
  if (step.done) {
    // The two checks report through `current`: a node means they found what
    // they were looking for. See the note in cycleDetection.ts.
    if (algo === 'cycle-detection') {
      return current === null
        ? 'No cycle. There is only one way to reach every node.'
        : `Found a cycle. There is a second way to reach ${label(current)}.`;
    }
    if (algo === 'bipartite-check') {
      return current === null
        ? 'Bipartite. The nodes split into two groups, and every link joins one to the other.'
        : `Not bipartite. ${label(current)} is linked to a node in its own group.`;
    }
    return `Finished. Visited ${plural(visited.length, 'node')} in the order ${list(visited.map(label), 20)}.`;
  }
  if (current === null) return 'Getting ready.';
  const waiting = [...new Set(frontier)].filter((id) => !visited.includes(id));
  return waiting.length === 0
    ? `Visiting ${label(current)}. Nothing else is waiting.`
    : `Visiting ${label(current)}. Waiting: ${list(waiting.map(label))}.`;
}

// ---- binary search tree ------------------------------------------------------

function findById(node: BSTNode | null, id: number | null): BSTNode | null {
  if (!node || id === null) return null;
  if (node.id === id) return node;
  return findById(node.left, id) ?? findById(node.right, id);
}

export function describeBst(
  step: BSTStep,
  operand: number,
  operation: 'insert' | 'search' | 'delete',
): string {
  switch (step.phase) {
    case 'found':
      return `Found ${operand}.`;
    case 'inserted':
      return `Inserted ${operand}.`;
    case 'deleted':
      return `Deleted ${operand}.`;
    case 'not-found':
      return `${operand} is not in the tree.`;
    case 'removing':
      return `Found ${operand}. Taking it out and joining up what is left.`;
    case 'searching': {
      const node = findById(step.tree, step.visiting);
      if (!node) return `Looking for ${operand}.`;
      if (operand === node.value) {
        return operation === 'insert'
          ? `${operand} is already here. An equal value goes to the right.`
          : `Comparing ${operand} with ${node.value}. They match.`;
      }
      return operand < node.value
        ? `Comparing ${operand} with ${node.value}. It is smaller, so go left.`
        : `Comparing ${operand} with ${node.value}. It is larger, so go right.`;
    }
  }
}

// ---- heap -------------------------------------------------------------------

export function describeHeap(step: HeapStep, isMinHeap: boolean): string {
  const { heap, comparing, swapping } = step;
  if (step.done) {
    if (step.extracted === null) return 'The heap is empty, so there is nothing to take.';
    if (step.extracted !== undefined) {
      return heap.length === 0
        ? `Took ${step.extracted}. The heap is now empty.`
        : `Took ${step.extracted}. ${heap[0]} is now at the top.`;
    }
    return `Done. ${heap[0]} is at the top, the ${isMinHeap ? 'smallest' : 'largest'} value.`;
  }
  if (swapping.length === 2) {
    const [i, j] = swapping;
    return `Swapped ${heap[j]} and ${heap[i]}, at positions ${i} and ${j}.`;
  }
  if (comparing.length >= 2) {
    return `Comparing ${comparing.map((i) => heap[i]).join(' and ')}. The ${isMinHeap ? 'smaller' : 'larger'} one belongs higher up.`;
  }
  return 'Updating the heap.';
}

// ---- dynamic programming ----------------------------------------------------

export function describeDp(step: DpStep): string {
  if (step.done) return step.result ? `Finished. ${step.result}` : 'Finished.';
  if (step.explain) return step.explain;
  const last = step.path[step.path.length - 1];
  if (last) return `Tracing the answer back through row ${last.row}, column ${last.col}.`;
  return 'Setting up the table.';
}

// ---- concurrency ------------------------------------------------------------

export function describeConcurrency(step: ConcurrencyStep): string {
  if (!step.lastAction) return 'Nothing has run yet.';
  const { threadId, instruction } = step.lastAction;
  const ran = `Thread T${threadId} ran "${instruction}".`;
  if (step.violated) return `${ran} The rule is now broken.`;
  return step.done ? `${ran} Both threads finished and the rule held.` : ran;
}
