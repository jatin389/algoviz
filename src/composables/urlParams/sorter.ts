import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey } from '@/utils/urlCodec';
import { ARRAY_SHAPES, DEFAULT_SHAPE } from '@/utils/arrayShapes';
import type { ArrayShape } from '@/utils/arrayShapes';
import { algorithms as sortAlgorithms } from '@/algorithms';
import type { SortAlgoKey } from '@/algorithms';
import { encodeSeed, decodeSeed, customParam } from './shared';

export const SORTER_DEFAULTS = {
  algo: 'bubble' as SortAlgoKey,
  size: 45,
  speed: 60,
};

export function sorterUrlParams(refs: {
  algoKey: Ref<SortAlgoKey>;
  size: Ref<number>;
  speed: Ref<number>;
  seed: Ref<number>;
  shape: Ref<ArrayShape>;
  custom: Ref<number[] | null>;
}): UrlParamSpecs<{
  algo: SortAlgoKey;
  size: number;
  speed: number;
  seed: number;
  shape: ArrayShape;
  arr: number[] | null;
}> {
  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === SORTER_DEFAULTS.algo ? null : k),
      decode: (raw) => decodeKey(sortAlgorithms, raw),
    },
    size: {
      ref: refs.size,
      encode: (n) => (n === SORTER_DEFAULTS.size ? null : String(n)),
      decode: (raw) => decodeInt(raw, 10, 100),
      debounceMs: 250,
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === SORTER_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    shape: {
      ref: refs.shape,
      encode: (key) => (key === DEFAULT_SHAPE ? null : key),
      decode: (raw) => decodeKey(ARRAY_SHAPES, raw),
    },
    arr: customParam(refs.custom),
  };
}
