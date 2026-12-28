import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey, encodeOpScript, decodeOpScript } from '@/utils/urlCodec';
import type { OpScriptCodec } from '@/utils/urlCodec';
import type { HashOp, HashOpKind } from '@/types';
import { algorithms as hashAlgorithms, DEFAULT_STRATEGY } from '@/algorithms/hashtable';
import type { HashStrategyKey } from '@/algorithms/hashtable';
import { hashFns, DEFAULT_HASH_FN } from '@/algorithms/hashtable/hashFns';
import type { HashFnKey } from '@/algorithms/hashtable/hashFns';
// A cycle with `useHashTable`, inert for the same reason as the one in `./dp`.
import { defaultOpScript as defaultHashOpScript } from '../useHashTable';
import { encodeSeed, decodeSeed } from './shared';

export const HASH_DEFAULTS = {
  strategy: DEFAULT_STRATEGY,
  fn: DEFAULT_HASH_FN,
  capacity: 8,
  threshold: 0.75,
  speed: 60,
};

/**
 * The threshold travels as a whole percentage, not the 0..1 ratio the domain
 * stores: `decodeInt` is integer-only, and it is the unit the slider itself
 * shows, so `thr=90` reads the way the control does. Both sides convert here so
 * the ratio stays the only representation anything else ever sees.
 */
const THRESHOLD_PERCENT_MIN = 25;
const THRESHOLD_PERCENT_MAX = 150;
const toThresholdPercent = (ratio: number) => Math.round(ratio * 100);

const HASH_OP_INITIAL: Record<HashOpKind, string> = {
  insert: 'i',
  search: 's',
  delete: 'd',
};

const HASH_OP_KIND: Record<'i' | 's' | 'd', HashOpKind> = {
  i: 'insert',
  s: 'search',
  d: 'delete',
};

/**
 * The hash script codec: a kind initial (`i`/`s`/`d`) followed by the key, with
 * `-` between ops (`OP_SCRIPT_SEPARATOR`) — so `icat-sdog-dcat` is "insert cat,
 * search dog, delete cat". No separator is needed inside a token because the
 * kind is exactly one character.
 *
 * Keys are re-checked against the alphanumeric rule rather than trusted:
 * `HashOpBuilder` already refuses anything else, which is what makes the
 * encoding unambiguous, but a hand-edited link never went through the builder.
 */
const HASH_KEY_TOKEN = /^([isd])([A-Za-z0-9]{1,12})$/;

const hashOpCodec: OpScriptCodec<HashOp> = {
  encodeOp: (op) => `${HASH_OP_INITIAL[op.kind]}${op.key}`,
  decodeOp: (token) => {
    const match = HASH_KEY_TOKEN.exec(token);
    if (match === null) return undefined;
    return { kind: HASH_OP_KIND[match[1] as 'i' | 's' | 'd'], key: match[2] };
  },
};

export function hashUrlParams(refs: {
  strategyKey: Ref<HashStrategyKey>;
  hashFnKey: Ref<HashFnKey>;
  capacity: Ref<number>;
  threshold: Ref<number>;
  speed: Ref<number>;
  seed: Ref<number>;
  script: Ref<HashOp[]>;
}): UrlParamSpecs<{
  strategy: HashStrategyKey;
  fn: HashFnKey;
  cap: number;
  thr: number;
  speed: number;
  seed: number;
  ops: HashOp[];
}> {
  return {
    strategy: {
      ref: refs.strategyKey,
      encode: (k) => (k === HASH_DEFAULTS.strategy ? null : k),
      decode: (raw) => decodeKey(hashAlgorithms, raw),
    },
    fn: {
      ref: refs.hashFnKey,
      encode: (k) => (k === HASH_DEFAULTS.fn ? null : k),
      decode: (raw) => decodeKey(hashFns, raw),
    },
    cap: {
      ref: refs.capacity,
      // The requested capacity, which the table rounds up to a power of two —
      // encoding the rounded one would rewrite the slider's own position.
      encode: (n) => (n === HASH_DEFAULTS.capacity ? null : String(n)),
      decode: (raw) => decodeInt(raw, 4, 64),
      debounceMs: 250,
    },
    thr: {
      ref: refs.threshold,
      encode: (ratio) =>
        toThresholdPercent(ratio) === toThresholdPercent(HASH_DEFAULTS.threshold)
          ? null
          : String(toThresholdPercent(ratio)),
      decode: (raw) => {
        const percent = decodeInt(raw, THRESHOLD_PERCENT_MIN, THRESHOLD_PERCENT_MAX);
        return percent === undefined ? undefined : percent / 100;
      },
      debounceMs: 250,
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === HASH_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    ops: {
      ref: refs.script,
      // Omitted only when the script still IS the seeded starter one, which is
      // exactly what `useHashTable` rebuilds when the parameter is absent. An
      // empty script is therefore written as `ops=` rather than omitted: "I
      // cleared the list" and "I never touched it" are different links.
      //
      // Same shape as the MST encoder above, for the same reason.
      encode: (ops) => {
        const encoded = encodeOpScript(ops, hashOpCodec);
        const starter = defaultHashOpScript(refs.seed.value);
        return encoded === encodeOpScript(starter, hashOpCodec) ? null : encoded;
      },
      decode: (raw) => decodeOpScript(raw, hashOpCodec),
    },
  };
}
