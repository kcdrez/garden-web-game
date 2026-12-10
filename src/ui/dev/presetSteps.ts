// Dev presets' shared steps (D87): the tutorial, the Hive and Soil 1, and keeping and rooting a plant, each played
// with the real rules (see play.ts). Dev-only.

import { FRIENDS, GARDEN, HIVE, PLANTS, PLOT_UNLOCKS, RESEARCH, TUTORIAL, type BPlusPace, type PlantId } from '../../game/content';
import { collectGift, letItStay } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { harvest } from '../../game/harvest';
import { buildHive } from '../../game/hive';
import { collectMotherGift, graduate, motherGiftStatus } from '../../game/mothers';
import { pacedMs } from '../../game/pace';
import { buyAndPlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { startResearch } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Play } from './play';

/** The starting plot, and the plot the builder opens in the tutorial (the first free one). */
export const P = GARDEN.startPlot;
export const secondPlot = (s: GameState): number => s.owned.findIndex((owned, i) => owned && i !== P);
/** The kind every preset friend is (a quick one). */
export const FRIEND: PlantId = 'radish';
/** Water the presets keep in the well: half the starting well. */
export const HALF_WELL = 80;
/** Plant `plant` on `plot` and wait until it's ready. */
export const grow = (p: Play, plot: number, plant: PlantId) =>
  p.do(`plant ${plant}`, (s, at) => buyAndPlant(s, plot, plant, at, p.rng)).wait(PLANTS[plant].growMs);

/** The tutorial (D62): radish, carrot, then the first pumpkin (its gift), and the second plot built. */
export function tutorial(p: Play): void {
  p.set({ coins: 100 }).water(HALF_WELL);
  for (const plant of TUTORIAL.seeds) grow(p, P, plant).do(`sell ${plant}`, (s, at) => harvest(s, P, at));
  p.do('build plot 2', (s, at) => unlockPlot(s, at)).wait(PLOT_UNLOCKS[0].buildMs);
}

/** The gift sunflower blooms (the Hive opens), the Hive is built and the bees make its first honey. */
export function hiveAndFirstHoney(p: Play): void {
  grow(p, P, TUTORIAL.gift.seed).set({ coins: 200 });
  p.do('build the Hive', buildHive).wait(HIVE.buildMs);
  p.do('sunflower to the bees', (s, at) => harvest(s, P, at, 'bees')).wait(PLANTS.sunflower.hiveMs!);
}

/** The Hive and its first honey, then 🌱 Soil 1 learned (notes and Let it stay open). */
export function hiveAndSoil(p: Play): void {
  hiveAndFirstHoney(p);
  p.set({ honey: 20 }).do('study Soil 1', (s, at) => startResearch(s, 'soil1', at)).wait(RESEARCH.soil1.durationMs);
  p.water(HALF_WELL);
}

/** 🌱 Soil 2 learned after Soil 1 (plots 7–12 and going to seed open, D160). */
export function soil2(p: Play): void {
  p.set({ honey: 20, notes: 20 }).do('study Soil 2', (s, at) => startResearch(s, 'soil2', at)).wait(RESEARCH.soil2.durationMs);
  p.water(HALF_WELL);
}

/** Paced time from staying until a friend of this kind is Grown, and until they're ready to root. */
export const stages = (pace: BPlusPace, plant: PlantId = FRIEND) => ({
  grownMs: pacedMs(FRIENDS.stages[plant]!.grownMs, pace, 'friendStages'),
  readyMs: pacedMs(FRIENDS.stages[plant]!.readyMs, pace, 'friendStages'),
});

/** Grow a keepable crop on `plot` and let it stay, named by the game. */
export const keep = (p: Play, plot: number, pace: BPlusPace, plant: PlantId = FRIEND) =>
  grow(p, plot, plant).do('let it stay', (s, at) => letItStay(s, plot, at, pace, p.rng));

/** Keep a friend on `plot` until they're ready, take their gift if it's ripe, and root them in the Meadow. */
export function root(p: Play, plot: number, pace: BPlusPace, plant: PlantId = FRIEND): void {
  keep(p, plot, pace, plant).wait(stages(pace, plant).readyMs);
  if (giftStatus(p.s, p.s.plots[plot]!.friend!, p.at).kind === 'ripe') {
    p.do('take their gift', (s, at) => collectGift(s, plot, at, pace, p.rng));
  }
  p.do('root them', (s, at) => graduate(s, plot, at, pace));
}

/** Take every rooted plant's ripe gift but `keepRipe`'s, so one gift is ripe. */
export function takeGiftsBut(p: Play, pace: BPlusPace, keepRipe: number): void {
  p.s.mothers!.forEach((mother, i) => {
    if (i === keepRipe || motherGiftStatus(p.s, mother, p.at).kind !== 'ripe') return;
    p.do('take a gift', (s, at) => collectMotherGift(s, i, at, pace, p.rng));
  });
}
