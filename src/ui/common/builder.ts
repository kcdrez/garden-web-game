import { hiveStatus } from '../../game/hive';
import { plotBuildStatus } from '../../game/plotUnlocks';
import type { GameState } from '../../game/state';
import { wellStatus } from '../../game/well';
import type { Place } from '../uiState';

/** What the one shared builder is doing (#44): nothing, or one job with its time left. */
export type BuilderJob =
  | { kind: 'free' }
  | { kind: 'well' | 'hive'; remainingMs: number; progress: number }
  | { kind: 'plot'; index: number; remainingMs: number; progress: number };

/** Where the builder chip takes you: a place's panel, or the plot being cleared. */
export type BuilderTarget = { at: 'place'; place: Place } | { at: 'plot'; index: number };

/** The builder's job right now, from the well, plot and hive build statuses. */
export function builderJob(s: GameState, now: number): BuilderJob {
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') return { kind: 'well', remainingMs: well.remainingMs, progress: well.progress };
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'building') return { kind: 'plot', index: plot.index, remainingMs: plot.remainingMs, progress: plot.progress };
  const hive = hiveStatus(s, now);
  if (hive.kind === 'building') return { kind: 'hive', remainingMs: hive.remainingMs, progress: hive.progress };
  return { kind: 'free' };
}

/** Time until the shared builder is free (a well upgrade, a plot or the hive), or null when it's free now. */
export function builderFreeInMs(s: GameState, now: number): number | null {
  const job = builderJob(s, now);
  return job.kind === 'free' ? null : job.remainingMs;
}

/** A tap on the builder chip: busy opens the job; free opens the Hive if it's ready to build, else the Well. */
export function builderTarget(s: GameState, now: number): BuilderTarget {
  const job = builderJob(s, now);
  if (job.kind === 'plot') return { at: 'plot', index: job.index };
  if (job.kind === 'well') return { at: 'place', place: 'well' };
  if (job.kind === 'hive' || hiveStatus(s, now).kind === 'available') return { at: 'place', place: 'bees' };
  return { at: 'place', place: 'well' };
}
