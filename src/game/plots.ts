// Plots: a tile's state, planting (with a seed you own or one bought in the same click) and
// digging up. Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import { rollColour, type Rng } from './colour';
import { plotStatus, seedComesBack } from './growth';
import { plotBoost, waterCostAt } from './herbs';
import { buySeed, seedCoinsShort, type SeedShortfall } from './seeds';
import type { GameState, Result } from './state';
import { isStuck } from './stuck';
import { rebaseWater, tankBatch, waterFor } from './well';
import { settle } from './settle';

/** A plot's state, with any help from herbs around it. */
export const tileStatus = (s: GameState, tile: number, now: number) => plotStatus(s.plots[tile] ?? null, now, plotBoost(s, tile));

/** Digging up this plot now gives its seed back (counting basil's help: a boosted crop may already be ready). */
export function plotSeedComesBack(s: GameState, plotIndex: number, now: number): boolean {
  const plot = s.plots[plotIndex];
  return !!plot && seedComesBack(plot, now, plotBoost(s, plotIndex));
}

/** Why planting this seed here can't happen yet, as something to show: coins or water missing, or a well too small. */
export type PlantShortfall = SeedShortfall | { kind: 'water'; missing: number; nextInMs: number | null };

/** What planting `plantId` on this plot is short of (buying the seed first if needed), or null when it can be planted. */
export function plantShortfall(state: GameState, plotIndex: number, plantId: PlantId, now: number): PlantShortfall | null {
  const s = settle(state, now);
  const coins = seedCoinsShort(s, plantId);
  if (coins > 0) return { kind: 'coins', missing: coins };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  const water = waterCostAt(s, plotIndex, plantId, now);
  if (water > info.capacity) return { kind: 'well', needs: water, capacity: info.capacity };
  if (info.amount < water) return { kind: 'water', missing: Math.ceil(water - info.amount), nextInMs: info.nextInMs };
  return null;
}

/** `rng` rolls the plant's colour (see `rollColour`); tests pass a fixed one. */
export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (def.kind === 'herb') return { ok: false, error: 'Herbs grow in pots on the corners.' };
  if (!s.owned[plotIndex]) return { ok: false, error: 'No such plot.' };
  if (s.plots[plotIndex]) return { ok: false, error: 'That plot is already planted.' };
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds.` };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  const water = waterCostAt(s, plotIndex, plantId, now);
  if (water > info.capacity) {
    return { ok: false, error: `${def.name} needs ${water} water; your well only holds ${info.capacity}.` };
  }
  if (info.amount < water) return { ok: false, error: `Not enough water (needs ${water}).` };

  const plots = s.plots.slice();
  const colour = rollColour(plantId, rng);
  plots[plotIndex] = colour ? { plant: plantId, plantedAt: now, colour } : { plant: plantId, plantedAt: now };
  return {
    ok: true,
    state: {
      ...s,
      water: rebaseWater(info, now, info.amount - water),
      seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 },
      plots,
    },
  };
}

/**
 * Plant from the seed bar: use a seed you own, or buy one and plant it in the same click (UI
 * decision, 2026-12-08). Nothing is bought if it can't be planted.
 */
export function buyAndPlant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  if (PLANTS[plantId].kind === 'herb') return { ok: false, error: 'Herbs grow in pots on the corners.' };
  if (s.seeds[plantId] > 0) return plant(s, plotIndex, plantId, now, rng);
  const bought = buySeed(s, plantId, now);
  if (!bought.ok) return bought;
  return plant(bought.state, plotIndex, plantId, now, rng);
}

/** Dig up a fruit plant to free its plot. Nothing comes back (it can't be undone). */
export function removePlant(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const plot = s.plots[plotIndex];
  if (!plot) return { ok: false, error: 'Nothing planted there.' };
  if (plot.friend) return { ok: false, error: "They're staying as a friend." };
  const ready = tileStatus(s, plotIndex, now).kind === 'ready';
  const fruit = PLANTS[plot.plant].kind === 'fruit';
  if (ready && !fruit) return { ok: false, error: "It's ready: harvest it instead!" };
  // Cancel (KC, 2026-12-08, option B): a plant that hasn't given anything yet goes back in
  // the bag as a seed; the water is used up. A fruit plant that's been picked gives nothing back.
  const seedBack = plotSeedComesBack(s, plotIndex, now);
  const plots = s.plots.slice();
  plots[plotIndex] = null;
  const seeds = seedBack ? { ...s.seeds, [plot.plant]: s.seeds[plot.plant] + 1 } : s.seeds;
  const after = { ...s, plots, seeds };
  if (isStuck(after, now)) return { ok: false, error: "Keep it: it's how you'll earn coins for seeds!" };
  return { ok: true, state: after };
}
