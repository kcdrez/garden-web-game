import { describe, expect, it } from 'vitest';
import { flowerHoney, formatShortDuration, wholeAmount } from './format';

describe('formatShortDuration (the helper tags on phones)', () => {
  it('drops the seconds once there is a minute or more', () => {
    expect(formatShortDuration((9 * 60 + 59) * 1000)).toBe('9m');
    expect(formatShortDuration(60_000)).toBe('1m');
    expect(formatShortDuration((72 * 60 + 30) * 1000)).toBe('1h 12m');
    expect(formatShortDuration(3_600_000)).toBe('1h');
  });

  it('counts the last minute in seconds', () => {
    expect(formatShortDuration(40_000)).toBe('40s');
  });
});

describe('honey shown whole (B2, D130)', () => {
  it('the counter shows what you can spend; a flower its nearest whole, .5 up', () => {
    expect([wholeAmount(9.96), wholeAmount(4.5), wholeAmount(3)]).toEqual([9, 4, 3]);
    expect([flowerHoney(1.5), flowerHoney(3), flowerHoney(4.5), flowerHoney(3.04)]).toEqual([2, 3, 5, 3]);
  });
});
