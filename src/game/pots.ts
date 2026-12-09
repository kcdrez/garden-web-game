// Herb pots on plot corners (KC, 2026-12-08): place a pot, plant, pick and dig up its herb.
// A pot change first banks the basil help its plots got so far. Pure rules: `now` comes in as an argument.

import { PLANTS, POT, researchName, type PlantId } from './content';
import { CORNERS, cornerTiles } from './corners';
import { growthAt, plotStatus, seedComesBack, type Plot } from './growth';
import { harvestValue, notesValue } from './harvest';
import { plotBoost } from './herbs';
import { almanacOpen, hasResearched } from './research';
import { buySeed } from './seeds';
import type { GameState, Result } from './state';
import { rebaseWater, tankBatch, waterFor } from './well';
import { settle } from './settle';

/** A pot on a plot corner (KC, 2026-12-08). Any herb can grow in it. */
export interface Pot {
  herb: Plot | null;
}

/** Before a pot changes, write down the help its plots got so far, so it isn't lost or changed. */
function bankBoosts(s: GameState, corner: number, now: number): GameState {
  const plots = s.plots.slice();
  for (const tile of cornerTiles(corner)) {
    const plot = plots[tile];
    if (!plot) continue;
    const grown = growthAt(plot, plotBoost(s, tile), now);
    plots[tile] = { ...plot, boostMs: grown - Math.max(0, now - plot.plantedAt), boostAt: now };
  }
  return { ...s, plots };
}

/** A pot needs an open (owned) plot beside it to help: one whose plots are all locked can't take one (KC #38). */
export const cornerHasOpenPlot = (s: GameState, corner: number) => cornerTiles(corner).some((tile) => s.owned[tile]);

export function placePot(state: GameState, corner: number, now: number): Result {
  const s = settle(state, now);
  if (!hasResearched(s, 'herbs1')) return { ok: false, error: `Study ${researchName('herbs1')} first.` };
  if (corner < 0 || corner >= CORNERS) return { ok: false, error: 'No such corner.' };
  if (s.pots[corner]) return { ok: false, error: 'There is already a pot there.' };
  if (!cornerHasOpenPlot(s, corner)) return { ok: false, error: 'A pot needs an open plot beside it.' };
  if (s.coins < POT.cost) return { ok: false, error: 'Not enough coins.' };
  const pots = s.pots.slice();
  pots[corner] = { herb: null };
  return { ok: true, state: { ...s, coins: s.coins - POT.cost, pots } };
}

/** Plant an herb in a pot: uses a seed you own, or buys one (like the seed bar on plots). */
export function plantHerb(state: GameState, corner: number, plantId: PlantId, now: number): Result {
  let s = settle(state, now);
  const def = PLANTS[plantId];
  const pot = s.pots[corner];
  if (def.kind !== 'herb') return { ok: false, error: 'Only herbs grow in pots.' };
  if (!pot) return { ok: false, error: 'Place a pot there first.' };
  if (pot.herb) return { ok: false, error: 'That pot already has an herb.' };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  if (info.amount < def.waterCost) return { ok: false, error: `Not enough water (needs ${def.waterCost}).` };
  if (s.seeds[plantId] < 1) {
    const bought = buySeed(s, plantId, now);
    if (!bought.ok) return bought;
    s = bought.state;
  }
  s = bankBoosts(s, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: { plant: plantId, plantedAt: now } };
  return {
    ok: true,
    state: {
      ...s, pots, water: rebaseWater(info, now, info.amount - def.waterCost), seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 },
    },
  };
}

/** Pick a fully grown herb: sells cheap (or a few notes), and it stops helping until it grows back. */
export function pickHerb(state: GameState, corner: number, now: number, use: 'sell' | 'notes' = 'sell'): Result {
  const s0 = settle(state, now);
  const herb = s0.pots[corner]?.herb;
  if (!herb || plotStatus(herb, now).kind !== 'ready') return { ok: false, error: 'Nothing ready to pick there.' };
  if (use === 'notes' && !almanacOpen(s0)) return { ok: false, error: 'The Almanac opens when the beehive is built.' };
  const s = bankBoosts(s0, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: { plant: herb.plant, plantedAt: now, picks: (herb.picks ?? 0) + 1 } };
  const harvested = { ...s.harvested, [herb.plant]: s.harvested[herb.plant] + 1 };
  if (use === 'notes') return { ok: true, state: { ...s, pots, harvested, notes: s.notes + notesValue(herb.plant) } };
  return { ok: true, state: { ...s, pots, harvested, coins: s.coins + harvestValue(herb.plant) } };
}

/** Dig an herb out of its pot (the pot stays). Same rule as plots: the seed back if it hasn't given anything yet. */
export function removeHerb(state: GameState, corner: number, now: number): Result {
  const s0 = settle(state, now);
  const herb = s0.pots[corner]?.herb;
  if (!herb) return { ok: false, error: 'That pot is empty.' };
  const seedBack = seedComesBack(herb, now);
  const s = bankBoosts(s0, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: null };
  const seeds = seedBack ? { ...s.seeds, [herb.plant]: s.seeds[herb.plant] + 1 } : s.seeds;
  return { ok: true, state: { ...s, pots, seeds } };
}
