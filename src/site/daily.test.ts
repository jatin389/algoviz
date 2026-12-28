import { describe, expect, it } from 'vitest';
import { dailyRace, dayNumber, DAILY_SIZE } from './daily';

describe('dailyRace', () => {
  it('is the same for everyone on a day, and different the next', () => {
    const morning = dayNumber(new Date('2026-03-01T00:00:00Z'));
    const night = dayNumber(new Date('2026-03-01T23:59:59Z'));
    expect(morning).toBe(night);
    expect(dailyRace(morning)).toEqual(dailyRace(night));
    expect(dailyRace(morning + 1).array).not.toEqual(dailyRace(morning).array);
  });

  it('always has three racers and one clear winner', () => {
    const winners = new Set<string>();
    const first = dayNumber(new Date('2026-01-01T00:00:00Z'));
    for (let day = first; day < first + 366; day++) {
      const race = dailyRace(day);
      expect(race.array).toHaveLength(DAILY_SIZE);
      expect(race.racers, `day ${day}`).toHaveLength(3);
      expect(race.ranking[0].comparisons).toBeLessThan(race.ranking[1].comparisons);
      winners.add(race.ranking[0].key);
    }
    // One sort winning every day would not be much of a question.
    expect(winners.size).toBeGreaterThanOrEqual(4);
  });
});
