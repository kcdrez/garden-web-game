// The stage ladder (B's thin slice, batch 1; D257, D263; Meadow builds only): a friend raised in the cradle row grows
// sprout → leaves → bud → bloom, each stage's length by their friend number (content/ RAISE_STAGES), counted from the
// sprout. Nothing comes before the name: a bloom that falls due waits for it. Stored as start + lengths when the seed is
// planted, and read against `now`; an untended pest stretches its stage (pests.ts). Pure rules.

import type { Bite } from './bite';
import { stageBounds, type Pest } from './pests';

/** A stage a friend grows through before the bloom. */
export type RaiseStage = 'sprout' | 'leaves' | 'bud';

/**
 * A friend's stage times, stored when their seed is planted: the sprout's, the leaves' and the bud's lengths in turn
 * (fewer: the later stages are skipped), and the least time from their name to the bloom.
 */
export interface StageTimes {
  stagesMs: readonly number[];
  afterNameMs: number;
}

/** One rung of the stage ladder: the seed's time to sprout, then its stage times. */
export type StageRung = StageTimes & { sproutMs: number };

/** Where a friend is now: their stage, what comes next (a stage, or the bloom), and how soon. */
export interface StageNow {
  stage: RaiseStage;
  next: RaiseStage | 'bloom';
  nextInMs: number;
}

export const STAGE_ORDER: readonly RaiseStage[] = ['sprout', 'leaves', 'bud'];

/** The rung for friend number `friend` (1: the first): the ladder's, the last repeating. */
export const stageRung = (ladder: readonly StageRung[], friend: number): StageRung =>
  ladder[Math.min(Math.max(friend, 1), ladder.length) - 1];

/** When they bloom: once every stage is done (stretched by their untended pests), and never before `afterNameMs` past their name. */
export const bloomDueAt = (times: StageTimes, sproutAt: number, namedAt: number, pests: readonly Pest[] = [], bites: readonly Bite[] = []): number =>
  Math.max(stageBounds(times, sproutAt, pests, bites).at(-1)!, namedAt + times.afterNameMs);

/** Their stage at `now` (named, so sprouted), and the time to the next stage or the bloom. */
export function stageAt(times: StageTimes, sproutAt: number, namedAt: number, now: number, pests: readonly Pest[] = [], bites: readonly Bite[] = []): StageNow {
  const bounds = stageBounds(times, sproutAt, pests, bites);
  const starts = bounds.slice(0, -1);
  const i = Math.max(0, starts.filter((at) => at <= now).length - 1);
  const last = i === starts.length - 1;
  const nextAt = last ? bloomDueAt(times, sproutAt, namedAt, pests, bites) : starts[i + 1];
  return { stage: STAGE_ORDER[i], next: last ? 'bloom' : STAGE_ORDER[i + 1], nextInMs: Math.max(0, nextAt - now) };
}
