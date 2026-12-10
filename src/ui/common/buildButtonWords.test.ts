import { describe, expect, it } from 'vitest';
import { buildButtonWords, costAndTime, jobBoxSpoken, jobBoxText, lockedBuildWords } from './buildButtonWords';

describe('the 👷 build button (D46)', () => {
  it('shows its cost minus first when it can start', () => {
    expect(buildButtonWords(0, null, 40)).toEqual({ sub: '−40 🪙', spoken: '−40 coins', canStart: true });
  });

  it("in a build's details, the time joins the cost on the subline (#94)", () => {
    expect(buildButtonWords(0, null, 80, 30 * 60_000)).toEqual({ sub: '−80 🪙 · 30m', spoken: '80 coins, 30 minutes', canStart: true });
  });

  it('says the builder is busy, and for how long', () => {
    expect(buildButtonWords(0, 12 * 60_000, 40)).toEqual({ sub: 'Builder busy · 12m', spoken: 'builder busy, 12 minutes', canStart: false });
    expect(buildButtonWords(0, 12 * 60_000, 40, 30 * 60_000).sub).toBe('Builder busy · 12m');
  });

  it('a build not open yet shows its price, disabled (the Hive after the tutorial, D65)', () => {
    expect(lockedBuildWords(90)).toEqual({ sub: '−90 🪙', spoken: '90 coins. Locked.', canStart: false });
  });

  it('short of coins wins over busy', () => {
    expect(buildButtonWords(88, 12 * 60_000, 120)).toEqual({ sub: 'Need 88 more 🪙', spoken: 'need 88 more coins', canStart: false });
  });

  it("the builder's rows say the price and time the same way", () => {
    expect(costAndTime(60, 2 * 60_000)).toBe('−60 🪙 · 2m');
  });
});

describe("a build's job box (#94)", () => {
  it('says the price and time once', () => {
    expect(jobBoxText(80, 30 * 60_000)).toBe('Costs 80 🪙 · 30m');
  });

  it('reads out what you have only when short (the coin line is hidden)', () => {
    expect(jobBoxSpoken(80, 30 * 60_000, 28)).toBe('Costs 80 coins, 30 minutes. You have 28.');
    expect(jobBoxSpoken(80, 30 * 60_000, 500)).toBe('Costs 80 coins, 30 minutes.');
  });
});
