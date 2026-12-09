// Seeds: which can be bought, buying them, and returning one at full price.
// Pure rules: `now` comes in as an argument.

import { PLANTS, WELL_LEVELS, researchName, type PlantId, type ResearchId } from './content';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** Can this seed be bought yet? */
export function seedUnlocked(s: GameState, id: PlantId): boolean {
  const u = PLANTS[id].unlock;
  return u === 'start' || (u !== 'almanac' && hasResearched(s, u));
}

/** You can plant it: you own one, or can buy one and the well is big enough. */
export const canGetSeed = (s: GameState, id: PlantId, wellCapacity: number) =>
  s.seeds[id] > 0 || (PLANTS[id].waterCost <= wellCapacity && s.coins >= PLANTS[id].seedPrice);

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (!seedUnlocked(s, plantId)) {
    const later = def.unlock === 'almanac';
    return { ok: false, error: later ? 'Coming in a later Almanac chapter.' : `Study ${researchName(def.unlock as ResearchId)} first.` };
  }
  const capacity = WELL_LEVELS[s.well.level].capacity;
  if (def.waterCost > capacity) {
    return { ok: false, error: `${def.name} needs ${def.waterCost} water; your well only holds ${capacity}.` };
  }
  if (s.coins < def.seedPrice) return { ok: false, error: 'Not enough coins.' };
  return {
    ok: true,
    state: { ...s, coins: s.coins - def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] + 1 } },
  };
}

/** Undo a seed purchase: return an unplanted seed to the shop at full price. */
export function sellSeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds to return.` };
  return {
    ok: true,
    state: { ...s, coins: s.coins + def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 } },
  };
}
