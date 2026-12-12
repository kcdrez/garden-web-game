// The stage ladder (B's thin slice, batch 1; D257, D263; Meadow builds only): a friend raised in the cradle row grows
// sprout → leaves → bud → bloom, each stage's length by their friend number (content.ts RAISE_STAGES), counted from the
// sprout. Nothing comes before the name: a bloom that falls due waits for it. Stored as start + lengths when the seed is
// planted, and read against `now` (stage moments and pests hook into each stage in later batches). Pure rules.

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

const STAGE_ORDER: readonly RaiseStage[] = ['sprout', 'leaves', 'bud'];

const sum = (ms: readonly number[]): number => ms.reduce((a, b) => a + b, 0);

/** The rung for friend number `friend` (1: the first): the ladder's, the last repeating. */
export const stageRung = (ladder: readonly StageRung[], friend: number): StageRung =>
  ladder[Math.min(Math.max(friend, 1), ladder.length) - 1];

/** When each of their stages starts: the sprout at `sproutAt`, then each one after the one before. */
const stageStarts = ({ stagesMs }: StageTimes, sproutAt: number): number[] =>
  Array.from({ length: Math.max(1, stagesMs.length) }, (_, i) => sproutAt + sum(stagesMs.slice(0, i)));

/** When they bloom: once every stage is done, and never before `afterNameMs` past their name. */
export const bloomDueAt = (times: StageTimes, sproutAt: number, namedAt: number): number =>
  Math.max(sproutAt + sum(times.stagesMs), namedAt + times.afterNameMs);

/** Their stage at `now` (named, so sprouted), and the time to the next stage or the bloom. */
export function stageAt(times: StageTimes, sproutAt: number, namedAt: number, now: number): StageNow {
  const starts = stageStarts(times, sproutAt);
  const i = Math.max(0, starts.filter((at) => at <= now).length - 1);
  const last = i === starts.length - 1;
  const nextAt = last ? bloomDueAt(times, sproutAt, namedAt) : starts[i + 1];
  return { stage: STAGE_ORDER[i], next: last ? 'bloom' : STAGE_ORDER[i + 1], nextInMs: Math.max(0, nextAt - now) };
}
