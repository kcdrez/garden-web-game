// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.
//
// Tuning rules of thumb (2026-12-08):
// - Plants are listed in unlock order. Faster plants earn fewer coins per water, so fast ≠ best.
// - Water is the main limiter: a seed you can't fit in the well can't be bought (capacity gate).
// - Early well upgrades are quick (OGame-style 5s, 20s, ...) and arrive full.

const SECOND = 1_000;
const MINUTE = 60 * SECOND;

export type PlantId = 'radish' | 'sunflower' | 'carrot' | 'strawberry' | 'pumpkin';

export interface PlantDef {
  id: PlantId;
  name: string;
  emoji: string;
  /** Coins to buy one seed. */
  seedPrice: number;
  /** Water spent when planting. */
  waterCost: number;
  /** Real time from planting to ready. */
  growMs: number;
  /** Coins for selling one harvested plant. */
  sellPrice: number;
  /** How many you collect per harvest. */
  yield: number;
}

const plantDef = (id: PlantId, name: string, emoji: string, d: Omit<PlantDef, 'id' | 'name' | 'emoji'>): PlantDef => ({
  id,
  name,
  emoji,
  ...d,
});

export const PLANTS: Record<PlantId, PlantDef> = {
  // The 1-coin seed: something is always affordable (KC, 2026-12-08).
  radish: plantDef('radish', 'Radish', '🫜', { seedPrice: 1, waterCost: 1, growMs: 10 * SECOND, sellPrice: 3, yield: 1 }),
  sunflower: plantDef('sunflower', 'Sunflower', '🌻', { seedPrice: 2, waterCost: 1, growMs: 20 * SECOND, sellPrice: 6, yield: 1 }),
  carrot: plantDef('carrot', 'Carrot', '🥕', { seedPrice: 4, waterCost: 4, growMs: 45 * SECOND, sellPrice: 7, yield: 3 }),
  strawberry: plantDef('strawberry', 'Strawberry', '🍓', { seedPrice: 6, waterCost: 6, growMs: 60 * SECOND, sellPrice: 10, yield: 3 }),
  pumpkin: plantDef('pumpkin', 'Pumpkin', '🎃', { seedPrice: 3, waterCost: 10, growMs: 5 * MINUTE, sellPrice: 120, yield: 1 }),
};

export const PLANT_IDS = Object.keys(PLANTS) as PlantId[];

export interface WellLevel {
  /** Most water the well holds at this level. */
  capacity: number;
  /** Real time to refill one unit of water at this level. */
  msPerWater: number;
  /** Coins to upgrade *to* this level (unused for level 0). */
  cost: number;
  /** Build time to upgrade *to* this level (unused for level 0). */
  buildMs: number;
}

export const WELL_LEVELS: WellLevel[] = [
  { capacity: 3, msPerWater: 3 * MINUTE, cost: 0, buildMs: 0 },
  { capacity: 5, msPerWater: 3 * MINUTE, cost: 5, buildMs: 5 * SECOND },
  { capacity: 8, msPerWater: 3 * MINUTE, cost: 15, buildMs: 20 * SECOND },
  { capacity: 12, msPerWater: 3 * MINUTE, cost: 25, buildMs: 45 * SECOND },
  { capacity: 16, msPerWater: 150 * SECOND, cost: 150, buildMs: 5 * MINUTE },
];

export const WELL = {
  /** When an upgrade finishes, the well is filled to its new capacity (open question #15). */
  fillOnUpgrade: true,
};

/** Coin cost of each extra plot, in unlock order. Unlocking is instant. */
export const PLOT_UNLOCK_COSTS = [10,  60,  150,  300,  500];

export const START = {
  coins: 0,
  plots: 1,
  seeds: { radish: 1 } as Partial<Record<PlantId, number>>,
};
