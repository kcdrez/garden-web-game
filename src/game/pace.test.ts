import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, PLAY_PACE } from './content';
import { normalizePace, pacedMs } from './pace';

const DAY = 24 * 60 * 60_000;

describe('B+ pace', () => {
  it('divides design time by the divisor for that kind of timer', () => {
    const pace = { ...BPLUS_PACE, gifts: 720, friendStages: 60 };
    expect(pacedMs(DAY, pace, 'gifts')).toBe(2 * 60_000); // one design day ≈ 2 real minutes
    expect(pacedMs(DAY, pace, 'friendStages')).toBe(24 * 60_000);
  });

  it('runs at design time at ÷1', () => {
    expect(pacedMs(12 * 60 * 60_000, { ...BPLUS_PACE, pairing: 1 }, 'pairing')).toBe(12 * 60 * 60_000);
  });

  it('plays at real design time by default (D156); unsaved dev settings fall back to it', () => {
    expect(PLAY_PACE).toEqual({ friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 });
    expect(normalizePace(null, PLAY_PACE)).toEqual(PLAY_PACE);
    expect(normalizePace({ gifts: 720 }, PLAY_PACE)).toEqual({ ...PLAY_PACE, gifts: 720 });
  });

  it('tests run fast: ÷720 for stages, gifts and pairing, ÷1 for upkeep', () => {
    expect(BPLUS_PACE).toEqual({ friendStages: 720, gifts: 720, pairing: 720, motherUpkeep: 1 });
  });

  it('keeps valid saved divisors and falls back to defaults for the rest', () => {
    expect(normalizePace({ gifts: 60, pairing: 0, friendStages: 'x', other: 5 })).toEqual({ ...BPLUS_PACE, gifts: 60 });
    expect(normalizePace(null)).toEqual(BPLUS_PACE);
    expect(normalizePace({ motherUpkeep: Infinity })).toEqual(BPLUS_PACE);
  });

  it('returns a copy, not the defaults object', () => {
    expect(normalizePace(undefined)).not.toBe(BPLUS_PACE);
  });
});
