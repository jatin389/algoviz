import{a as q,v as ee,D as $e,b as we,M as De,f as ce,i as Se,c as ve}from"./index-BaSLPU0D.js";import{N as ge,c as Ce,u as Ie}from"./useAudioCues-Dvm6hdke.js";import{a as je,e as Te,b as Oe,d as Ae,h as ae,i as z,f as Ee,u as _e,r as ue,g as Le,_ as ie,p as K,t as Be}from"./tones-pSeRja-J.js";import{k as G,j as ke,c as h,l as ye,d as Y,o as k,a as R,w as B,e as b,f as C,h as $,b as I,F as H,t as j,i as c,g as V,r as W,p as se,q as Me}from"./index-C4Qjs5Ug.js";import{_ as oe,b as He,c as qe}from"./AvStatCell.vue_vue_type_script_setup_true_lang-e3TaRTND.js";import{b as Fe}from"./index-BL_Jhdyg.js";import{_ as Ne}from"./AvAlgorithmSelector.vue_vue_type_script_setup_true_lang-oLQxuVB9.js";import{_ as Re,a as Ue}from"./AvStatGrid.vue_vue_type_script_setup_true_lang-B66L_oGD.js";import{_ as Pe}from"./CodePanel.vue_vue_type_script_setup_true_lang-D8vXmjJq.js";import{_ as Ge}from"./AvExplainer.vue_vue_type_script_setup_true_lang-BNociApz.js";import{_ as Ve}from"./AvButton.vue_vue_type_script_setup_true_lang-D9pmJFiM.js";import{_ as P}from"./AvTextField.vue_vue_type_script_setup_true_lang-e-bLCKUy.js";import{_ as ze}from"./AvStatusPill.vue_vue_type_script_setup_true_lang-DVoVYlou.js";import{_ as Ke}from"./AvLegend.vue_vue_type_script_setup_true_lang-CU0v-mFi.js";const N=t=>t.cursor!==null?["compare"]:t.path.length>0?["hit"]:ge,Z={fib:N,"coin-change":N,lis:N,knapsack:N,"subset-sum":N,lcs:N,"edit-distance":N,"matrix-chain":N},We={fib:["dp[0] = 0; dp[1] = 1","for k = 2 to n:  dp[k] = dp[k - 1] + dp[k - 2]","traceback: every dp[k] fed the two cells after it","done — fib(n) = dp[n]"],"coin-change":["dp[0] = 0   // zero coins make zero","for a = 1 to amount","  dp[a] = 1 + min(dp[a - c]) over coins c <= a","traceback: subtract the winning coin, repeat","done — dp[amount] is the fewest coins"],lis:["dp[i] = 1   // a[i] on its own is a subsequence","for i = 0 to n - 1","  dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]","traceback: from argmax dp, hop to the predecessor that won","done — the answer is max(dp), not dp[n - 1]"],knapsack:["dp[0][c] = 0 for every c   // no items, no value","for i = 1 to n","  for c = 0 to capacity","    skip = dp[i-1][c];  take = v_i + dp[i-1][c - w_i] if w_i <= c","    dp[i][c] = max(skip, take)","traceback: dp[i][c] != dp[i-1][c] means item i was taken","done — dp[n][capacity] is the best value"],"subset-sum":["dp[0][0] = 1; dp[0][t] = 0 for t > 0","for i = 1 to n","  for t = 0 to target","    skip = dp[i-1][t];  take = dp[i-1][t - w_i] if w_i <= t","    dp[i][t] = skip OR take","traceback: follow whichever branch held 1","done — dp[n][target] = 1 means the target is reachable"],lcs:["dp[i][0] = dp[0][j] = 0","for i = 1 to m, for j = 1 to n","  if a[i-1] == b[j-1]:  dp[i][j] = 1 + dp[i-1][j-1]","  else:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])","traceback: on a match take the character and step diagonally","done — dp[m][n] is the LCS length"],"edit-distance":["dp[i][0] = i   // delete everything","dp[0][j] = j   // insert everything","  if a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]","  else:  dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])","traceback: read the edit script off the winning branches","done — dp[m][n] is the edit distance"],"matrix-chain":["dp[i][i] = 0   // one matrix needs no multiplication","for len = 2 to n:  for each i, with j = i + len - 1","  dp[i][j] = min over k in [i, j) of","             dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]","traceback: descend into the winning split on both sides","done — dp[0][n-1] is the fewest scalar multiplications"]},Xe=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ScalarInput } from './types';
import { baseCase, board, cell1, dep, done, formula, snap, walk, write } from './_utils';
import { naiveFibCalls } from './naiveCount';

/**
 * Fibonacci — the smallest honest example of the whole idea.
 *
 * The table is one row, \`dp[k] = fib(k)\`, filled left to right. There is no
 * choice to make at any cell, which is exactly why it goes first: every other
 * algorithm here adds a decision on top of the same machinery, and having seen
 * the machinery without one makes the decision visible when it appears.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0] = 0; dp[1] = 1
 *   1  for k = 2 to n: dp[k] = dp[k - 1] + dp[k - 2]
 *   2  traceback: every dp[k] fed dp[k + 1] and dp[k + 2]
 *   3  done
 */

/**
 * Both branches are always taken — this is a sum, not a choice — so \`score\`
 * carries each addend's contribution and no caller ever runs \`best\` over them.
 * \`DpStep.chosen\` is correspondingly null for every Fibonacci step, which is
 * the honest answer to "which branch was selected": none, both were.
 */
