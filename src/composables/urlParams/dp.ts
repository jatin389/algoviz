import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import { decodeInt, decodeKey } from '@/utils/urlCodec';
import { algorithms as dpAlgorithms, validateInput as validateDpInput } from '@/algorithms/dp';
import type { DpAlgoKey, DpInput, DpItem } from '@/algorithms/dp';
// `useDp` imports this module for its specs, so this is a cycle. It is inert:
// nothing here is read while a module body is evaluating, only from inside an
// `encode` or `decode` that runs once both have loaded.
import { dpInputSignature } from '../useDp';
import { encodeSeed, decodeSeed, decodeIntToken, decodeIntList } from './shared';

export const DP_DEFAULTS = {
  algo: 'fib' as DpAlgoKey,
  speed: 60,
};

/** One entry of the DP registry — what `validateInput` and `kind` are read off. */
type DpAlgorithmEntry = (typeof dpAlgorithms)[DpAlgoKey];

/**
 * The body of a `dpInputSignature` (everything after the leading kind tag),
 * turned back into the input it came from.
 *
 * Structural parsing only: whether the numbers it produces are *legal* — a
 * Fibonacci `n` of 40, distinct coins, a table inside the cell budget — is
 * `validateInput`'s job, and `decodeDpInput` below runs it before accepting
 * anything. Splitting the two keeps this function free of the eight
 * algorithms' individual rules.
 */
function parseDpInputBody(kind: DpInput['kind'], body: string): DpInput | undefined {
  switch (kind) {
    case 'scalar': {
      const n = decodeIntToken(body);
      return n === undefined ? undefined : { kind: 'scalar', n };
    }

    case 'coins': {
      const parts = body.split(':');
      if (parts.length !== 2) return undefined;
      const coins = decodeIntList(parts[0]);
      const amount = decodeIntToken(parts[1]);
      if (coins === undefined || amount === undefined) return undefined;
      return { kind: 'coins', coins, amount };
    }

    case 'sequence': {
      const values = decodeIntList(body);
      return values === undefined ? undefined : { kind: 'sequence', values };
    }

    case 'items': {
      const parts = body.split(':');
      if (parts.length !== 2) return undefined;
      const capacity = decodeIntToken(parts[1]);
      if (capacity === undefined) return undefined;

      const items: DpItem[] = [];
      for (const field of parts[0].split(',')) {
        const pair = field.split('/');
        if (pair.length !== 2) return undefined;
        const weight = decodeIntToken(pair[0]);
        const value = decodeIntToken(pair[1]);
        if (weight === undefined || value === undefined) return undefined;
        items.push({ weight, value });
      }
      return { kind: 'items', items, capacity };
    }

    case 'strings2': {
      // Exactly two halves, which is also what rules out a string containing a
      // `:` — such an input is not round-trippable through this encoding, and
      // falling back to the algorithm's default is better than importing a
      // silently truncated pair.
      const parts = body.split(':');
      if (parts.length !== 2) return undefined;
      return { kind: 'strings2', a: parts[0], b: parts[1] };
    }

    case 'chain': {
      const dims = decodeIntList(body);
      return dims === undefined ? undefined : { kind: 'chain', dims };
    }
  }
}

/**
 * The inverse of `dpInputSignature`, resolved against the selected algorithm.
 *
 * Three things have to hold, and any one of them failing drops the WHOLE
 * parameter rather than salvaging part of it: the tag names an input kind, that
 * kind is the one this algorithm speaks, and `validateInput` accepts the
 * result. Comparing the tag against `algo.kind` covers the first two at once —
 * `kind` is itself a `DpInputKind`, so a tag that matches it is a real one.
 *
 * A half-valid input must never reach a generator; this is the same rule
 * `DpInputPanel` enforces on the typing path.
 */
function decodeDpInput(raw: string, algo: DpAlgorithmEntry): DpInput | undefined {
  const split = raw.indexOf(':');
  const tag = split === -1 ? raw : raw.slice(0, split);
  const body = split === -1 ? '' : raw.slice(split + 1);
  if (tag !== algo.kind) return undefined;

  const input = parseDpInputBody(algo.kind, body);
  if (input === undefined) return undefined;
  return validateDpInput(algo, input) === null ? input : undefined;
}

/**
 * `algo` is declared FIRST on purpose: `useUrlState` hydrates in key order, and
 * the `in` codec resolves against whichever algorithm is selected at the moment
 * it runs. Decoding the input before the algorithm would validate it against
 * the default algorithm and reject every link that changes both.
 */
export function dpUrlParams(refs: {
  algoKey: Ref<DpAlgoKey>;
  input: Ref<DpInput>;
  speed: Ref<number>;
  seed: Ref<number>;
}): UrlParamSpecs<{ algo: DpAlgoKey; speed: number; seed: number; in: DpInput }> {
  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === DP_DEFAULTS.algo ? null : k),
      decode: (raw) => decodeKey(dpAlgorithms, raw),
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === DP_DEFAULTS.speed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    in: {
      ref: refs.input,
      // `dpInputSignature` already IS this encoding — the literal input, never
      // an index into anything, so a link keeps meaning the same run forever.
      // Sharing it with `DpInputPanel` is deliberate: two spellings of "the
      // same input" would mean a link that reproduces an input the panel then
      // immediately rewrites.
      //
      // Omitted when it is the selected algorithm's own default, which is what
      // an un-shared visit already shows.
      encode: (input) => {
        const signature = dpInputSignature(input);
        const fallback = dpInputSignature(dpAlgorithms[refs.algoKey.value].defaults);
        return signature === fallback ? null : signature;
      },
      decode: (raw) => decodeDpInput(raw, dpAlgorithms[refs.algoKey.value]),
    },
  };
}
