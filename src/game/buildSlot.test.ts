import { describe, expect, it } from 'vitest';
import { PLANTS, PLOT_UNLOCKS, WELL_LEVELS } from './content';
import { clearStrandsGarden, firstUnlockable, unlockPlot } from './plotUnlocks';
import { newGame, type GameState } from './state';
import { P, T0, ok, rich, withSeed } from './testing';
import { upgradeWell } from './well';
import { plant } from './plots';

const L0 = WELL_LEVELS[0];

describe('shared build slot', () => {
  it('builds one thing at a time: the well or a plot', () => {
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    const w = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(unlockPlot(w, T0 + 1).ok).toBe(false);
    // Free again once the build finishes.
    expect(upgradeWell(s, T0 + PLOT_UNLOCKS[0].buildMs).ok).toBe(true);
  });
});

describe('build guard', () => {
  it('refuses a plot unlock that would spend the coins needed for any seed', () => {
    const base = newGame(T0);
    const s: GameState = { ...base, coins: PLOT_UNLOCKS[0].cost, seeds: { ...base.seeds, radish: 0 } };
    const r = unlockPlot(s, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/Save enough Coins/);
  });

  it('allows the same unlock when something is growing', () => {
    const base = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    expect(unlockPlot({ ...base, coins: PLOT_UNLOCKS[0].cost }, T0).ok).toBe(true);
  });

  it('#197: says before the tap that clearing would strand the garden, and only for the guard', () => {
    const base = newGame(T0);
    const stranding: GameState = { ...base, coins: PLOT_UNLOCKS[0].cost, seeds: { ...base.seeds, radish: 0 } };
    expect(clearStrandsGarden(stranding, T0, firstUnlockable(stranding))).toBe(true);
    const growing = ok(plant(withSeed(base), P, 'radish', T0));
    expect(clearStrandsGarden({ ...growing, coins: PLOT_UNLOCKS[0].cost }, T0, firstUnlockable(growing))).toBe(false);
    const short: GameState = { ...stranding, coins: PLOT_UNLOCKS[0].cost - 1 };
    expect(clearStrandsGarden(short, T0, firstUnlockable(short))).toBe(false); // short of coins says so instead
  });

  it('always offers a seed that costs 1 Coin and fits the starting well', () => {
    expect(Object.values(PLANTS).some((p) => p.seedPrice === 1 && p.waterCost <= L0.capacity)).toBe(true);
  });
});
