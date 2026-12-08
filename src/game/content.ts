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

export type PlantId = 'radish' | 'sunflower' | 'carrot' | 'strawberry' | 'pumpkin' | 'melon' | 'potato';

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
  /** Flowers go to the basket (sell or give to the bees); this is the honey each one makes. */
  honey?: number;
}

const plantDef = (id: PlantId, name: string, emoji: string, d: Omit<PlantDef, 'id' | 'name' | 'emoji'>): PlantDef => ({
  id,
  name,
  emoji,
  ...d,
});

export const PLANTS: Record<PlantId, PlantDef> = {
  // The 1-coin seed: something is always affordable (KC, 2026-12-08).
  radish: plantDef('radish', 'Radish', '🫜', { seedPrice: 1, waterCost: 1, growMs: 10 * SECOND, sellPrice: 4, yield: 1 }),
  sunflower: plantDef('sunflower', 'Sunflower', '🌻', { seedPrice: 2, waterCost: 1, growMs: 20 * SECOND, sellPrice: 6, yield: 1, honey: 1 }),
  carrot: plantDef('carrot', 'Carrot', '🥕', { seedPrice: 5, waterCost: 3, growMs: 45 * SECOND, sellPrice: 6, yield: 3 }),
  strawberry: plantDef('strawberry', 'Strawberry', '🍓', { seedPrice: 12, waterCost: 4, growMs: 60 * SECOND, sellPrice: 8, yield: 4 }),
  pumpkin: plantDef('pumpkin', 'Pumpkin', '🎃', { seedPrice: 25, waterCost: 8, growMs: 5 * MINUTE, sellPrice: 95, yield: 1 }),
  // Long crops for players who are away for hours (placeholders, 2026-12-08).
  melon: plantDef('melon', 'Melon', '🍉', { seedPrice: 15, waterCost: 20, growMs: 1 * HOUR, sellPrice: 160, yield: 1 }),
  potato: plantDef('potato', 'Potato', '🥔', { seedPrice: 20, waterCost: 80, growMs: 8 * HOUR, sellPrice: 62, yield: 10 }),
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
  { capacity: 160, msPerWater: 3 * MINUTE, cost: 0, buildMs: 0 },
  { capacity: 200, msPerWater: 167 * SECOND, cost: 60, buildMs: 2 * MINUTE },
  { capacity: 250, msPerWater: 155 * SECOND, cost: 60, buildMs: 10 * MINUTE },
  { capacity: 310, msPerWater: 144 * SECOND, cost: 100, buildMs: 30 * MINUTE },
  { capacity: 390, msPerWater: 134 * SECOND, cost: 160, buildMs: 1 * HOUR },
  { capacity: 490, msPerWater: 125 * SECOND, cost: 260, buildMs: 2 * HOUR },
  { capacity: 610, msPerWater: 116 * SECOND, cost: 420, buildMs: 4 * HOUR },
  { capacity: 760, msPerWater: 108 * SECOND, cost: 670, buildMs: 8 * HOUR },
  { capacity: 950, msPerWater: 100 * SECOND, cost: 1070, buildMs: 12 * HOUR },
  { capacity: 1190, msPerWater: 93 * SECOND, cost: 1710, buildMs: 16 * HOUR },
  { capacity: 1490, msPerWater: 86 * SECOND, cost: 2740, buildMs: 24 * HOUR },
  { capacity: 1860, msPerWater: 80 * SECOND, cost: 4380, buildMs: 36 * HOUR },
  { capacity: 2325, msPerWater: 74 * SECOND, cost: 7010, buildMs: 48 * HOUR },
];

export interface PlotUnlock {
  cost: number;
  buildMs: number;
}

/** Each extra plot, in unlock order. */
export const PLOT_UNLOCKS: PlotUnlock[] = [
  { cost: 10, buildMs: 5 * SECOND },
  { cost: 30, buildMs: 20 * SECOND },
  { cost: 60, buildMs: 45 * SECOND },
  { cost: 40, buildMs: 10 * MINUTE },
  { cost: 80, buildMs: 30 * MINUTE },
  { cost: 150, buildMs: 1 * HOUR },
  { cost: 300, buildMs: 2 * HOUR },
  { cost: 500, buildMs: 4 * HOUR },
  { cost: 800, buildMs: 8 * HOUR },
  { cost: 1200, buildMs: 12 * HOUR },
  { cost: 1800, buildMs: 16 * HOUR },
];

/** The beehive (D20): a workshop that turns flowers into honey, one at a time. */
export const HIVE = {
  /** The hive can be built once you've harvested this plant (placeholder: "on your first return"). */
  unlockAfterHarvesting: 'pumpkin' as PlantId,
  cost: 100,
  buildMs: 10 * MINUTE,
  /** Flowers the hive holds at once. */
  capacity: 5,
  /** Time to turn one flower into honey. */
  msPerFlower: 3 * MINUTE,
};

export const START = {
  coins: 0,
  /** Starting water; the well can hold more (its capacity) and refills over time. */
  water: 24,
  plots: 1,
  seeds: { radish: 1 } as Partial<Record<PlantId, number>>,
};
