// Every number and name here is a placeholder (see design/open-questions.md, P1–P3).
// Change them freely: nothing else in the code hard-codes these values.

const MINUTE = 60_000;

export type PlantId = 'sunflower' | 'carrot' | 'strawberry';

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

export const PLANTS: Record<PlantId, PlantDef> = {
  sunflower: {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    seedPrice: 2,
    waterCost: 1,
    growMs: 5 * MINUTE,
    sellPrice: 3,
    yield: 1,
  },
  carrot: {
    id: 'carrot',
    name: 'Carrot',
    emoji: '🥕',
    seedPrice: 5,
    waterCost: 2,
    growMs: 30 * MINUTE,
    sellPrice: 4,
    yield: 3,
  },
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry',
    emoji: '🍓',
    seedPrice: 12,
    waterCost: 3,
    growMs: 2 * 60 * MINUTE,
    sellPrice: 6,
    yield: 5,
  },
};

export const PLANT_IDS = Object.keys(PLANTS) as PlantId[];

export const WELL = {
  /** Most water the well holds. */
  capacity: 10,
  /** Real time to refill one unit of water. */
  msPerWater: 3 * MINUTE,
};

export const START = {
  coins: 10,
  water: 10,
  plots: 6,
  seeds: { sunflower: 3, carrot: 0, strawberry: 0 } as Record<PlantId, number>,
};
