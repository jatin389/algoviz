import type { Ref } from 'vue';
import type { UrlParamSpec, UrlParamSpecs } from '../useUrlState';
import { decodeInt } from '@/utils/urlCodec';
import { decodeIntList } from './shared';

/** Enough for any tree a person builds by hand, and still a link that pastes. */
const MAX_TREE_VALUES = 200;

export const BST_DEFAULTS = {
  values: [50, 30, 70, 20, 40, 60, 80] as readonly number[],
  speed: 60,
};

export const HEAP_DEFAULTS = {
  values: [4, 9, 12, 27, 15, 31, 18] as readonly number[],
  speed: 60,
};

/**
 * The values themselves rather than a seed: these two categories are edited one
 * operation at a time, so what a reader wants to share is the structure they
 * ended up with. An empty string is a real value here, meaning an empty tree.
 */
function valuesParam(ref: Ref<number[]>, defaults: readonly number[]): UrlParamSpec<number[]> {
  return {
    ref,
    encode: (list) => (list.join() === defaults.join() ? null : list.join(',')),
    decode: (raw) => {
      if (raw.trim() === '') return [];
      const list = decodeIntList(raw);
      return list && list.length <= MAX_TREE_VALUES ? list : undefined;
    },
  };
}

function speedParam(ref: Ref<number>, fallback: number): UrlParamSpec<number> {
  return {
    ref,
    encode: (n) => (n === fallback ? null : String(n)),
    decode: (raw) => decodeInt(raw, 1, 100),
    debounceMs: 250,
  };
}

export function bstUrlParams(refs: {
  values: Ref<number[]>;
  speed: Ref<number>;
}): UrlParamSpecs<{ vals: number[]; speed: number }> {
  return {
    vals: valuesParam(refs.values, BST_DEFAULTS.values),
    speed: speedParam(refs.speed, BST_DEFAULTS.speed),
  };
}

export function heapUrlParams(refs: {
  values: Ref<number[]>;
  isMinHeap: Ref<boolean>;
  speed: Ref<number>;
}): UrlParamSpecs<{ vals: number[]; mode: boolean; speed: number }> {
  return {
    vals: valuesParam(refs.values, HEAP_DEFAULTS.values),
    mode: {
      ref: refs.isMinHeap,
      encode: (isMin) => (isMin ? null : 'max'),
      decode: (raw) => (raw === 'max' ? false : raw === 'min' ? true : undefined),
    },
    speed: speedParam(refs.speed, HEAP_DEFAULTS.speed),
  };
}