function branchesOf(col: number, table: DpTableData): DpBranch[] {
  if (col < 2) return [];
  const a = dep(table, 0, col - 1, 'f(k-1)');
  const b = dep(table, 0, col - 2, 'f(k-2)');
  return [
    { deps: [a], score: a.value ?? 0, text: \`\${cell1(col - 1)}=\${a.value ?? 0}\` },
    { deps: [b], score: b.value ?? 0, text: \`\${cell1(col - 2)}=\${b.value ?? 0}\` },
  ];
}

export function depsOf(
  _input: ScalarInput,
  _row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(col, table).flatMap((b) => b.deps);
}

export function* fib(input: ScalarInput): StepGenerator<DpStep> {
  const n = input.n;
  const b = board(1, n + 1);

  for (let k = 0; k <= n; k++) {
    if (k < 2) {
      write(b, 0, k, k);
      const cur = { row: 0, col: k };
      const why = baseCase(cell1(k), k, 'base case');
      yield snap(b, cur, [], null, why, 0);
      continue;
    }

    const branches = branchesOf(k, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const value = branches[0].score + branches[1].score;
    write(b, 0, k, value);
    const cur = { row: 0, col: k };
    const why = formula(cell1(k), branches.map((x) => x.text).join(' + '), value);
    yield snap(b, cur, deps, null, why, 1);
  }

  // Fibonacci's "traceback" is degenerate and deliberately still shown: because
  // every cell feeds the two after it, the set of cells that contributed to
  // dp[n] is the entire row. Walking it right-to-left is what makes that fact
  // visible rather than merely true — the other seven algorithms light up a
  // thin path through a large table, and seeing this one light up everything
  // is the contrast that explains why memoization pays here at all.
  for (let k = n; k >= 0; k--) {
    walk(b, { row: 0, col: k });
    const why = \`\${cell1(k)} = \${b.table[0][k]} contributed to every later cell\`;
    yield snap(b, null, [], null, why, 2);
  }

  const answer = b.table[0][n] ?? 0;
  const result = \`fib(\${n}) = \${answer}\`;
  yield done(b, result, \`\${cell1(n)} = \${answer}\`, 3);
}

export const spec = {
  kind: 'scalar' as const,
  defaults: { kind: 'scalar' as const, n: 12 },
  recurrence: 'dp[k] = dp[k-1] + dp[k-2]',

  axes: (input: ScalarInput) => ({
    rowHeaders: ['fib(k)'],
    colHeaders: Array.from({ length: input.n + 1 }, (_, k) => String(k)),
    rowTitle: '',
    colTitle: 'k',
  }),

  dims: (input: ScalarInput) => ({ rows: 1, cols: input.n + 1, fillable: input.n + 1 }),

  // 40 rather than the 899 the cell budget would allow: fib(79) is the first
  // value past Number.MAX_SAFE_INTEGER, so a larger table would start showing
  // rounded results in a visualizer whose entire claim is that the cells are
  // the exact answers. 40 also keeps the naive call count (331,160,281) large
  // enough to make the point and small enough to print in full.
  validate: (input: ScalarInput) =>
    Number.isInteger(input.n) && input.n >= 0 && input.n <= 40
      ? null
      : 'n must be a whole number from 0 to 40.',

  depsOf,
  generator: fib,
  naiveCalls: (input: ScalarInput) => naiveFibCalls(input.n),
};
`,Ye=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { CoinsInput, DpBranch, DpTableData } from './types';
import { UNREACHABLE } from './types';
import {
  baseCase,
  best,
  board,
  cell1,
  cellOf,
  dep,
  done,
  fmt,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveCoinCalls } from './naiveCount';

/**
 * Coin Change (fewest coins) — one row, \`dp[a]\` = the fewest coins that make
 * amount \`a\`, filled left to right.
 *
 * This is the first algorithm in the set with a real decision at every cell,
 * and the first where a cell can legitimately have no answer at all: with coins
 * {4, 6} no combination makes 5. Unreachable amounts hold \`Infinity\` rather
 * than a sentinel like -1, so \`1 + min(...)\` keeps working unmodified and the
 * table renders them as \`∞\` — see UNREACHABLE in \`types.ts\`.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0] = 0
 *   1  for a = 1 to amount
 *   2    dp[a] = 1 + min over coins c <= a of dp[a - c]
 *   3  traceback: subtract the winning coin and repeat
 *   4  done
 */

/**
 * One branch per usable coin. \`score\` is \`1 + dp[a-c]\` — the cost of taking
 * that coin — while the dep's own \`value\` stays \`dp[a-c]\`, per DpDep's
 * contract that it carries the dependency's contents rather than the branch's
 * result. Ordered by the coin list, so ties go to the earliest coin.
 */
function branchesOf(input: CoinsInput, col: number, table: DpTableData): DpBranch[] {
  if (col === 0) return [];

  const branches: DpBranch[] = [];
  for (const coin of input.coins) {
    if (coin > col) continue;
    const d = dep(table, 0, col - coin, \`coin \${coin}\`);
    const below = d.value ?? UNREACHABLE;
    const score = below === UNREACHABLE ? UNREACHABLE : below + 1;
    branches.push({ deps: [d], score, text: \`1+\${cell1(col - coin)}=\${fmt(score)}\` });
  }
  return branches;
}

export function depsOf(input: CoinsInput, _row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, col, table).flatMap((b) => b.deps);
}

export function* coinChange(input: CoinsInput): StepGenerator<DpStep> {
  const { amount } = input;
  const b = board(1, amount + 1);

  write(b, 0, 0, 0);
  yield snap(b, { row: 0, col: 0 }, [], null, baseCase(cell1(0), 0, 'zero coins make 0'), 0);

  for (let a = 1; a <= amount; a++) {
    const branches = branchesOf(input, a, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const winner = best(branches, 'min');
    const value = winner === null ? UNREACHABLE : winner.score;
    write(b, 0, a, value);

    const cur = { row: 0, col: a };
    // A winner whose score is still Infinity means every coin led somewhere
    // unreachable, so there *is* no chosen branch — null rather than pointing
    // at an arbitrary dead end, which would draw a confident arrow at a lie.
    const picked = winner !== null && value !== UNREACHABLE ? cellOf(winner.deps[0]) : null;
    const why =
      branches.length === 0
        ? baseCase(cell1(a), value, 'no coin is small enough')
        : formula(cell1(a), opCall('min', branches), value);
    yield snap(b, cur, deps, picked, why, 2);
  }

  // Traceback. Re-derives the winning coin at each hop with the same
  // \`branchesOf\` + \`best\` the fill used, rather than reading a side table of
  // choices recorded during the fill: two sources for one decision is two
  // things to keep in agreement, and \`best\`'s documented first-wins tie-break
  // is what makes the re-derivation give the identical answer.
  const used: number[] = [];
  let at = amount;
  const reachable = b.table[0][amount] !== UNREACHABLE;

  if (reachable) {
    walk(b, { row: 0, col: at });
    const start = \`start at \${cell1(at)} = \${fmt(b.table[0][at])}\`;
    yield snap(b, null, [], null, start, 3);

    while (at > 0) {
      const winner = best(branchesOf(input, at, b.table), 'min');
      if (winner === null) break;
      const next = winner.deps[0].col;
      const coin = at - next;
      used.push(coin);
      at = next;
      walk(b, { row: 0, col: at });
      const why = \`take coin \${coin} — \${cell1(at + coin)} came from \${cell1(at)}\`;
      yield snap(b, null, [], null, why, 3);
    }
  }

  const total = b.table[0][amount];
  const result = reachable
    ? \`\${used.join(' + ')} = \${amount}  (\${used.length} coin\${used.length === 1 ? '' : 's'})\`
    : \`no combination of {\${input.coins.join(', ')}} makes \${amount}\`;
  yield done(b, result, \`\${cell1(amount)} = \${fmt(total)}\`, 4);
}

export const spec = {
  kind: 'coins' as const,
  defaults: { kind: 'coins' as const, coins: [1, 3, 4], amount: 11 },
  recurrence: 'dp[a] = 1 + min(dp[a - c]) over coins c <= a',

  axes: (input: CoinsInput) => ({
    rowHeaders: ['min coins'],
    colHeaders: Array.from({ length: input.amount + 1 }, (_, a) => String(a)),
    rowTitle: '',
    colTitle: 'amount',
  }),

  dims: (input: CoinsInput) => ({ rows: 1, cols: input.amount + 1, fillable: input.amount + 1 }),

  validate: (input: CoinsInput) => {
    if (input.coins.length === 0) return 'Enter at least one coin.';
    if (input.coins.some((c) => !Number.isInteger(c) || c < 1)) {
      return 'Coin values must be whole numbers of at least 1.';
    }
    // Duplicates are not wrong — the recurrence handles them — but they add a
    // second identical branch to every cell, so the arrows double up and the
    // explain string repeats itself. Rejecting is kinder than rendering that.
    if (new Set(input.coins).size !== input.coins.length) return 'Coin values must be distinct.';
    if (!Number.isInteger(input.amount) || input.amount < 0) return 'Amount must be 0 or more.';
    return null;
  },

  depsOf,
  generator: coinChange,
  naiveCalls: (input: CoinsInput) => naiveCoinCalls(input.coins, input.amount),
};
`,Je=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, SequenceInput } from './types';
import {
  baseCase,
  best,
  board,
  cell1,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveLisCalls } from './naiveCount';

/**
 * Longest Increasing Subsequence — one row, \`dp[i]\` = the length of the longest
 * increasing subsequence *ending at* i.
 *
 * "Ending at i" rather than "within a[0..i]" is the whole trick, and it is worth
 * spelling out because the other formulation looks more natural and does not
 * work: knowing the best answer over a prefix tells you nothing about whether
 * the next element can extend it, whereas knowing the best answer *ending at*
 * each earlier index does. That is also why the answer is \`max(dp)\` rather than
 * \`dp[n-1]\`, and why this is the one algorithm here whose traceback has to
 * search for its own starting cell.
 *
 * The O(n log n) patience-sorting variant is deliberately not what is shown:
 * it is faster and it is not a table, and this category is about tables.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i] = 1 for every i
 *   1  for i = 0 to n - 1
 *   2    dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]
 *   3  traceback: from argmax dp, hop to the predecessor that won
 *   4  done
 */

function branchesOf(input: SequenceInput, col: number, table: DpTableData): DpBranch[] {
  const values = input.values;
  const branches: DpBranch[] = [];
  for (let j = 0; j < col; j++) {
    if (values[j] >= values[col]) continue;
    const d = dep(table, 0, j, \`a[\${j}]=\${values[j]}\`);
    branches.push({ deps: [d], score: (d.value ?? 0) + 1, text: \`\${cell1(j)}=\${d.value ?? 0}\` });
  }
  return branches;
}

export function depsOf(
  input: SequenceInput,
  _row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, col, table).flatMap((b) => b.deps);
}

export function* lis(input: SequenceInput): StepGenerator<DpStep> {
  const values = input.values;
  const n = values.length;
  const b = board(1, n);

  for (let i = 0; i < n; i++) {
    const branches = branchesOf(input, i, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const winner = best(branches, 'max');
    const value = winner === null ? 1 : winner.score;
    write(b, 0, i, value);

    const cur = { row: 0, col: i };
    // Two yields rather than one with a conditional tag: \`sourceMap.ts\` reads
    // the tag off the source text with a regex that demands a literal integer
    // as the last argument, so \`winner === null ? 0 : 2\` would parse as an
    // untagged yield and silently drop this line out of the Source view.
    if (winner === null) {
      const why = baseCase(cell1(i), 1, \`nothing to the left is smaller than \${values[i]}\`);
      yield snap(b, cur, deps, null, why, 0);
    } else {
      const body = \`1 + \${opCall('max', branches)}\`;
      const why = formula(cell1(i), body, value);
      yield snap(b, cur, deps, cellOf(winner.deps[0]), why, 2);
    }
  }

  // The answer lives at whichever index holds the largest dp value, not at the
  // last one — see the header. First-wins on ties, matching \`best\`, so the
  // reconstructed subsequence is the earliest-ending longest one.
  let endAt = -1;
  for (let i = 0; i < n; i++) {
    if (endAt === -1 || (b.table[0][i] ?? 0) > (b.table[0][endAt] ?? 0)) endAt = i;
  }

  const picked: number[] = [];
  let at = endAt;
  while (at >= 0) {
    picked.push(at);
    walk(b, { row: 0, col: at });
    const why = \`a[\${at}]=\${values[at]} is in the subsequence (\${cell1(at)}=\${b.table[0][at]})\`;
    yield snap(b, null, [], null, why, 3);

    const winner = best(branchesOf(input, at, b.table), 'max');
    at = winner === null ? -1 : winner.deps[0].col;
  }

  picked.reverse();
  const length = endAt === -1 ? 0 : (b.table[0][endAt] ?? 0);
  const seq = picked.map((i) => values[i]).join(', ');
  const result = endAt === -1 ? 'the sequence is empty' : \`[\${seq}]  (length \${length})\`;
  yield done(b, result, \`longest increasing subsequence has length \${length}\`, 4);
}

export const spec = {
  kind: 'sequence' as const,
  defaults: { kind: 'sequence' as const, values: [3, 10, 2, 1, 20, 4, 6, 21, 5] },
  recurrence: 'dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]',

  axes: (input: SequenceInput) => ({
    rowHeaders: ['LIS ending here'],
    colHeaders: input.values.map(String),
    rowTitle: '',
    colTitle: 'a[i]',
  }),

  dims: (input: SequenceInput) => ({
    rows: 1,
    cols: input.values.length,
    fillable: input.values.length,
  }),

  validate: (input: SequenceInput) => {
    if (input.values.length === 0) return 'Enter at least one number.';
    // Quadratic in n *per cell* for the naive counter and for \`branchesOf\`, and
    // a one-row table wider than this stops fitting any sane scroll. The cell
    // budget alone would allow 900, which would make \`naiveLisCalls\` do 405k
    // additions every time the input panel re-validates a keystroke.
    if (input.values.length > 40) return 'Enter at most 40 numbers.';
    return null;
  },

  depsOf,
  generator: lis,
  naiveCalls: (input: SequenceInput) => naiveLisCalls(input.values),
};
`,Qe=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ItemsInput } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveItemCalls } from './naiveCount';

/**
 * 0/1 Knapsack — \`dp[i][c]\` = the best value obtainable from the first \`i\`
 * items within capacity \`c\`. Row 0 is the empty knapsack, so it is all zeros.
 *
 * The canonical two-branch recurrence, and the reason this is the example most
 * DP courses reach for: every cell is one genuine either/or, and the traceback
 * reads the decision straight back out of the table without needing anything
 * recorded alongside it — \`dp[i][c] != dp[i-1][c]\` means item i was taken.
 *
 * "0/1" is the constraint that each item is available once; the unbounded
 * variant (each item reusable) is a one-character change to the recurrence
 * (\`dp[i]\` instead of \`dp[i-1]\` on the take branch) and is deliberately not
 * offered here — coin change already *is* the unbounded case, so shipping both
 * would show the same recurrence twice under two names.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0][c] = 0 for every c
 *   4  dp[i][c] = max(skip, take)
 *   5  traceback
 *   6  done
 */

/**
 * Skip is listed first, and \`best\`'s first-wins tie-break makes that load
 * bearing: when taking an item gains nothing, the traceback below reads a
 * value equal to \`dp[i-1][c]\` as "skipped", so the fill must have drawn its
 * chosen-arrow at the skip branch too or the arrows and the reconstruction
 * would disagree on exactly the ties.
 */
function branchesOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row === 0) return [];

  const item = input.items[row - 1];
  const skip = dep(table, row - 1, col, 'skip');
  const branches: DpBranch[] = [
    { deps: [skip], score: skip.value ?? 0, text: \`\${cell2(row - 1, col)}=\${skip.value ?? 0}\` },
  ];

  if (item.weight <= col) {
    const take = dep(table, row - 1, col - item.weight, 'take');
    const score = (take.value ?? 0) + item.value;
    const cellText = cell2(row - 1, col - item.weight);
    branches.push({ deps: [take], score, text: \`\${item.value}+\${cellText}=\${score}\` });
  }
  return branches;
}

export function depsOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* knapsack(input: ItemsInput): StepGenerator<DpStep> {
  const { items, capacity } = input;
  const rows = items.length + 1;
  const b = board(rows, capacity + 1);

  for (let c = 0; c <= capacity; c++) {
    write(b, 0, c, 0);
    const cur = { row: 0, col: c };
    const why = baseCase(cell2(0, c), 0, 'no items to choose from');
    yield snap(b, cur, [], null, why, 0);
  }

  for (let i = 1; i < rows; i++) {
    for (let c = 0; c <= capacity; c++) {
      const branches = branchesOf(input, i, c, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, c, value);

      const cur = { row: i, col: c };
      const picked = winner === null ? null : cellOf(winner.deps[0]);
      const why = formula(cell2(i, c), opCall('max', branches), value);
      yield snap(b, cur, deps, picked, why, 4);
    }
  }

  // Traceback. Re-derives each decision from the table with the same
  // \`branchesOf\` + \`best\` the fill used — see coinChange.ts for why a side
  // table of recorded choices was rejected.
  const taken: number[] = [];
  let row = rows - 1;
  let col = capacity;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 5);

  while (row > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'max');
    if (winner === null) break;
    const next = winner.deps[0];
    const took = next.label === 'take';
    if (took) taken.push(row);
    const item = items[row - 1];
    const why = took
      ? \`take item #\${row} (w=\${item.weight}, v=\${item.value}) — drop to \${cell2(next.row, next.col)}\`
      : \`skip item #\${row} — \${cell2(row, col)} equals \${cell2(next.row, next.col)}\`;
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, why, 5);
  }

  taken.reverse();
  const weight = taken.reduce((sum, i) => sum + items[i - 1].weight, 0);
  const value = b.table[rows - 1][capacity] ?? 0;
  const names = taken.map((i) => \`#\${i}\`).join(', ');
  const result = taken.length
    ? \`take {\${names}} — weight \${weight}/\${capacity}, value \${value}\`
    : \`take nothing — no item fits in \${capacity}\`;
  yield done(b, result, \`\${cell2(rows - 1, capacity)} = \${value}\`, 6);
}

export const spec = {
  kind: 'items' as const,
  defaults: {
    kind: 'items' as const,
    items: [
      { weight: 2, value: 3 },
      { weight: 3, value: 4 },
      { weight: 4, value: 5 },
      { weight: 5, value: 8 },
    ],
    capacity: 9,
  },
  recurrence: 'dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])',

  axes: (input: ItemsInput) => ({
    rowHeaders: ['—', ...input.items.map((it, i) => \`#\${i + 1} w\${it.weight} v\${it.value}\`)],
    colHeaders: Array.from({ length: input.capacity + 1 }, (_, c) => String(c)),
    rowTitle: 'items',
    colTitle: 'capacity',
  }),

  dims: (input: ItemsInput) => {
    const rows = input.items.length + 1;
    const cols = input.capacity + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: (input: ItemsInput) => validateItems(input, 'capacity'),

  depsOf,
  generator: knapsack,
  naiveCalls: (input: ItemsInput) =>
    naiveItemCalls(
      input.items.map((it) => it.weight),
      input.capacity,
    ),
};

/**
 * Shared with subset-sum, which uses the same editor and the same table shape
 * and differs only in what the second axis is called. Exported from here rather
 * than from \`_utils.ts\` because it is knowledge about the \`items\` input kind,
 * not about DP snapshots.
 */
export function validateItems(input: ItemsInput, capacityWord: string): string | null {
  if (input.items.length === 0) return 'Enter at least one item.';
  if (input.items.some((it) => !Number.isInteger(it.weight) || it.weight < 1)) {
    return 'Item weights must be whole numbers of at least 1.';
  }
  if (input.items.some((it) => !Number.isInteger(it.value) || it.value < 0)) {
    return 'Item values must be whole numbers of 0 or more.';
  }
  if (!Number.isInteger(input.capacity) || input.capacity < 0) {
    return \`The \${capacityWord} must be 0 or more.\`;
  }
  return null;
}
`,Ze=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ItemsInput } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  snap,
  walk,
  write,
} from './_utils';
import { validateItems } from './knapsack';
import { naiveItemCalls } from './naiveCount';

/**
 * Subset Sum — \`dp[i][t]\` = 1 if some subset of the first \`i\` items sums to
 * exactly \`t\`, 0 if none does.
 *
 * It shares knapsack's table shape, its editor and its naive-call recurrence,
 * and that is the point of shipping both: side by side they show that the
 * *structure* of a DP is not about what it computes. Swap \`max\` for \`or\` and
 * drop the values, and the identical table answers a decision problem instead
 * of an optimisation one.
 *
 * Booleans are stored as 1/0 rather than as a separate cell type because
 * \`DpStep.table\` is \`(number | null)[][]\` for every algorithm in the category,
 * and a boolean variant would have rippled into the renderer, the hover
 * overlay and the snapshot type for one algorithm's benefit. The row headers
 * and the recurrence text carry the "this is a yes/no" reading instead.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0][0] = 1; dp[0][t] = 0 for t > 0
 *   4  dp[i][t] = skip OR take
 *   5  traceback
 *   6  done
 */

/** Skip first, for the same tie-break reason knapsack lists it first. */
function branchesOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row === 0) return [];

  const item = input.items[row - 1];
  const skip = dep(table, row - 1, col, 'skip');
  const branches: DpBranch[] = [
    { deps: [skip], score: skip.value ?? 0, text: \`\${cell2(row - 1, col)}=\${skip.value ?? 0}\` },
  ];

  if (item.weight <= col) {
    const take = dep(table, row - 1, col - item.weight, 'take');
    const score = take.value ?? 0;
    branches.push({ deps: [take], score, text: \`\${cell2(row - 1, col - item.weight)}=\${score}\` });
  }
  return branches;
}

export function depsOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* subsetSum(input: ItemsInput): StepGenerator<DpStep> {
  const { items, capacity: target } = input;
  const rows = items.length + 1;
  const b = board(rows, target + 1);

  for (let t = 0; t <= target; t++) {
    const value = t === 0 ? 1 : 0;
    write(b, 0, t, value);
    const cur = { row: 0, col: t };
    const why = baseCase(cell2(0, t), value, t === 0 ? 'the empty set sums to 0' : 'no items yet');
    yield snap(b, cur, [], null, why, 0);
  }

  for (let i = 1; i < rows; i++) {
    for (let t = 0; t <= target; t++) {
      const branches = branchesOf(input, i, t, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, t, value);

      const cur = { row: i, col: t };
      // No arrow when the cell is 0: \`chosen\` means "the branch this cell's
      // value came from", and an unreachable cell did not come from anywhere.
      // Pointing at the first branch anyway would draw a confident arrow at a
      // dead end, which is the one thing the provenance arrows must never do.
      const picked = value === 1 && winner !== null ? cellOf(winner.deps[0]) : null;
      const body = branches.map((x) => x.text).join(' or ');
      const why = formula(cell2(i, t), body, value);
      yield snap(b, cur, deps, picked, why, 4);
    }
  }

  const reachable = b.table[rows - 1][target] === 1;
  const chosenItems: number[] = [];
  let row = rows - 1;
  let col = target;

  if (reachable) {
    walk(b, { row, col });
    yield snap(b, null, [], null, \`start at \${cell2(row, col)} = 1\`, 5);

    while (row > 0) {
      const winner = best(branchesOf(input, row, col, b.table), 'max');
      if (winner === null || winner.score !== 1) break;
      const next = winner.deps[0];
      const took = next.label === 'take';
      if (took) chosenItems.push(row);
      const item = items[row - 1];
      const why = took
        ? \`take item #\${row} (w=\${item.weight}) — drop to \${cell2(next.row, next.col)}\`
        : \`skip item #\${row} — \${cell2(next.row, next.col)} is already 1\`;
      row = next.row;
      col = next.col;
      walk(b, { row, col });
      yield snap(b, null, [], null, why, 5);
    }
  }

  chosenItems.reverse();
  const weights = chosenItems.map((i) => items[i - 1].weight);
  const result = reachable
    ? \`{\${weights.join(', ')}} sums to \${target}\`
    : \`no subset of {\${items.map((it) => it.weight).join(', ')}} sums to \${target}\`;
  yield done(b, result, \`\${cell2(rows - 1, target)} = \${reachable ? 1 : 0}\`, 6);
}

export const spec = {
  kind: 'items' as const,
  defaults: {
    kind: 'items' as const,
    items: [
      { weight: 3, value: 0 },
      { weight: 34, value: 0 },
      { weight: 4, value: 0 },
      { weight: 12, value: 0 },
      { weight: 5, value: 0 },
      { weight: 2, value: 0 },
    ],
    capacity: 9,
  },
  recurrence: 'dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]',

  axes: (input: ItemsInput) => ({
    rowHeaders: ['—', ...input.items.map((it, i) => \`#\${i + 1} w\${it.weight}\`)],
    colHeaders: Array.from({ length: input.capacity + 1 }, (_, t) => String(t)),
    rowTitle: 'items',
    colTitle: 'target',
  }),

  dims: (input: ItemsInput) => {
    const rows = input.items.length + 1;
    const cols = input.capacity + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: (input: ItemsInput) => validateItems(input, 'target'),

  depsOf,
  generator: subsetSum,
  naiveCalls: (input: ItemsInput) =>
    naiveItemCalls(
      input.items.map((it) => it.weight),
      input.capacity,
    ),
};
`,en=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, Strings2Input } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveLcsCalls } from './naiveCount';

/**
 * Longest Common Subsequence — \`dp[i][j]\` = the length of the LCS of the first
 * \`i\` characters of \`a\` and the first \`j\` of \`b\`.
 *
 * The first algorithm here whose cell has a *different shape* of recurrence
 * depending on the data: on a matching pair there is exactly one branch and no
 * decision at all, on a mismatch there are two and a choice. That is visible in
 * the arrows — a diagonal run of single arrows through the matches, forks
 * everywhere else — and it is why LCS and edit distance are worth having
 * side by side: same table, same traversal, and edit distance turns the match
 * case into a *third* branch rather than a shortcut.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][0] = dp[0][j] = 0
 *   2  match:    dp[i][j] = 1 + dp[i-1][j-1]
 *   3  mismatch: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
 *   4  traceback
 *   5  done
 */

/**
 * The "drop from a" branch is listed first so \`best\`'s first-wins tie-break
 * resolves an equal-length choice upwards, and the traceback re-deriving the
 * same choice lands on the same cell. Which way ties break changes *which*
 * longest common subsequence is reported when several exist, so it has to be
 * pinned somewhere; pinning it in the branch order pins it for both phases at
 * once.
 */
function branchesOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpBranch[] {
  if (row === 0 || col === 0) return [];

  if (input.a[row - 1] === input.b[col - 1]) {
    const diag = dep(table, row - 1, col - 1, 'match');
    const score = (diag.value ?? 0) + 1;
    return [{ deps: [diag], score, text: \`1+\${cell2(row - 1, col - 1)}=\${score}\` }];
  }

  const up = dep(table, row - 1, col, 'drop from a');
  const left = dep(table, row, col - 1, 'drop from b');
  return [
    { deps: [up], score: up.value ?? 0, text: \`\${cell2(row - 1, col)}=\${up.value ?? 0}\` },
    { deps: [left], score: left.value ?? 0, text: \`\${cell2(row, col - 1)}=\${left.value ?? 0}\` },
  ];
}

export function depsOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* lcs(input: Strings2Input): StepGenerator<DpStep> {
  const { a, b: bStr } = input;
  const rows = a.length + 1;
  const cols = bStr.length + 1;
  const b = board(rows, cols);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (i === 0 || j === 0) {
        write(b, i, j, 0);
        const cur = { row: i, col: j };
        const why = baseCase(cell2(i, j), 0, 'one side is empty');
        yield snap(b, cur, [], null, why, 0);
        continue;
      }

      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);
      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);

      // Separate yields per case: the two branches of the recurrence are
      // different pseudocode lines, and the tag has to be a literal integer
      // for \`sourceMap.ts\` to see it at all.
      if (a[i - 1] === bStr[j - 1]) {
        const why = formula(cell2(i, j), branches[0].text, value);
        yield snap(b, cur, deps, picked, why, 2);
      } else {
        const why = formula(cell2(i, j), opCall('max', branches), value);
        yield snap(b, cur, deps, picked, why, 3);
      }
    }
  }

  // Traceback: walk back from the bottom-right corner, collecting a character
  // every time the winning branch was a match.
  const chars: string[] = [];
  let row = rows - 1;
  let col = cols - 1;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 4);

  while (row > 0 && col > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'max');
    if (winner === null) break;
    const next = winner.deps[0];
    const matched = next.label === 'match';
    if (matched) chars.push(a[row - 1]);
    const why = matched
      ? \`'\${a[row - 1]}' matches — take it and step diagonally to \${cell2(next.row, next.col)}\`
      : \`\${next.label} — \${cell2(row, col)} inherits \${cell2(next.row, next.col)}\`;
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, why, 4);
  }

  chars.reverse();
  const length = b.table[rows - 1][cols - 1] ?? 0;
  const text = chars.join('');
  const result = length === 0 ? 'no common subsequence' : \`"\${text}"  (length \${length})\`;
  yield done(b, result, \`\${cell2(rows - 1, cols - 1)} = \${length}\`, 5);
}

/**
 * Shared with edit distance, which takes the same two strings and the same
 * table shape. The 28-character ceiling is per string: the shared cell budget
 * would allow a 1x899 pair, but a table that long in one dimension is
 * unreadable, and 29x29 = 841 is the largest square that fits under it.
 */
export function validateStrings2(input: Strings2Input): string | null {
  if (input.a.length === 0 || input.b.length === 0)
    return 'Both strings need at least one character.';
  if (input.a.length > 28 || input.b.length > 28)
    return 'Each string may be at most 28 characters.';
  if (/\\s/.test(input.a) || /\\s/.test(input.b)) return 'Whitespace is not allowed.';
  return null;
}

export const spec = {
  kind: 'strings2' as const,
  defaults: { kind: 'strings2' as const, a: 'AGGTAB', b: 'GXTXAYB' },
  recurrence: 'dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])',

  axes: (input: Strings2Input) => ({
    rowHeaders: ['ε', ...input.a.split('')],
    colHeaders: ['ε', ...input.b.split('')],
    rowTitle: 'a',
    colTitle: 'b',
  }),

  dims: (input: Strings2Input) => {
    const rows = input.a.length + 1;
    const cols = input.b.length + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: validateStrings2,

  depsOf,
  generator: lcs,
  naiveCalls: (input: Strings2Input) => naiveLcsCalls(input.a, input.b),
};
`,nn=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, Strings2Input } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { validateStrings2 } from './lcs';
import { naiveEditCalls } from './naiveCount';

/**
 * Edit Distance (Levenshtein) — \`dp[i][j]\` = the fewest single-character edits
 * that turn the first \`i\` characters of \`a\` into the first \`j\` of \`b\`.
 *
 * Unlike every other algorithm here, its base row and column are *not* a
 * degenerate case to be filled with zeros and forgotten: \`dp[i][0] = i\` because
 * turning a prefix into the empty string means deleting all of it. Those cells
 * get real dependencies (each base cell reads the one before it) rather than an
 * empty \`deps\` list, which is what lets the traceback keep walking all the way
 * to \`dp[0][0]\` and produce a complete edit script instead of stopping at the
 * table's edge with characters unaccounted for.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][0] = i; dp[0][j] = j
 *   2  match:    dp[i][j] = dp[i-1][j-1]
 *   3  mismatch: dp[i][j] = 1 + min(substitute, delete, insert)
 *   4  traceback
 *   5  done
 */

/**
 * Substitute is listed first, then delete, then insert, and \`best\`'s first-wins
 * tie-break turns that order into the reported edit script's personality:
 * where several minimal scripts exist, this one prefers substituting over
 * deleting and deleting over inserting. Any order is correct; this one is
 * pinned so the fill's arrows and the traceback's re-derivation agree.
 */
function branchesOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpBranch[] {
  if (row === 0 && col === 0) return [];

  // Base row / column: one forced branch each, which is the recurrence rather
  // than a special case — \`dp[i][0]\` really is "delete one more character than
  // dp[i-1][0] needed".
  if (col === 0) {
    const up = dep(table, row - 1, 0, 'delete');
    const score = (up.value ?? 0) + 1;
    return [{ deps: [up], score, text: \`1+\${cell2(row - 1, 0)}=\${score}\` }];
  }
  if (row === 0) {
    const left = dep(table, 0, col - 1, 'insert');
    const score = (left.value ?? 0) + 1;
    return [{ deps: [left], score, text: \`1+\${cell2(0, col - 1)}=\${score}\` }];
  }

  if (input.a[row - 1] === input.b[col - 1]) {
    const diag = dep(table, row - 1, col - 1, 'match');
    const score = diag.value ?? 0;
    return [{ deps: [diag], score, text: \`\${cell2(row - 1, col - 1)}=\${score}\` }];
  }

  const diag = dep(table, row - 1, col - 1, 'substitute');
  const up = dep(table, row - 1, col, 'delete');
  const left = dep(table, row, col - 1, 'insert');
  return [
    {
      deps: [diag],
      score: (diag.value ?? 0) + 1,
      text: \`1+\${cell2(row - 1, col - 1)}=\${(diag.value ?? 0) + 1}\`,
    },
    {
      deps: [up],
      score: (up.value ?? 0) + 1,
      text: \`1+\${cell2(row - 1, col)}=\${(up.value ?? 0) + 1}\`,
    },
    {
      deps: [left],
      score: (left.value ?? 0) + 1,
      text: \`1+\${cell2(row, col - 1)}=\${(left.value ?? 0) + 1}\`,
    },
  ];
}

export function depsOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

/** One traceback hop, rendered the way an edit script reads. */
function opText(label: string, from: string, to: string): string {
  if (label === 'match') return \`keep '\${from}'\`;
  if (label === 'substitute') return \`sub '\${from}'→'\${to}'\`;
  if (label === 'delete') return \`del '\${from}'\`;
  return \`ins '\${to}'\`;
}

export function* editDistance(input: Strings2Input): StepGenerator<DpStep> {
  const { a, b: bStr } = input;
  const rows = a.length + 1;
  const cols = bStr.length + 1;
  const b = board(rows, cols);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'min');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);
      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);

      if (i === 0 && j === 0) {
        const why = baseCase(cell2(0, 0), 0, 'both prefixes are empty');
        yield snap(b, cur, deps, null, why, 0);
      } else if (i === 0 || j === 0) {
        const word = i === 0 ? 'insertions' : 'deletions';
        const why = formula(cell2(i, j), \`\${branches[0].text}\`, value) + \`  (\${word} only)\`;
        yield snap(b, cur, deps, picked, why, 0);
      } else if (a[i - 1] === bStr[j - 1]) {
        const why = formula(cell2(i, j), branches[0].text, value) + \`  ('\${a[i - 1]}' matches)\`;
        yield snap(b, cur, deps, picked, why, 2);
      } else {
        const why = formula(cell2(i, j), opCall('min', branches), value);
        yield snap(b, cur, deps, picked, why, 3);
      }
    }
  }

  // Traceback runs all the way to dp[0][0], so every character of both strings
  // is accounted for by exactly one operation.
  const script: string[] = [];
  let row = rows - 1;
  let col = cols - 1;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 4);

  while (row > 0 || col > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'min');
    if (winner === null) break;
    const next = winner.deps[0];
    const from = row > 0 ? a[row - 1] : '';
    const to = col > 0 ? bStr[col - 1] : '';
    const op = opText(next.label, from, to);
    script.push(op);
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, \`\${op} — step to \${cell2(row, col)}\`, 4);
  }

  script.reverse();
  const distance = b.table[rows - 1][cols - 1] ?? 0;
  // Keeps are not edits, so the script shown is the operations that actually
  // cost something; the count beside it is the table's own answer, which is a
  // check that the reconstruction is consistent with the fill.
  const edits = script.filter((op) => !op.startsWith('keep'));
  const result =
    distance === 0 ? 'already identical — 0 edits' : \`\${edits.join(', ')}  (\${distance} edits)\`;
  yield done(b, result, \`\${cell2(rows - 1, cols - 1)} = \${distance}\`, 5);
}

export const spec = {
  kind: 'strings2' as const,
  defaults: { kind: 'strings2' as const, a: 'kitten', b: 'sitting' },
  recurrence: 'dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)',

  axes: (input: Strings2Input) => ({
    rowHeaders: ['ε', ...input.a.split('')],
    colHeaders: ['ε', ...input.b.split('')],
    rowTitle: 'a',
    colTitle: 'b',
  }),

  dims: (input: Strings2Input) => {
    const rows = input.a.length + 1;
    const cols = input.b.length + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: validateStrings2,

  depsOf,
  generator: editDistance,
  naiveCalls: (input: Strings2Input) => naiveEditCalls(input.a, input.b),
};
`,tn=`import type { DpBoard } from './_utils';
import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { ChainInput, DpBranch, DpTableData } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveChainCalls } from './naiveCount';

/**
 * Matrix Chain Multiplication — \`dp[i][j]\` = the fewest scalar multiplications
 * needed to compute the product \`A_i ... A_j\`.
 *
 * This one is in the set specifically because it does *not* fill row by row.
 * A cell depends on shorter sub-chains, which lie along the diagonals below and
 * to the left of it, so the fill order is by chain length: the main diagonal
 * first, then the one above it, and so on to the single cell in the top-right
 * corner. Flattening it to a row-major sweep would read cells that have not
 * been computed yet, and the animation would show a table filling in an order
 * that could not possibly be correct — which is exactly the misconception
 * ("DP means nested for-loops top to bottom") this algorithm exists to break.
 *
 * It is also the only algorithm here whose traceback is a *tree* rather than a
 * path: the optimal split at (i, j) creates two independent sub-problems, both
 * of which must be decoded to write the parenthesisation. The path therefore
 * grows by a pre-order descent rather than by walking backwards.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][i] = 0
 *   2  dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]
 *   4  traceback
 *   5  done
 */

/**
 * One branch per split point k. Each reads TWO cells — the left sub-chain and
 * the right one — which is why \`DpBranch.deps\` is a list rather than a single
 * dep. \`deps[0]\` (the left half, \`dp[i][k]\`) is the branch's representative and
 * becomes \`DpStep.chosen\`; the right half is still drawn as a dependency arrow
 * but not as the emphasised one. That is an acknowledged compromise of the
 * single-cell \`DpStep.chosen\` field, and the \`explain\` text names k explicitly
 * so the split is unambiguous even where the arrows under-state it.
 *
 * Branch text is deliberately terse (\`k=2:8000\`): a 30-matrix chain gives the
 * corner cell 29 branches, and spelling each one out as
 * \`dp[0][2]=4500+dp[3][7]=1200+40*20*10\` would produce a 900-character explain
 * string that no inspector panel can usefully render.
 */
function branchesOf(input: ChainInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row >= col) return [];

  const d = input.dims;
  const branches: DpBranch[] = [];
  for (let k = row; k < col; k++) {
    const left = dep(table, row, k, \`split at k=\${k}\`);
    const right = dep(table, k + 1, col, \`split at k=\${k}\`);
    const cost = d[row] * d[k + 1] * d[col + 1];
    const score = (left.value ?? 0) + (right.value ?? 0) + cost;
    branches.push({ deps: [left, right], score, text: \`k=\${k}:\${score}\` });
  }
  return branches;
}

export function depsOf(input: ChainInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

/**
 * Pre-order descent through the optimal splits, yielding one step per
 * sub-problem visited and returning that sub-chain's parenthesisation.
 *
 * Written as a recursive generator (\`yield*\` forwards the inner steps and hands
 * back its return value) rather than an explicit stack, because the shape being
 * decoded genuinely is a binary tree and an explicit stack would obscure that
 * for no gain — the depth is bounded by the number of matrices.
 */
function* descend(
  input: ChainInput,
  b: DpBoard,
  row: number,
  col: number,
): Generator<DpStep, string, undefined> {
  walk(b, { row, col });

  if (row === col) {
    const name = \`A\${row + 1}\`;
    yield snap(b, null, [], null, \`\${name} on its own costs nothing\`, 4);
    return name;
  }

  const winner = best(branchesOf(input, row, col, b.table), 'min');
  if (winner === null) return \`A\${row + 1}..A\${col + 1}\`;

  const k = winner.deps[0].col;
  const why = \`split A\${row + 1}..A\${col + 1} after A\${k + 1} — cost \${winner.score}\`;
  yield snap(b, null, [], null, why, 4);

  const left = yield* descend(input, b, row, k);
  const right = yield* descend(input, b, k + 1, col);
  return \`(\${left}\${right})\`;
}

export function* matrixChain(input: ChainInput): StepGenerator<DpStep> {
  const d = input.dims;
  const n = d.length - 1;
  const b = board(n, n);

  for (let i = 0; i < n; i++) {
    write(b, i, i, 0);
    const cur = { row: i, col: i };
    const why = baseCase(cell2(i, i), 0, \`A\${i + 1} alone needs no multiplication\`);
    yield snap(b, cur, [], null, why, 0);
  }

  // Diagonal fill: chains of length 2 first, then 3, ... See the header — this
  // ordering is the whole reason the algorithm is in the set.
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'min');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);

      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);
      const why = formula(cell2(i, j), opCall('min', branches), value);
      yield snap(b, cur, deps, picked, why, 2);
    }
  }

  const parens = yield* descend(input, b, 0, n - 1);
  const total = b.table[0][n - 1] ?? 0;
  const result = \`\${parens} — \${total.toLocaleString()} scalar multiplications\`;
  yield done(b, result, \`\${cell2(0, n - 1)} = \${total}\`, 5);
}

export const spec = {
  kind: 'chain' as const,
  defaults: { kind: 'chain' as const, dims: [40, 20, 30, 10, 30] },
  recurrence: 'dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]',

  axes: (input: ChainInput) => {
    const n = Math.max(0, input.dims.length - 1);
    const labels = Array.from({ length: n }, (_, i) => \`A\${i + 1}\`);
    return { rowHeaders: labels, colHeaders: labels, rowTitle: 'i', colTitle: 'j' };
  },

  dims: (input: ChainInput) => {
    const n = Math.max(0, input.dims.length - 1);
    // Only the upper triangle including the diagonal is ever written; see
    // DpDims.fillable for why the distinction is carried rather than inferred.
    return { rows: n, cols: n, fillable: (n * (n + 1)) / 2 };
  },

  validate: (input: ChainInput) => {
    if (input.dims.length < 2) return 'Enter at least two dimensions (one matrix).';
    if (input.dims.some((v) => !Number.isInteger(v) || v < 1)) {
      return 'Dimensions must be whole numbers of at least 1.';
    }
    if (input.dims.length > 31) return 'Enter at most 31 dimensions (30 matrices).';
    return null;
  },

  depsOf,
  generator: matrixChain,
  naiveCalls: (input: ChainInput) => naiveChainCalls(Math.max(0, input.dims.length - 1)),
};
`,xe={fib:{file:"fib.ts",text:Xe},"coin-change":{file:"coinChange.ts",text:Ye},lis:{file:"lis.ts",text:Je},knapsack:{file:"knapsack.ts",text:Qe},"subset-sum":{file:"subsetSum.ts",text:Ze},lcs:{file:"lcs.ts",text:en},"edit-distance":{file:"editDistance.ts",text:nn},"matrix-chain":{file:"matrixChain.ts",text:tn}},an=Ce(xe),de={algo:"fib",speed:60};function sn(t,e){switch(t){case"scalar":{const n=z(e);return n===void 0?void 0:{kind:"scalar",n}}case"coins":{const n=e.split(":");if(n.length!==2)return;const l=ae(n[0]),s=z(n[1]);return l===void 0||s===void 0?void 0:{kind:"coins",coins:l,amount:s}}case"sequence":{const n=ae(e);return n===void 0?void 0:{kind:"sequence",values:n}}case"items":{const n=e.split(":");if(n.length!==2)return;const l=z(n[1]);if(l===void 0)return;const s=[];for(const y of n[0].split(",")){const w=y.split("/");if(w.length!==2)return;const x=z(w[0]),i=z(w[1]);if(x===void 0||i===void 0)return;s.push({weight:x,value:i})}return{kind:"items",items:s,capacity:l}}case"strings2":{const n=e.split(":");return n.length!==2?void 0:{kind:"strings2",a:n[0],b:n[1]}}case"chain":{const n=ae(e);return n===void 0?void 0:{kind:"chain",dims:n}}}}function on(t,e){const n=t.indexOf(":"),l=n===-1?t:t.slice(0,n),s=n===-1?"":t.slice(n+1);if(l!==e.kind)return;const y=sn(e.kind,s);if(y!==void 0)return ee(e,y)===null?y:void 0}function ln(t){return{algo:{ref:t.algoKey,encode:e=>e===de.algo?null:e,decode:e=>Ae(q,e)},speed:{ref:t.speed,encode:e=>e===de.speed?null:String(e),decode:e=>Oe(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:Te,decode:je},in:{ref:t.input,encode:e=>{const n=X(e),l=X(q[t.algoKey.value].defaults);return n===l?null:n},decode:e=>on(e,q[t.algoKey.value])}}}const pe="fib";function X(t){switch(t.kind){case"scalar":return`scalar:${t.n}`;case"coins":return`coins:${t.coins.join(",")}:${t.amount}`;case"sequence":return`sequence:${t.values.join(",")}`;case"items":return`items:${t.items.map(e=>`${e.weight}/${e.value}`).join(",")}:${t.capacity}`;case"strings2":return`strings2:${t.a}:${t.b}`;case"chain":return`chain:${t.dims.join(",")}`}}const he="ABCDEF";function be(t,e,n){const l=t.int(e,n);return Array.from({length:l},()=>he[t.int(0,he.length-1)]).join("")}function rn(t,e){switch(t){case"scalar":return{kind:"scalar",n:e.int(10,22)};case"coins":{const n=[];let l=1;for(let s=0;s<3;s++)n.push(l),l+=e.int(1,4);return{kind:"coins",coins:n,amount:e.int(9,18)}}case"sequence":return{kind:"sequence",values:Array.from({length:e.int(7,10)},()=>e.int(1,30))};case"items":{const n=e.int(3,6);return{kind:"items",items:Array.from({length:n},()=>({weight:e.int(1,7),value:e.int(1,12)})),capacity:e.int(7,14)}}case"strings2":return{kind:"strings2",a:be(e,5,7),b:be(e,5,7)};case"chain":return{kind:"chain",dims:Array.from({length:e.int(4,6)},()=>e.int(1,8)*5)}}}function cn(t,e){return Array.from({length:t},()=>new Array(e).fill(null))}function un(t={}){const{audio:e=!0}=t,n=Ie(),l=G(pe),s=G(q[pe].defaults),y=G(60),w=G(ue()),x=G([]),i=ye({cursor:null,deps:[],chosen:null,path:[],explain:null,result:null,cellsFilled:0}),g=G(null),d=h(()=>q[l.value]),A=h(()=>we(d.value,s.value)),_=h(()=>A.value.axes),T=h(()=>A.value.dims),U=h(()=>A.value.recurrence),D=h(()=>A.value.naiveCalls),S=h(()=>ee(d.value,s.value)),o=h(()=>S.value===null),r=h(()=>{var re;const p=g.value;if(p===null)return[];const{rows:E,cols:le}=T.value,te=x.value;return te.length!==E||(((re=te[0])==null?void 0:re.length)??0)!==le?[]:p.row<0||p.row>=E||p.col<0||p.col>=le?[]:A.value.depsOf(p.row,p.col,te)}),v=h(()=>({cellsFilled:i.cellsFilled,fillable:T.value.fillable,rows:T.value.rows,cols:T.value.cols,naiveCalls:D.value,speedup:T.value.fillable>0?D.value/T.value.fillable:0}));function M(){x.value=cn(T.value.rows,T.value.cols),i.cursor=null,i.deps=[],i.chosen=null,i.path=[],i.explain=null,i.result=null,i.cellsFilled=0}const f=Ee({speed:y,createGenerator:()=>(M(),o.value?A.value.generator():null),applyStep:p=>{x.value=p.table,i.cursor=p.cursor,i.deps=p.deps,i.chosen=p.chosen,i.path=p.path,i.explain=p.explain,i.result=p.result,i.cellsFilled=p.cellsFilled},clearStep:M,onAdvance:e?p=>{var E;return n.play(((E=Z[l.value])==null?void 0:E.call(Z,p))??ge)}:void 0,maxSteps:$e});function J(p){f.canEdit.value&&(s.value=p,f.reset())}function Q(){J(rn(d.value.kind,Le(w.value)))}function ne(){w.value=ue(),Q()}function m(p){g.value=p}ke(l,p=>{q[p].kind!==s.value.kind&&(s.value=q[p].defaults),f.reset()});const u=h(()=>{var p;return((p=f.current.value)==null?void 0:p.line)??null}),a=h(()=>We[l.value]),O=h(()=>xe[l.value]),F=h(()=>{var E;const p=(E=f.current.value)==null?void 0:E.line;return p===void 0?[]:an(l.value).get(p)??[]}),L=h(()=>l.value in Z);return _e(ln({algoKey:l,input:s,speed:y,seed:w})),M(),{algoKey:l,input:s,speed:y,seed:w,currentAlgo:d,axes:_,dims:T,recurrence:U,naiveCalls:D,inputError:S,canRun:o,table:x,view:i,hoverCell:g,hoverDeps:r,stats:v,activeLine:u,pseudocodeLines:a,sourceCode:O,activeSourceLines:F,hasSoundCues:L,status:f.status,isRunning:f.isRunning,isPaused:f.isPaused,isDone:f.isDone,canEdit:f.canEdit,delayMs:f.delayMs,elapsedMs:f.elapsedMs,stepCount:f.stepCount,cursor:f.cursor,bufferedCount:f.bufferedCount,fullyBuffered:f.fullyBuffered,truncated:f.truncated,current:f.current,canStepBack:f.canStepBack,canStepForward:f.canStepForward,setInput:J,randomizeInput:Q,randomizeSeed:ne,setHoverCell:m,run:f.run,pause:f.pause,reset:f.reset,stepForward:f.stepForward,stepBack:f.stepBack,seek:f.seek,skipToEnd:f.skipToEnd}}const dn=Y({__name:"DpGuide",setup(t){return(e,n)=>(k(),R(Ge,{"remember-as":"dp",title:"How to read this",summary:"Every cell is a smaller version of the same question, answered once and reused.","start-open":""},{default:B(()=>[...n[0]||(n[0]=[b("p",{class:"mb-3 text-ink-muted"},[C(" A dynamic programming table is a list of subproblems with their answers written down. Each cell asks a smaller version of the same question — "),b("em",null,"what is the best I can do with the first 3 items and a capacity of 5?"),C(" — and the recurrence at the top of the table says how to answer it using cells that are already filled in. Nothing is ever computed twice, which is the entire trick: the naive recursion asks the same subproblem over and over, and the table simply refuses to. ")],-1),b("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading the arrows ",-1),b("p",{class:"mb-3 text-ink-muted"},[C(" The "),b("span",{class:"font-semibold text-tone-active-ink"},"cell being computed right now"),C(" is highlighted. The "),b("span",{class:"font-semibold text-tone-trace-ink"},"cells its recurrence read"),C(" are highlighted too, and an arrow runs from each of them into it. Where the recurrence has to "),b("em",null,"choose"),C(" — take the item or skip it, insert or delete or substitute — the "),b("span",{class:"font-semibold text-tone-active-ink"},"chosen branch"),C(" is drawn thicker, and the others stay thin. That thicker arrow is the decision the traceback will later follow back. ")],-1),b("p",{class:"mb-3 text-ink-muted"},[C(" Hover any cell — filled or not, at any point in the run — to see the arrows for "),b("em",null,"that"),C(" cell instead, drawn dashed. They come from the same function the animation uses, so what you see on hover is exactly what the algorithm would read. ")],-1),b("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The traceback ",-1),b("p",{class:"mb-3 text-ink-muted"},[C(" Filling the table answers the question with a "),b("em",null,"number"),C(": the length of the longest common subsequence, the cost of the cheapest parenthesisation. It does not, by itself, tell you "),b("em",null,"which"),C(" subsequence or "),b("em",null,"which"),C(" parenthesisation. The "),b("span",{class:"font-semibold text-tone-trace-ink"},"traceback path"),C(" is the second pass that recovers it, walking backwards from the answer cell and, at each step, asking which branch won there. That is why the traceback lights up a thin path through a large table — most of the cells were needed to be sure, but only a few are part of the answer. ")],-1),b("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Cells versus calls ",-1),b("p",{class:"text-ink-faint"},[C(" The stats panel counts both: the cells this table costs, and the calls the naive recursion would have made on the same input. Fibonacci at n = 40 is 41 cells against 331 million calls. The call counts are exact, not estimated — and where one grows past what a JavaScript number can hold exactly, it is shown as a lower bound ("),b("code",{class:"font-mono text-xs"},"> 9.0e15"),C(") rather than as a wrong-looking round number. ")],-1)])]),_:1}))}}),pn={class:"space-y-4"},hn={class:"text-xs text-ink-faint"},bn={key:0,class:"mt-3 text-xs text-danger"},mn={key:1,class:"mt-3 text-xs text-ink-faint"},fn={class:"mt-4"},wn=Y({__name:"DpInputPanel",props:{algoKey:{},input:{},canEdit:{type:Boolean}},emits:["update:input","shuffle"],setup(t,{emit:e}){const n=t,l=e,s=ye({n:12,coins:"",amount:11,values:"",weights:"",itemValues:"",capacity:9,a:"",b:"",dims:""});let y="";const w=h(()=>q[n.algoKey]),x=h(()=>we(w.value,n.input)),i=h(()=>w.value.kind),g=h(()=>{const o=x.value.axes.colTitle||"size";return o.charAt(0).toUpperCase()+o.slice(1)}),d=h(()=>{const{rows:o,cols:r}=x.value.dims;return{rows:o,cols:r,cells:o*r}});function A(){const o=K(s.weights,{min:1,max:99,maxLength:30});if(o.error)return{items:null,error:o.error};const v=s.itemValues.trim()===""?{values:o.values.map(()=>0),error:null}:K(s.itemValues,{min:0,max:999,maxLength:30});return v.error?{items:null,error:v.error}:v.values.length!==o.values.length?{items:null,error:`Give one value per weight — ${o.values.length} weights, ${v.values.length} values.`}:{items:o.values.map((M,f)=>({weight:M,value:v.values[f]})),error:null}}const _=h(()=>{switch(i.value){case"scalar":return{input:{kind:"scalar",n:s.n},error:null};case"coins":{const o=K(s.coins,{min:1,max:99,maxLength:8});return o.error?{input:null,error:o.error}:{input:{kind:"coins",coins:o.values,amount:s.amount},error:null}}case"sequence":{const o=K(s.values,{min:1,max:99,maxLength:40});return o.error?{input:null,error:o.error}:{input:{kind:"sequence",values:o.values},error:null}}case"items":{const{items:o,error:r}=A();return o===null?{input:null,error:r}:{input:{kind:"items",items:o,capacity:s.capacity},error:null}}case"strings2":return{input:{kind:"strings2",a:s.a,b:s.b},error:null};case"chain":{const o=K(s.dims,{min:1,max:999,maxLength:31});return o.error?{input:null,error:o.error}:{input:{kind:"chain",dims:o.values},error:null}}}return{input:null,error:null}}),T=h(()=>_.value.error!==null?_.value.error:_.value.input===null?null:ee(w.value,_.value.input));function U(){const o=_.value.input;o!==null&&ee(w.value,o)===null&&(y=X(o),l("update:input",o))}function D(o,r){s[o]=r,U()}function S(o){switch(o.kind){case"scalar":s.n=o.n;break;case"coins":s.coins=o.coins.join(", "),s.amount=o.amount;break;case"sequence":s.values=o.values.join(", ");break;case"items":s.weights=o.items.map(r=>r.weight).join(", "),s.itemValues=o.items.map(r=>r.value).join(", "),s.capacity=o.capacity;break;case"strings2":s.a=o.a,s.b=o.b;break;case"chain":s.dims=o.dims.join(", ");break}y=X(o)}return ke(()=>n.input,o=>{X(o)!==y&&S(o)},{immediate:!0,deep:!0}),(o,r)=>(k(),R(ie,{title:"Input"},{default:B(()=>[b("div",pn,[i.value==="scalar"?(k(),R(oe,{key:0,label:"n","model-value":s.n,min:0,max:40,disabled:!t.canEdit,"onUpdate:modelValue":r[0]||(r[0]=v=>D("n",v))},null,8,["model-value","disabled"])):i.value==="coins"?(k(),$(H,{key:1},[I(P,{label:"Coin values",placeholder:"1, 3, 4",monospace:"","model-value":s.coins,disabled:!t.canEdit,"onUpdate:modelValue":r[1]||(r[1]=v=>D("coins",v))},null,8,["model-value","disabled"]),I(oe,{label:g.value,"model-value":s.amount,min:0,max:60,disabled:!t.canEdit,"onUpdate:modelValue":r[2]||(r[2]=v=>D("amount",v))},null,8,["label","model-value","disabled"])],64)):i.value==="sequence"?(k(),R(P,{key:2,label:"Sequence",placeholder:"3, 10, 2, 1, 20",monospace:"","model-value":s.values,disabled:!t.canEdit,"onUpdate:modelValue":r[3]||(r[3]=v=>D("values",v))},null,8,["model-value","disabled"])):i.value==="items"?(k(),$(H,{key:3},[I(P,{label:"Item weights",placeholder:"2, 3, 4, 5",monospace:"","model-value":s.weights,disabled:!t.canEdit,"onUpdate:modelValue":r[4]||(r[4]=v=>D("weights",v))},null,8,["model-value","disabled"]),I(P,{label:"Item values (blank = all zero)",placeholder:"3, 4, 5, 8",monospace:"","model-value":s.itemValues,disabled:!t.canEdit,"onUpdate:modelValue":r[5]||(r[5]=v=>D("itemValues",v))},null,8,["model-value","disabled"]),I(oe,{label:g.value,"model-value":s.capacity,min:0,max:60,disabled:!t.canEdit,"onUpdate:modelValue":r[6]||(r[6]=v=>D("capacity",v))},null,8,["label","model-value","disabled"])],64)):i.value==="strings2"?(k(),$(H,{key:4},[I(P,{label:"String a (rows)",placeholder:"kitten",monospace:"","model-value":s.a,disabled:!t.canEdit,"onUpdate:modelValue":r[7]||(r[7]=v=>D("a",v))},null,8,["model-value","disabled"]),I(P,{label:"String b (columns)",placeholder:"sitting",monospace:"","model-value":s.b,disabled:!t.canEdit,"onUpdate:modelValue":r[8]||(r[8]=v=>D("b",v))},null,8,["model-value","disabled"])],64)):(k(),$(H,{key:5},[I(P,{label:"Matrix dimensions",placeholder:"40, 20, 30, 10, 30",monospace:"","model-value":s.dims,disabled:!t.canEdit,"onUpdate:modelValue":r[9]||(r[9]=v=>D("dims",v))},null,8,["model-value","disabled"]),b("p",hn,j(d.value.rows)+" matrices — dimension i and i + 1 are the shape of matrix i. ",1)],64))]),T.value?(k(),$("p",bn,j(T.value),1)):(k(),$("p",mn," Table: "+j(d.value.rows)+" × "+j(d.value.cols)+" = "+j(d.value.cells.toLocaleString())+" cells (limit "+j(c(De).toLocaleString())+"). ",1)),b("div",fn,[I(Ve,{variant:"quiet",class:"w-full",disabled:!t.canEdit,onClick:r[10]||(r[10]=v=>l("shuffle"))},{default:B(()=>[...r[11]||(r[11]=[C(" Shuffle input ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),vn={key:0,class:"mb-3 break-words rounded-xl bg-ok-soft p-3 text-center text-sm font-semibold text-ok-ink"},gn={key:1,class:"mb-3 rounded-xl bg-warn-soft p-3 text-center text-xs font-semibold text-warn-ink"},kn=Y({__name:"DpStats",props:{cellsFilled:{},fillable:{},rows:{},cols:{},naiveCalls:{},speedup:{},steps:{},elapsedMs:{},status:{},result:{},truncated:{type:Boolean}},setup(t){const e=t,n=h(()=>e.speedup<=0?"—":`${Se(e.naiveCalls)?"> ":""}${ce(Math.round(e.speedup))}×`),l=h(()=>[{label:"Cells filled",value:`${e.cellsFilled.toLocaleString()} / ${e.fillable.toLocaleString()}`},{label:"Naive calls",value:ce(e.naiveCalls)},{label:"Cheaper by",value:n.value},{label:"Table",value:`${e.rows} × ${e.cols}`},{label:"Steps",value:e.steps.toLocaleString()},{label:"Elapsed",value:`${(e.elapsedMs/1e3).toFixed(2)}s`}]);return(s,y)=>(k(),R(ie,{title:"Stats"},{header:B(()=>[I(ze,{status:t.status},null,8,["status"])]),default:B(()=>[t.result?(k(),$("div",vn,j(t.result),1)):V("",!0),t.truncated?(k(),$("div",gn," The step cap stopped this run early — the counts below are partial. ")):V("",!0),I(Re,{cells:l.value,columns:3},null,8,["cells"])]),_:1}))}}),yn=34,xn=4,$n=40,Dn=6;function me(t,e,n,l=0){const s=n.x-t.x,y=n.y-t.y,w=Math.hypot(s,y);if(w===0)return{x:t.x,y:t.y};const x=s/w,i=y/w,g=x===0?1/0:e.w/Math.abs(x),d=i===0?1/0:e.h/Math.abs(i),A=Math.min(g,d)+l;return{x:t.x+x*A,y:t.y+i*A}}function Sn(t){const e=Math.max(0,t.rows),n=Math.max(0,t.cols),l=t.cell??yn,s=t.gap??xn,y=t.header??$n,w=t.pad??Dn,x=t.rowHeader??y,i=l+s,g=w+x,d=w+y,A=n===0?g+w:g+n*i-s+w,_=e===0?d+w:d+e*i-s+w,T={w:l/2,h:l/2},U=(S,o)=>({x:g+o*i,y:d+S*i,w:l,h:l}),D=(S,o)=>({x:g+o*i+l/2,y:d+S*i+l/2});return{rows:e,cols:n,cell:l,gap:s,header:y,pad:w,width:A,height:_,viewBox:`0 0 ${A} ${_}`,cellRect:U,center:D,rowHeaderRect:S=>({x:w,y:d+S*i,w:x,h:l}),colHeaderRect:S=>({x:g+S*i,y:w,w:l,h:y}),arrow:(S,o)=>{if(S.row===o.row&&S.col===o.col)return null;const r=D(S.row,S.col),v=D(o.row,o.col),M=me(r,T,v,1),f=me(v,T,r,3);return{x1:M.x,y1:M.y,x2:f.x,y2:f.y}}}}const Cn={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},In={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},jn={key:0,class:"rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-accent"},Tn=["width","height","viewBox"],On=["x","y"],An=["x","y"],En=["x","y"],_n=["x","y"],Ln=["aria-label","data-cell","data-tone","onPointerenter"],Bn=["x","y","width","height"],Mn=["x","y","font-size"],Hn={class:"pointer-events-none"},qn=["x1","y1","x2","y2"],Fn=["x1","y1","x2","y2","stroke-width","marker-end"],fe=12,Nn=Y({__name:"DpTable",props:{table:{},axes:{},recurrence:{default:""},cursor:{default:null},deps:{default:()=>[]},chosen:{default:null},path:{default:()=>[]},hoverCell:{default:null},hoverDeps:{default:()=>[]},title:{default:"Table"}},emits:["hover-cell"],setup(t,{emit:e}){const n=t,l=e,s={empty:"fill-tone-idle-soft",filled:"fill-tone-settled-soft",path:"fill-tone-trace-soft",dep:"fill-tone-trace-soft",focus:"fill-tone-probe-soft/60",filling:"fill-tone-active-soft"},y=Be([{tone:"idle",label:"Not computed"},{tone:"settled",label:"Computed"},{tone:"active",label:"Filling now"},{tone:"trace",label:"Read by this cell"},{tone:"trace",label:"Traceback"}]);function w(m){return`${m.row},${m.col}`}const x=h(()=>n.table.length),i=h(()=>{var m;return((m=n.table[0])==null?void 0:m.length)??0}),g=h(()=>{const m=Math.max(0,...n.axes.rowHeaders.map(u=>u.length));return Math.max(40,Math.min(m,fe)*6+12)}),d=h(()=>Sn({rows:x.value,cols:i.value,rowHeader:g.value})),A=h(()=>new Set(n.deps.map(w))),_=h(()=>new Set(n.hoverDeps.map(w))),T=h(()=>new Set(n.path.map(w)));function U(m,u){const a=`${m},${u}`;return n.cursor&&n.cursor.row===m&&n.cursor.col===u?"filling":n.hoverCell&&n.hoverCell.row===m&&n.hoverCell.col===u?"focus":A.value.has(a)||_.value.has(a)?"dep":T.value.has(a)?"path":n.table[m][u]===null?"empty":"filled"}function D(m){return Math.round(Math.min(13,50/Math.max(1,m.length))*2)/2}function S(m,u=7){return m.length>u?`${m.slice(0,u-1)}…`:m}const o={empty:"",filled:"",filling:", being computed now",focus:"",dep:", read by the current cell",path:", on the traceback path"},r=h(()=>{const m=[];for(let u=0;u<x.value;u++)for(let a=0;a<i.value;a++){const O=n.table[u][a],F=ve(O),L=U(u,a),p=n.axes.rowHeaders[u]??String(u),E=n.axes.colHeaders[a]??String(a);m.push({key:`${u},${a}`,row:u,col:a,rect:d.value.cellRect(u,a),text:F,fontSize:D(F),tone:L,label:O===null?`${p} by ${E}: not computed yet`:`${p} by ${E}: ${F}${o[L]}`})}return m}),v=h(()=>Array.from({length:i.value},(m,u)=>{const a=n.axes.colHeaders[u]??String(u),O=d.value.colHeaderRect(u);return{key:u,x:O.x+d.value.cell/2,y:O.y+O.h-8,text:S(a),full:a}})),M=h(()=>Array.from({length:x.value},(m,u)=>{const a=n.axes.rowHeaders[u]??String(u),O=d.value.rowHeaderRect(u);return{key:u,x:O.x+O.w-6,y:O.y+O.h/2,text:S(a,fe),full:a}}));function f(m,u,a){if(m===null)return[];const O=new Set,F=[];for(const L of u){const p=w(L);if(O.has(p))continue;O.add(p);const E=d.value.arrow(L,m);E!==null&&F.push({key:p,...E,chosen:a!==null&&a.row===L.row&&a.col===L.col,label:L.label})}return F.sort((L,p)=>Number(L.chosen)-Number(p.chosen))}const J=h(()=>f(n.cursor,n.deps,n.chosen)),Q=h(()=>{const m=n.hoverCell;return m===null?[]:n.cursor&&n.cursor.row===m.row&&n.cursor.col===m.col?[]:f(m,n.hoverDeps,null)});function ne(m,u){l("hover-cell",{row:m,col:u})}return(m,u)=>(k(),R(ie,null,{default:B(()=>[b("div",Cn,[b("h2",In,j(t.title),1),t.recurrence?(k(),$("code",jn,j(t.recurrence),1)):V("",!0),I(Ke,{items:c(y)},null,8,["items"])]),b("div",{class:"max-h-[max(18rem,50vh)] overflow-auto rounded-xl bg-surface-alt p-3",onPointerleave:u[0]||(u[0]=a=>l("hover-cell",null))},[(k(),$("svg",{width:d.value.width,height:d.value.height,viewBox:d.value.viewBox,class:"mx-auto block select-none"},[u[1]||(u[1]=b("defs",null,[b("marker",{id:"dp-arrowhead",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[b("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-ink-muted"})]),b("marker",{id:"dp-arrowhead-chosen",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[b("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-tone-active"})])],-1)),(k(!0),$(H,null,W(v.value,a=>(k(),$("text",{key:`col-${a.key}`,x:a.x,y:a.y,"text-anchor":"middle","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[b("title",null,j(a.full),1),C(" "+j(a.text),1)],8,On))),128)),(k(!0),$(H,null,W(M.value,a=>(k(),$("text",{key:`row-${a.key}`,x:a.x,y:a.y,"text-anchor":"end","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[b("title",null,j(a.full),1),C(" "+j(a.text),1)],8,An))),128)),t.axes.colTitle?(k(),$("text",{key:0,x:d.value.pad+4,y:d.value.pad+d.value.header/2-6,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},j(t.axes.colTitle)+" → ",9,En)):V("",!0),t.axes.rowTitle?(k(),$("text",{key:1,x:d.value.pad+4,y:d.value.pad+d.value.header/2+8,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},j(t.axes.rowTitle)+" ↓ ",9,_n)):V("",!0),(k(!0),$(H,null,W(r.value,a=>(k(),$("g",{key:a.key,role:"img","aria-label":a.label,"data-cell":a.key,"data-tone":a.tone,onPointerenter:O=>ne(a.row,a.col)},[b("title",null,j(a.label),1),b("rect",{x:a.rect.x,y:a.rect.y,width:a.rect.w,height:a.rect.h,rx:"4",class:se(["transition-colors duration-150 ease-out",s[a.tone]])},null,10,Bn),b("text",{x:a.rect.x+a.rect.w/2,y:a.rect.y+a.rect.h/2,"font-size":a.fontSize,"text-anchor":"middle","dominant-baseline":"central",class:se(["pointer-events-none font-semibold",a.tone==="empty"?"fill-ink-faint":"fill-ink"])},j(a.text),11,Mn)],40,Ln))),128)),b("g",Hn,[(k(!0),$(H,null,W(Q.value,a=>(k(),$("line",{key:`hover-${a.key}`,x1:a.x1,y1:a.y1,x2:a.x2,y2:a.y2,"stroke-width":"1.5","stroke-dasharray":"3 3","marker-end":"url(#dp-arrowhead)",class:"stroke-ink-muted"},null,8,qn))),128)),(k(!0),$(H,null,W(J.value,a=>(k(),$("line",{key:a.key,x1:a.x1,y1:a.y1,x2:a.x2,y2:a.y2,"stroke-width":a.chosen?2.5:1.5,"marker-end":a.chosen?"url(#dp-arrowhead-chosen)":"url(#dp-arrowhead)",class:se(a.chosen?"stroke-tone-active":"stroke-ink-muted")},[b("title",null,j(a.label),1)],10,Fn))),128))])],8,Tn))],32),u[2]||(u[2]=b("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Hover any cell to see which cells its value was read from. ",-1))]),_:1}))}}),nt=Y({__name:"DpView",setup(t){const e=un(),n=Me();function l(i){return e.dims.value.rows===1?`dp[${i.col}]`:`dp[${i.row}][${i.col}]`}function s(i){const g=e.view.chosen;return g!==null&&g.row===i.row&&g.col===i.col}const y=h(()=>e.view.deps.map(i=>({label:i.label,value:`${l(i)} = ${ve(i.value)}`,tone:s(i)?"good":"neutral"}))),w=h(()=>e.current.value===null?null:e.view.cursor!==null?`Computing ${l(e.view.cursor)}`:e.view.result!==null?"Finished — the answer is decoded from the table":e.view.path.length>0?"Tracing back through the branches that won":null),x=h(()=>{const i=e.current.value;return i&&Fe(i)});return(i,g)=>(k(),R(He,null,{stage:B(()=>[I(Nn,{table:c(e).table.value,axes:c(e).axes.value,recurrence:c(e).recurrence.value,cursor:c(e).view.cursor,deps:c(e).view.deps,chosen:c(e).view.chosen,path:c(e).view.path,"hover-cell":c(e).hoverCell.value,"hover-deps":c(e).hoverDeps.value,onHoverCell:g[0]||(g[0]=d=>c(e).setHoverCell(d))},null,8,["table","axes","recurrence","cursor","deps","chosen","path","hover-cell","hover-deps"])]),transport:B(()=>[I(qe,{speed:c(e).speed.value,"onUpdate:speed":g[1]||(g[1]=d=>c(e).speed.value=d),player:c(e),caption:x.value,blocked:!c(e).canRun.value},null,8,["speed","player","caption","blocked"])]),readout:B(()=>[I(kn,{"cells-filled":c(e).stats.value.cellsFilled,fillable:c(e).stats.value.fillable,rows:c(e).stats.value.rows,cols:c(e).stats.value.cols,"naive-calls":c(e).stats.value.naiveCalls,speedup:c(e).stats.value.speedup,steps:c(e).stepCount.value,"elapsed-ms":c(e).elapsedMs.value,status:c(e).status.value,result:c(e).view.result,truncated:c(e).truncated.value},null,8,["cells-filled","fillable","rows","cols","naive-calls","speedup","steps","elapsed-ms","status","result","truncated"])]),setup:B(()=>[I(Ne,{modelValue:c(e).algoKey.value,"onUpdate:modelValue":g[2]||(g[2]=d=>c(e).algoKey.value=d),algorithms:c(q),columns:2,disabled:!c(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),I(wn,{"algo-key":c(e).algoKey.value,input:c(e).input.value,"can-edit":c(e).canEdit.value,"onUpdate:input":g[3]||(g[3]=d=>c(e).setInput(d)),onShuffle:g[4]||(g[4]=d=>c(e).randomizeSeed())},null,8,["algo-key","input","can-edit"]),c(n)?V("",!0):(k(),R(dn,{key:0}))]),details:B(()=>[I(Ue,{headline:w.value,formula:c(e).view.explain,rows:y.value,empty:"Run a step to see how a cell was computed."},null,8,["headline","formula","rows"]),I(Pe,{lines:c(e).pseudocodeLines.value,source:c(e).sourceCode.value.text,"source-file":c(e).sourceCode.value.file,"active-line":c(e).activeLine.value,"active-source-lines":c(e).activeSourceLines.value},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}});export{nt as default};
