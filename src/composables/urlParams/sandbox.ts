import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt } from '@/utils/urlCodec';
import { encodeSource, decodeSource } from '@/sandbox/encode';
import {
  STARTER_SOURCE,
  SANDBOX_DEFAULT_SIZE,
  SANDBOX_DEFAULT_SPEED,
  SANDBOX_SIZE_MIN,
  SANDBOX_SIZE_MAX,
} from '@/sandbox/contract';
import { encodeSeed, decodeSeed } from './shared';

export const SANDBOX_URL_DEFAULTS = {
  size: SANDBOX_DEFAULT_SIZE,
  speed: SANDBOX_DEFAULT_SPEED,
};

export function sandboxUrlParams(refs: {
  source: Ref<string>;
  size: Ref<number>;
  speed: Ref<number>;
  seed: Ref<number>;
}): UrlParamSpecs<{ src: string; size: number; speed: number; seed: number }> {
  return {
    src: {
      ref: refs.source,
      // The starter snippet is what an un-shared visit already shows, so
      // writing it into the URL would only bloat the link.
      encode: (text) => (text === STARTER_SOURCE ? null : encodeSource(text)),
      decode: decodeSource,
      debounceMs: 400,
    },
    size: {
      ref: refs.size,
      encode: (n) => (n === SANDBOX_URL_DEFAULTS.size ? null : String(n)),
      decode: (raw) => decodeInt(raw, SANDBOX_SIZE_MIN, SANDBOX_SIZE_MAX),
      debounceMs: 250,
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === SANDBOX_URL_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
  };
}
