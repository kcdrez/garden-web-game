// B+ line crops (plan 2026-12-09, step 6): a crop grown from a mother's line seed (or, test 2, a pair's
// seedling) carries a personality, and its bonus applies to it (PERSONALITIES[…].bonus).
// Pure rules: no time, no randomness.

import { PERSONALITIES, PLANTS, type PersonalityId, type PlantId } from './content';

/** On a plot grown from a line seed: whose line (her index in the mother garden) and her personality. */
export interface PlotLine {
  mother: number;
  personality: PersonalityId;
}

/** A crop's personality, if it has one: from her line, or from its seedling (test 2). */
export const plotPersonality = (plot: { line?: PlotLine; hatch?: { personality: PersonalityId } }): PersonalityId | undefined =>
  plot.line?.personality ?? plot.hatch?.personality;

/**
 * The grow time for a crop of this personality's line (Eager: ×0.85), or plain without one: of its kind's own time,
 * capped at `capMs` when one was set at planting (the Meadow start's children).
 */
export function lineGrowMs(plant: PlantId, personality?: PersonalityId, capMs?: number): number {
  const share = personality ? (PERSONALITIES[personality].bonus.growTime ?? 1) : 1;
  const base = capMs === undefined ? PLANTS[plant].growMs : Math.min(capMs, PLANTS[plant].growMs);
  return Math.round(base * share);
}

/** Coins one harvest sells for from this personality's line (Generous: ×1.15, rounded), or plain without one. */
export function lineSellPrice(plant: PlantId, personality?: PersonalityId): number {
  const times = personality ? (PERSONALITIES[personality].bonus.value ?? 1) : 1;
  return Math.round(PLANTS[plant].sellPrice * times);
}
