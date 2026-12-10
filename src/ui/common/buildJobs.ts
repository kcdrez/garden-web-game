// "What to build" (D45): the jobs the free builder could start, in a fixed order. Pure.

import { POT, WELL_LEVELS } from '../../game/content';
import { boxesStatus } from '../../game/boxes';
import { hiveStatus } from '../../game/hive';
import { firstUnlockable, nextPlotHeld, plotBuildStatus } from '../../game/plotUnlocks';
import { bestFreeCorner, potBuildStatus } from '../../game/potBuilds';
import { hasResearched } from '../../game/research';
import type { GameState } from '../../game/state';
import { wellStatus } from '../../game/well';

/** A job the builder could start: what it costs and takes; the well's next size; the plot to clear; the corner for a pot. */
export type BuildJob =
  | { kind: 'well'; cost: number; buildMs: number; capacity: number }
  | { kind: 'hive'; cost: number; buildMs: number }
  | { kind: 'boxes'; cost: number; buildMs: number; holds: number }
  | { kind: 'plot'; cost: number; buildMs: number; index: number }
  | { kind: 'pot'; cost: number; buildMs: number; corner: number };

/** The well's next size, if it has one and isn't growing now. */
function wellJob(s: GameState, now: number): BuildJob[] {
  const well = wellStatus(s, now);
  if (well.kind !== 'idle' || !well.next) return [];
  return [{ kind: 'well', cost: well.next.cost, buildMs: well.next.buildMs, capacity: WELL_LEVELS[well.next.level].capacity }];
}

/** The hive, once it's ready to build. */
function hiveJob(s: GameState, now: number): BuildJob[] {
  const hive = hiveStatus(s, now);
  return hive.kind === 'available' ? [{ kind: 'hive', cost: hive.cost, buildMs: hive.buildMs }] : [];
}

/** The Hive's next 📦 Boxes level, once the Hive is built, while one is left and none is being built. */
function boxesJob(s: GameState, now: number): BuildJob[] {
  const boxes = boxesStatus(s, now);
  if (boxes.kind !== 'idle' || !boxes.next) return [];
  return [{ kind: 'boxes', cost: boxes.next.cost, buildMs: boxes.next.buildMs, holds: boxes.next.holds }];
}

/** The next plot to clear, while one can be (not every plot owned, the next one's area open, not held by the tutorial). */
function plotJob(s: GameState, now: number): BuildJob[] {
  const plot = plotBuildStatus(s, now);
  const index = firstUnlockable(s);
  if (plot.kind !== 'idle' || !plot.next || index < 0 || nextPlotHeld(s)) return [];
  return [{ kind: 'plot', cost: plot.next.cost, buildMs: plot.next.buildMs, index }];
}

/** A pot (D52), once Herbs 1 is learned, while none is being made and a free corner has an open plot beside it. */
function potJob(s: GameState, now: number): BuildJob[] {
  const pot = potBuildStatus(s, now);
  const corner = bestFreeCorner(s);
  if (!hasResearched(s, POT.giftWith) || pot.kind !== 'idle' || corner === null) return [];
  return [{ kind: 'pot', cost: pot.next.cost, buildMs: pot.next.buildMs, corner }];
}

/**
 * Every job that can start in principle now (it exists and isn't locked; being short of coins still
 * shows it), always Well, Hive (then its 📦 Boxes once built), plot, pot, so a job never changes place between visits. `s`: settled.
 */
export const buildJobs = (s: GameState, now: number): BuildJob[] =>
  [...wellJob(s, now), ...hiveJob(s, now), ...boxesJob(s, now), ...plotJob(s, now), ...potJob(s, now)];
