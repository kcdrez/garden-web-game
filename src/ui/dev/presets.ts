// Dev presets (D87): jump to a stage of the game without playing there. Each is played through
// with the real rules (see play.ts) and ends at `now`. Dev-only: the dev panel's Jump to row.

import { FRIENDS, GARDEN, HIVE, PLANTS, PLOT_UNLOCKS, RESEARCH, TUTORIAL, type BPlusPace, type PlantId } from '../../game/content';
import type { Rng } from '../../game/colour';
import { collectGift, letItStay } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { harvest } from '../../game/harvest';
import { buildHive } from '../../game/hive';
import { plantLineSeed, takeLineSeeds } from '../../game/lineSeeds';
import { collectMotherGift, graduate, motherGiftStatus } from '../../game/mothers';
import { pacedMs } from '../../game/pace';
import { buyAndPlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { startResearch } from '../../game/research';
import { restMother } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { Play, playToNow } from './play';

/** The starting plot, and the plot the builder opens in the tutorial (the first free one). */
const P = GARDEN.startPlot;
const secondPlot = (s: GameState): number => s.owned.findIndex((owned, i) => owned && i !== P);
/** The kind every preset friend is (a quick one). */
const FRIEND: PlantId = 'radish';
/** Water the presets keep in the well: half the starting well. */
const HALF_WELL = 80;
/** Rooted plants in the mixed Meadow: the fewest that show all three states at the starting well (5 seats, D78). */
const MEADOW_SIZE = 7;
/** In the mixed Meadow: the oldest, with a ripe gift and a pouch at 4 of 5 (D79's split take), and the one at rest. */
const POUCH = 0;
const RESTING = 1;

/** Plant `plant` on `plot` and wait until it's ready. */
const grow = (p: Play, plot: number, plant: PlantId) =>
  p.do(`plant ${plant}`, (s, at) => buyAndPlant(s, plot, plant, at, p.rng)).wait(PLANTS[plant].growMs);

/** The tutorial (D62): radish, carrot, then the first pumpkin (its gift), and the second plot built. */
function tutorial(p: Play): void {
  p.set({ coins: 100 }).water(HALF_WELL);
  for (const plant of TUTORIAL.seeds) grow(p, P, plant).do(`sell ${plant}`, (s, at) => harvest(s, P, at));
  p.do('build plot 2', (s, at) => unlockPlot(s, at)).wait(PLOT_UNLOCKS[0].buildMs);
}

/** The gift sunflower blooms (the Hive opens), the Hive is built and 🌱 Soil 1 learned (notes and Let it stay open). */
function hiveAndSoil(p: Play): void {
  grow(p, P, TUTORIAL.gift.seed).set({ coins: 200 });
  p.do('build the Hive', buildHive).wait(HIVE.buildMs);
  p.do('sunflower to the bees', (s, at) => harvest(s, P, at, 'bees')).wait(PLANTS.sunflower.hiveMs!);
  p.set({ honey: 20 }).do('study Soil 1', (s, at) => startResearch(s, 'soil1', at)).wait(RESEARCH.soil1.durationMs);
  p.water(HALF_WELL);
}

/** Paced time from staying until a friend is Grown, and until they're ready to root. */
const stages = (pace: BPlusPace) => ({
  grownMs: pacedMs(FRIENDS.stages[FRIEND]!.grownMs, pace, 'friendStages'),
  readyMs: pacedMs(FRIENDS.stages[FRIEND]!.readyMs, pace, 'friendStages'),
});

/** Grow a friend-kind crop on `plot` and let it stay, named by the game. */
const keep = (p: Play, plot: number, pace: BPlusPace) =>
  grow(p, plot, FRIEND).do('let it stay', (s, at) => letItStay(s, plot, at, pace, p.rng));

/** Keep a friend on `plot` until they're ready, take their gift if it's ripe, and root them in the Meadow. */
function root(p: Play, plot: number, pace: BPlusPace): void {
  keep(p, plot, pace).wait(stages(pace).readyMs);
  if (giftStatus(p.s, p.s.plots[plot]!.friend!, p.at).kind === 'ripe') {
    p.do('take their gift', (s, at) => collectGift(s, plot, at, pace, p.rng));
  }
  p.do('root them', (s, at) => graduate(s, plot, at, pace));
}

/** The oldest rooted plant's pouch: 3 seeds, then 2 that fit (the split take), one planted: 4 of 5, and a ripe gift. */
function pouchAtFour(p: Play, pace: BPlusPace): void {
  const giftMs = pacedMs(FRIENDS.giftMs, pace, 'gifts');
  const take = (s: GameState, at: number) => takeLineSeeds(s, POUCH, at, pace, p.rng);
  p.wait(giftMs).do('take 3 seeds', take).wait(giftMs).do('take the 2 that fit', take);
  p.do('plant a line seed', (s, at) => plantLineSeed(s, secondPlot(s), POUCH, at, p.rng)).wait(giftMs);
}

/** Take every ripe gift but the pouch plant's, so one gift is ripe. */
function takeOtherGifts(p: Play, pace: BPlusPace): void {
  p.s.mothers!.forEach((mother, i) => {
    if (i === POUCH || motherGiftStatus(p.s, mother, p.at).kind !== 'ripe') return;
    p.do('take a gift', (s, at) => collectMotherGift(s, i, at, pace, p.rng));
  });
}

function afterTutorial(p: Play): void {
  tutorial(p);
  p.set({ coins: 100 }).water(HALF_WELL);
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
  takeOtherGifts(p, pace);
  p.do('rest one', (s, at) => restMother(s, RESTING, at)).water(HALF_WELL);
}

export type PresetId = 'afterTutorial' | 'hiveAlmanac' | 'keptFriend' | 'firstRooted' | 'meadowMixed';

export interface Preset {
  id: PresetId;
  label: string;
  script(p: Play, pace: BPlusPace): void;
}

/** The dev panel's Jump to row, in game order. */
export const PRESETS: Preset[] = [
  { id: 'afterTutorial', label: 'After tutorial', script: afterTutorial },
  { id: 'hiveAlmanac', label: 'Hive + Almanac', script: hiveAlmanac },
  { id: 'keptFriend', label: 'Kept friend', script: keptFriend },
  { id: 'firstRooted', label: 'First rooted', script: firstRooted },
  { id: 'meadowMixed', label: 'Meadow (mixed)', script: meadowMixed },
];

/** A preset's game, played with the real rules so it ends at `now` (throws if a rule refuses). */
export const buildPreset = (preset: Preset, now: number, pace: BPlusPace, rng: Rng = Math.random): GameState =>
  playToNow((p) => preset.script(p, pace), now, rng);
