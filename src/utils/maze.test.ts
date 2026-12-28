import { describe, expect, it } from 'vitest';
import { algorithms } from '@/algorithms/pathfinding';
import type { PathStep } from '@/types';
import { buildMaze } from './maze';
import { createRng } from './rng';
import { decodeWalls, encodeWalls } from './urlCodec';

const ROWS = 15;
const COLS = 25;

function solve(walls: Set<string>, start: [number, number], end: [number, number]) {
  const grid = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => (walls.has(`${r},${c}`) ? 1 : 0)),
  );
  let last: PathStep | null = null;
  const at = ([row, col]: [number, number]) => ({ row, col });
  for (const step of algorithms.bfs.generator(grid, at(start), at(end))) last = step;
  return last!.path.length;
}

describe('buildMaze', () => {
  it('always has a way through, wherever the ends are', () => {
    const rng = createRng(3);
    for (let seed = 0; seed < 150; seed++) {
      const start: [number, number] = [rng.int(0, ROWS - 1), rng.int(0, COLS - 1)];
      const end: [number, number] = [rng.int(0, ROWS - 1), rng.int(0, COLS - 1)];
      const walls = buildMaze(
        ROWS,
        COLS,
        { row: start[0], col: start[1] },
        { row: end[0], col: end[1] },
        createRng(seed),
      );
      expect(solve(walls, start, end), `seed ${seed}`).toBeGreaterThan(0);
    }
  });

  it('gives the algorithms a choice: depth-first often takes a longer way', () => {
    let longer = 0;
    for (let seed = 0; seed < 30; seed++) {
      const start = { row: 7, col: 0 };
      const end = { row: 7, col: 24 };
      const walls = buildMaze(ROWS, COLS, start, end, createRng(seed));
      const grid = Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: COLS }, (_, c) => (walls.has(`${r},${c}`) ? 1 : 0)),
      );
      const length = (key: 'bfs' | 'dfs') => {
        let last: PathStep | null = null;
        for (const step of algorithms[key].generator(grid, start, end)) last = step;
        return last!.path.length;
      };
      if (length('dfs') > length('bfs')) longer += 1;
    }
    expect(longer).toBeGreaterThan(20);
  });
});

describe('walls in a link', () => {
  it('round-trips any grid in a short, URL-safe string', () => {
    const walls = buildMaze(ROWS, COLS, { row: 7, col: 0 }, { row: 7, col: 24 }, createRng(1));
    const code = encodeWalls(walls, ROWS, COLS);
    expect(code).toMatch(/^[\w-]+$/);
    expect(code.length).toBeLessThan(70);
    expect(decodeWalls(code, ROWS, COLS)).toEqual(walls);
    expect(decodeWalls(encodeWalls(new Set(), ROWS, COLS), ROWS, COLS)).toEqual(new Set());
  });

  it('rejects a string that is not a grid of this size', () => {
    for (const bad of ['', 'abc', '!!!!', 'A'.repeat(200)]) {
      expect(decodeWalls(bad, ROWS, COLS)).toBeUndefined();
    }
  });
});
