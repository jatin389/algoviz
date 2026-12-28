import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey } from '@/utils/urlCodec';
import { algorithms as searchAlgorithms } from '@/algorithms/search';
import type { SearchAlgoKey } from '@/algorithms/search';
import { encodeSeed, decodeSeed, customParam } from './shared';

export const SEARCHER_DEFAULTS = {
  algo: 'binary' as SearchAlgoKey,
  size: 20,
  speed: 60,
  // Mirrors the composable's initial `ref(0)`; `generate()` immediately
  // overwrites it with a seed-derived value, so in practice `target` behaves
  // like `seed` and is almost always written.
  target: 0,
};

export function searcherUrlParams(refs: {
  algoKey: Ref<SearchAlgoKey>;
  size: Ref<number>;
  speed: Ref<number>;
  seed: Ref<number>;
  target: Ref<number>;
  custom: Ref<number[] | null>;
}): UrlParamSpecs<{
  algo: SearchAlgoKey;
  size: number;
  speed: number;
  seed: number;
  target: number;
  arr: number[] | null;
}> {
  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === SEARCHER_DEFAULTS.algo ? null : k),
      decode: (raw) => decodeKey(searchAlgorithms, raw),
    },
    size: {
      ref: refs.size,
      encode: (n) => (n === SEARCHER_DEFAULTS.size ? null : String(n)),
      decode: (raw) => decodeInt(raw, 10, 50),
      debounceMs: 250,
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === SEARCHER_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    target: {
      ref: refs.target,
      encode: (n) => (n === SEARCHER_DEFAULTS.target ? null : String(n)),
      // Bounded to what a typed array may hold (up to 999), plus 0 as the
      // untouched sentinel default.
      decode: (raw) => decodeInt(raw, 0, 999),
    },
    arr: customParam(refs.custom),
  };
}
