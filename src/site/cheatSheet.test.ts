import { describe, expect, it } from 'vitest';
import { CHEAT_SHEET, growthRank, sortRows } from './cheatSheet';

describe('cheat sheet', () => {
  it('can place every bound it shows', () => {
    for (const row of CHEAT_SHEET) {
      for (const bound of [row.best, row.average, row.worst, row.space]) {
        if (bound !== null) expect(growthRank(bound), `${row.name}: ${bound}`).not.toBeNull();
      }
    }
  });

  it('never claims a best case worse than the worst case', () => {
    for (const { name, best, average, worst } of CHEAT_SHEET) {
      if (best === null || worst === null) continue;
      expect(growthRank(best)!, name).toBeLessThanOrEqual(growthRank(average)!);
      expect(growthRank(average)!, name).toBeLessThanOrEqual(growthRank(worst)!);
    }
  });

  it('sorts bounds by growth, not by spelling', () => {
    const bySpeed = sortRows(CHEAT_SHEET, 'worst', false).map((r) => r.worst ?? r.average);
    expect(growthRank(bySpeed[0])).toBeLessThan(growthRank(bySpeed[bySpeed.length - 1])!);
    const ranks = bySpeed.map((bound) => growthRank(bound)!);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });
});
