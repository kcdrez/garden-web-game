// Plot unlocks: buying the next plot in an open area, built with the shared builder.
// Pure rules: `now` comes in as an argument.

import { GARDEN, PLOT_UNLOCKS, START, TUTORIAL, researchName, type ResearchId } from './content';
import { guardBuild, isBuilding, SLOT_BUSY, strandsGarden } from './buildSlot';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { settle } from './settle';
import { HELD_BY_TUTORIAL, tutorialDone } from './tutorial';

/** The plot being built: which tile, since when. */
export interface PlotBuild {
  index: number;
  startedAt: number;
}

/** How many plots you own (or have finished building). */
export const ownedPlots = (s: GameState) => s.owned.filter(Boolean).length;

/** The price and build time of your next plot, or undefined when you own them all. */
const nextPlot = (s: GameState) => PLOT_UNLOCKS[ownedPlots(s) - START.plots];

/** Tiles you own with nothing planted. */
export const freePlots = (s: GameState) => s.plots.flatMap((p, i) => (p === null && s.owned[i] ? [i] : []));

/** Is this tile's fenced area open to you? */
export const areaOpen = (s: GameState, i: number) => GARDEN.areaOf(i) === 0 || hasResearched(s, 'soil2');

/**
 * Is the next plot held until the tutorial ends (D64: plot 2 stays open; plots 3 and 4 wait for the
 * first pumpkin)? A plot being built counts as yours.
 */
export const nextPlotHeld = (s: GameState): boolean =>
  !tutorialDone(s) && ownedPlots(s) + (s.plotBuild ? 1 : 0) >= TUTORIAL.plots;

/** The first locked tile you could unlock, or -1. */
export const firstUnlockable = (s: GameState): number => s.owned.findIndex((o, i) => !o && areaOpen(s, i));

export function plotBuildDoneAt(state: GameState): number | null {
  const next = nextPlot(state);
  if (state.plotBuild === null || !next) return null;
  return state.plotBuild.startedAt + next.buildMs;
}

/** Settle step: the plot being built becomes yours once its build time is up. */
export function finishPlotBuild(s: GameState, now: number): GameState {
  const doneAt = plotBuildDoneAt(s);
  if (doneAt === null || now < doneAt) return s;
  const owned = s.owned.slice();
  owned[s.plotBuild!.index] = true;
  return { ...s, owned, plotBuild: null };
}

export type PlotBuildStatus =
  | { kind: 'idle'; next: { cost: number; buildMs: number } | null; needsResearch?: ResearchId }
  | { kind: 'building'; index: number; remainingMs: number; progress: number };

/** The next plot: being built, available to buy, or null when every plot is unlocked. */
export function plotBuildStatus(state: GameState, now: number): PlotBuildStatus {
  const s = settle(state, now);
  const doneAt = plotBuildDoneAt(s);
  const next = nextPlot(s) ?? null;
  if (doneAt !== null && next) {
    return { kind: 'building', index: s.plotBuild!.index, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / next.buildMs };
  }
  if (next && firstUnlockable(s) < 0) return { kind: 'idle', next: null, needsResearch: 'soil2' };
  return { kind: 'idle', next };
}

/** Unlock any locked tile (default: the first one). The price depends on how many you own. */
export function unlockPlot(state: GameState, now: number, index = firstUnlockable(state)): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = nextPlot(s);
  if (!next || index < 0) return { ok: false, error: 'Every plot is already unlocked' };
  if (nextPlotHeld(s)) return { ok: false, error: HELD_BY_TUTORIAL };
  if (index >= GARDEN.size || s.owned[index]) return { ok: false, error: 'That plot is already yours' };
  if (!areaOpen(s, index)) return { ok: false, error: `Study ${researchName('soil2')} to open this part of the garden` };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough Coins' };
  return guardBuild({ ...s, coins: s.coins - next.cost, plotBuild: { index, startedAt: now } }, now);
}

/** Clearing this plot now would be refused because nothing could be planted after it (#191's guard; #197). */
export const clearStrandsGarden = (state: GameState, now: number, index: number): boolean => strandsGarden(unlockPlot(state, now, index));
