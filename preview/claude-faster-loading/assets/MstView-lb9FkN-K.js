import{a as ue}from"./index-DNFTRB8Z.js";import{c as Ce,N as Y,u as We}from"./useAudioCues-DhWA1r50.js";import{g as Ke,_ as Re}from"./GraphCanvas.vue_vue_type_script_setup_true_lang-C5NHaI4O.js";import{a as Ie,e as Be,v as Ue,w as me,b as oe,d as qe,f as Fe,u as ze,g as Se,r as ve,_ as X,t as ce,q as ae,s as J,n as I,o as U,T as Q}from"./tones-Cx0x5IA3.js";import{k as D,c as v,l as Pe,d as q,o as p,a as C,w as L,e as t,f as E,b as N,i as s,z as ie,C as Ve,A as ye,h as $,g as B,t as j,F as z,r as G,p as H,j as ee,D as Ge,q as He}from"./index-UKtPyOMS.js";import{_ as Ye,a as Xe,b as Je,c as Qe}from"./AvStatCell.vue_vue_type_script_setup_true_lang-6-HPP-F4.js";import{_ as Ze}from"./AvAlgorithmSelector.vue_vue_type_script_setup_true_lang-BWQHDsE3.js";import{_ as en,a as nn}from"./AvStatGrid.vue_vue_type_script_setup_true_lang-OH05vD0E.js";import{_ as tn}from"./CodePanel.vue_vue_type_script_setup_true_lang-DeD4OZJT.js";import{_ as sn}from"./AvExplainer.vue_vue_type_script_setup_true_lang-BIaX_Hy-.js";import{_ as ne}from"./AvButton.vue_vue_type_script_setup_true_lang-1nYqmpQf.js";import{_ as on}from"./AvTextField.vue_vue_type_script_setup_true_lang-9UosstJq.js";import{_ as an}from"./AvStatusPill.vue_vue_type_script_setup_true_lang-D2w2INKs.js";import{_ as Ee}from"./AvLegend.vue_vue_type_script_setup_true_lang-CNNnSGlq.js";const rn=`import type { DsuOp, DsuStep } from '@/types';
import { DisjointSet } from './disjointSet';
import { dsuSnap as snap, dsuDone as done, NO_WALK } from './_utils';

/**
 * Union-Find as a standalone visualization: run a user-composed *script* of
 * operations (\`union 3 4\`, \`find 7\`, ...) one observable step at a time.
 *
 * WHY A SCRIPT, AND NOT A COMMAND BUTTON. The two neighbouring data-structure
 * views — \`useBST\` and \`useHeap\` — take the other approach: each user command
 * animates once, immediately, through a small bespoke driver. That is the
 * right shape there, because a BST insert is a single self-contained gesture
 * with an obvious beginning and end. It is the wrong shape here, and the
 * reason is that the interesting property of a disjoint set is not what one
 * operation does — it is what a *sequence* of operations does to the tree
 * height. "Union by rank keeps the forest shallow" and "path compression
 * flattens what the unions built" are both claims about history, and you
 * cannot see either of them if each command replaces the last.
 *
 * Composing the script first and then pressing Run makes the whole history one
 * generator, which buys, for free and with no code:
 *
 *   - scrubbing and stepping *backwards* through the run (useStepPlayer keeps
 *     the snapshot tape; a command-at-a-time driver has nothing to rewind to),
 *   - a URL that reproduces the exact run rather than "whatever you clicked",
 *   - the same playback controls, speed slider and code panel every other
 *     continuous category already has.
 *
 * The cost is one extra interaction — you compose, then you run — and that is
 * a deliberate trade, not an oversight. This is a departure from the BST/Heap
 * pattern next door and it should stay one.
 *
 * The walk to the root is animated node by node before the compression is
 * applied, because those two states of the parent array *are* the lesson; see
 * the header of \`disjointSet.ts\` for why \`find\` is decomposed to allow it.
 *
 * Time: O(m · α(n)) for m operations. Space: O(n).
 */
export function* dsuScript(
  nodeCount: number,
  ops: readonly DsuOp[],
): Generator<DsuStep, void, undefined> {
  const n = Math.max(0, Math.floor(nodeCount));
  const dsu = new DisjointSet(n);

  // Out-of-range operations are dropped rather than clamped. Clamping would
  // silently rewrite \`union 9 12\` into \`union 9 7\` on a 8-node forest and then
  // animate a merge the user never asked for, which is worse than doing
  // nothing; the count is surfaced in the opening explain so the drop is not
  // silent either. \`DsuOpBuilder.vue\` rejects them at entry, so in the app this
  // only fires for a hand-edited URL.
  const inRange = (i: number | undefined) => i !== undefined && i >= 0 && i < n;
  const runnable = ops.filter((op) =>
    op.kind === 'union' ? inRange(op.a) && inRange(op.b) : inRange(op.a),
  );
  const dropped = ops.length - runnable.length;

  const skipped = dropped > 0 ? \` (\${dropped} operation(s) skipped: node out of range)\` : '';
  const intro = \`\${n} singleton sets — every node is its own parent, every rank 0\${skipped}.\`;
  yield snap(dsu, null, null, intro, NO_WALK, NO_WALK, 0);

  /**
   * One find, animated: a step per node on the way up, then a step for the
   * re-hang. Yields from a helper generator via \`yield*\` so both \`find\` and
   * the two finds inside a \`union\` share exactly one implementation — the
   * alternative, inlining the walk three times, is how the union path ends up
   * quietly animating differently from the standalone one.
   */
  function* animateFind(op: DsuOp, x: number): Generator<DsuStep, number, undefined> {
    const path = dsu.pathTo(x);

    const opening = \`find(\${x}): walking up from \${x} to its root.\`;
    yield snap(dsu, op, x, opening, [x], NO_WALK, 1);

    // Prefixes of the walk, so \`findPath\` grows one pointer at a time and the
    // forest highlights exactly how far up the walk has got.
    for (let i = 1; i < path.length; i++) {
      const node = path[i];
      const walked = path.slice(0, i + 1);
      const atRoot = i === path.length - 1;
      const why = atRoot
        ? \`\${node} is its own parent — that is the root of \${x}'s set.\`
        : \`parent[\${path[i - 1]}] = \${node}, still not a root — keep walking.\`;
      yield snap(dsu, op, node, why, walked, NO_WALK, 2);
    }

    const root = path[path.length - 1];
    const compressed = dsu.completeFind(path);

    const flattened =
      compressed.length === 0
        ? \`Nothing to compress: \${x} already pointed straight at root \${root}.\`
        : \`Path compression: \${compressed.join(', ')} now point straight at root \${root}.\`;
    yield snap(dsu, op, root, flattened, path, compressed, 3);

    return root;
  }

  for (const op of runnable) {
    if (op.kind === 'find') {
      yield* animateFind(op, op.a);
      continue;
    }

    const a = op.a;
    const b = op.b as number; // \`runnable\` already rejected a union without \`b\`.

    const opening = \`union(\${a}, \${b}): find both roots first.\`;
    yield snap(dsu, op, a, opening, NO_WALK, NO_WALK, 4);

    const rootA = yield* animateFind(op, a);
    const rootB = yield* animateFind(op, b);

    const found = \`Roots are \${rootA} and \${rootB}.\`;
    yield snap(dsu, op, rootB, found, NO_WALK, NO_WALK, 5);

    if (rootA === rootB) {
      const same = \`\${a} and \${b} are already in the same set — union does nothing.\`;
      yield snap(dsu, op, rootA, same, NO_WALK, NO_WALK, 6);
      continue;
    }

    // Read the ranks before linking: \`link\` may bump the survivor's, and the
    // explain string is describing the decision, not its aftermath.
    const rankA = dsu.rankOf(rootA);
    const rankB = dsu.rankOf(rootB);
    const tied = rankA === rankB;
    dsu.link(rootA, rootB);

    const winner = rankA >= rankB ? rootA : rootB;
    const loser = winner === rootA ? rootB : rootA;
    const merged = \`rank[\${rootA}]=\${rankA}, rank[\${rootB}]=\${rankB} — hang \${loser} under \${winner}.\`;
    yield snap(dsu, op, winner, merged, NO_WALK, NO_WALK, 7);

    if (tied) {
      const bumped = \`Ranks were equal, so rank[\${winner}] goes up to \${rankA + 1}.\`;
      yield snap(dsu, op, winner, bumped, NO_WALK, NO_WALK, 8);
    }
  }

  const sets = dsu.components === 1 ? '1 set' : \`\${dsu.components} sets\`;
  const closing = \`Script finished: \${sets} remain, deepest tree is \${dsu.maxDepth()} level(s).\`;
  yield done(dsu, closing, 9);
}
`,dn=`import type { GraphModel, MstStep } from '@/types';
import { DisjointSet } from './disjointSet';
import {
  byWeightThenId,
  createMstRun,
  describeEdge,
  edgeWeight,
  indexNodes,
  mstSnap as snap,
  mstDone as done,
  nodeLabels,
  NO_WALK,
  terminalExplain,
} from './_utils';

/**
 * Kruskal's algorithm — sort every edge by weight, then walk that list once,
 * accepting an edge whenever its two endpoints are still in different
 * components and rejecting it when they are not.
 *
 * This is the algorithm the whole category exists for. The greedy rule is
 * trivial to state and completely useless without an answer to "are these two
 * nodes already connected?", asked once per edge, on a structure that is
 * changing underneath the question. A disjoint set answers it in effectively
 * constant time; the obvious alternatives are all dramatically worse — a BFS
 * per edge is O(V·E), and maintaining an explicit component-id array means
 * relabelling half the nodes on every merge. So the visualization deliberately
 * renders the forest *alongside* the graph rather than only the finished tree:
 * watching two DSU trees merge at the instant an edge turns green is the point
 * being made, not a decoration on it.
 *
 * DISCONNECTED GRAPHS. Nothing here assumes the graph is connected, and the
 * loop is not allowed to pretend otherwise. When it isn't, the result is a
 * spanning *forest*: fewer than V-1 edges are accepted, \`components\` never
 * reaches 1, and the terminal snapshot says so in as many words (see
 * \`terminalExplain\`). \`generateGraph\` always lays a ring first so the app's own
 * graphs are connected, which is exactly why this case needs a test rather
 * than a demo — it would otherwise never be exercised until someone pasted in
 * their own graph.
 *
 * Time: O(E log E) — dominated by the sort, since the E find/union operations
 * are O(E · α(V)). Space: O(V + E).
 */
export function* kruskal(graph: GraphModel): Generator<MstStep, void, undefined> {
  const nodes = graph.nodes;
  const n = nodes.length;
  const slot = indexNodes(nodes);
  const labels = nodeLabels(nodes);

  const dsu = new DisjointSet(n);
  const run = createMstRun(dsu);

  // Copy before sorting: \`graph.edges\` belongs to the caller and is rendered
  // by the canvas in its own order, so sorting it in place would visibly
  // reshuffle the diagram the moment a run started.
  const ordered = [...graph.edges].sort(byWeightThenId);
  run.queue = ordered.map((edge) => edge.id);

  const sorted = \`Sorted \${ordered.length} edges by weight, lightest first.\`;
  yield snap(run, sorted, NO_WALK, 0);

  const singletons = \`\${n} singleton components — no node is connected to any other yet.\`;
  yield snap(run, singletons, NO_WALK, 1);

  for (let i = 0; i < ordered.length; i++) {
    const edge = ordered[i];
    const u = slot.get(edge.from);
    const v = slot.get(edge.to);
    // An edge naming a node the model does not contain is malformed input, not
    // a case to interpret; skipping it keeps the run going rather than
    // throwing inside a generator the player has already started.
    if (u === undefined || v === undefined) continue;

    const weight = edgeWeight(edge);
    run.considering = edge.id;
    run.queue = ordered.slice(i + 1).map((rest) => rest.id);

    // The two walks are captured *before* either find compresses anything, so
    // the forest panel highlights the pointers as they stood when this edge
    // came up — the same "walk first, flatten after" ordering the standalone
    // DSU view animates explicitly.
    const walk = [...dsu.pathTo(u), ...dsu.pathTo(v)];
    const looking = \`Considering \${describeEdge(labels, u, v)} (weight \${weight}) — same set?\`;
    yield snap(run, looking, walk, 2);

    const rootU = dsu.find(u);
    const rootV = dsu.find(v);

    if (rootU === rootV) {
      run.rejectedEdges.push(edge.id);
      const why = \`Both ends are in set \${rootU} already — this edge would close a cycle. Reject.\`;
      yield snap(run, why, walk, 3);
    } else {
      dsu.link(rootU, rootV);
      run.acceptedEdges.push(edge.id);
      run.totalWeight += weight;
      const why = \`Sets \${rootU} and \${rootV} were separate — accept, and merge them. Total \${run.totalWeight}.\`;
      yield snap(run, why, walk, 4);
    }

    // A spanning tree of a connected graph has exactly V-1 edges, so once that
    // many are accepted every remaining edge is guaranteed to be rejected.
    // Stopping is an optimisation, not a shortcut in the result.
    if (run.acceptedEdges.length === n - 1) {
      run.considering = null;
      run.queue = [];
      const early = \`\${n - 1} edges accepted — every node is connected, so the rest cannot help.\`;
      yield snap(run, early, NO_WALK, 5);
      break;
    }
  }

  run.considering = null;
  run.queue = [];
  yield done(run, terminalExplain(run, n, 'Kruskal'), 6);
}
`,ln=`import type { GraphEdge, GraphModel, MstStep } from '@/types';
import { DisjointSet } from './disjointSet';
import {
  byWeightThenId,
  createMstRun,
  describeEdge,
  edgeWeight,
  indexNodes,
  mstSnap as snap,
  mstDone as done,
  nodeLabels,
  NO_WALK,
  otherEnd,
  terminalExplain,
} from './_utils';

/**
 * Prim's algorithm — grow one tree outward from a root, repeatedly taking the
 * cheapest edge that crosses from the tree to a node outside it.
 *
 * WHAT \`MstStep.forest\` MEANS HERE, AND WHY IT IS NOT A LIE. \`MstStep\` carries
 * a \`DsuSnapshot\` because Kruskal is *driven* by a disjoint set. Prim is not:
 * it decides with an in-tree flag and a candidate list, and it would be
 * perfectly correct with no disjoint set anywhere. So the field could have
 * been made optional, or filled with a fake.
 *
 * It is neither. This generator keeps a real \`DisjointSet\` and calls a real
 * \`link\` on it every single time it accepts an edge — the same structure, the
 * same operation, maintained honestly. That is well-defined because Prim only
 * ever accepts an edge whose far endpoint is outside the tree, so every one of
 * those unions genuinely merges two different sets. The resulting forest is
 * therefore exactly true: the grown tree is one set, every not-yet-reached
 * node is still a singleton, and \`components\` counts down to 1 precisely when
 * (and only when) the graph turns out to be connected — the same meaning the
 * number has under Kruskal.
 *
 * The honest caveat, and the reason this comment exists: the counters describe
 * work Prim *does*, not work Prim *needs*. \`unions\` is the accepted-edge count
 * and is real. \`finds\` and \`compressions\` are non-zero only because \`link\` is
 * reached through the set's own \`find\`, which Prim would not otherwise perform
 * — they measure the bookkeeping, not a decision. That is why Kruskal's find
 * count is the interesting one and Prim's is not, and the stats panel should
 * be read with that in mind. Filling the field with zeros or with a fabricated
 * "one big set" array would have been the lie; running the structure for real
 * and being clear about which numbers carry meaning is not.
 *
 * The frontier is kept as a plain candidate array with a linear scan for the
 * minimum, rather than a binary heap. A heap would take this from O(V·E) to
 * O(E log V), and it is the wrong trade here twice over: the candidate list is
 * exactly what the edge panel draws, so it wants to be an inspectable list of
 * crossing edges rather than an array-encoded heap whose order means nothing
 * on screen; and the node counts this view generates (single digits to low
 * tens) make the difference unmeasurable. Swap in a heap the day this runs on
 * a graph large enough to notice — not before.
 *
 * "Lazy" deletion, also on purpose: an edge whose far endpoint joins the tree
 * by some other route is not removed eagerly, it is left in the list and
 * *rejected* when it comes up. That gives rejection the same visible meaning
 * it has in Kruskal — "this edge would close a cycle" — instead of having
 * edges silently vanish.
 *
 * DISCONNECTED GRAPHS. When the candidate list empties with nodes still
 * unreached, the tree cannot grow any further, so the run restarts from the
 * lowest-numbered unreached node and keeps going. The result is a spanning
 * forest, \`components\` settles above 1, and the terminal snapshot says so —
 * identical handling and identical wording to Kruskal, which is what makes
 * "Kruskal's total weight equals Prim's" hold on disconnected inputs too.
 *
 * Time: O(V · E) as written. Space: O(V + E).
 */
export function* prim(graph: GraphModel, rootId?: number): Generator<MstStep, void, undefined> {
  const nodes = graph.nodes;
  const n = nodes.length;
  const slot = indexNodes(nodes);
  const labels = nodeLabels(nodes);

  const dsu = new DisjointSet(n);
  const run = createMstRun(dsu);

  if (n === 0) {
    yield done(run, terminalExplain(run, n, 'Prim'), 6);
    return;
  }

  // Incident edges per DSU slot, carrying the edge object itself (weight and
  // id included) — \`graph.adjacency\` only holds neighbour ids, which is not
  // enough to decide anything or to name an edge in a snapshot.
  const incident: GraphEdge[][] = Array.from({ length: n }, () => []);
  const ends = new Map<string, [number, number]>();
  for (const edge of graph.edges) {
    const u = slot.get(edge.from);
    const v = slot.get(edge.to);
    if (u === undefined || v === undefined || u === v) continue;
    incident[u].push(edge);
    incident[v].push(edge);
    ends.set(edge.id, [u, v]);
  }

  const inTree = new Array<boolean>(n).fill(false);
  const candidates: GraphEdge[] = [];

  /** Bring \`i\` into the tree and offer every edge that now leaves it. */
  function join(i: number) {
    inTree[i] = true;
    for (const edge of incident[i]) {
      const [u, v] = ends.get(edge.id)!;
      if (!inTree[otherEnd(u, v, i)]) candidates.push(edge);
    }
  }

  /** Candidate ids in weight order — display only; the scan below finds its own min. */
  function queueIds(): string[] {
    return [...candidates].sort(byWeightThenId).map((edge) => edge.id);
  }

  const startSlot = rootId !== undefined && slot.has(rootId) ? slot.get(rootId)! : 0;
  join(startSlot);
  run.queue = queueIds();

  const opening = \`Starting from \${labels[startSlot] ?? startSlot}; the tree is that node alone.\`;
  yield snap(run, opening, NO_WALK, 0);

  const offered = \`\${candidates.length} edge(s) leave the tree — these are the candidates.\`;
  yield snap(run, offered, NO_WALK, 1);

  while (true) {
    if (candidates.length === 0) {
      const unreached = inTree.indexOf(false);
      if (unreached === -1) break;

      // No edge crosses the cut but nodes remain: this component is finished
      // and the rest of the graph is unreachable from it.
      run.considering = null;
      const stranded = \`No candidate crosses the cut, but \${labels[unreached] ?? unreached} is still unreached — that component is done. Restarting there.\`;
      yield snap(run, stranded, NO_WALK, 5);

      join(unreached);
      run.queue = queueIds();
      continue;
    }

    // Lightest candidate, breaking ties by edge id so the run is deterministic.
    let pick = 0;
    for (let k = 1; k < candidates.length; k++) {
      if (byWeightThenId(candidates[k], candidates[pick]) < 0) pick = k;
    }
    const edge = candidates[pick];
    candidates.splice(pick, 1);

    const [u, v] = ends.get(edge.id)!;
    const weight = edgeWeight(edge);
    run.considering = edge.id;
    run.queue = queueIds();

    const looking = \`Lightest candidate is \${describeEdge(labels, u, v)} (weight \${weight}).\`;
    yield snap(run, looking, NO_WALK, 2);

    // \`considering\` deliberately stays set through the decision step, exactly
    // as it does in Kruskal: the edge being painted green or red is the same
    // edge that was just under the cursor, and clearing it first would drop
    // the highlight a frame before the verdict is shown.
    const far = inTree[u] ? v : u;
    if (inTree[u] && inTree[v]) {
      run.rejectedEdges.push(edge.id);
      const why = \`Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.\`;
      yield snap(run, why, NO_WALK, 3);
      continue;
    }

    dsu.link(dsu.find(u), dsu.find(v));
    run.acceptedEdges.push(edge.id);
    run.totalWeight += weight;
    join(far);
    run.queue = queueIds();

    const why = \`Accept: \${labels[far] ?? far} joins the tree and offers its own edges. Total \${run.totalWeight}.\`;
    yield snap(run, why, NO_WALK, 4);
  }

  run.considering = null;
  run.queue = [];
  yield done(run, terminalExplain(run, n, 'Prim'), 6);
}
`,_e={dsu:{file:"dsuOps.ts",text:rn},kruskal:{file:"kruskal.ts",text:dn},prim:{file:"prim.ts",text:ln}},un=Ce(_e),cn={dsu:["parent[i] = i, rank[i] = 0        // n singleton sets","find(x):","  walk parent pointers up to the root","  re-hang every node walked onto the root   // path compression","union(a, b):","  ra = find(a); rb = find(b)","  if ra == rb: already one set — nothing to do","  hang the lower-rank root under the higher   // union by rank","  on a tie, the surviving root’s rank goes up by 1","done — every operation in the script has run"],kruskal:["sort every edge by weight, lightest first","parent[i] = i        // every node starts as its own component","for each edge (u, v) in that order","  if find(u) == find(v): reject — u and v are already connected","  else accept (u, v) and union(u, v)","  stop early once V - 1 edges have been accepted","done — spanning tree, or a spanning forest if the graph was disconnected"],prim:["pick a start node; the tree holds just that node","offer every edge leaving the tree as a candidate","take the lightest candidate","  if both its ends are already in the tree, drop it   // it would close a cycle","  otherwise accept it: its far end joins the tree and offers its own edges","no candidate left but nodes remain — restart from an unreached node","done — spanning tree, or a spanning forest if the graph was disconnected"]},be=n=>{if(n.kind!=="mst")return Y;const e=n.consideringEdge;return e===null?Y:n.acceptedEdges.includes(e)?["hit"]:n.rejectedEdges.includes(e)?["miss"]:["compare"]},hn=7,pn=6,gn=2,fn=n=>n.kind!=="dsu"?Y:n.line===hn?["hit"]:n.line===pn?["miss"]:n.line===gn?["compare"]:Y,Z={dsu:fn,kruskal:be,prim:be},re={algo:"kruskal",n:8,speed:60};function we(n){const e=r=>r>=0&&r<n;return{encodeOp:r=>r.kind==="union"?`u${r.a}.${r.b??r.a}`:`f${r.a}`,decodeOp:r=>{const u=/^([uf])(\d+)(?:\.(\d+))?$/.exec(r);if(u===null)return;const c=Number(u[2]);if(!e(c))return;if(u[1]==="f")return u[3]===void 0?{kind:"find",a:c}:void 0;if(u[3]===void 0)return;const h=Number(u[3]);return e(h)?{kind:"union",a:c,b:h}:void 0}}}function mn(n){return{algo:{ref:n.algoKey,encode:e=>e===re.algo?null:e,decode:e=>qe(ue,e)},n:{ref:n.nodeCount,encode:e=>e===re.n?null:String(e),decode:e=>oe(e,$e,Oe),debounceMs:250},speed:{ref:n.speed,encode:e=>e===re.speed?null:String(e),decode:e=>oe(e,1,100),debounceMs:250},seed:{ref:n.seed,encode:Be,decode:Ie},start:{ref:n.startId,encode:e=>e===null?null:String(e),decode:e=>oe(e,0,9999)},ops:{ref:n.opScript,encode:e=>{const r=we(n.nodeCount.value),u=me(e,r),c=le(n.nodeCount.value,n.seed.value);return u===me(c,r)?null:u},decode:e=>Ue(e,we(n.nodeCount.value))}}}const de=8,$e=3,Oe=14,vn=20;function ke(n){return{parent:Array.from({length:n},(e,r)=>r),rank:new Array(n).fill(0),setSize:new Array(n).fill(1),findPath:[],compressed:[],finds:0,unions:0,compressions:0,maxDepth:0}}function le(n,e){const r=Se(e),u=Math.max(2,n),c=[];for(let h=0;h<Math.min(6,u-1);h++)c.push({kind:"union",a:r.int(0,u-1),b:r.int(0,u-1)});for(let h=0;h<3;h++)c.push({kind:"find",a:r.int(0,u-1)});return c}function yn(n={}){const{audio:e=!0}=n,r=We(),u=D("kruskal"),c=D(de),h=D(60),_=D(ve()),w=D([]),k=D(null),y=D({nodes:[],edges:[],adjacency:new Map}),m=D(ke(de)),o=Pe({consideringEdge:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0,components:de}),b=D(null),f=D(null),d=D(null),a=v(()=>ue[u.value]),l=v(()=>a.value.mode==="dsu"),g=v(()=>[...y.value.edges].sort((i,S)=>{const A=(i.weight??1)-(S.weight??1);return A!==0?A:i.id.localeCompare(S.id)}));function O(i,S){let A=S;for(let W=0;W<i.length&&i[A]!==A;W++)A=i[A];return A}const T=v(()=>new Map(y.value.nodes.map((i,S)=>[i.id,S]))),K=v(()=>{const i=new Map;for(const S of o.rejectedEdges)i.set(S,"rejected");for(const S of o.acceptedEdges)i.set(S,"accepted");return o.consideringEdge!==null&&!i.has(o.consideringEdge)&&i.set(o.consideringEdge,"considering"),i}),F=v(()=>{const i=new Map,S=new Set(o.acceptedEdges);for(const W of y.value.edges)S.has(W.id)&&(i.set(W.from,"accepted"),i.set(W.to,"accepted"));const A=y.value.edges.find(W=>W.id===o.consideringEdge);return A&&(i.set(A.from,"considering"),i.set(A.to,"considering")),i}),P=v(()=>{var A;const i=new Map;if(l.value)return i;const S=m.value.parent;for(const W of y.value.nodes){const se=T.value.get(W.id);if(se===void 0||se>=S.length)continue;const fe=O(S,se);i.set(W.id,`set ${((A=y.value.nodes[fe])==null?void 0:A.label)??fe}`)}return i}),V=v(()=>({finds:m.value.finds,unions:m.value.unions,compressions:m.value.compressions,maxDepth:m.value.maxDepth,totalWeight:o.totalWeight,components:o.components}));function M(){o.consideringEdge=null,o.acceptedEdges=[],o.rejectedEdges=[],o.queue=[],o.totalWeight=0,o.components=l.value?c.value:y.value.nodes.length}function R(){m.value=ke(l.value?c.value:y.value.nodes.length),b.value=null,f.value=null,d.value=null,M()}const x=Fe({speed:h,createGenerator:()=>{R();const i=a.value;if(i.mode==="dsu")return i.generator(c.value,[...w.value]);if(y.value.nodes.length===0)return null;const S=typeof k.value=="number"?k.value:y.value.nodes[0].id;return i.generator(y.value,S)},applyStep:i=>{if(m.value=i.forest,d.value=i.explain,i.kind==="dsu"){b.value=i.op,f.value=i.active,o.consideringEdge=null,o.acceptedEdges=[],o.rejectedEdges=[],o.queue=[],o.totalWeight=0,o.components=i.forest.parent.filter((S,A)=>S===A).length;return}b.value=null,f.value=null,o.consideringEdge=i.consideringEdge,o.acceptedEdges=i.acceptedEdges,o.rejectedEdges=i.rejectedEdges,o.queue=i.queue,o.totalWeight=i.totalWeight,o.components=i.components},clearStep:R,onAdvance:e?i=>{var S;return r.play(((S=Z[u.value])==null?void 0:S.call(Z,i))??Y)}:void 0});function te(i=!1){var A;y.value=Ke(c.value,Se(_.value),{weighted:!0,maxWeight:vn}),i&&k.value!==null&&y.value.adjacency.has(k.value)||(k.value=((A=y.value.nodes[0])==null?void 0:A.id)??null),x.reset()}function he(i){x.canEdit.value&&(w.value=[...i],x.reset())}function pe(){he(le(c.value,_.value))}function Ae(i){x.canEdit.value&&y.value.adjacency.has(i)&&(k.value=i)}function Te(){_.value=ve(),te(),pe()}const je=v(()=>{var i;return((i=x.current.value)==null?void 0:i.line)??null}),Ne=v(()=>cn[u.value]??[]),Me=v(()=>_e[u.value]),De=v(()=>{var S;const i=(S=x.current.value)==null?void 0:S.line;return i===void 0?[]:un(u.value).get(i)??[]}),Le=v(()=>u.value in Z),{hydrated:ge}=ze(mn({algoKey:u,nodeCount:c,speed:h,seed:_,startId:k,opScript:w}));return te(ge.has("start")),ge.has("ops")||(w.value=le(c.value,_.value)),{algoKey:u,nodeCount:c,speed:h,seed:_,opScript:w,startId:k,graph:y,sortedEdges:g,forest:m,highlights:o,activeOp:b,activeNode:f,explain:d,stats:V,nodeTone:F,edgeTone:K,nodeBadge:P,currentAlgo:a,isDsuMode:l,activeLine:je,pseudocodeLines:Ne,sourceCode:Me,activeSourceLines:De,hasSoundCues:Le,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,delayMs:x.delayMs,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,generate:te,setOpScript:he,randomizeOpScript:pe,randomizeSeed:Te,setStart:Ae,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const bn=q({__name:"MstGuide",setup(n){return(e,r)=>(p(),C(sn,{"remember-as":"mst",title:"How to read this",summary:"A disjoint set answers one question fast: are these two nodes already connected?","start-open":""},{default:L(()=>[...r[0]||(r[0]=[t("p",{class:"mb-3 text-ink-muted"},[E(" A "),t("b",null,"disjoint-set forest"),E(" (union-find) partitions a collection of elements into groups — here, nodes into the components they belong to — and supports exactly two operations: "),t("code",{class:"font-mono text-xs"},"find(x)"),E(", which returns the group's representative, and "),t("code",{class:"font-mono text-xs"},"union(a, b)"),E(", which merges two groups into one. Two elements are in the same group precisely when "),t("code",{class:"font-mono text-xs"},"find"),E(" returns the same answer for both. The forest panel on the right draws exactly that: an arrow from each node to its parent, with a self-pointing root marking a group's representative. ")],-1),t("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Two optimizations, one payoff ",-1),t("ul",{class:"mb-4 space-y-2 text-ink-muted"},[t("li",null,[t("b",null,"Union by rank."),E(" When two trees merge, the shallower one is hung under the deeper one, never the other way round. Do this consistently and a forest built from n elements can never get deeper than log₂(n) — the Stats panel's "),t("b",null,"Max Depth"),E(" is that bound made visible, not just another counter. ")]),t("li",null,[t("b",null,"Path compression."),E(" Every "),t("code",{class:"font-mono text-xs"},"find"),E(" re-hangs every node it walked through directly onto the root it found. The next "),t("code",{class:"font-mono text-xs"},"find"),E(" on any of those nodes is then one hop instead of a walk — watch the forest panel's nodes flip from "),t("span",{class:"font-semibold text-tone-probe-ink"},"on find path"),E(" to "),t("span",{class:"font-semibold text-tone-settled-ink"},"re-hung"),E(" the instant this happens. ")])],-1),t("p",{class:"mb-4 text-ink-muted"},[E(" Neither optimization is required for correctness — a disjoint set built without them still answers "),t("code",{class:"font-mono text-xs"},"find"),E(" and "),t("code",{class:"font-mono text-xs"},"union"),E(" correctly, just slowly, degenerating toward a linked list under an unlucky sequence of unions. Together they bring every operation down to "),t("code",{class:"font-mono text-xs"},"O(α(n))"),E(" amortized — "),t("code",{class:"font-mono text-xs"},"α"),E(' being the inverse Ackermann function, which is under 5 for any n you could ever construct. That is "constant time" in every practical sense. ')],-1),t("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why Kruskal needs exactly this ",-1),t("p",{class:"mb-2 text-ink-muted"},[E(` Kruskal's rule is trivial to state — sort every edge by weight, then accept it unless its two endpoints are already connected — and completely useless without a fast answer to "already connected?", asked once per edge, on a component structure that is changing under the question as edges get accepted. A disjoint set is the one structure built to answer that question near-instantly: `),t("code",{class:"font-mono text-xs"},"find(u) === find(v)"),E(" is the whole cycle check, and "),t("code",{class:"font-mono text-xs"},"union(u, v)"),E(" is the whole merge. The two obvious alternatives are both dramatically worse — re-running a traversal from scratch per edge to check connectivity is O(E) work E times over, and maintaining an explicit component-id array means relabelling half the graph on every merge. ")],-1),t("p",{class:"text-ink-faint"},` Prim doesn't strictly need one — it could track "in the tree / not in the tree" with a plain boolean array — but this visualization runs a real disjoint set underneath it anyway, purely so both algorithms render through the same forest panel. See prim.ts's own header comment for exactly which of its counters are meaningful as a result and which are just bookkeeping. `,-1)])]),_:1}))}}),wn={class:"space-y-4"},kn=q({__name:"MstControls",props:{nodeCount:{},seed:{},canEdit:{type:Boolean}},emits:["update:nodeCount","update:seed","randomize"],setup(n,{emit:e}){const r=e;function u(c){const h=Number(c);Number.isInteger(h)&&r("update:seed",h)}return(c,h)=>(p(),C(X,{title:"Options"},{default:L(()=>[t("div",wn,[N(Ye,{label:"Node count","model-value":n.nodeCount,min:s($e),max:s(Oe),disabled:!n.canEdit,"onUpdate:modelValue":h[0]||(h[0]=_=>r("update:nodeCount",_))},null,8,["model-value","min","max","disabled"]),N(on,{label:"Seed",monospace:"","model-value":String(n.seed),disabled:!n.canEdit,"onUpdate:modelValue":u},null,8,["model-value","disabled"])]),N(ne,{variant:"neutral",class:"mt-4 w-full",disabled:!n.canEdit,onClick:h[1]||(h[1]=_=>r("randomize"))},{default:L(()=>[N(Xe,{name:"shuffle"}),h[2]||(h[2]=E(" Shuffle ",-1))]),_:1},8,["disabled"]),h[3]||(h[3]=t("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Node count, seed & algorithm lock while a run is in progress. ",-1))]),_:1}))}}),xn={class:"flex flex-wrap items-end gap-2"},Sn={class:"block"},En=["disabled"],_n={class:"block w-16"},$n=["max","disabled"],On={key:0,class:"block w-16"},An=["max","disabled"],Tn={key:0,class:"mt-1.5 text-xs text-danger"},jn={class:"mt-1.5 text-xs text-ink-faint"},Nn={class:"mt-4"},Mn={key:0,class:"text-sm text-ink-faint"},Dn={key:1,class:"max-h-48 space-y-1 overflow-y-auto pr-1"},Ln={class:"font-mono font-semibold text-ink"},Cn=["disabled","aria-label","onClick"],Wn={class:"mt-4 grid grid-cols-2 gap-2"},Kn=q({__name:"DsuOpBuilder",props:{ops:{},nodeCount:{},canEdit:{type:Boolean}},emits:["update:ops","randomize"],setup(n,{emit:e}){const r=n,u=e,c=D("union"),h=D("0"),_=D("0"),w=D(null),k=v(()=>Math.max(0,r.nodeCount-1));function y(d){const a=Number(d);return!Number.isInteger(a)||a<0||a>k.value?null:a}function m(d){return d.kind==="union"?`union(${d.a}, ${d.b})`:`find(${d.a})`}function o(){if(!r.canEdit)return;const d=y(h.value);if(d===null){w.value=`Node index must be a whole number from 0 to ${k.value}.`;return}if(c.value==="find"){w.value=null,u("update:ops",[...r.ops,{kind:"find",a:d}]);return}const a=y(_.value);if(a===null){w.value=`Node index must be a whole number from 0 to ${k.value}.`;return}w.value=null,u("update:ops",[...r.ops,{kind:"union",a:d,b:a}])}function b(d){r.canEdit&&u("update:ops",r.ops.filter((a,l)=>l!==d))}function f(){r.canEdit&&u("update:ops",[])}return(d,a)=>(p(),C(X,{title:"Operation Script"},{default:L(()=>[t("div",xn,[t("label",Sn,[a[5]||(a[5]=t("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," Op ",-1)),ie(t("select",{"onUpdate:modelValue":a[0]||(a[0]=l=>c.value=l),disabled:!n.canEdit,class:"rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},[...a[4]||(a[4]=[t("option",{value:"union"},"union",-1),t("option",{value:"find"},"find",-1)])],8,En),[[Ve,c.value]])]),t("label",_n,[a[6]||(a[6]=t("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," a ",-1)),ie(t("input",{"onUpdate:modelValue":a[1]||(a[1]=l=>h.value=l),type:"number",min:0,max:k.value,disabled:!n.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,$n),[[ye,h.value]])]),c.value==="union"?(p(),$("label",On,[a[7]||(a[7]=t("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," b ",-1)),ie(t("input",{"onUpdate:modelValue":a[2]||(a[2]=l=>_.value=l),type:"number",min:0,max:k.value,disabled:!n.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,An),[[ye,_.value]])])):B("",!0),N(ne,{variant:"quiet",disabled:!n.canEdit,onClick:o},{default:L(()=>[...a[8]||(a[8]=[E("Add",-1)])]),_:1},8,["disabled"])]),w.value?(p(),$("p",Tn,j(w.value),1)):B("",!0),t("p",jn,"Valid nodes for this forest: 0 to "+j(k.value)+".",1),t("div",Nn,[n.ops.length===0?(p(),$("p",Mn," No operations yet — add one above, or generate a random script. ")):(p(),$("ol",Dn,[(p(!0),$(z,null,G(n.ops,(l,g)=>(p(),$("li",{key:g,class:"flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 text-xs"},[t("span",Ln,j(g+1)+". "+j(m(l)),1),t("button",{type:"button",disabled:!n.canEdit,class:"rounded px-1.5 py-0.5 text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-50","aria-label":`Remove ${m(l)}`,onClick:O=>b(g)}," ✕ ",8,Cn)]))),128))]))]),t("div",Wn,[N(ne,{variant:"quiet",disabled:!n.canEdit||n.ops.length===0,onClick:f},{default:L(()=>[...a[9]||(a[9]=[E(" Clear ",-1)])]),_:1},8,["disabled"]),N(ne,{variant:"quiet",disabled:!n.canEdit,onClick:a[3]||(a[3]=l=>u("randomize"))},{default:L(()=>[...a[10]||(a[10]=[E(" Random script ",-1)])]),_:1},8,["disabled"])]),a[11]||(a[11]=t("p",{class:"mt-3 text-xs text-ink-faint"}," Compose the whole script, then press Run — see the guide above for why one continuous history is the point. ",-1))]),_:1}))}}),Rn=q({__name:"MstStats",props:{stats:{},status:{},isDsuMode:{type:Boolean,default:!1}},setup(n){const e=n,r=v(()=>[{label:"Finds",value:e.stats.finds.toLocaleString()},{label:"Unions",value:e.stats.unions.toLocaleString()},{label:"Compressions",value:e.stats.compressions.toLocaleString()},{label:"Max Depth",value:e.stats.maxDepth.toLocaleString()},{label:"MST Weight",value:e.isDsuMode?"—":e.stats.totalWeight.toLocaleString()},{label:"Components",value:e.stats.components.toLocaleString()}]);return(u,c)=>(p(),C(X,{title:"Stats"},{header:L(()=>[N(an,{status:n.status},null,8,["status"])]),default:L(()=>[N(en,{cells:r.value,columns:3},null,8,["cells"])]),_:1}))}}),In={xSpacing:46,ySpacing:54,xMargin:30,yMargin:28,rootGap:1};function Bn(n,e={}){const{xSpacing:r,ySpacing:u,xMargin:c,yMargin:h,rootGap:_}={...In,...e},w=n.length,k=Array.from({length:w},()=>[]),y=[];for(let g=0;g<w;g++){const O=n[g];O===g?y.push(g):O>=0&&O<w&&k[O].push(g)}const m=new Map,o=[],b=new Set;let f=0;function d(g){const O=[{id:g,depth:0,cursor:0}];for(b.add(g);O.length>0;){const T=O[O.length-1],K=k[T.id];if(T.cursor<K.length){const M=K[T.cursor];if(T.cursor+=1,b.has(M))continue;b.add(M),O.push({id:M,depth:T.depth+1,cursor:0});continue}O.pop();const F=K.map(M=>m.get(M)).filter(M=>M!==void 0);let P,V;if(F.length===0){const M=f;f+=1,P=c+M*r,V=[M,M]}else{const M=F.map(R=>R.x);P=(Math.min(...M)+Math.max(...M))/2,V=[Math.min(...F.map(R=>R.span[0])),Math.max(...F.map(R=>R.span[1]))]}m.set(T.id,{id:T.id,x:P,y:h+T.depth*u,depth:T.depth,parent:T.id===n[T.id]?null:n[T.id],span:V})}}for(const g of y)f>0&&(f+=_),d(g);const a=[...m.values()].sort((g,O)=>g.id-O.id);for(const g of a)g.parent!==null&&m.has(g.parent)&&o.push({from:g.parent,to:g.id});const l=a.reduce((g,O)=>Math.max(g,O.depth),0);return{nodes:a,edges:o,slotCount:f,width:Math.max(c*2,c*2+Math.max(0,f-1)*r),height:h*2+l*u}}const Un={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},qn={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Fn={key:0,class:"py-8 text-center text-sm text-ink-faint"},zn={class:"overflow-x-auto rounded-xl bg-surface-alt p-3"},Pn=["viewBox","width","height"],Vn=["x1","y1","x2","y2"],Gn=["cx","cy"],Hn=["cx","cy"],Yn=["x","y"],Xn=["x","y"],Jn={class:"flex flex-wrap gap-1.5"},Qn={class:"w-full bg-line/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},Zn={class:"py-1 font-mono text-sm font-semibold text-ink"},et={class:"mt-3 text-center text-xs text-ink-faint"},xe=q({__name:"DsuForest",props:{parent:{},setSize:{default:()=>[]},rank:{default:()=>[]},findPath:{default:()=>[]},compressed:{default:()=>[]},active:{default:null},labels:{default:()=>[]},title:{default:"Disjoint-Set Forest"},hint:{default:"Each tree is one set. An arrow points from a node to its parent; a node pointing at itself is a root."}},setup(n){const e=n,r={cursor:J.active,compressed:J.settled,path:J.probe,root:"fill-accent",default:J.idle},u={cursor:`${I.active} ${U.active}`,compressed:`${I.settled} ${U.settled}`,path:`${I.probe} ${U.probe}`,root:"border-accent/60 bg-accent-soft",default:`${I.idle} ${U.idle}`},c=ce([{tone:"probe",label:"On find path"},{tone:"settled",label:"Re-hung"},{tone:"active",label:"Cursor"}]),h=v(()=>new Set(e.findPath)),_=v(()=>new Set(e.compressed)),w=v(()=>Bn(e.parent)),k=v(()=>new Map(w.value.nodes.map(d=>[d.id,d])));function y(d){return d===e.active?"cursor":_.value.has(d)?"compressed":h.value.has(d)?"path":e.parent[d]===d?"root":"default"}function m(d){return e.labels[d]??String(d)}const o=v(()=>e.parent.length===0);function b(d){return e.parent[d]!==d?null:e.rank[d]??null}function f(d){return e.parent[d]!==d?null:e.setSize[d]??null}return(d,a)=>(p(),C(X,{class:"flex flex-col"},{default:L(()=>[t("div",Un,[t("h2",qn,j(n.title),1),a[0]||(a[0]=t("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[t("span",{class:"flex items-center gap-1.5"},[t("i",{class:"h-3 w-3 rounded-mark bg-accent"}),E("Root")])],-1)),N(Ee,{items:s(c)},null,8,["items"])]),o.value?(p(),$("p",Fn,"The forest is empty.")):(p(),$(z,{key:1},[t("div",zn,[(p(),$("svg",{viewBox:`0 0 ${w.value.width} ${w.value.height}`,width:w.value.width,height:w.value.height,class:"mx-auto block max-h-[42vh] w-full",preserveAspectRatio:"xMidYMid meet"},[(p(!0),$(z,null,G(w.value.edges,l=>{var g,O,T,K;return p(),$("line",{key:`${l.from}-${l.to}`,x1:(g=k.value.get(l.to))==null?void 0:g.x,y1:(O=k.value.get(l.to))==null?void 0:O.y,x2:(T=k.value.get(l.from))==null?void 0:T.x,y2:(K=k.value.get(l.from))==null?void 0:K.y,"stroke-width":"2",class:H(h.value.has(l.to)&&!_.value.has(l.to)?s(ae).probe:_.value.has(l.to)?s(ae).settled:s(ae).idle)},null,10,Vn)}),128)),(p(!0),$(z,null,G(w.value.nodes,l=>(p(),$("g",{key:l.id},[l.parent===null?(p(),$("circle",{key:0,cx:l.x,cy:l.y-15,r:"6",fill:"none","stroke-width":"1.5",class:"stroke-accent/60"},null,8,Gn)):B("",!0),t("circle",{cx:l.x,cy:l.y,r:"14",class:H(["transition-colors duration-150 ease-out",r[y(l.id)]])},null,10,Hn),t("text",{x:l.x,y:l.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},j(m(l.id)),9,Yn),b(l.id)!==null?(p(),$("text",{key:1,x:l.x,y:l.y+25,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"}," rank "+j(b(l.id))+" · "+j(f(l.id)),9,Xn)):B("",!0)]))),128))],8,Pn))]),a[1]||(a[1]=t("h3",{class:"mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," parent[] ",-1)),t("div",Jn,[(p(!0),$(z,null,G(n.parent,(l,g)=>(p(),$("div",{key:g,class:H(["flex w-11 flex-col items-center overflow-hidden rounded-lg border transition-colors",u[y(g)]])},[t("div",Qn,j(g),1),t("div",Zn,j(l),1)],2))),128))]),t("p",et,j(n.hint),1)],64))]),_:1}))}}),nt={class:"mb-3 flex flex-wrap items-center justify-between gap-2"},tt={class:"text-xs text-ink-faint"},st={key:0,class:"py-6 text-center text-sm text-ink-faint"},ot=["data-active"],at={class:"flex items-center gap-2"},it={class:"font-mono font-semibold text-ink"},rt={class:"font-mono text-ink-muted"},dt=q({__name:"EdgeList",props:{edges:{},nodes:{},consideringEdge:{},acceptedEdges:{},rejectedEdges:{}},setup(n){const e=n,r=ce([{tone:"idle",label:"Pending"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),u={pending:I.idle,considering:`${I.probe} ${U.probe}`,accepted:`${I.settled} ${U.settled}`,rejected:`${I.rejected} ${U.rejected}`},c={pending:Q.idle,considering:Q.probe,accepted:Q.settled,rejected:Q.rejected},h=v(()=>new Set(e.acceptedEdges)),_=v(()=>new Set(e.rejectedEdges)),w=v(()=>new Map(e.nodes.map(f=>[f.id,f.label])));function k(f){return w.value.get(f)??String(f)}function y(f){return h.value.has(f.id)?"accepted":_.value.has(f.id)?"rejected":f.id===e.consideringEdge?"considering":"pending"}const m=v(()=>e.acceptedEdges.length),o=v(()=>e.rejectedEdges.length),b=D(null);return ee(()=>e.consideringEdge,async()=>{var d,a;if(e.consideringEdge===null)return;await Ge();const f=(d=b.value)==null?void 0:d.querySelector('[data-active="true"]');(a=f==null?void 0:f.scrollIntoView)==null||a.call(f,{block:"nearest"})}),(f,d)=>(p(),C(X,{title:"Edge Queue"},{default:L(()=>[t("div",nt,[N(Ee,{items:s(r)},null,8,["items"]),t("p",tt,j(m.value)+" accepted · "+j(o.value)+" rejected · "+j(n.edges.length)+" total ",1)]),n.edges.length===0?(p(),$("p",st," No edges yet — generate a graph to build the queue. ")):(p(),$("ol",{key:1,ref_key:"list",ref:b,class:"max-h-72 space-y-1 overflow-y-auto pr-1"},[(p(!0),$(z,null,G(n.edges,a=>(p(),$("li",{key:a.id,"data-active":a.id===n.consideringEdge,class:H(["flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors",u[y(a)]])},[t("span",at,[t("i",{class:H(["h-2.5 w-2.5 flex-none rounded-full",c[y(a)]])},null,2),t("span",it,j(k(a.from))+" – "+j(k(a.to)),1)]),t("span",rt,"w="+j(a.weight??1),1)],10,ot))),128))],512)),d[0]||(d[0]=t("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Lightest edges first — the exact order Kruskal considers them in. ",-1))]),_:1}))}}),St=q({__name:"MstView",setup(n){const e=yn(),r=He();ee(e.nodeCount,()=>{e.canEdit.value&&e.generate()}),ee(e.seed,()=>{e.canEdit.value&&e.generate()}),ee(e.algoKey,()=>{e.isDone.value&&e.reset()});const u=ce([{tone:"idle",label:"Idle"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),c=v(()=>e.isDsuMode.value?[]:e.graph.value.nodes.map(m=>m.label)),h=v(()=>e.canEdit.value&&e.algoKey.value==="prim"),_=v(()=>e.algoKey.value==="prim"?"Click a node to set Prim's starting point — the tree grows outward from there.":"Kruskal has no starting point: edges are accepted strictly by weight, regardless of position."),w=v(()=>{if(e.isDsuMode.value){const o=e.activeOp.value;return o?o.kind==="union"?`union(${o.a}, ${o.b})`:`find(${o.a})`:null}const m=e.graph.value.edges.find(o=>o.id===e.highlights.consideringEdge);return m?`considering ${m.from}–${m.to} (weight ${m.weight??1})`:null}),k=v(()=>e.isDsuMode.value?[{label:"Active node",value:e.activeNode.value===null?"—":String(e.activeNode.value)},{label:"Sets remaining",value:String(e.stats.value.components)}]:[{label:"Accepted",value:String(e.highlights.acceptedEdges.length),tone:"good"},{label:"Rejected",value:String(e.highlights.rejectedEdges.length),tone:e.highlights.rejectedEdges.length>0?"warn":"neutral"},{label:"Components left",value:String(e.highlights.components)}]),y=v(()=>{var m;return((m=e.current.value)==null?void 0:m.explain)??null});return(m,o)=>(p(),C(Je,null,{stage:L(()=>[s(e).isDsuMode.value?(p(),C(xe,{key:1,parent:s(e).forest.value.parent,"set-size":s(e).forest.value.setSize,rank:s(e).forest.value.rank,"find-path":s(e).forest.value.findPath,compressed:s(e).forest.value.compressed,active:s(e).activeNode.value,labels:c.value,title:"Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])):(p(),C(Re,{key:0,nodes:s(e).graph.value.nodes,edges:s(e).graph.value.edges,"node-tone":s(e).nodeTone.value,"edge-tone":s(e).edgeTone.value,"node-badge":s(e).nodeBadge.value,"show-weights":!0,legend:s(u),title:"Graph",hint:_.value,"start-id":s(e).startId.value,"can-edit":h.value,onSetStart:o[0]||(o[0]=b=>s(e).setStart(b))},null,8,["nodes","edges","node-tone","edge-tone","node-badge","legend","hint","start-id","can-edit"]))]),transport:L(()=>[N(Qe,{speed:s(e).speed.value,"onUpdate:speed":o[1]||(o[1]=b=>s(e).speed.value=b),player:s(e),caption:y.value},null,8,["speed","player","caption"])]),readout:L(()=>[N(Rn,{stats:s(e).stats.value,status:s(e).status.value,"is-dsu-mode":s(e).isDsuMode.value},null,8,["stats","status","is-dsu-mode"])]),setup:L(()=>[N(Ze,{modelValue:s(e).algoKey.value,"onUpdate:modelValue":o[2]||(o[2]=b=>s(e).algoKey.value=b),algorithms:s(ue),title:"Algorithm",columns:3,disabled:!s(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),N(kn,{"node-count":s(e).nodeCount.value,seed:s(e).seed.value,"can-edit":s(e).canEdit.value,"onUpdate:nodeCount":o[3]||(o[3]=b=>s(e).nodeCount.value=b),"onUpdate:seed":o[4]||(o[4]=b=>s(e).seed.value=b),onRandomize:o[5]||(o[5]=b=>s(e).randomizeSeed())},null,8,["node-count","seed","can-edit"]),s(e).isDsuMode.value?(p(),C(Kn,{key:0,ops:s(e).opScript.value,"node-count":s(e).nodeCount.value,"can-edit":s(e).canEdit.value,"onUpdate:ops":o[6]||(o[6]=b=>s(e).setOpScript(b)),onRandomize:o[7]||(o[7]=b=>s(e).randomizeOpScript())},null,8,["ops","node-count","can-edit"])):B("",!0),s(r)?B("",!0):(p(),C(bn,{key:1}))]),details:L(()=>[N(nn,{headline:s(e).explain.value,formula:w.value,rows:k.value},null,8,["headline","formula","rows"]),s(e).isDsuMode.value?B("",!0):(p(),C(xe,{key:0,parent:s(e).forest.value.parent,"set-size":s(e).forest.value.setSize,rank:s(e).forest.value.rank,"find-path":s(e).forest.value.findPath,compressed:s(e).forest.value.compressed,active:s(e).activeNode.value,labels:c.value,title:"Underlying Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])),s(e).isDsuMode.value?B("",!0):(p(),C(dt,{key:1,edges:s(e).sortedEdges.value,nodes:s(e).graph.value.nodes,"considering-edge":s(e).highlights.consideringEdge,"accepted-edges":s(e).highlights.acceptedEdges,"rejected-edges":s(e).highlights.rejectedEdges},null,8,["edges","nodes","considering-edge","accepted-edges","rejected-edges"])),N(tn,{lines:s(e).pseudocodeLines.value,source:s(e).sourceCode.value.text,"source-file":s(e).sourceCode.value.file,"active-line":s(e).activeLine.value,"active-source-lines":s(e).activeSourceLines.value,title:"Code"},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}});export{St as default};
