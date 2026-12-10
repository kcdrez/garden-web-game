// Harvest: a ready plot is sold, put into the Almanac as notes, or (a flower) given to the bees.
// Pure rules: `now` comes in as an argument.

import { PLANTS, type PlantId } from './content';
import type { Plot } from './growth';
import { pourIfWater } from './fruitDrink';
import { honeyAt } from './herbs';
import { lineSellPrice, plotPersonality } from './lineBonus';
import { queueFlower } from './hive';
import { tileStatus } from './plots';
import { notesOpen, NOTES_LOCKED } from './research';
import { afterOk, type GameState, type Result } from './state';
import { isStuck } from './stuck';
import { settle } from './settle';
import { giftIfTutorialEnds } from './tutorial';

export type HarvestUse = 'sell' | 'bees' | 'notes';

/**
 * Harvest a ready plot. Everything can be sold; a flower can go to the bees instead, if the hive
 * has room (choose on the plot, KC 2026-12-08; replaces the basket). The first pumpkin ends the
 * tutorial, and its gift comes in the same change (D62). A fruit's drink is poured in the same
 * change when the well has it (D83), so one Undo reverses both.
 */
export function harvest(state: GameState, plotIndex: number, now: number, use: HarvestUse = 'sell'): Result {
  const s = settle(state, now);
  return afterOk(takeHarvest(s, plotIndex, now, use), (after) => pourIfWater(giftIfTutorialEnds(s, after, now), plotIndex, now));
}

/** The harvest itself, from a settled state. */
function takeHarvest(s: GameState, plotIndex: number, now: number, use: HarvestUse): Result {
  const status = tileStatus(s, plotIndex, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there' };
  if (s.plots[plotIndex]!.friend) return { ok: false, error: "They're staying here" };
  const picked = pickPlot(s, plotIndex, status.plant, now);
  if (use === 'sell') return { ok: true, state: { ...picked, coins: picked.coins + plotSellValue(s.plots[plotIndex]!) } };
  if (use === 'notes') return toNotes(picked, status.plant, now);
  return toBees(picked, plotIndex, status.plant, now);
}

/**
 * Take the crop off its plot and count it. A fruit plant stays and waits for a drink before its
 * next fruit (S1, see fruitDrink.ts); anything else leaves the plot empty.
 */
function pickPlot(s: GameState, plotIndex: number, plant: PlantId, now: number): GameState {
  const plots = s.plots.slice();
  const picks = (s.plots[plotIndex]!.picks ?? 0) + 1;
  plots[plotIndex] = PLANTS[plant].kind === 'fruit' ? { plant, plantedAt: now, picks, awaitingDrink: true } : null;
  return { ...s, plots, harvested: { ...s.harvested, [plant]: s.harvested[plant] + 1 } };
}

/** To the Almanac: notes worth the water it drank (KC). Coins buy seeds, so not the last ones. */
function toNotes(picked: GameState, plant: PlantId, now: number): Result {
  if (!notesOpen(picked)) return { ok: false, error: NOTES_LOCKED };
  return unlessStuck({ ...picked, notes: picked.notes + notesValue(plant) }, now);
}

/** To the bees (mint next to the plot: more honey). Honey can't buy seeds, so not the last coins' worth. */
function toBees(picked: GameState, plotIndex: number, plant: PlantId, now: number): Result {
  const queued = queueFlower(picked, plant, honeyAt(picked, plotIndex, plant, now), now);
  return queued.ok ? unlessStuck(queued.state, now) : queued;
}

/** Refuse a harvest that would leave you unable to ever plant again. */
function unlessStuck(after: GameState, now: number): Result {
  if (isStuck(after, now)) return { ok: false, error: 'Sell this one so you can buy seeds' };
  return { ok: true, state: after };
}

/**
 * 📖 Notes one harvest is worth in the Almanac: the water the plant drank (KC, 2026-12-08). Fruit
 * and herb picks: a third of it, since one planting gives many picks. [PLACEHOLDER]
 */
export function notesValue(plantId: PlantId): number {
  const def = PLANTS[plantId];
  return def.regrowMs ? Math.max(1, Math.round(def.waterCost / 3)) : def.waterCost;
}

/** Coins one harvest of this plant is worth. */
export function harvestValue(plantId: PlantId): number {
  return PLANTS[plantId].sellPrice;
}

/** Coins this plot's harvest sells for: a line crop gets her personality's bonus (Generous). */
export const plotSellValue = (plot: Plot): number => lineSellPrice(plot.plant, plotPersonality(plot));
