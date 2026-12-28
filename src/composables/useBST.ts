import { computed, ref, watch } from 'vue';
import {
  insertBST,
  deleteBST,
  searchBST,
  buildBST,
  preOrderTraversal,
} from '@/algorithms/datastructures/bst';
import type { BSTNode, BSTStep, StepGenerator } from '@/types';
import { createRng, randomSeed } from '@/utils/rng';
import { playbackOf, useOperationPlayer } from './useOperationPlayer';
import { useUrlState } from './useUrlState';
import { bstUrlParams, BST_DEFAULTS } from './urlParams/trees';

export type BSTOperation = 'insert' | 'search' | 'delete';

/**
 * useBST: a binary search tree you change one operation at a time.
 *
 * `useOperationPlayer` owns the playback. What is left here is what the three
 * operations are, and what a random tree or a shared one looks like.
 */
export function useBST() {
  /** The settled tree as a list of values, root first. This is what the URL carries. */
  const values = ref<number[]>([...BST_DEFAULTS.values]);
  const speed = ref(60);
  /** What the last operation was, and the value it was about. */
  const operation = ref<BSTOperation | null>(null);
  const operand = ref<number | null>(null);

  // Hydrate BEFORE the first tree is built, or a shared link shows the default.
  useUrlState(bstUrlParams({ values, speed }));

  const ops = useOperationPlayer<BSTNode | null, BSTStep>(buildBST(values.value), {
    speed,
    read: (step) => step.tree,
    comparing: (step) => step.phase === 'searching',
  });
  const { player, step } = ops;

  // `value` is raw user input, validated here rather than trusted, hence
  // `unknown` instead of `number`.
  function start(
    kind: BSTOperation,
    value: unknown,
    run: (tree: BSTNode | null, value: number) => StepGenerator<BSTStep>,
  ) {
    if (!ops.canEdit.value) return;
    if (typeof value !== 'number' || !Number.isFinite(value)) return;
    operation.value = kind;
    operand.value = value;
    ops.start((tree) => run(tree, value));
  }

  const insert = (value: unknown) => start('insert', value, insertBST);
  const search = (value: unknown) => start('search', value, searchBST);
  const remove = (value: unknown) => start('delete', value, deleteBST);

  /** Show `next` at once, with nothing highlighted and nothing to replay. */
  function install(next: BSTNode | null) {
    operation.value = null;
    operand.value = null;
    ops.install(next);
  }

  function clear() {
    if (ops.canEdit.value) install(null);
  }

  /** Replace the tree with one built from `count` distinct random values, without animating. */
  function seed(count: number) {
    if (!ops.canEdit.value) return;
    const target = Math.min(Math.max(0, Math.floor(count)), 200);
    const picked = new Set<number>();
    // A fresh seed per call, so pressing the button again gives a different tree.
    const rng = createRng(randomSeed());
    // Range is wide relative to `target` so distinct-value collisions stay
    // rare; the attempt cap guards against a pathologically unlucky RNG run.
    for (let attempts = 0; picked.size < target && attempts < target * 50 + 100; attempts++) {
      picked.add(rng.int(1, 999));
    }
    install(buildBST([...picked]));
  }

  // Only a settled tree is worth a link. Mid-operation snapshots would rewrite
  // the address bar on every step.
  watch(ops.settled, (tree) => {
    values.value = preOrderTraversal(tree);
  });

  return {
    tree: ops.shown,
    speed,
    stats: ops.stats,
    /** The *id* of the node under the cursor, not its value. */
    visiting: computed(() => step.value?.visiting ?? null),
    phase: computed(() => step.value?.phase ?? null),
    operation,
    operand,
    step,
    canEdit: ops.canEdit,
    hasOperation: ops.hasOperation,
    insert,
    search,
    remove,
    clear,
    seed,
    ...playbackOf(player),
  };
}
