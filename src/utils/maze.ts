import type { Coord } from '@/types';
import type { Rng } from './rng';

/** Of the walls that still separate two corridors, how many to knock through. */
const LOOPS = 0.14;

/**
 * A maze as wall keys (`"row,col"`), with a way from `start` to `end`.
 *
 * Corridors run along the even rows and columns, so the maze uses the whole grid
 * with no frame around it. It is carved depth first, which leaves exactly one
 * route between any two cells. That would make every algorithm find the same
 * path, so some of the remaining walls are then opened to give them a choice.
 */
export function buildMaze(
  rows: number,
  cols: number,
  start: Coord,
  end: Coord,
  rng: Rng,
): Set<string> {
  const key = (row: number, col: number) => `${row},${col}`;
  const walls = new Set<string>();
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) walls.add(key(row, col));
  }

  const inside = (row: number, col: number) => row >= 0 && row < rows && col >= 0 && col < cols;
  const DIRECTIONS = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ] as const;

  const stack: Coord[] = [{ row: 0, col: 0 }];
  walls.delete(key(0, 0));
  while (stack.length > 0) {
    const { row, col } = stack[stack.length - 1];
    const next = rng.pick(
      DIRECTIONS.filter(
        ([dr, dc]) =>
          inside(row + 2 * dr, col + 2 * dc) && walls.has(key(row + 2 * dr, col + 2 * dc)),
      ),
    );
    if (!next) {
      stack.pop();
      continue;
    }
    const [dr, dc] = next;
    walls.delete(key(row + dr, col + dc));
    walls.delete(key(row + 2 * dr, col + 2 * dc));
    stack.push({ row: row + 2 * dr, col: col + 2 * dc });
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      // Exactly one odd coordinate: the cell between two corridor cells. Two
      // odd ones is a corner post, and opening that joins nothing.
      if ((row % 2 === 0) === (col % 2 === 0)) continue;
      if (rng.next() < LOOPS) walls.delete(key(row, col));
    }
  }

  // The two ends can be anywhere, including on a corner post, whose neighbour
  // to the left is always next to a corridor.
  for (const { row, col } of [start, end]) {
    walls.delete(key(row, col));
    if (row % 2 === 1 && col % 2 === 1) walls.delete(key(row, col - 1));
  }
  return walls;
}
