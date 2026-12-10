import { boxesStatus } from '../../game/boxes';
import { hiveStatus } from '../../game/hive';
import { plotBuildStatus } from '../../game/plotUnlocks';
import { potBuildStatus } from '../../game/potBuilds';
import type { GameState } from '../../game/state';
import { wellStatus } from '../../game/well';
import type { Place } from '../uiState';

/** What the one shared builder is doing (#44): nothing, or one job with its time left. */
export type BuilderJob =
  | { kind: 'free' }
  | { kind: 'well' | 'hive' | 'boxes'; remainingMs: number; progress: number }
  | { kind: 'plot'; index: number; remainingMs: number; progress: number }
  | { kind: 'pot'; corner: number; remainingMs: number; progress: number };

/** Where the builder chip takes you: a place's panel, the plot being cleared, or the corner where a pot is being made. */
export type BuilderTarget = { at: 'place'; place: Place } | { at: 'plot'; index: number } | { at: 'pot'; corner: number };

/** The builder's job right now, from the well, plot, hive, 📦 Boxes and pot build statuses. */
export function builderJob(s: GameState, now: number): BuilderJob {
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') return { kind: 'well', remainingMs: well.remainingMs, progress: well.progress };
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'building') return { kind: 'plot', index: plot.index, remainingMs: plot.remainingMs, progress: plot.progress };
  const hive = hiveStatus(s, now);
  if (hive.kind === 'building') return { kind: 'hive', remainingMs: hive.remainingMs, progress: hive.progress };
  const boxes = boxesStatus(s, now);
  if (boxes.kind === 'building') return { kind: 'boxes', remainingMs: boxes.remainingMs, progress: boxes.progress };
  const pot = potBuildStatus(s, now);
  if (pot.kind === 'building') return { kind: 'pot', corner: pot.corner, remainingMs: pot.remainingMs, progress: pot.progress };
  return { kind: 'free' };
}

/** Time until the shared builder is free (a well upgrade, a plot, the hive, 📦 Boxes or a pot), or null when it's free now. */
export function builderFreeInMs(s: GameState, now: number): number | null {
  const job = builderJob(s, now);
  return job.kind === 'free' ? null : job.remainingMs;
}

/** A tap on the busy builder chip opens its job; null while it's free (the chip opens "What to build" then, D45). */
export function builderTarget(s: GameState, now: number): BuilderTarget | null {
  const job = builderJob(s, now);
  if (job.kind === 'plot') return { at: 'plot', index: job.index };
  if (job.kind === 'pot') return { at: 'pot', corner: job.corner };
  if (job.kind === 'well') return { at: 'place', place: 'well' };
  if (job.kind === 'hive' || job.kind === 'boxes') return { at: 'place', place: 'bees' };
  return null;
}
