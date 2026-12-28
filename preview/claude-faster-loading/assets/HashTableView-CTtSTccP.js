import{h as K,a as ie,n as W,D as le,b as de,c as Y,e as ze}from"./index-DNrwxIvJ.js";import{c as qe,N as Ae,u as Ke}from"./useAudioCues-DhWA1r50.js";import{a as Le,e as Pe,v as _e,w as Q,b as B,d as J,u as Ne,f as Me,r as ee,g as ce,_ as D,t as Re,n as j,x as U}from"./tones-Cx0x5IA3.js";import{k as H,l as te,j as he,c as v,d as q,o as g,a as O,w as E,e as n,f as b,b as $,h as T,t as C,g as P,r as _,i as r,F as N,y as De,p as z,n as ne,q as Be}from"./index-UKtPyOMS.js";import{_ as ae,b as je,c as Ue}from"./AvStatCell.vue_vue_type_script_setup_true_lang-6-HPP-F4.js";import{_ as Ve}from"./AvAlgorithmSelector.vue_vue_type_script_setup_true_lang-BWQHDsE3.js";import{_ as Ge,a as We}from"./AvStatGrid.vue_vue_type_script_setup_true_lang-OH05vD0E.js";import{_ as Ye}from"./AvExplainer.vue_vue_type_script_setup_true_lang-BIaX_Hy-.js";import{_ as A}from"./AvButton.vue_vue_type_script_setup_true_lang-1nYqmpQf.js";import{_ as Xe}from"./AvTextField.vue_vue_type_script_setup_true_lang-9UosstJq.js";import{_ as Ze}from"./AvLegend.vue_vue_type_script_setup_true_lang-CNNnSGlq.js";import{_ as Qe}from"./CodePanel.vue_vue_type_script_setup_true_lang-DeD4OZJT.js";const ue="abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",Je=3;function*pe(){const t=[...ue],e=t.length;for(let l=1;l<=Je;l++){const i=e**l;for(let u=0;u<i;u++){let f="",c=u;for(let h=0;h<l;h++)f=t[c%e]+f,c=Math.floor(c/e);yield f}}}function et(t,e,l){const i=W(l.capacity),u=K[l.hashFnKey].hash,f=l.exclude??new Set,c=(t%i+i)%i,h=[];for(const y of pe())if(!f.has(y)&&ie(u(y),i)===c&&(h.push(y),h.length>=e))break;return h}function tt(t,e,l){const i=W(e.capacity),u=K[e.hashFnKey].hash,f=e.exclude??new Set;if(l!==void 0){const y=et(l,t,e),s=(l%i+i)%i;if(y.length===t)return{bucket:s,keys:y}}const c=new Map;for(const y of pe()){if(f.has(y))continue;const s=ie(u(y),i),m=c.get(s)??[];if(m.push(y),c.set(s,m),m.length>=t)return{bucket:s,keys:m}}let h={bucket:0,keys:[]};for(const[y,s]of c)s.length>h.keys.length&&(h={bucket:y,keys:s});return h}function me(t,e,l){const i=new Set(l??[]),u=[];for(let f=0;f<e*50&&u.length<e;f++){const c=t.int(2,3);let h="";for(let y=0;y<c;y++)h+=ue[t.int(0,25)];i.has(h)||(i.add(h),u.push(h))}return u}const nt={chaining:["insert(key):","  h = hash(key);  home = h mod capacity","  walk bucket[home]’s chain, link by link","    key already in the chain -> overwrite its value","    end of the chain reached -> append the key","    a different key here -> collision; the chain just gets longer","  if size / capacity > threshold: grow, then rehash every key","search(key): walk the same chain from the front","  key found -> report the bucket holding it","  end of chain -> the key is not in the table","delete(key): walk the chain to find the key","  unlink it; the chain simply gets shorter","done — every operation in the script has run"],linear:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; probe the next slot","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],quadratic:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k(k+1)/2) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; widen the jump and probe again","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],double:["insert(key):","  h = hash(key);  home = h mod capacity;  step = h2(h) | 1","  probe (home + k * step) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; jump another step","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"]},R=`// The generators that turn a script of hash-table operations into watchable
// steps. One step per probe — that granularity is the whole point, because a
// hash table's cost story *is* its probe sequence, and an implementation that
// reports only "inserted" hides the exact thing worth teaching.
//
// ONE probe loop covers all four strategies. \`table.ts\` exposes a \`ProbeCursor\`
// that means "slot index + chain position", so open addressing advances the
// index with the chain position pinned at 0, and chaining pins the index and
// advances the chain position. Writing two loops was the obvious alternative
// and it was tried on paper first: it duplicates every outcome branch, and —
// worse — it doubles every \`yield ... , N)\` tag site, which makes the source map
// highlight two unrelated lines for one step (see \`sourceMap.ts\`, which keys a
// tag to *every* line carrying it).
//
// TAGS: the trailing integer on each \`yield snap(...)\` / \`yield done(...)\` is a
// 0-based index into this strategy's entry in \`pseudocode.ts\`. \`buildSourceMap\`
// finds them with a regex that requires the number to be the LAST argument of a
// single-line call, so keep these yields short and on one line — a Prettier wrap
// would silently break the source-view highlight without breaking a test.

import type { HashOp, HashOpKind, HashPhase, HashStep } from '@/types';
import type { HashFnKey } from './hashFns';
import { createHashTable } from './table';
import type { CollisionStrategy, HashTable, ProbeCursor } from './table';

/** Everything a run needs beyond the script itself. Strategy comes from the registry key. */
export interface HashRunConfig {
  hashFnKey: HashFnKey;
  /** Rounded up to a power of two by the table. */
  capacity: number;
  /** Requested load-factor ceiling; floored and capped per strategy. */
  threshold: number;
}

/**
 * The per-step display fields, carried in one mutable object and copied into
 * every snapshot.
 *
 * Mutable on purpose: an operation is a walk, and each probe changes two or
 * three of these while leaving the rest alone. Rebuilding a full literal at
 * every yield would have meant restating \`op\`, \`key\`, \`hash\` and \`homeIndex\`
 * fifteen times in this file, which is exactly the sort of repetition that
 * eventually disagrees with itself. Nothing escapes: \`snap\` copies.
 */
interface Frame {
  op: HashOpKind | null;
  key: string | null;
  hash: number | null;
  homeIndex: number | null;
  probeIndex: number | null;
  probeSeq: number[];
  phase: HashPhase;
  explain: string | null;
}

function emptyFrame(): Frame {
  return {
    op: null,
    key: null,
    hash: null,
    homeIndex: null,
    probeIndex: null,
    probeSeq: [],
    phase: 'idle',
    explain: null,
  };
}

/**
 * Build an intermediate snapshot. \`buckets\` is deep-copied by the table and
 * \`probeSeq\` is copied here, so a consumer may hold a step indefinitely without
 * it changing underneath them.
 */
const snap = (table: HashTable, frame: Frame, line: number): HashStep => ({
  buckets: table.snapshot(),
  capacity: table.capacity,
  size: table.size(),
  loadFactor: table.loadFactor(),
  op: frame.op,
  key: frame.key,
  hash: frame.hash,
  homeIndex: frame.homeIndex,
  probeIndex: frame.probeIndex,
  probeSeq: [...frame.probeSeq],
  probes: table.counters.probes,
  collisions: table.counters.collisions,
  resizes: table.counters.resizes,
  phase: frame.phase,
  explain: frame.explain,
  done: false,
  line,
});

/** The terminal snapshot. Nothing is under the cursor once the script is spent. */
const done = (table: HashTable, frame: Frame, line: number): HashStep => ({
  ...snap(table, frame, line),
  done: true,
});

// ---- explain strings --------------------------------------------------------
//
// These are the teaching payload of the whole category, so they spell the
// arithmetic out with this step's real numbers rather than describing it. A
// viewer should be able to check every one of them by hand.

function hashLine(key: string, hash: number, capacity: number, home: number): string {
  return \`h("\${key}") = \${hash} → \${hash} mod \${capacity} = \${home}\`;
}

/** "1 key" / "3 keys". Pluralization is cheap; "1 collisions" in a teaching string is not. */
function plural(count: number, noun: string): string {
  return \`\${count} \${noun}\${count === 1 ? '' : 's'}\`;
}

/**
 * The left half of a probe's explain string — the arithmetic that produced the
 * index being examined. The outcome is appended by the caller.
 *
 * Probes are numbered from 1 with the home slot as probe 1, and probe 1 is
 * written as "slot 3 (home)" rather than "(3 + 0) mod 8 = 3". Stating the
 * degenerate arithmetic would be consistent, but it reads as noise at exactly
 * the moment the reader is still working out what "home" means.
 */
function probeLabel(
  table: HashTable,
  home: number,
  k: number,
  stride: number,
  index: number,
  atEnd: boolean,
): string {
  const n = k + 1;
  if (table.strategy === 'chaining') {
    return atEnd
      ? \`probe \${n}: bucket \${home}, end of chain\`
      : \`probe \${n}: bucket \${home}, link \${n}\`;
  }
  if (k === 0) return \`probe 1: slot \${home} (home)\`;

  const capacity = table.capacity;
  if (table.strategy === 'double') {
    return \`probe \${n}: (\${home} + \${k}×\${stride}) mod \${capacity} = \${index}\`;
  }
  const offset = table.offset(k, stride);
  if (table.strategy === 'quadratic') {
    return \`probe \${n}: (\${home} + \${offset}) mod \${capacity} = \${index}  [k(k+1)/2, k=\${k}]\`;
  }
  return \`probe \${n}: (\${home} + \${offset}) mod \${capacity} = \${index}\`;
}

// ---- the operations ---------------------------------------------------------

/**
 * Walk the probe sequence looking for somewhere to put \`key\`.
 *
 * Returns the table to carry on with, which is not always the one it was given:
 * an insert that pushes the table past its threshold ends by growing, and
 * growth produces a new instance rather than mutating capacity in place.
 */
function* runInsert(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, HashTable, undefined> {
  // The first tombstone seen, if any. An insert may reuse it — but only after
  // the walk proves the key is not stored further along its own probe
  // sequence, because stopping at the tombstone would happily store a second
  // copy of a key the table already holds.
  let reusable: ProbeCursor | null = null;
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    // Under chaining every entry here is the home bucket, so \`probeSeq.length\`
    // doubles as "how far down the chain we are" — which is what the bucket
    // view reads to highlight the link under the cursor.
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      const entry = table.overwrite(cursor);
      frame.phase = 'updated';
      frame.explain = \`\${label} — "\${key}" is already here → overwrite (now #\${entry.value})\`;
      yield snap(table, frame, 3);
      break;
    }

    if (outcome === 'occupied') {
      // Collisions are counted where they actually happen — at placement time.
      // A search walking past someone else's key is paying for a collision, not
      // causing one, and counting both would double the headline number.
      table.counters.collisions += 1;
      const other = table.entryAt(cursor)?.key ?? '?';
      frame.phase = 'probing';
      frame.explain = \`\${label} — taken by "\${other}" → collision, keep walking\`;
      yield snap(table, frame, 5);
      continue;
    }

    if (outcome === 'tombstone') {
      if (reusable === null) reusable = cursor;
      frame.phase = 'probing';
      frame.explain = \`\${label} — tombstone; remember it, but keep looking for "\${key}"\`;
      yield snap(table, frame, 2);
      continue;
    }

    const target = reusable ?? cursor;
    const entry = table.place(target, key);
    frame.probeIndex = target.index;
    frame.phase = 'inserted';
    frame.explain = placeExplain(table, label, key, entry.value, target, reusable !== null);
    yield snap(table, frame, 4);
    break;
  }

  if (table.overThreshold() && table.canGrow()) return yield* growAndRehash(table, frame);
  return table;
}

function placeExplain(
  table: HashTable,
  label: string,
  key: string,
  value: number,
  target: ProbeCursor,
  reused: boolean,
): string {
  if (table.strategy === 'chaining') {
    const length = plural(table.chainLength(target.index), 'link');
    return \`\${label} → append "\${key}" (#\${value}); the chain is now \${length}\`;
  }
  if (reused) {
    return \`\${label} — free, but slot \${target.index} was a tombstone → reuse it for "\${key}"\`;
  }
  return \`\${label} — empty → insert "\${key}" (#\${value})\`;
}

function* runSearch(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, void, undefined> {
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      const entry = table.entryAt(cursor);
      frame.phase = 'found';
      frame.explain = \`\${label} — found "\${key}" (inserted #\${entry?.value})\`;
      yield snap(table, frame, 8);
      return;
    }

    if (outcome === 'free') {
      frame.phase = 'not-found';
      frame.explain = \`\${label} — \${missWord(table)} → "\${key}" is not in the table\`;
      yield snap(table, frame, 9);
      return;
    }

    frame.phase = 'probing';
    frame.explain =
      outcome === 'tombstone'
        ? \`\${label} — tombstone; a deleted slot never ends a search → keep walking\`
        : \`\${label} — holds "\${table.entryAt(cursor)?.key}", not "\${key}" → keep walking\`;
    yield snap(table, frame, 7);
  }

  // Only reachable if the probe sequence somehow failed to cover the table; the
  // threshold floor and the coprime stride are both there to make it impossible.
  frame.phase = 'not-found';
  frame.explain = \`walked all \${limit} probes without finding "\${key}"\`;
  yield snap(table, frame, 9);
}

function* runDelete(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, void, undefined> {
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      table.remove(cursor);
      frame.phase = 'deleted';
      frame.explain = removeExplain(table, label, key, cursor.index);
      yield snap(table, frame, 11);
      return;
    }

    if (outcome === 'free') {
      frame.phase = 'not-found';
      frame.explain = \`\${label} — \${missWord(table)} → nothing to delete\`;
      yield snap(table, frame, 9);
      return;
    }

    frame.phase = 'probing';
    frame.explain = \`\${label} — not "\${key}" → keep walking\`;
    yield snap(table, frame, 10);
  }

  frame.phase = 'not-found';
  frame.explain = \`walked all \${limit} probes without finding "\${key}"\`;
  yield snap(table, frame, 9);
}

function missWord(table: HashTable): string {
  return table.strategy === 'chaining' ? 'chain ends here' : 'slot is EMPTY';
}

function removeExplain(table: HashTable, label: string, key: string, index: number): string {
  if (table.strategy === 'chaining') {
    const length = plural(table.chainLength(index), 'link');
    return \`\${label} — unlink "\${key}"; bucket \${index}'s chain is now \${length}\`;
  }
  return \`\${label} — remove "\${key}" and leave a TOMBSTONE, so probes still walk past slot \${index}\`;
}

/**
 * Double the capacity and move every key into it, one visible step at a time.
 *
 * The animation is the reason this category exists. A rehash done in a single
 * frame reads as "the table changed"; done key by key it reads as "every key
 * had to be re-hashed against the NEW capacity, and most of them moved" — which
 * is the fact that makes the amortized-cost argument land.
 *
 * The individual probes of each rehashed insert are not narrated: a 64-slot
 * regrow would spend a hundred steps on arithmetic the viewer has already
 * watched in detail during the ordinary inserts. They are still counted.
 */
function* growAndRehash(table: HashTable, frame: Frame): Generator<HashStep, HashTable, undefined> {
  const carried = table.entries();
  const used = table.fill();
  const ratio = (used / table.capacity).toFixed(2);
  const limit = table.threshold.toFixed(2);
  // Under chaining \`fill\` is just the key count, so calling it "slots used"
  // would be a small lie — a chaining bucket holds as many keys as it likes.
  // Open addressing names the tombstones explicitly, because a table growing
  // while its load factor looks comfortable is otherwise inexplicable.
  const measure =
    table.strategy === 'chaining'
      ? \`load factor \${used}/\${table.capacity} = \${ratio}\`
      : \`slots used \${used}/\${table.capacity} = \${ratio} (\${table.size()} keys\` +
        \`\${table.tombstones() > 0 ? \` + \${table.tombstones()} tombstones\` : ''})\`;

  frame.phase = 'resizing';
  frame.probeIndex = null;
  frame.probeSeq = [];
  frame.explain =
    \`\${measure} > \${limit} → grow to \${table.capacity * 2} slots \` +
    \`and rehash \${plural(carried.length, 'key')}\`;
  yield snap(table, frame, 6);

  const grown = table.growEmpty();
  for (const entry of carried) {
    const landed = grown.insertDirect(entry);
    frame.key = entry.key;
    frame.hash = landed.hash;
    frame.homeIndex = landed.home;
    frame.probeIndex = landed.index;
    frame.probeSeq = [landed.index];
    frame.phase = 'rehashed';
    frame.explain =
      \`rehash "\${entry.key}": \${landed.hash} mod \${grown.capacity} = \${landed.home}\` +
      (landed.index === landed.home
        ? \` → slot \${landed.index}\`
        : \` → slot \${landed.home} taken, landed in \${landed.index}\`);
    yield snap(grown, frame, 6);
  }

  return grown;
}

// ---- the runner -------------------------------------------------------------

/**
 * Execute a whole script, yielding a step per probe.
 *
 * A *script* rather than a single operation, for the same reason the
 * concurrency view replays a schedule: a hash table only becomes interesting
 * once it has a history — collisions need neighbours, tombstones need a prior
 * delete, and a resize needs enough inserts to earn one.
 */
export function* runHashScript(
  ops: readonly HashOp[],
  config: HashRunConfig,
  strategy: CollisionStrategy,
): Generator<HashStep, void, undefined> {
  let table = createHashTable({ strategy, ...config });
  const frame = emptyFrame();

  for (const op of ops) {
    const hash = table.hash(op.key);
    const home = table.home(hash);
    const stride = table.stride(hash);

    frame.op = op.kind;
    frame.key = op.key;
    frame.hash = hash;
    frame.homeIndex = home;
    frame.probeIndex = home;
    frame.probeSeq = [];
    frame.phase = 'hashing';
    frame.explain = hashLine(op.key, hash, table.capacity, home);
    yield snap(table, frame, 1);

    if (op.kind === 'insert') {
      table = yield* runInsert(table, frame, op.key, hash, home, stride);
    } else if (op.kind === 'search') {
      yield* runSearch(table, frame, op.key, hash, home, stride);
    } else {
      yield* runDelete(table, frame, op.key, hash, home, stride);
    }
  }

  const { probes, collisions, resizes } = table.counters;
  const reset = emptyFrame();
  reset.explain =
    \`script complete — \${plural(ops.length, 'operation')}, \${plural(probes, 'probe')}, \` +
    \`\${plural(collisions, 'collision')}, \${plural(resizes, 'resize')}\`;
  yield done(table, reset, 12);
}

/** Bind a strategy to the runner. One of these becomes each registry entry. */
export function hashRunner(strategy: CollisionStrategy) {
  return (ops: readonly HashOp[], config: HashRunConfig) => runHashScript(ops, config, strategy);
}
`,be={chaining:{file:"hashtable/ops.ts",text:R},linear:{file:"hashtable/ops.ts",text:R},quadratic:{file:"hashtable/ops.ts",text:R},double:{file:"hashtable/ops.ts",text:R}},at=qe(be),se=Object.freeze(["compare"]),st=Object.freeze(["hit"]),oe=Object.freeze(["miss"]),ot=Object.freeze(["swap"]);function rt(t){if(t.probeIndex===null||t.key===null)return!1;const e=t.buckets[t.probeIndex];if(!e||e.state!=="occupied")return!1;const l=e.entries[t.probeSeq.length-1]??e.entries[0];return l!==void 0&&l.key!==t.key}const it=t=>{switch(t.phase){case"probing":return rt(t)?oe:se;case"hashing":return se;case"inserted":case"updated":case"found":case"deleted":return st;case"not-found":return oe;case"resizing":return ot;default:return Ae}},L={strategy:de,fn:le,capacity:8,threshold:.75,speed:60},lt=25,dt=150,V=t=>Math.round(t*100),ct={insert:"i",search:"s",delete:"d"},ht={i:"insert",s:"search",d:"delete"},ut=/^([isd])([A-Za-z0-9]{1,12})$/,G={encodeOp:t=>`${ct[t.kind]}${t.key}`,decodeOp:t=>{const e=ut.exec(t);if(e!==null)return{kind:ht[e[1]],key:e[2]}}};function pt(t){return{strategy:{ref:t.strategyKey,encode:e=>e===L.strategy?null:e,decode:e=>J(Y,e)},fn:{ref:t.hashFnKey,encode:e=>e===L.fn?null:e,decode:e=>J(K,e)},cap:{ref:t.capacity,encode:e=>e===L.capacity?null:String(e),decode:e=>B(e,4,64),debounceMs:250},thr:{ref:t.threshold,encode:e=>V(e)===V(L.threshold)?null:String(V(e)),decode:e=>{const l=B(e,lt,dt);return l===void 0?void 0:l/100},debounceMs:250},speed:{ref:t.speed,encode:e=>e===L.speed?null:String(e),decode:e=>B(e,1,100),debounceMs:250},seed:{ref:t.seed,encode:Pe,decode:Le},ops:{ref:t.script,encode:e=>{const l=Q(e,G),i=ye(t.seed.value);return l===Q(i,G)?null:l},decode:e=>_e(e,G)}}}const mt=new Set(["inserted","updated","found","not-found","deleted"]),fe=8,bt=3;function re(t){return Array.from({length:t},()=>({entries:[],state:"empty"}))}function ye(t,e=fe){const l=me(ce(t),e),i=l.map(u=>({kind:"insert",key:u}));return l.length===0||(i.push({kind:"search",key:l[Math.floor(l.length/2)]}),i.push({kind:"delete",key:l[0]})),i}function ft(t={}){const{audio:e=!0}=t,l=Ke(),i=H(de),u=H(le),f=H(8),c=H(.75),h=H(60),y=H(ee()),s=H([]),m=v(()=>W(f.value)),F=v(()=>ze(i.value,c.value)),x=v(()=>Y[i.value]),{hydrated:k}=Ne(pt({strategyKey:i,hashFnKey:u,capacity:f,threshold:c,speed:h,seed:y,script:s}));k.has("ops")||(s.value=ye(y.value));const a=H(re(m.value)),o=te({capacity:m.value,size:0,loadFactor:0,op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}),S=te({probes:0,collisions:0,resizes:0,opsDone:0});let M=[];function*ke(d){let w=0;for(const I of d)mt.has(I.phase)&&(w+=1),M.push(w),yield I}function X(){a.value=re(m.value),o.capacity=m.value,o.size=0,o.loadFactor=0,o.op=null,o.key=null,o.hash=null,o.homeIndex=null,o.probeIndex=null,o.probeSeq=[],o.phase="idle",o.explain=null,S.probes=0,S.collisions=0,S.resizes=0,S.opsDone=0}const p=Me({speed:h,createGenerator:()=>{X(),M=[];const d=s.value.map(w=>({...w}));return ke(x.value.generator(d,{hashFnKey:u.value,capacity:f.value,threshold:c.value}))},applyStep:(d,w)=>{a.value=d.buckets,o.capacity=d.capacity,o.size=d.size,o.loadFactor=d.loadFactor,o.op=d.op,o.key=d.key,o.hash=d.hash,o.homeIndex=d.homeIndex,o.probeIndex=d.probeIndex,o.probeSeq=d.probeSeq,o.phase=d.phase,o.explain=d.explain,S.probes=d.probes,S.collisions=d.collisions,S.resizes=d.resizes,S.opsDone=M[w]??0},clearStep:X,onAdvance:e?d=>l.play(it(d)):void 0}),ge=v(()=>S.opsDone===0?0:S.probes/S.opsDone);function Z(){return new Set(s.value.map(d=>d.key))}function ve(d){s.value=d.map(w=>({...w})),p.reset()}function xe(d,w){w!==""&&(s.value=[...s.value,{kind:d,key:w}],p.reset())}function we(d){s.value=s.value.filter((w,I)=>I!==d),p.reset()}function $e(){s.value=[],p.reset()}function Se(d=fe){const w=me(ce(y.value),d,Z());s.value=[...s.value,...w.map(I=>({kind:"insert",key:I}))],p.reset()}function Te(d=bt,w){const I=tt(d,{hashFnKey:u.value,capacity:f.value,exclude:Z()},w);return s.value=[...s.value,...I.keys.map(Oe=>({kind:"insert",key:Oe}))],p.reset(),I.bucket}function Ee(){y.value=ee()}he([i,u,f,c],()=>p.reset());const Ce=v(()=>{var d;return((d=p.current.value)==null?void 0:d.line)??null}),Fe=v(()=>nt[i.value]),He=v(()=>be[i.value]),Ie=v(()=>{var w;const d=(w=p.current.value)==null?void 0:w.line;return d===void 0?[]:at(i.value).get(d)??[]});return{strategyKey:i,hashFnKey:u,capacity:f,threshold:c,speed:h,seed:y,script:s,startCapacity:m,activeThreshold:F,currentAlgo:x,buckets:a,view:o,stats:S,avgProbes:ge,activeLine:Ce,pseudocodeLines:Fe,sourceCode:He,activeSourceLines:Ie,status:p.status,isRunning:p.isRunning,isPaused:p.isPaused,isDone:p.isDone,canEdit:p.canEdit,delayMs:p.delayMs,elapsedMs:p.elapsedMs,stepCount:p.stepCount,cursor:p.cursor,bufferedCount:p.bufferedCount,fullyBuffered:p.fullyBuffered,current:p.current,canStepBack:p.canStepBack,canStepForward:p.canStepForward,setScript:ve,addOp:xe,removeOp:we,clearScript:$e,bulkLoad:Se,forceCollision:Te,randomizeSeed:Ee,run:p.run,pause:p.pause,reset:p.reset,stepForward:p.stepForward,stepBack:p.stepBack,seek:p.seek,skipToEnd:p.skipToEnd}}const yt=q({__name:"HashGuide",setup(t){return(e,l)=>(g(),O(Ye,{"remember-as":"hashing",title:"How to read this",summary:"A hash sends every key to one bucket. The interesting part is what happens when two land on the same one.","start-open":""},{default:E(()=>[...l[0]||(l[0]=[n("p",{class:"mb-3 text-ink-muted"},[b(" A hash table turns a key into a number, folds that number into a slot with "),n("code",{class:"font-mono text-xs"},"h(key) mod capacity"),b(", and stores the key there. That is the entire idea, and it is O(1) — right up until two keys pick the same slot. Everything on this page is about that moment. The inspector spells out the arithmetic for every step, so each probe can be checked by hand. ")],-1),n("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Chaining vs open addressing ",-1),n("ul",{class:"mb-4 space-y-2 text-ink-muted"},[n("li",null,[n("b",null,"Separate chaining"),b(" hangs a list off each bucket. Colliding keys are appended, so a lookup hashes once and then walks a chain that averages α links long. It degrades gently, never fills up, and deletion is just unlinking — but every entry costs a pointer, and the chain is scattered through memory. ")]),n("li",null,[n("b",null,"Open addressing"),b(" keeps everything in the array: on a collision, the key walks a "),n("em",null,"probe sequence"),b(" until it finds a free slot. No pointers, excellent cache behaviour, and it is what most modern standard libraries do — at the price of everything below. ")])],-1),n("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Clustering — the reason there are three probe sequences ",-1),n("p",{class:"mb-3 text-ink-muted"},[n("b",null,"Linear probing"),b(" tries the next slot along, so collisions form contiguous runs, and every run is a bigger target for the next key — a cluster grows itself. That is "),n("em",null,"primary clustering"),b(". "),n("b",null,"Quadratic probing"),b(" jumps k(k+1)/2 slots on the k-th probe, which scatters the runs; but two keys with the same home slot still follow the identical jump sequence, which is "),n("em",null,"secondary clustering"),b(". "),n("b",null,"Double hashing"),b(" derives the stride from a second hash of the key, so even keys that collide at home diverge immediately. Load the weak hash function, force a collision, and switch between the three: the badges show the probe order, and the clusters are visible. ")],-1),n("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why α matters ",-1),n("p",{class:"mb-3 text-ink-muted"},[b(" The load factor α = keys / slots is what the cost actually depends on — not the number of keys. Chaining costs about 1 + α. Open addressing costs about 1/(1 − α), which is 2 probes at half full, 10 at 90%, and unbounded as the table fills. That is why the table grows: once α crosses the threshold, the capacity doubles and "),n("em",null,"every key is rehashed"),b(", because a key's slot is a function of the capacity it was inserted under. Watch the rehash step through key by key — most of them move. Each individual resize is O(n), but it only happens after n more inserts, so the amortized cost per insert stays constant. ")],-1),n("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why deletion needs a tombstone ",-1),n("p",{class:"mb-2 text-ink-muted"},[b(" Under open addressing a search stops at the first "),n("em",null,"empty"),b(" slot — that is what makes a miss cheap. So emptying a slot on delete would cut every probe sequence that ran through it, and any key stored further along its own sequence would become invisible while still sitting in the table. Instead the slot is marked "),n("span",{class:"font-mono text-tone-rejected-ink"},"✕ deleted"),b(": searches walk straight past it, and a later insert may reuse it. Delete a key from the middle of a cluster and search for one after it — the tombstone is what makes the lookup still succeed. ")],-1),n("p",{class:"text-ink-faint"}," Tombstones are not free: they hold no key but still cost a probe, so they count toward the fill that triggers a resize. A rehash is also how they get cleaned up. ",-1)])]),_:1}))}}),kt={class:"space-y-4"},gt={key:0,class:"mt-1 text-[11px] text-ink-faint"},vt={class:"nums font-mono"},xt={key:0,class:"mt-1 text-[11px] text-ink-faint"},wt={class:"nums font-mono"},$t={class:"mt-4"},St={class:"grid grid-cols-2 gap-2"},Tt={class:"mt-2 text-xs leading-relaxed text-ink-muted"},Et=q({__name:"HashControls",props:{capacity:{},effectiveCapacity:{},threshold:{},activeThreshold:{},hashFnKey:{},canEdit:{type:Boolean}},emits:["update:capacity","update:threshold","update:hashFnKey"],setup(t,{emit:e}){const l=t,i=e,u=Object.keys(K),f=v(()=>Math.round(l.threshold*100)),c=v(()=>l.capacity!==l.effectiveCapacity),h=v(()=>Math.abs(l.threshold-l.activeThreshold)>.001);return(y,s)=>(g(),O(D,{title:"Options"},{default:E(()=>[n("div",kt,[n("div",null,[$(ae,{label:"Capacity","model-value":t.capacity,min:4,max:64,step:4,suffix:" slots",disabled:!t.canEdit,"onUpdate:modelValue":s[0]||(s[0]=m=>i("update:capacity",m))},null,8,["model-value","disabled"]),c.value?(g(),T("p",gt,[s[2]||(s[2]=b(" Rounded up to ",-1)),n("span",vt,C(t.effectiveCapacity),1),s[3]||(s[3]=b(" — every capacity here is a power of two. ",-1))])):P("",!0)]),n("div",null,[$(ae,{label:"Resize threshold","model-value":f.value,min:25,max:150,step:5,suffix:"%",disabled:!t.canEdit,"onUpdate:modelValue":s[1]||(s[1]=m=>i("update:threshold",m/100))},null,8,["model-value","disabled"]),h.value?(g(),T("p",xt,[s[4]||(s[4]=b(" Capped at ",-1)),n("span",wt,C(Math.round(t.activeThreshold*100))+"%",1),s[5]||(s[5]=b(" — open addressing stores one key per slot, so it can never reach α = 1. ",-1))])):P("",!0)])]),n("div",$t,[s[6]||(s[6]=n("div",{class:"mb-1.5 text-sm font-medium text-ink-muted"},"Hash function",-1)),n("div",St,[(g(!0),T(N,null,_(r(u),m=>(g(),O(A,{key:m,variant:"selector",active:m===t.hashFnKey,disabled:!t.canEdit,onClick:F=>i("update:hashFnKey",m)},{default:E(()=>[b(C(r(K)[m].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),n("p",Tt,C(r(K)[t.hashFnKey].description),1)]),s[7]||(s[7]=n("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Strategy, capacity, threshold & hash function lock while a script is running. ",-1))]),_:1}))}}),Ct={class:"grid grid-cols-3 gap-2"},Ft={class:"mt-3 flex items-end gap-2"},Ht={class:"min-w-0 flex-1"},It={class:"mt-3 grid grid-cols-3 gap-2"},Ot={key:0,class:"mt-2 text-xs text-warn-ink"},zt={class:"mt-3 block"},qt={class:"mb-1.5 flex items-center justify-between text-sm"},At=["disabled"],Kt=["value","disabled"],Lt={key:1,class:"mt-4 text-sm text-ink-faint"},Pt={key:2,class:"mt-4 max-h-56 space-y-1 overflow-y-auto pr-1"},_t={class:"w-6 text-right font-mono tabular-nums text-ink-faint"},Nt={class:"min-w-0 flex-1 truncate font-mono text-ink-muted"},Mt=["disabled","aria-label","onClick"],Rt=q({__name:"HashOpBuilder",props:{script:{},canEdit:{type:Boolean},seed:{},notice:{}},emits:["add","remove","clear","bulk-load","force-collision","update:seed","randomize-seed"],setup(t,{emit:e}){const l=t,i=e,u=[{kind:"insert",label:"Insert"},{kind:"search",label:"Search"},{kind:"delete",label:"Delete"}],f={insert:"bg-ok-soft text-ok-ink",search:"bg-accent-soft text-accent-ink",delete:"bg-danger-soft text-danger-ink"},c=H("insert"),h=H(""),y=/^[A-Za-z0-9]{1,12}$/,s=v(()=>h.value===""||y.test(h.value)?null:"Letters and digits only, up to 12 characters."),m=v(()=>l.canEdit&&h.value!==""&&s.value===null);function F(){m.value&&(i("add",c.value,h.value),h.value="")}const x=k=>i("update:seed",Number(k.target.value));return(k,a)=>(g(),O(D,{title:"Operation script"},{default:E(()=>[n("div",Ct,[(g(),T(N,null,_(u,o=>$(A,{key:o.kind,variant:"selector",active:c.value===o.kind,disabled:!t.canEdit,onClick:S=>c.value=o.kind},{default:E(()=>[b(C(o.label),1)]),_:2},1032,["active","disabled","onClick"])),64))]),n("div",Ft,[n("div",Ht,[$(Xe,{modelValue:h.value,"onUpdate:modelValue":a[0]||(a[0]=o=>h.value=o),label:"Key",placeholder:"cat",monospace:"",error:s.value,disabled:!t.canEdit,onKeydown:a[1]||(a[1]=De(o=>F(),["enter"]))},null,8,["modelValue","error","disabled"])]),$(A,{variant:"primary",class:"mb-[1px]",disabled:!m.value,onClick:a[2]||(a[2]=o=>F())},{default:E(()=>[...a[7]||(a[7]=[b(" Add ",-1)])]),_:1},8,["disabled"])]),n("div",It,[$(A,{variant:"quiet",disabled:!t.canEdit,onClick:a[3]||(a[3]=o=>i("bulk-load"))},{default:E(()=>[...a[8]||(a[8]=[b(" Bulk load ",-1)])]),_:1},8,["disabled"]),$(A,{variant:"quiet",disabled:!t.canEdit,onClick:a[4]||(a[4]=o=>i("force-collision"))},{default:E(()=>[...a[9]||(a[9]=[b(" Force collision ",-1)])]),_:1},8,["disabled"]),$(A,{variant:"quiet",disabled:!t.canEdit||t.script.length===0,onClick:a[5]||(a[5]=o=>i("clear"))},{default:E(()=>[...a[10]||(a[10]=[b(" Clear ",-1)])]),_:1},8,["disabled"])]),t.notice?(g(),T("p",Ot,C(t.notice),1)):P("",!0),n("label",zt,[n("div",qt,[a[11]||(a[11]=n("span",{class:"font-medium text-ink-muted"},"Seed",-1)),n("button",{type:"button",class:"text-xs font-semibold text-accent hover:underline disabled:opacity-50",disabled:!t.canEdit,onClick:a[6]||(a[6]=o=>i("randomize-seed"))}," Randomize ",8,At)]),n("input",{type:"number",value:t.seed,disabled:!t.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 font-mono text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:x},null,40,Kt)]),t.script.length===0?(g(),T("p",Lt," No operations yet — add one, or bulk load a handful of keys. ")):(g(),T("ol",Pt,[(g(!0),T(N,null,_(t.script,(o,S)=>(g(),T("li",{key:`${S}-${o.kind}-${o.key}`,class:"flex items-center gap-2 rounded-lg bg-surface-alt px-2 py-1 text-xs"},[n("span",_t,C(S+1),1),n("span",{class:z(["rounded px-1.5 py-0.5 font-semibold uppercase",f[o.kind]])},C(o.kind),3),n("span",Nt,C(o.key),1),n("button",{type:"button",class:"shrink-0 rounded px-1.5 text-ink-faint hover:text-danger disabled:opacity-40",disabled:!t.canEdit,"aria-label":`Remove operation ${S+1}`,onClick:M=>i("remove",S)}," ✕ ",8,Mt)]))),128))]))]),_:1}))}}),Dt={class:"mb-1.5 flex items-baseline justify-between text-sm"},Bt={class:"font-medium text-ink-muted"},jt={class:"nums ml-1 font-mono text-xs text-ink-faint"},Ut=["aria-valuenow","aria-valuemax","aria-label"],Vt={class:"mt-1 text-[11px] text-ink-faint"},Gt={class:"nums font-mono"},Wt=q({__name:"LoadFactorMeter",props:{loadFactor:{},threshold:{},size:{},capacity:{}},setup(t){const e=t,l=v(()=>Math.max(1,e.threshold*1.2));function i(f){return`${Math.min(100,Math.max(0,f/l.value*100))}%`}const u=v(()=>e.loadFactor>e.threshold);return(f,c)=>(g(),T("div",null,[n("div",Dt,[n("span",Bt,[c[0]||(c[0]=b(" Load factor α ",-1)),n("span",jt,C(t.size)+" / "+C(t.capacity),1)]),n("span",{class:z(["nums font-mono font-semibold",u.value?"text-warn":"text-accent"])},C(t.loadFactor.toFixed(2)),3)]),n("div",{class:"relative h-2.5 w-full overflow-hidden rounded-full bg-surface-alt",role:"meter","aria-valuenow":Number(t.loadFactor.toFixed(2)),"aria-valuemin":0,"aria-valuemax":Number(l.value.toFixed(2)),"aria-label":`Load factor, resize threshold ${t.threshold.toFixed(2)}`},[n("div",{class:z(["h-full rounded-full transition-all",u.value?"bg-warn":"bg-accent"]),style:ne({width:i(t.loadFactor)})},null,6),n("div",{class:"absolute inset-y-0 w-0.5 bg-danger",style:ne({left:i(t.threshold)}),"aria-hidden":"true"},null,4)],8,Ut),n("p",Vt,[c[1]||(c[1]=b(" Grows past ",-1)),n("span",Gt,C(t.threshold.toFixed(2)),1),c[2]||(c[2]=b("; open addressing also counts tombstones toward the fill. ",-1))])]))}}),Yt={class:"mt-4"},Xt=q({__name:"HashStats",props:{size:{},capacity:{},loadFactor:{},threshold:{},probes:{},collisions:{},resizes:{},avgProbes:{}},setup(t){const e=t,l=v(()=>[{label:"Keys",value:`${e.size} / ${e.capacity}`},{label:"Load α",value:e.loadFactor.toFixed(2)},{label:"Probes",value:e.probes.toLocaleString()},{label:"Collisions",value:e.collisions.toLocaleString()},{label:"Probes / op",value:e.avgProbes===0?"—":e.avgProbes.toFixed(2)},{label:"Resizes",value:String(e.resizes)}]);return(i,u)=>(g(),O(D,{title:"Statistics"},{default:E(()=>[$(Ge,{cells:l.value,columns:3},null,8,["cells"]),n("div",Yt,[$(Wt,{"load-factor":t.loadFactor,threshold:t.threshold,size:t.size,capacity:t.capacity},null,8,["load-factor","threshold","size","capacity"])])]),_:1}))}}),Zt={class:"max-h-[max(18rem,50vh)] overflow-y-auto pr-1"},Qt={class:"space-y-1"},Jt=["data-bucket","data-state","data-home","data-probing"],en=["data-home"],tn=["data-probe-order","title"],nn={key:1},an={class:"flex min-w-0 flex-wrap items-center gap-1"},sn=["data-key","data-link-state"],on={key:1,"data-role":"empty",class:"font-mono text-xs text-ink-faint"},rn=q({__name:"BucketArray",props:{buckets:{},homeIndex:{default:null},probeIndex:{default:null},probeSeq:{default:()=>[]},phase:{default:"idle"},activeKey:{default:null},chaining:{type:Boolean,default:!1}},setup(t){const e=t,l=Re([{tone:"probe",label:"probing now"},{tone:"probe",label:"probed"},{tone:"rejected",label:"tombstone"},{tone:"idle",label:"empty"}]),i=v(()=>new Set(e.probeSeq));function u(s){return i.value.has(s)?e.chaining?e.probeSeq.length:e.probeSeq.indexOf(s)+1:null}const f=v(()=>e.chaining&&e.probeSeq.length>0?e.probeSeq.length-1:-1);function c(s,m){return!e.chaining||e.phase==="idle"?!1:s===e.homeIndex&&m===f.value}function h(s){return s!==e.activeKey?!1:e.phase==="found"||e.phase==="inserted"||e.phase==="updated"}function y(s){return s===e.probeIndex?"bg-tone-probe/20 ring-1 ring-tone-probe":i.value.has(s)?"bg-tone-probe/[0.07]":""}return(s,m)=>(g(),O(D,{title:"Buckets"},{header:E(()=>[m[0]||(m[0]=n("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[n("span",{class:"flex items-center gap-1.5"},[n("i",{class:"h-3 w-3 rounded-mark bg-accent"}),b("home slot")])],-1)),$(Ze,{items:r(l)},null,8,["items"])]),default:E(()=>[n("div",Zt,[n("ol",Qt,[(g(!0),T(N,null,_(t.buckets,(F,x)=>(g(),T("li",{key:x,"data-bucket":x,"data-state":F.state,"data-home":x===t.homeIndex?"true":void 0,"data-probing":x===t.probeIndex?"true":void 0,class:z(["grid grid-cols-[2.25rem_1.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-1 py-1 transition-colors",y(x)])},[n("span",{"data-home":x===t.homeIndex?"true":void 0,class:z(["rounded-md py-1 text-center font-mono text-xs tabular-nums",x===t.homeIndex?"bg-accent font-bold text-accent-ink":"text-ink-muted"])},C(x),11,en),u(x)!==null?(g(),T("span",{key:0,"data-probe-order":u(x),class:"rounded-md bg-tone-probe/80 py-0.5 text-center font-mono text-[10px] font-bold text-tone-probe-ink",title:t.chaining?"links walked":"probe number"},C(t.chaining?"↓":"")+C(u(x)),9,tn)):(g(),T("span",nn)),n("div",an,[(g(!0),T(N,null,_(F.entries,(k,a)=>(g(),T("span",{key:k.key,"data-role":"entry","data-key":k.key,"data-link-state":h(k.key)?"resolved":c(x,a)?"cursor":void 0,class:z(["inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2 py-0.5 font-mono text-xs",h(k.key)?`${r(j).settled} bg-tone-settled/20 font-bold ${r(U).settled}`:c(x,a)?`${r(j).probe} bg-tone-probe/30 font-bold ${r(U).probe}`:"border-line bg-surface-raised text-ink-muted"])},C(k.key),11,sn))),128)),F.state==="tombstone"?(g(),T("span",{key:0,"data-role":"tombstone",class:z(`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-xs ${r(j).rejected} ${r(U).rejected}`)},"✕ deleted",2)):F.entries.length===0?(g(),T("span",on,"—")):P("",!0)])],10,Jt))),128))])])]),_:1}))}}),vn=q({__name:"HashTableView",setup(t){const e=ft(),l=Be();he(e.strategyKey,()=>{e.isDone.value&&e.reset()});const i=H(null);function u(){const k=e.forceCollision();i.value=`Collision forced — 3 keys were queued to land in bucket ${k}.`}function f(){e.clearScript(),i.value=null}const c=v(()=>e.strategyKey.value==="chaining"),h={idle:"Press Run or Step to begin.",hashing:"Hashing the key to find its home slot.",probing:"Collision — walking the probe sequence.",inserted:"Inserted.",updated:"Key already present — value overwritten.",found:"Found.","not-found":"Not found.",deleted:"Deleted.",resizing:"Load factor exceeded the threshold — growing the table.",rehashed:"Rehashing an existing key into the grown table."},y={idle:"neutral",hashing:"neutral",probing:"warn",inserted:"good",updated:"good",found:"good","not-found":"bad",deleted:"good",resizing:"warn",rehashed:"neutral"},s=v(()=>e.view.op!==null),m=v(()=>s.value?h[e.view.phase]:null),F=v(()=>{if(!s.value)return[];const k=e.view,a=[{label:"Operation",value:k.op??"—"},{label:"Key",value:k.key??"—"}];return k.hash!==null&&a.push({label:"Hash",value:String(k.hash)}),k.homeIndex!==null&&a.push({label:"Home index",value:String(k.homeIndex)}),k.probeIndex!==null&&a.push({label:"Probe index",value:String(k.probeIndex)}),a.push({label:"Probes this op",value:String(k.probeSeq.length)}),a.push({label:"Phase",value:k.phase,tone:y[k.phase]}),a}),x=v(()=>{var k;return((k=e.current.value)==null?void 0:k.explain)??null});return(k,a)=>(g(),O(je,null,{stage:E(()=>[$(rn,{buckets:r(e).buckets.value,"home-index":r(e).view.homeIndex,"probe-index":r(e).view.probeIndex,"probe-seq":r(e).view.probeSeq,phase:r(e).view.phase,"active-key":r(e).view.key,chaining:c.value},null,8,["buckets","home-index","probe-index","probe-seq","phase","active-key","chaining"])]),transport:E(()=>[$(Ue,{speed:r(e).speed.value,"onUpdate:speed":a[0]||(a[0]=o=>r(e).speed.value=o),player:r(e),caption:x.value},null,8,["speed","player","caption"])]),readout:E(()=>[$(Xt,{size:r(e).view.size,capacity:r(e).view.capacity,"load-factor":r(e).view.loadFactor,threshold:r(e).activeThreshold.value,probes:r(e).stats.probes,collisions:r(e).stats.collisions,resizes:r(e).stats.resizes,"avg-probes":r(e).avgProbes.value},null,8,["size","capacity","load-factor","threshold","probes","collisions","resizes","avg-probes"])]),setup:E(()=>[$(Ve,{modelValue:r(e).strategyKey.value,"onUpdate:modelValue":a[1]||(a[1]=o=>r(e).strategyKey.value=o),algorithms:r(Y),columns:2,disabled:!r(e).canEdit.value},null,8,["modelValue","algorithms","disabled"]),$(Et,{capacity:r(e).capacity.value,"effective-capacity":r(e).startCapacity.value,threshold:r(e).threshold.value,"active-threshold":r(e).activeThreshold.value,"hash-fn-key":r(e).hashFnKey.value,"can-edit":r(e).canEdit.value,"onUpdate:capacity":a[2]||(a[2]=o=>r(e).capacity.value=o),"onUpdate:threshold":a[3]||(a[3]=o=>r(e).threshold.value=o),"onUpdate:hashFnKey":a[4]||(a[4]=o=>r(e).hashFnKey.value=o)},null,8,["capacity","effective-capacity","threshold","active-threshold","hash-fn-key","can-edit"]),$(Rt,{script:r(e).script.value,"can-edit":r(e).canEdit.value,seed:r(e).seed.value,notice:i.value,onAdd:r(e).addOp,onRemove:r(e).removeOp,onClear:a[5]||(a[5]=o=>f()),onBulkLoad:a[6]||(a[6]=o=>r(e).bulkLoad()),onForceCollision:a[7]||(a[7]=o=>u()),"onUpdate:seed":a[8]||(a[8]=o=>r(e).seed.value=o),onRandomizeSeed:a[9]||(a[9]=o=>r(e).randomizeSeed())},null,8,["script","can-edit","seed","notice","onAdd","onRemove"]),r(l)?P("",!0):(g(),O(yt,{key:0}))]),details:E(()=>[$(We,{title:"Why this step",headline:m.value,formula:r(e).view.explain,rows:F.value},null,8,["headline","formula","rows"]),$(Qe,{lines:r(e).pseudocodeLines.value,"active-line":r(e).activeLine.value,source:r(e).sourceCode.value.text,"source-file":r(e).sourceCode.value.file,"active-source-lines":r(e).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}});export{vn as default};
