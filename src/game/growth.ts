// Growth: how far a plot (or a pot's herb) has grown by a time, counting basil's help.
// Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import type { PlantColour } from './colour';
import type { Friend } from './friends';
import { lineGrowMs, plotPersonality, type PlotLine } from './lineBonus';
import type { PlotHatch } from './seedlings';

export interface Plot {
  plant: PlantId;
  /** When it was planted, or for a fruit plant, when it was last picked (then when it had its drink). */
  plantedAt: number;
  /** Fruit plants and herbs: times picked so far (after the first, the regrow time applies). */
  picks?: number;
  /** Fruit plants: picked, and waiting for a drink before the next fruit starts (S1, see fruitDrink.ts). */
  awaitingDrink?: true;
  /** Basil's help banked so far: extra growing time, counted up to `boostAt` (see `growthAt`). */
  boostMs?: number;
  boostAt?: number;
  /** B+: the colour rolled at planting (radish and pumpkin only for now; see `rollColour`). */
  colour?: PlantColour;
  /** B+: set once the plant is asked to stay (see friends.ts). A friend can't be harvested out. */
  friend?: Friend;
  /** B+: grown from a mother's line seed (see lineSeeds.ts): her personality's bonus applies. */
  line?: PlotLine;
  /** Test 2: grown from a pair's seedling (see seedlings.ts): its personality's bonus applies. */
  hatch?: PlotHatch;
  /** Going to seed (D76): the harvest was given up at `startedAt`; when the head is done, `gives` is learned. */
  seeding?: { startedAt: number; gives: PlantId };
  /** Grown from a gift seed (the tutorial's): dug up, it goes back as a gift, so it still can't be returned for coins. */
  gift?: true;
}

/** How long this plant takes from its last planting or pick (a line or seedling crop: with its personality's bonus). */
export const growTime = (plot: Plot) => {
  const def = PLANTS[plot.plant];
  return plot.picks && def.regrowMs ? def.regrowMs : lineGrowMs(plot.plant, plotPersonality(plot));
};

/** Basil's help on a plot: from `from` on, it grows `factor` times as fast. */
export type Boost = { from: number; factor: number } | null;

/** How much growing a plot has done by `t`, counting basil's help (in ms of normal growing). */
export function growthAt(plot: Plot, boost: Boost, t: number): number {
  let g = Math.max(0, t - plot.plantedAt) + (plot.boostMs ?? 0);
  if (boost) g += (boost.factor - 1) * Math.max(0, t - Math.max(plot.boostAt ?? plot.plantedAt, boost.from));
  return g;
}

export type PlotStatus =
  | { kind: 'empty' }
  | { kind: 'waiting'; plant: PlantId }
  | { kind: 'growing'; plant: PlantId; progress: number; remainingMs: number; boosted: boolean }
  | { kind: 'ready'; plant: PlantId };

/** Digging up gives the seed back only before the first pick and before it's ready (KC, 2026-12-08, option B). */
export const seedComesBack = (plot: Plot, now: number, boost: Boost = null): boolean =>
  !plot.picks && plotStatus(plot, now, boost).kind !== 'ready';

/** A plot's (or a pot's) state. Pass the boost from `plotBoost` for a plot next to basil. */
export function plotStatus(plot: Plot | null, now: number, boost: Boost = null): PlotStatus {
  if (!plot) return { kind: 'empty' };
  if (plot.awaitingDrink) return { kind: 'waiting', plant: plot.plant };
  const growMs = growTime(plot);
  const grown = growthAt(plot, boost, now);
  if (grown >= growMs) return { kind: 'ready', plant: plot.plant };
  const left = growMs - grown;
  let remainingMs = left;
  if (boost) {
    const until = Math.max(0, boost.from - now); // normal speed until the basil is fully grown
    remainingMs = left <= until ? left : until + (left - until) / boost.factor;
  }
  const boosted = !!boost && now >= boost.from;
  return { kind: 'growing', plant: plot.plant, progress: grown / growMs, remainingMs: Math.ceil(remainingMs), boosted };
}
