import { describe, expect, it } from 'vitest';
import { formatShortDuration } from './format';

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
