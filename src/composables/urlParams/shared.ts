import type { Ref } from 'vue';
import type { UrlParamSpec } from '../useUrlState';
import { parseSeed } from '@/utils/rng';
import { parseArrayInput } from '@/utils/parseArray';

/** Encodes a seed, which is always written — it's the whole point of a shareable link. */
export function encodeSeed(seed: number): string {
  return String(seed);
}

/** Rejects malformed input via `parseSeed`, converting its `null` into `undefined`
 *  ("reject, keep current value") to match `UrlParamSpec.decode`'s contract. */
export function decodeSeed(raw: string): number | undefined {
  const parsed = parseSeed(raw);
  return parsed === null ? undefined : parsed;
}

/**
 * A whole number with no range of its own, unlike `decodeInt` — which clamps,
 * and so needs bounds the caller can state. The DP input codec below has no
 * such bounds to give: what a legal `n`, coin or dimension is belongs to each
 * algorithm's own `validate`, which runs over the assembled input afterwards.
 */
export function decodeIntToken(raw: string): number | undefined {
  if (raw.trim() === '') return undefined;
  const n = Number(raw);
  // `Number.isInteger` also rejects NaN and both infinities.
  return Number.isInteger(n) ? n : undefined;
}

/** A `,`-separated integer list, rejected in full if any entry is malformed. */
export function decodeIntList(raw: string): number[] | undefined {
  const values: number[] = [];
  for (const part of raw.split(',')) {
    const value = decodeIntToken(part);
    if (value === undefined) return undefined;
    values.push(value);
  }
  return values;
}

/**
 * Values someone typed in, which no seed can describe. Without this a link to a
 * hand-made array silently opened on a random one.
 */
export function customParam(ref: Ref<number[] | null>): UrlParamSpec<number[] | null> {
  return {
    ref,
    encode: (values) => values?.join(',') ?? null,
    decode: (raw) => {
      const { values, error } = parseArrayInput(raw);
      return error === null ? values : undefined;
    },
  };
}
