// The three-crop tutorial (D62): radish → carrot → pumpkin, then the master gardener's gift. It's
// read from what happened (no step counter): it ends with the first pumpkin harvested. A save that
// already owns the Hive is past it too. Pure rules: `now` comes in as an argument.

import { PLANTS, TUTORIAL, type PlantId } from './content';
import type { GameState } from './state';
import { rebaseWater, tankBatch, waterFor } from './well';

/** What a seed or plot the tutorial holds says (D62, D64): its own gate only (#62). */
export const HELD_BY_TUTORIAL = `Opens when your first ${PLANTS[TUTORIAL.endsWith].emoji} ${PLANTS[TUTORIAL.endsWith].name.toLowerCase()} comes in`;

/** Is the tutorial over: the first pumpkin harvested, or (an older save) a Hive built or being built? */
export const tutorialDone = (s: Pick<GameState, 'harvested'> & { hive: Pick<GameState['hive'], 'built' | 'buildStartedAt'> }): boolean =>
  s.harvested[TUTORIAL.endsWith] > 0 || s.hive.built || s.hive.buildStartedAt !== null;

/** Is this seed held until the tutorial ends (D62: only its three seeds are open during it)? */
export const tutorialHoldsSeed = (s: GameState, id: PlantId): boolean => !tutorialDone(s) && !TUTORIAL.seeds.includes(id);

/** Would harvesting this plot end the tutorial (it's the first pumpkin)? */
export const harvestEndsTutorial = (s: GameState, plot: number): boolean =>
  !tutorialDone(s) && s.plots[plot]?.plant === TUTORIAL.endsWith;

/** The gardener's gift at the tutorial's end: a seed in hand (a gift, so no Return) and an onion's worth of water (D174). */
export function giveTutorialGift(s: GameState, now: number): GameState {
  const { seed, water } = TUTORIAL.gift;
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  return {
    ...s,
    seeds: { ...s.seeds, [seed]: s.seeds[seed] + 1 },
    giftSeeds: [...s.giftSeeds, seed],
    water: rebaseWater(info, now, Math.min(info.capacity, info.amount + water)),
  };
}

/** Give the gift if this change (`before` → `after`) is the one that ended the tutorial. */
export const giftIfTutorialEnds = (before: GameState, after: GameState, now: number): GameState =>
  !tutorialDone(before) && tutorialDone(after) ? giveTutorialGift(after, now) : after;
