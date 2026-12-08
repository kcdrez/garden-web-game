// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.
//
// Tuning rules of thumb (2026-12-08):
// - Plants are listed in unlock order. Faster plants earn fewer coins per water, so fast ≠ best.
// - Water is the main limiter: the first session drains one big tank (slow refill).
// - Early seeds are gated by price; a seed you can't fit in the well can't be bought (later tiers).
// - Plot unlocks are the quick early builds (OGame-style 5s, 20s, ...). Well upgrades keep your
//   water and refill progress; they matter between sessions.

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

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
  carrot: plantDef('carrot', 'Carrot', '🥕', { seedPrice: 5, waterCost: 3, growMs: 45 * SECOND, sellPrice: 6, yield: 3 }),
  strawberry: plantDef('strawberry', 'Strawberry', '🍓', { seedPrice: 12, waterCost: 4, growMs: 60 * SECOND, sellPrice: 8, yield: 4 }),
  pumpkin: plantDef('pumpkin', 'Pumpkin', '🎃', { seedPrice: 25, waterCost: 8, growMs: 5 * MINUTE, sellPrice: 110, yield: 1 }),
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
  { capacity: 24, msPerWater: 3 * MINUTE, cost: 0, buildMs: 0 },
  { capacity: 32, msPerWater: 150 * SECOND, cost: 60, buildMs: 1 * MINUTE },
  { capacity: 45, msPerWater: 2 * MINUTE, cost: 150, buildMs: 5 * MINUTE },
  { capacity: 60, msPerWater: 100 * SECOND, cost: 400, buildMs: 20 * MINUTE },
  { capacity: 80, msPerWater: 80 * SECOND, cost: 900, buildMs: 45 * MINUTE },
  { capacity: 105, msPerWater: 65 * SECOND, cost: 1800, buildMs: 90 * MINUTE },
  { capacity: 135, msPerWater: 50 * SECOND, cost: 3500, buildMs: 3 * HOUR },
  { capacity: 170, msPerWater: 40 * SECOND, cost: 6500, buildMs: 6 * HOUR },
];

export interface PlotUnlock {
  cost: number;
  buildMs: number;
}

/** Each extra plot, in unlock order. */
export const PLOT_UNLOCKS: PlotUnlock[] = [
  { cost: 10, buildMs: 5 * SECOND },
  { cost: 30, buildMs: 20 * SECOND },
  { cost: 80, buildMs: 45 * SECOND },
  { cost: 200, buildMs: 5 * MINUTE },
  { cost: 400, buildMs: 20 * MINUTE },
  { cost: 800, buildMs: 45 * MINUTE },
  { cost: 1500, buildMs: 90 * MINUTE },
  { cost: 3000, buildMs: 3 * HOUR },
];

export const START = {
  coins: 0,
  plots: 1,
  seeds: { radish: 1 } as Partial<Record<PlantId, number>>,
};
