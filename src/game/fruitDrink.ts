// Fruit drinks (S1 "a drink for every berry", D54): each pick costs a fruit plant a drink, which
// starts its next fruit. The pick pours it when the well has enough (D83); otherwise the plant
// waits, content, until you water it. Waiting costs nothing and loses nothing.
// Pure rules: `now` comes in as an argument.

import { PLANTS } from './content';
import { waterNeed, type PlantShortfall } from './plots';
import { settle } from './settle';
import type { GameState, Result } from './state';
import { rebaseWater, tankBatch, waterFor } from './well';

/** 💧 for this fruit plant's drink (0 for anything that doesn't drink). */
export const drinkCost = (s: GameState, plotIndex: number): number => {
  const plot = s.plots[plotIndex];
  return plot ? PLANTS[plot.plant].drinkWater ?? 0 : 0;
};

/** What giving this plot its drink now is short of (water not there yet, or a well too small), or null. */
export function drinkShortfall(state: GameState, plotIndex: number, now: number): PlantShortfall | null {
  const s = settle(state, now);
  return waterNeed(waterFor(s.water, s.well, now, tankBatch(s)), drinkCost(s, plotIndex));
}

/** Water a fruit plant that's waiting after a pick: its drink comes out of the well and its next fruit starts now. */
export function giveDrink(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const plot = s.plots[plotIndex];
  if (!plot?.awaitingDrink) return { ok: false, error: "That plant isn't waiting for a drink." };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  const cost = drinkCost(s, plotIndex);
  if (waterNeed(info, cost)) return { ok: false, error: `Not enough water (needs ${cost}).` };
  const plots = s.plots.slice();
  plots[plotIndex] = { plant: plot.plant, plantedAt: now, picks: plot.picks };
  return { ok: true, state: { ...s, water: rebaseWater(info, now, info.amount - cost), plots } };
}

/** A pick's drink in the same tap (D83): poured if this plot waits for one and the well has it, else the plant waits. */
export function pourIfWater(state: GameState, plotIndex: number, now: number): GameState {
  const r = giveDrink(state, plotIndex, now);
  return r.ok ? r.state : state;
}
