import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey, encodeOpScript, decodeOpScript } from '@/utils/urlCodec';
import type { OpScriptCodec } from '@/utils/urlCodec';
import type { DsuOp, NodeId } from '@/types';
import { algorithms as dsuAlgorithms } from '@/algorithms/dsu';
import type { DsuAlgoKey } from '@/algorithms/dsu';
// A cycle with `useMst`, inert for the same reason as the one in `./dp`.
import { defaultOpScript, MST_NODE_MIN, MST_NODE_MAX } from '../useMst';
import { encodeSeed, decodeSeed } from './shared';

export const MST_DEFAULTS = {
  algo: 'kruskal' as DsuAlgoKey,
  // Mirrors `useMst`'s own DEFAULT_NODE_COUNT.
  n: 8,
  speed: 60,
};

/**
 * The DSU script codec, bound to a node count.
 *
 * `u` or `f` for the kind, `.` between a union's two operands, and `-` between
 * ops (`OP_SCRIPT_SEPARATOR`), so `u3.4-f7-u0.1` is "union 3 and 4, find 7,
 * union 0 and 1". Both separators are RFC 3986 unreserved, so nothing is
 * percent-escaped and the parameter stays readable in a pasted link.
 *
 * Every index is bounds-checked against the CURRENT node count, and a single
 * out-of-range one rejects the whole script (`decodeOpScript`'s all-or-nothing
 * contract): an op naming a node the forest does not have is not a slightly
 * wrong run, it is one the generator would index off the end of.
 */
function dsuOpCodec(nodeCount: number): OpScriptCodec<DsuOp> {
  const inRange = (index: number) => index >= 0 && index < nodeCount;

  return {
    // A union with no `b` is unconstructible through `DsuOpBuilder`; falling
    // back to `a` (a no-op union of a node with itself) keeps the token
    // parseable rather than emitting the literal text "undefined", which would
    // make the entire script undecodable.
    encodeOp: (op) => (op.kind === 'union' ? `u${op.a}.${op.b ?? op.a}` : `f${op.a}`),
    decodeOp: (token) => {
      const match = /^([uf])(\d+)(?:\.(\d+))?$/.exec(token);
      if (match === null) return undefined;

      const a = Number(match[2]);
      if (!inRange(a)) return undefined;

      if (match[1] === 'f') {
        // `f3.4` is not a find with a stray operand, it is a malformed token.
        return match[3] === undefined ? { kind: 'find', a } : undefined;
      }
      if (match[3] === undefined) return undefined;
      const b = Number(match[3]);
      return inRange(b) ? { kind: 'union', a, b } : undefined;
    },
  };
}

/**
 * `n` is declared before `ops` on purpose: `useUrlState` hydrates in key order
 * and the script's bounds check reads the live node count, so a link carrying
 * both must apply the count first or every index is checked against the wrong
 * forest.
 */
export function mstUrlParams(refs: {
  algoKey: Ref<DsuAlgoKey>;
  nodeCount: Ref<number>;
  speed: Ref<number>;
  seed: Ref<number>;
  startId: Ref<NodeId | null>;
  opScript: Ref<DsuOp[]>;
}): UrlParamSpecs<{
  algo: DsuAlgoKey;
  n: number;
  speed: number;
  seed: number;
  start: NodeId | null;
  ops: DsuOp[];
}> {
  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === MST_DEFAULTS.algo ? null : k),
      decode: (raw) => decodeKey(dsuAlgorithms, raw),
    },
    n: {
      ref: refs.nodeCount,
      encode: (n) => (n === MST_DEFAULTS.n ? null : String(n)),
      decode: (raw) => decodeInt(raw, MST_NODE_MIN, MST_NODE_MAX),
      debounceMs: 250,
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === MST_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    start: {
      ref: refs.startId,
      // Same rule as `graphUrlParams`: `null` (no node picked yet) is the only
      // omitted case, so a shared link reproduces Prim's exact root — node 0
      // included. `useMst.generate` drops a root the graph does not contain.
      encode: (id) => (id === null ? null : String(id)),
      decode: (raw) => decodeInt(raw, 0, 9999),
    },
    ops: {
      ref: refs.opScript,
      // Omitted only when the script still IS the seeded starter one, which is
      // exactly what `useMst` rebuilds when the parameter is absent. An empty
      // script is therefore written as `ops=` rather than omitted: "I cleared
      // the list" and "I never touched it" are different links.
      encode: (ops) => {
        const codec = dsuOpCodec(refs.nodeCount.value);
        const encoded = encodeOpScript(ops, codec);
        const starter = defaultOpScript(refs.nodeCount.value, refs.seed.value);
        return encoded === encodeOpScript(starter, codec) ? null : encoded;
      },
      decode: (raw) => decodeOpScript(raw, dsuOpCodec(refs.nodeCount.value)),
    },
  };
}
