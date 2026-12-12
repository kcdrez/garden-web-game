// Seeds: which can be bought, buying them, taking one from your bag, and returning one at full price.
// Pure rules: `now` comes in as an argument.

import { PLANTS, WELL_LEVELS, kindOffered, relativeParent, researchName, type PlantId, type ResearchId } from './content';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { settle } from './settle';
import { HELD_BY_TUTORIAL, tutorialHoldsSeed } from './tutorial';

/**
 * Can this seed be bought yet? A kind learned by going to seed always can (D76); a starting seed waits for the
 * tutorial's end unless it's one of its three (D62). A kind that's off (herbs, D167) never can.
 */
export function seedUnlocked(s: GameState, id: PlantId): boolean {
  if (!kindOffered(PLANTS[id].kind)) return false;
  if (s.relatives.includes(id)) return true;
  const u = PLANTS[id].unlock;
  if (u === 'start') return !tutorialHoldsSeed(s, id);
  return u !== 'almanac' && u !== 'pairing' && u !== 'seeding' && hasResearched(s, u);
}

/** `From a 🌻 sunflower gone to seed`: where a seed that going to seed gives comes from. */
const fromSeedHead = (id: PlantId): string => {
  const parent = PLANTS[relativeParent(id)!];
  return `From a ${parent.emoji} ${parent.name.toLowerCase()} gone to seed`;
};

/** Why this seed can't be bought yet: held by the tutorial, a later chapter, research to do, a parent to go to seed, or only a pairing makes it. */
function lockedSeedError(id: PlantId): string {
  const { unlock } = PLANTS[id];
  if (unlock === 'start') return HELD_BY_TUTORIAL;
  if (unlock === 'pairing') return 'Only a pairing in the Garden makes this one';
  if (unlock === 'seeding') return fromSeedHead(id);
  return unlock === 'almanac' ? 'Coming in a later Almanac chapter' : `Study ${researchName(unlock as ResearchId)} first`;
}

/** Seeds of this kind you could return for coins: the ones you hold that weren't a gift. */
export const returnableSeeds = (s: GameState, id: PlantId): number => s.seeds[id] - s.giftSeeds.filter((g) => g === id).length;

/** Take one seed of this kind from your bag (the planting uses a gift first, so a bought one stays returnable). */
export function takeSeed(s: GameState, id: PlantId): GameState {
  const gift = s.giftSeeds.indexOf(id);
  const giftSeeds = gift < 0 ? s.giftSeeds : s.giftSeeds.filter((_, i) => i !== gift);
  return { ...s, seeds: { ...s.seeds, [id]: s.seeds[id] - 1 }, giftSeeds };
}

/** Hold a gift seed of this kind back in your bag (one with no Return). */
export const giveGiftSeed = (s: GameState, id: PlantId): GameState =>
  ({ ...s, seeds: { ...s.seeds, [id]: s.seeds[id] + 1 }, giftSeeds: [...s.giftSeeds, id] });

/** You can plant it: you own one, or can buy one and the well is big enough. */
export const canGetSeed = (s: GameState, id: PlantId, wellCapacity: number) =>
  s.seeds[id] > 0 || (PLANTS[id].waterCost <= wellCapacity && s.coins >= PLANTS[id].seedPrice);

/** Coins still missing before you can get this seed: 0 when you own one or can pay. */
export const seedCoinsShort = (s: GameState, id: PlantId): number =>
  s.seeds[id] > 0 ? 0 : Math.max(0, PLANTS[id].seedPrice - s.coins);

/** The well can't hold this seed's water, so it can't be planted even with the coins. */
export const wellTooSmall = (s: GameState, id: PlantId): boolean => PLANTS[id].waterCost > WELL_LEVELS[s.well.level].capacity;

/** Why a seed can't be had yet: coins missing, or a well too small for it. */
export type SeedShortfall = { kind: 'coins'; missing: number } | { kind: 'well'; needs: number; capacity: number };

/** What getting this seed is short of (a seed you own is never short), or null. Same test as `canGetSeed`. */
export function seedShortfall(state: GameState, id: PlantId, now: number): SeedShortfall | null {
  const s = settle(state, now);
  if (s.seeds[id] > 0) return null;
  const coins = seedCoinsShort(s, id);
  if (coins > 0) return { kind: 'coins', missing: coins };
  return wellTooSmall(s, id) ? { kind: 'well', needs: PLANTS[id].waterCost, capacity: WELL_LEVELS[s.well.level].capacity } : null;
}

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (!seedUnlocked(s, plantId)) return { ok: false, error: lockedSeedError(plantId) };
  const capacity = WELL_LEVELS[s.well.level].capacity;
  if (def.waterCost > capacity) {
    return { ok: false, error: `${def.name} needs ${def.waterCost} 💧; your Well holds ${capacity}` };
  }
  if (s.coins < def.seedPrice) return { ok: false, error: 'Not enough Coins' };
  return {
    ok: true,
    state: { ...s, coins: s.coins - def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] + 1 } },
  };
}

/** Undo a seed purchase: return an unplanted seed to the shop at full price. */
export function sellSeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name.toLowerCase()} seeds to return` };
  if (returnableSeeds(s, plantId) < 1) return { ok: false, error: `That ${def.name.toLowerCase()} seed was a gift` };
  return {
    ok: true,
    state: { ...s, coins: s.coins + def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 } },
  };
}
