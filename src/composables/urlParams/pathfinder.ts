import { computed } from 'vue';
import type { Ref } from 'vue';
import type { UrlParamSpecs } from '../useUrlState';
import {
  decodeInt,
  decodeKey,
  encodeCoord,
  decodeCoord,
  encodeWalls,
  decodeWalls,
} from '@/utils/urlCodec';
import type { Coord } from '@/types';
import { algorithms as pathAlgorithms } from '@/algorithms/pathfinding';
import type { PathAlgoKey } from '@/algorithms/pathfinding';
import { encodeSeed, decodeSeed } from './shared';

export function pathfinderUrlParams(
  refs: {
    algoKey: Ref<PathAlgoKey>;
    speed: Ref<number>;
    seed: Ref<number>;
    start: Ref<Coord>;
    end: Ref<Coord>;
    walls: Ref<Set<string>>;
  },
  dims: { rows: number; cols: number },
): UrlParamSpecs<{
  algo: PathAlgoKey;
  speed: number;
  seed: number;
  start: Coord;
  end: Coord;
  walls: Set<string>;
}> {
  const defaultAlgo: PathAlgoKey = 'bfs';
  const defaultSpeed = 60;
  const defaultStart: Coord = { row: Math.floor(dims.rows / 2), col: 0 };
  const defaultEnd: Coord = { row: Math.floor(dims.rows / 2), col: dims.cols - 1 };
  const sameCoord = (a: Coord, b: Coord) => a.row === b.row && a.col === b.col;

  return {
    algo: {
      ref: refs.algoKey,
      encode: (k) => (k === defaultAlgo ? null : k),
      decode: (raw) => decodeKey(pathAlgorithms, raw),
    },
    speed: {
      ref: refs.speed,
      encode: (n) => (n === defaultSpeed ? null : String(n)),
      decode: (raw) => decodeInt(raw, 1, 100),
      debounceMs: 250,
    },
    seed: {
      ref: refs.seed,
      encode: encodeSeed,
      decode: decodeSeed,
    },
    start: {
      ref: refs.start,
      encode: (c) => (sameCoord(c, defaultStart) ? null : encodeCoord(c)),
      // Out-of-bounds is REJECTED rather than clamped: a clamped coordinate
      // silently lands on a different cell, which is worse than falling back
      // to the composable's current start.
      decode: (raw) => decodeCoord(raw, dims.rows, dims.cols),
    },
    end: {
      ref: refs.end,
      encode: (c) => (sameCoord(c, defaultEnd) ? null : encodeCoord(c)),
      decode: (raw) => decodeCoord(raw, dims.rows, dims.cols),
    },
    walls: {
      ref: refs.walls,
      encode: (walls) => encodeWalls(walls, dims.rows, dims.cols),
      decode: (raw) => decodeWalls(raw, dims.rows, dims.cols),
      // Drawing a wall by dragging changes this on every cell.
      debounceMs: 250,
    },
  };
}

/** Adapts a `reactive<Coord>` field pair into the `Ref<Coord>` shape `UrlParamSpec`
 *  needs — `useUrlState` reads/writes `.value`, which a `reactive()` object doesn't
 *  have. A `WritableComputedRef<Coord>` satisfies `Ref<Coord>` and keeps the
 *  composable's existing reactive `start`/`end` as the single source of truth. */
export function wallsRef(target: Set<string>): Ref<Set<string>> {
  return computed({
    get: () => new Set(target),
    set: (next) => {
      target.clear();
      for (const wall of next) target.add(wall);
    },
  });
}

export function coordRef(target: Coord): Ref<Coord> {
  return computed({
    get: () => ({ row: target.row, col: target.col }),
    set: (value) => {
      target.row = value.row;
      target.col = value.col;
    },
  });
}
