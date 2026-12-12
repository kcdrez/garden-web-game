// Raising a friend (the first-friend slice's R2, D190, and S2, D194; the cradle row, D225; Meadow builds only): a pair's
// seedling planted in its place in the row (cradle.ts) sprouts, and at sprout they speak first, then you name them.
// They grow through their stages (sprout, leaves, bud: the stage ladder, stages.ts, D263) and bloom on their own once
// the last is done, never before their name (#108); then they wait in their place until moved to the Garden
// (moveToGarden.ts, D283), where they can pair. Pure rules: `now`,
// the B+ `pace` and the `rng` come in as arguments.

import { STAGE_MOMENTS, type BPlusPace, type Lean } from './content';
import type { Rng } from './colour';
import { hasSprouted, plantedIn, sproutAt, type PlantedCell } from './cradle';
import type { Friend } from './friends';
import { newGift } from './gifts';
import type { Bite } from './bite';
import { cleanName } from './names';
import { changeSpot } from './nursery';
import { drawPests, type Pest } from './pests';
import { settle } from './settle';
import { bloomDueAt, stageAt, type StageNow } from './stages';
import type { GameState, Result } from './state';

/**
 * A friend being raised: when they were named (their stages are their place's, cradle.ts), their lean once the player
 * answered at the leaves, what they love (drawn at the naming, told at the bud), and the pests they'll meet (pests.ts,
 * drawn at the naming; tending.ts), and the stages they've had a dew bite in (bite.ts). Saves from before pests have none.
 */
export interface Raise {
  namedAt: number;
  lean?: Lean;
  loves?: string;
  pests?: Pest[];
  bites?: Bite[];
}

/** A named friend's place in the row. */
export type RaisedCell = PlantedCell & { friend: { raise: Raise } };

/** When the friend in this place blooms (their stages done, and never before their name). */
export const flowerAt = (cell: RaisedCell): number =>
  bloomDueAt(cell.stages, sproutAt(cell), cell.friend.raise.namedAt, cell.friend.raise.pests, cell.friend.raise.bites);

/** The friend in this place's stage at `now`, and the time to the next. */
export const raiseNow = (cell: RaisedCell, now: number): StageNow =>
  stageAt(cell.stages, sproutAt(cell), cell.friend.raise.namedAt, now, cell.friend.raise.pests, cell.friend.raise.bites);

/** Is this place's seed named and being raised? */
export const isRaised = (cell: PlantedCell): cell is RaisedCell => !!cell.friend?.raise;

/** A newly named friend: the personality they sprouted with, a gift kept for the save's shape (hidden, D185), their raise. */
const namedFriend = (name: string, cell: PlantedCell, now: number, pace: BPlusPace, rng: Rng): Friend => ({
  name, personality: cell.seedling.personality, since: now, gift: newGift(now, pace, rng), stages: { grownMs: 0, readyMs: 0 },
  raise: { namedAt: now, loves: STAGE_MOMENTS.loves[Math.floor(rng() * STAGE_MOMENTS.loves.length)], pests: drawPests(rng) },
});

/** Name the sprout in place `spot` of the row (S2): they become a friend being raised, on their stage times. */
export function nameInRow(state: GameState, spot: number, now: number, pace: BPlusPace, typed: string, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  if (!cell || cell.friend || !hasSprouted(cell, now)) return { ok: false, error: 'No sprout to name there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const friend = namedFriend(name, cell, now, pace, rng);
  return { ok: true, state: changeSpot(s, spot, () => ({ clearing: { ...cell, friend } })) };
}

/** Has the friend in this place bloomed by `now`? They wait in their place until moved to the Garden (D283). */
export const isBloomed = (cell: RaisedCell, now: number): boolean => flowerAt(cell) <= now;
