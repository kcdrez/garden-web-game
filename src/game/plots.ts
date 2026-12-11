// Plots: a tile's state, planting (with a seed you own or one bought in the same click) and
// digging up. Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import { rollColour, type Rng } from './colour';
import { plotStatus, seedComesBack, type Plot } from './growth';
import { giveSeedBack } from './lineSeeds';
import { giveSeedlingBack } from './seedlings';
import { plotBoost, waterCostAt } from './herbs';
import { buySeed, giveGiftSeed, seedCoinsShort, takeSeed, type SeedShortfall } from './seeds';
import { afterOk, type GameState, type Result } from './state';
import { isStuck } from './stuck';
import { rebaseWater, tankBatch, waterFor, type WaterInfo } from './well';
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
  return waterShortfall(s, plotIndex, plantId, now);
}

/** What planting `plantId` here is short of on water alone (the seed is in hand), or null. */
export function waterShortfall(state: GameState, plotIndex: number, plantId: PlantId, now: number): PlantShortfall | null {
  const s = settle(state, now);
  return waterNeed(waterFor(s.water, s.well, now, tankBatch(s)), waterCostAt(s, plotIndex, plantId, now));
}

/** What spending `water` from this well is short of: a well too small, or water not there yet; null if it's there. */
export function waterNeed(info: WaterInfo, water: number): PlantShortfall | null {
  if (water > info.capacity) return { kind: 'well', needs: water, capacity: info.capacity };
  if (info.amount < water) return { kind: 'water', missing: Math.ceil(water - info.amount), nextInMs: info.nextInMs };
  return null;
}

/** `rng` rolls the plant's colour (see `rollColour`); tests pass a fixed one. */
export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const error = groundError(s, plotIndex, plantId) ?? (s.seeds[plantId] < 1 ? `No ${PLANTS[plantId].name.toLowerCase()} seeds` : null);
  if (error) return { ok: false, error };
  const colour = rollColour(plantId, rng);
  const gift = s.giftSeeds.includes(plantId) ? { gift: true as const } : {};
  const sown = sow(s, plotIndex, { plant: plantId, plantedAt: now, ...(colour ? { colour } : {}), ...gift }, now);
  return afterOk(sown, (st) => takeSeed(st, plantId));
}

/** Why this plant can't go in this plot at all (an herb, a plot you don't own or one in use), or null. */
function groundError(s: GameState, plotIndex: number, plantId: PlantId): string | null {
  if (PLANTS[plantId].kind === 'herb') return 'Herbs grow in pots on the corners';
  if (!s.owned[plotIndex]) return 'No such plot';
  return s.plots[plotIndex] ? 'That plot is already planted' : null;
}

/**
 * Put `plot` in the ground (planted at `now`): the plot must be yours and empty, and the well must
 * have its `water` (the plant's cost here unless given), which is spent. The seed is the caller's to take.
 */
export function sow(s: GameState, plotIndex: number, plot: Plot, now: number, water = waterCostAt(s, plotIndex, plot.plant, now)): Result {
  const error = groundError(s, plotIndex, plot.plant);
  if (error) return { ok: false, error };
  const def = PLANTS[plot.plant];
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  if (water > info.capacity) {
    return { ok: false, error: `${def.name} needs ${water} 💧; your Well holds ${info.capacity}` };
  }
  if (info.amount < water) return { ok: false, error: `Need ${water} 💧` };
  const plots = s.plots.slice();
  plots[plotIndex] = plot;
  return { ok: true, state: { ...s, water: rebaseWater(info, now, info.amount - water), plots } };
}

/**
 * Plant from the seed bar: use a seed you own, or buy one and plant it in the same click (UI
 * decision, 2026-12-08). Nothing is bought if it can't be planted.
 */
export function buyAndPlant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  if (PLANTS[plantId].kind === 'herb') return { ok: false, error: 'Herbs grow in pots on the corners' };
  if (s.seeds[plantId] > 0) return plant(s, plotIndex, plantId, now, rng);
  const bought = buySeed(s, plantId, now);
  if (!bought.ok) return bought;
  return plant(bought.state, plotIndex, plantId, now, rng);
}

/** A dug-up plot's seed back where it came from: a seedling to the tray (test 2), a gift as a gift, else as `giveSeedBack`. */
function returnSeed(s: GameState, plot: Plot): GameState {
  if (plot.hatch) return giveSeedlingBack(s, plot, plot.hatch);
  return plot.gift ? giveGiftSeed(s, plot.plant) : giveSeedBack(s, plot);
}

/** Dig up a fruit plant to free its plot. Nothing comes back (it can't be undone). */
export function removePlant(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const plot = s.plots[plotIndex];
  if (!plot) return { ok: false, error: 'Nothing planted there' };
  if (plot.friend) return { ok: false, error: 'Kept plants stay' };
  const ready = tileStatus(s, plotIndex, now).kind === 'ready';
  const fruit = PLANTS[plot.plant].kind === 'fruit';
  if (ready && !fruit) return { ok: false, error: "It's ready: harvest it instead" };
  // Cancel (KC, 2026-12-08, option B): a plant that hasn't given anything yet goes back in
  // the bag as a seed; the water is used up. A fruit plant that's been picked gives nothing back.
  const seedBack = plotSeedComesBack(s, plotIndex, now);
  const plots = s.plots.slice();
  plots[plotIndex] = null;
  const emptied = { ...s, plots };
  const after = seedBack ? returnSeed(emptied, plot) : emptied;
  if (isStuck(after, now)) return { ok: false, error: "Leave it: it's how you earn Coins for seeds" };
  return { ok: true, state: after };
}
