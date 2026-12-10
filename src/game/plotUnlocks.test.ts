import { describe, expect, it } from 'vitest';
import { GARDEN, PLOT_UNLOCKS } from './content';
import { nextPlotHeld, plotBuildStatus, unlockPlot } from './plotUnlocks';
import { buySeed } from './seeds';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich } from './testing';
import { plant } from './plots';
import { settle } from './settle';

describe('plots', () => {
  it('builds plots one at a time for coins, over build time', () => {
    const P0 = PLOT_UNLOCKS[0];
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(s.coins).toBe(1000 - P0.cost);
    expect(unlockPlot(s, T0 + 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs - 1)).toMatchObject({ kind: 'building' });
    expect(plant(ok(buySeed(s, 'radish', T0)), 0, 'radish', T0 + P0.buildMs - 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs)).toMatchObject({ kind: 'idle', next: PLOT_UNLOCKS[1] });
    expect(plant(ok(buySeed(s, 'radish', T0)), 0, 'radish', T0 + P0.buildMs).ok).toBe(true);
    expect(unlockPlot(newGame(T0), T0).ok).toBe(false);
  });

  it('unlocks any tile you pick, at the price for how many you own', () => {
    const s = ok(unlockPlot(rich(newGame(T0)), T0, 8));
    expect(s.coins).toBe(rich(newGame(T0)).coins - PLOT_UNLOCKS[0].cost);
    expect(plant(ok(buySeed(s, 'radish', T0)), 8, 'radish', T0 + PLOT_UNLOCKS[0].buildMs).ok).toBe(true);
    expect(unlockPlot(rich(newGame(T0)), T0, P).ok).toBe(false); // already yours
  });

  it('holds plots 3 and 4 until the first pumpkin (D64); plot 2 stays open', () => {
    const s = rich(newGame(T0));
    expect(nextPlotHeld(s)).toBe(false);
    const clearing = ok(unlockPlot(s, T0, 4));
    expect(nextPlotHeld(clearing)).toBe(true); // plot 2 being built counts
    const two = settle(clearing, T0 + PLOT_UNLOCKS[0].buildMs);
    const r = unlockPlot(two, T0 + PLOT_UNLOCKS[0].buildMs, 0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toBe('Opens when your first 🎃 pumpkin comes in.');
    expect(unlockPlot(pastTutorial(two), T0 + PLOT_UNLOCKS[0].buildMs, 0).ok).toBe(true);
  });

  it('fences plots 7–12 until Soil 2', () => {
    const s0: GameState = { ...rich(pastTutorial(newGame(T0))), owned: Array.from({ length: GARDEN.size }, (_, i) => GARDEN.areaOf(i) === 0) };
    expect(unlockPlot(s0, T0).ok).toBe(false);
    expect(unlockPlot(rich(newGame(T0)), T0, 3).ok).toBe(false); // fenced, even with plots left in the open area
    const s1: GameState = { ...s0, research: { done: ['bees1', 'bees2', 'soil2'], current: null } };
    expect(unlockPlot(s1, T0).ok).toBe(true);
  });
});
