import { describe, expect, it } from 'vitest';
import { buildButtonWords, lockedBuildWords } from './buildButtonWords';

describe('the 👷 build button (D46)', () => {
  it('shows its cost minus first when it can start', () => {
    expect(buildButtonWords(0, null, 40)).toEqual({ sub: '−40 🪙', spoken: '−40 coins', canStart: true });
  });

  it('says the builder is busy, and for how long', () => {
    expect(buildButtonWords(0, 12 * 60_000, 40)).toEqual({ sub: 'Builder busy · 12m', spoken: 'builder busy, 12 minutes', canStart: false });
  });

  it('a build not open yet shows its price, disabled (the Hive after the tutorial, D65)', () => {
    expect(lockedBuildWords(90)).toEqual({ sub: '−90 🪙', spoken: '90 coins. Locked.', canStart: false });
  });

  it('short of coins wins over busy', () => {
    expect(buildButtonWords(88, 12 * 60_000, 120)).toEqual({ sub: 'Need 88 more 🪙', spoken: 'need 88 more coins', canStart: false });
  });
});
