// Move a bloomed friend from the Nursery to the Garden (D283, D284): they wait in their place after they bloom (a friend no
// longer joins the Garden on their own), and Move puts them in the first free Garden spot. Pure rules: `now` comes in.

import { FIRST_FRIEND, GARDEN_SPOTS, MEADOW_START, PLAY_PACE, type BPlusPace } from './content';
import { giftsOnBloom } from './elderGifts';
import { plantedIn, sproutAt } from './cradle';
import { changeMothers, newMother, type Rooting } from './mothers';
import { closeSpot } from './nursery';
import { patternTrait } from './patterns';
import { drinksOf, leftPests } from './pests';
import { flowerAt, isBloomed, isRaised, type RaisedCell } from './raising';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A friend who moves to the Garden joins at its pace: no upkeep, so everyone stays awake (MEADOW_START.pace, D183). */
const GARDEN_PACE: BPlusPace = { ...PLAY_PACE, ...MEADOW_START.pace };

/** Who a friend raised from this seedling becomes in the Garden; the pests left unattended at their bloom leave their marks. */
const rootingOf = (cell: RaisedCell): Rooting => {
  const { name, personality, since, raise } = cell.friend;
  const { seedling } = cell;
  const marks = leftPests(cell.stages, sproutAt(cell), raise.pests ?? [], flowerAt(cell), raise.bites);
  return { name, personality, plant: seedling.plant, colour: seedling.colour, ...patternTrait(seedling), parents: seedling.parents, since,
    lean: raise.lean, loves: raise.loves, marks: marks.length ? marks : undefined, drinks: drinksOf(raise.pests ?? []) };
};

/** Is the Garden full: every one of its spots taken (the elders hold spots too)? */
export const gardenFull = (s: GameState): boolean => (s.mothers?.length ?? 0) >= GARDEN_SPOTS;

/** Can the bloomed friend in place `spot` move now? Null when they can; else why not (for the disabled button). */
export function moveBlock(s: GameState, spot: number, now: number): string | null {
  const cell = plantedIn(s, spot);
  if (!cell || !isRaised(cell) || !isBloomed(cell, now)) return 'After Bloom';
  return gardenFull(s) ? 'The Garden is full' : null;
}

/**
 * The bloomed friend in place `spot` joins the Garden's first free spot at `at` (D284), unchecked: the place closes, they
 * join (their kept marks and drinks with them), and a parent elder whose gift waits gives it now (D243).
 */
export function rootFriend(s: GameState, spot: number, at: number): GameState {
  const cell = plantedIn(s, spot) as RaisedCell;
  const mother = newMother(rootingOf(cell), cell.friend.gift, at, GARDEN_PACE);
  const rooted = changeMothers(closeSpot(s, spot), at, [...(s.mothers ?? []), mother]);
  return giftsOnBloom(rooted, cell.seedling.parents, at, FIRST_FRIEND.voices);
}

/** Move the bloomed friend in place `spot` to the first free Garden spot (D284), when they can move. */
export function moveToGarden(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  const error = moveBlock(s, spot, now);
  return error ? { ok: false, error } : { ok: true, state: rootFriend(s, spot, now) };
}
