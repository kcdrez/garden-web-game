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

/** Coins still missing before you can get this seed: 0 when you own one or can pay. */
export const seedCoinsShort = (s: GameState, id: PlantId): number =>
  s.seeds[id] > 0 ? 0 : Math.max(0, PLANTS[id].seedPrice - s.coins);

/** Why a seed can't be had yet: coins missing, or a well too small for it. */
export type SeedShortfall = { kind: 'coins'; missing: number } | { kind: 'well'; needs: number; capacity: number };

/** What getting this seed is short of (a seed you own is never short), or null. Same test as `canGetSeed`. */
export function seedShortfall(state: GameState, id: PlantId, now: number): SeedShortfall | null {
  const s = settle(state, now);
  if (s.seeds[id] > 0) return null;
  const coins = seedCoinsShort(s, id);
  if (coins > 0) return { kind: 'coins', missing: coins };
  const capacity = WELL_LEVELS[s.well.level].capacity;
  return PLANTS[id].waterCost > capacity ? { kind: 'well', needs: PLANTS[id].waterCost, capacity } : null;
}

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
