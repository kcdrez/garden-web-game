import { describe, expect, it } from 'vitest';
import { seededRng, seedFrom } from './seededRng';

describe('seeded rng (D115)', () => {
  it('gives the same numbers for the same seed, in [0, 1)', () => {
    const a = seededRng(seedFrom(1_765_000_000_123, 5));
    const b = seededRng(seedFrom(1_765_000_000_123, 5));
    const xs = Array.from({ length: 50 }, () => a());
    expect(Array.from({ length: 50 }, () => b())).toEqual(xs);
    expect(xs.every((x) => x >= 0 && x < 1)).toBe(true);
  });

  it('a different time or tile gives a different seed, past 2^32 ms too', () => {
    const t = 1_765_000_000_123;
    expect(seedFrom(t, 5)).not.toBe(seedFrom(t, 6));
    expect(seedFrom(t, 5)).not.toBe(seedFrom(t + 1, 5));
    expect(seedFrom(t, 5)).not.toBe(seedFrom(t + 2 ** 32, 5));
  });
});
