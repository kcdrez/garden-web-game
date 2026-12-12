// Pests on a friend's raise (B's slice, batch 3; D264, D265; Meadow builds only): a stage may bring one pest, early in it,
// the same away or here. An untended pest slows its stage's growth (PESTS.slowdown) from the moment it lands until it's
// tended or the stage ends (it leaves then); tending only brings the normal pace back, never faster. Pests are stored as
// facts (which stage, when it was tended, whether the player saw it) and the stage times are computed from them on read.
// Pure rules: the `rng` comes in as an argument.

import { PESTS, type Drinks, type PestKind, type PestStage } from './content';
import type { Rng } from './colour';
import type { Bite } from './bite';
import type { RaiseStage, StageTimes } from './stages';

/** A pest in a friend's raise: its kind (and so its stage), when it was tended, and whether the player saw it. */
export interface Pest {
  kind: PestKind;
  tendedAt?: number;
  seen?: true;
  /** The player chose to leave it (Ignore it): the card says so until the pest goes with its stage. Changes nothing else. */
  ignored?: true;
  /** Thirst only: how they drink, drawn when they're named; their card shows it once they've been tended. */
  drinks?: Drinks;
}

const STAGES: readonly RaiseStage[] = ['sprout', 'leaves', 'bud'];

const kinds = Object.keys(PESTS.kinds) as PestKind[];

/** The stage a pest lands in. */
export const pestStage = (p: Pest): PestStage => PESTS.kinds[p.kind].stage;

/** The pests a newly named friend will meet: each kind of pest comes with PESTS.chance, up to the cap. */
export const drawPests = (rng: Rng): Pest[] =>
  kinds.filter(() => rng() < PESTS.chance).slice(0, PESTS.cap).map((kind) => (kind === 'thirst' ? { kind, drinks: drawDrinks(rng) } : { kind }));

const drawDrinks = (rng: Rng): Drinks => (rng() < 0.5 ? 'sips' : 'gulps');

/** How they drink, once the morning dew has come (a fact for their card), or undefined. */
export const drinksOf = (pests: readonly Pest[]): Drinks | undefined => pests.find((p) => p.kind === 'thirst' && p.tendedAt !== undefined)?.drinks;

/** When a stage of `lengthMs` that starts at `start` ends, given its pest (if any): the slowdown only costs time. */
function stageEnd(start: number, lengthMs: number, pest: Pest | undefined): number {
  const landAfter = pest ? PESTS.kinds[pest.kind].landAfterMs : lengthMs;
  if (!pest || landAfter >= lengthMs) return start + lengthMs;
  const rate = 1 - PESTS.slowdown[1];
  const landAt = start + landAfter;
  const left = lengthMs - landAfter;
  const untendedEnd = landAt + left / rate;
  if (pest.tendedAt === undefined || pest.tendedAt >= untendedEnd) return untendedEnd;
  return pest.tendedAt + left - (pest.tendedAt - landAt) * rate;
}

/**
 * When each stage starts at its real time (the sprout's at `sproutAt`), then, last, when the final stage ends: the
 * stage lengths stretched by each untended pest's slowdown, and cut by the stage's bite (bite.ts) if it has one.
 */
export function stageBounds({ stagesMs }: StageTimes, sproutAt: number, pests: readonly Pest[], bites: readonly Bite[] = []): number[] {
  const bounds = [sproutAt];
  stagesMs.forEach((lengthMs, i) => {
    const pest = pests.find((p) => pestStage(p) === STAGES[i]);
    const saved = bites.find((b) => b.stage === STAGES[i])?.savedMs ?? 0;
    bounds.push(Math.max(bounds[i], stageEnd(bounds[i], lengthMs, pest) - saved));
  });
  return stagesMs.length ? bounds : [sproutAt, sproutAt];
}

/** A pest in the window it's there for: when it lands and when its stage ends (it leaves then). */
const window = (times: StageTimes, sproutAt: number, pests: readonly Pest[], bites: readonly Bite[], pest: Pest): { landAt: number; endAt: number } => {
  const i = STAGES.indexOf(pestStage(pest));
  const bounds = stageBounds(times, sproutAt, pests, bites);
  return { landAt: bounds[i] + PESTS.kinds[pest.kind].landAfterMs, endAt: bounds[i + 1] };
};

/** Does this pest exist in this raise at all (its stage has time enough for it to land)? */
const lands = (times: StageTimes, pest: Pest): boolean => {
  const length = times.stagesMs[STAGES.indexOf(pestStage(pest))];
  return length !== undefined && PESTS.kinds[pest.kind].landAfterMs < length;
};

/** The pest on the friend at `now`: landed, not tended and its stage not over. */
export function pestHere(times: StageTimes, sproutAt: number, pests: readonly Pest[], now: number, bites: readonly Bite[] = []): Pest | undefined {
  return pests.find((p) => {
    if (p.tendedAt !== undefined || !lands(times, p)) return false;
    const { landAt, endAt } = window(times, sproutAt, pests, bites, p);
    return landAt <= now && now < endAt;
  });
}

/** The pests the player saw and left (never tended) that are gone by `now`: each leaves a mark on the friend (D265). */
export const leftPests = (times: StageTimes, sproutAt: number, pests: readonly Pest[], now: number, bites: readonly Bite[] = []): PestKind[] =>
  pests.filter((p) => p.seen && p.tendedAt === undefined && lands(times, p) && window(times, sproutAt, pests, bites, p).endAt <= now)
    .map((p) => p.kind);
