// Dev presets (D87): jump to a stage of the game without playing there. Each is played through
// with the real rules (see play.ts) and ends at `now`. Dev-only: the dev panel's Jump to row.

import { FRIENDS, type BPlusPace } from '../../game/content';
import type { Rng } from '../../game/colour';
import { harvest } from '../../game/harvest';
import { plantLineSeed, takeLineSeeds } from '../../game/lineSeeds';
import { pacedMs } from '../../game/pace';
import { buyAndPlant } from '../../game/plots';
import { restMother } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { readyToPair, seedlingHatched } from './pairPresets';
import { Play, playToNow } from './play';
import { FRIEND, HALF_WELL, P, grow, hiveAndFirstHoney, hiveAndSoil, keep, root, secondPlot, soil2, stages, takeGiftsBut, tutorial } from './presetSteps';

/** Rooted plants in the mixed Meadow: the fewest that show all three states at the starting well (5 seats, D78). */
const MEADOW_SIZE = 7;
/** In the mixed Meadow: the oldest, with a ripe gift and a pouch at 4 of 5 (D79's split take), and the one at rest. */
const POUCH = 0;
const RESTING = 1;

/** The oldest rooted plant's pouch: 3 seeds, then 2 that fit (the split take), one planted: 4 of 5, and a ripe gift. */
function pouchAtFour(p: Play, pace: BPlusPace): void {
  const giftMs = pacedMs(FRIENDS.giftMs, pace, 'gifts');
  const take = (s: GameState, at: number) => takeLineSeeds(s, POUCH, at, pace, p.rng);
  p.wait(giftMs).do('take 3 seeds', take).wait(giftMs).do('take the 2 that fit', take);
  p.do('plant a line seed', (s, at) => plantLineSeed(s, secondPlot(s), POUCH, at, p.rng)).wait(giftMs);
}


function afterTutorial(p: Play): void {
  tutorial(p);
  p.set({ coins: 100 }).water(HALF_WELL);
}

/** The first honey made and a ready sunflower: sell or to the bees (going to seed waits for Soil 2, D160). */
function firstHoney(p: Play): void {
  tutorial(p);
  hiveAndFirstHoney(p);
  grow(p.water(HALF_WELL), P, 'sunflower');
}

/** 🌱 Soil 2 learned (going to seed opens, D160) and a ready sunflower that offers `🪻 Lavender · 4m`. */
function goingToSeed(p: Play): void {
  tutorial(p);
  hiveAndSoil(p);
  soil2(p);
  grow(p, P, 'sunflower');
}

function hiveAlmanac(p: Play): void {
  tutorial(p);
  hiveAndSoil(p);
  // Let it stay shows on a ready radish; a sunflower is brewing.
  p.do('plant radish', (s, at) => buyAndPlant(s, secondPlot(s), FRIEND, at, p.rng));
  grow(p, P, 'sunflower').do('sunflower to the bees', (s, at) => harvest(s, P, at, 'bees'));
  p.set({ honey: 20, notes: 15 });
}

/** A Grown friend (a stage short of rooting) and a ready carrot beside them. */
function keptFriend(p: Play, pace: BPlusPace): void {
  tutorial(p);
  hiveAndSoil(p);
  keep(p, secondPlot(p.s), pace).wait(stages(pace).grownMs);
  grow(p, P, 'carrot');
}

function firstRooted(p: Play, pace: BPlusPace): void {
  tutorial(p);
  hiveAndSoil(p);
  root(p, secondPlot(p.s), pace);
}

/** Seven rooted: five awake, one napping, one resting; one ripe gift on a pouch at 4 of 5. */
function meadowMixed(p: Play, pace: BPlusPace): void {
  tutorial(p);
  hiveAndSoil(p);
  for (let i = 0; i < MEADOW_SIZE; i++) root(p.water(HALF_WELL), secondPlot(p.s), pace);
  pouchAtFour(p, pace);
  takeGiftsBut(p, pace, POUCH);
  p.do('rest one', (s, at) => restMother(s, RESTING, at)).water(HALF_WELL);
}

export type PresetId = 'afterTutorial' | 'firstHoney' | 'hiveAlmanac' | 'goingToSeed' | 'keptFriend' | 'firstRooted' | 'meadowMixed' | 'readyToPair' | 'seedlingHatched';

export interface Preset {
  id: PresetId;
  label: string;
  script(p: Play, pace: BPlusPace): void;
}

/** The dev panel's Jump to row, in game order. */
export const PRESETS: Preset[] = [
  { id: 'afterTutorial', label: 'After tutorial', script: afterTutorial },
  { id: 'firstHoney', label: 'First honey made', script: firstHoney },
  { id: 'hiveAlmanac', label: 'Hive + Almanac', script: hiveAlmanac },
  { id: 'goingToSeed', label: 'Soil 2: going to seed', script: goingToSeed },
  { id: 'keptFriend', label: 'Kept friend', script: keptFriend },
  { id: 'firstRooted', label: 'First rooted', script: firstRooted },
  { id: 'meadowMixed', label: 'Meadow (mixed)', script: meadowMixed },
  { id: 'readyToPair', label: 'Ready to pair', script: readyToPair },
  { id: 'seedlingHatched', label: 'Seedling hatched', script: seedlingHatched },
];

/** A preset's game, played with the real rules so it ends at `now` (throws if a rule refuses). */
export const buildPreset = (preset: Preset, now: number, pace: BPlusPace, rng: Rng = Math.random): GameState =>
  playToNow((p) => preset.script(p, pace), now, rng);
