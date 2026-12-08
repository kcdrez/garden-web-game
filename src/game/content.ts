// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.

const SECOND = 1_000;
const MINUTE = 60 * SECOND;

export type PlantId = 'radish' | 'sunflower' | 'carrot' | 'strawberry';

export interface PlantDef {
  id: PlantId;
  name: string;
  emoji: string;
  /** False for the starter plant: it is gifted, never sold in the shop. */
  buyable: boolean;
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

// Roles in the first session (D8): radish = starter, sunflower = seed A (fast),
// carrot = seed B (needs a bigger well), strawberry = seed C (the longer choice at step 6).
export const PLANTS: Record<PlantId, PlantDef> = {
  radish: {
    id: 'radish',
    name: 'Radish',
    emoji: '🫜',
    buyable: false,
    seedPrice: 0,
    waterCost: 1,
    growMs: 10 * SECOND,
    sellPrice: 4,
    yield: 1,
  },
  sunflower: {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    buyable: true,
    seedPrice: 1, // the 1-coin seed: something is always affordable (KC, 2026-12-08)
    waterCost: 1,
    growMs: 1 * MINUTE,
    sellPrice: 3,
    yield: 2,
  },
  carrot: {
    id: 'carrot',
    name: 'Carrot',
    emoji: '🥕',
    buyable: true,
    seedPrice: 2,
    waterCost: 4,
    growMs: 1 * MINUTE,
    sellPrice: 4,
    yield: 4,
  },
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry',
    emoji: '🍓',
    buyable: true,
    seedPrice: 8,
    waterCost: 2,
    growMs: 5 * MINUTE,
    sellPrice: 5,
    yield: 4,
  },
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
  { capacity: 3, msPerWater: 1 * MINUTE, cost: 0, buildMs: 0 },
  { capacity: 6, msPerWater: 1 * MINUTE, cost: 5, buildMs: 30 * SECOND },
  { capacity: 10, msPerWater: 45 * SECOND, cost: 25, buildMs: 5 * MINUTE },
];

export const WELL = {
  /** When an upgrade finishes, the well is filled to its new capacity (open question #15). */
  fillOnUpgrade: true,
};

/** Coin cost of each extra plot, in unlock order. Unlocking is instant. */
export const PLOT_UNLOCK_COSTS = [8, 30, 60, 100, 150];

export const START = {
  coins: 0,
  plots: 1,
  seeds: { radish: 1 } as Partial<Record<PlantId, number>>,
};
