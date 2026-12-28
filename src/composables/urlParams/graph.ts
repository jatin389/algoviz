import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey } from '@/utils/urlCodec';
import type { NodeId } from '@/types';
import { algorithms as graphAlgorithms } from '@/algorithms/graph';
import type { GraphAlgoKey } from '@/algorithms/graph';
import { encodeSeed, decodeSeed } from './shared';

export const GRAPH_DEFAULTS = {
  algo: 'bfs' as GraphAlgoKey,
  speed: 60,
};

export function graphUrlParams(refs: {
  algoKey: Ref<GraphAlgoKey>;
  speed: Ref<number>;
  seed: Ref<number>;
  startId: Ref<NodeId | null>;
}): UrlParamSpecs<{
  algo: GraphAlgoKey;
  speed: number;
  seed: number;
  start: NodeId | null;
}> {
  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === GRAPH_DEFAULTS.algo ? null : k),
      decode: (raw) => decodeKey(graphAlgorithms, raw),
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === GRAPH_DEFAULTS.speed ? null : String(n)),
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
      // `null` (no node picked yet) is the only omitted case — every real
      // node id, including node 0, is written so a shared link reproduces
      // the exact traversal start.
      encode: (id) => (id === null ? null : String(id)),
      // Node ids are non-negative integers assigned by `generateGraph`
      // (`0..nodeCount - 1`); the upper bound here is a generous sanity cap,
      // not tied to any particular graph's actual size.
      decode: (raw) => decodeInt(raw, 0, 9999),
    },
  };
}
