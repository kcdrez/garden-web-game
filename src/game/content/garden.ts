// The garden itself: well levels and batches, plot unlocks, GARDEN size and name. Part of the content tables; see ./index.ts.
import { HOUR, MINUTE, SECOND } from './time';

export interface WellLevel {
  /** Most water the well holds at this level. */
  capacity: number;
  /** Coins to upgrade *to* this level (unused for level 0). */
  cost: number;
  /** Build time to upgrade *to* this level (unused for level 0). */
  buildMs: number;
}

export const WELL_LEVELS: WellLevel[] = [
  { capacity: 160, cost: 0, buildMs: 0 },
  { capacity: 200, cost: 60, buildMs: 2 * MINUTE },
  { capacity: 250, cost: 60, buildMs: 10 * MINUTE },
  { capacity: 310, cost: 100, buildMs: 30 * MINUTE },
  { capacity: 390, cost: 160, buildMs: 1 * HOUR },
  { capacity: 490, cost: 260, buildMs: 2 * HOUR },
  { capacity: 610, cost: 420, buildMs: 4 * HOUR },
  { capacity: 760, cost: 670, buildMs: 8 * HOUR },
  { capacity: 950, cost: 1070, buildMs: 12 * HOUR },
  { capacity: 1190, cost: 1710, buildMs: 16 * HOUR },
  { capacity: 1490, cost: 2740, buildMs: 24 * HOUR },
  { capacity: 1860, cost: 4380, buildMs: 36 * HOUR },
  { capacity: 2325, cost: 7010, buildMs: 48 * HOUR },
];

/**
 * The well fills in batches, not a trickle (KC, 2026-12-08; design/water.md): every `everyMs`,
 * counted from when the garden started, it adds `amount` water up to its size. Between batches
 * nothing arrives, so a session ends when the water's planted. [PLACEHOLDER: numbers]
 */
export const WELL_BATCHES = [
  { everyMs: 15 * MINUTE, amount: 5 },
  // Water lore makes batches bigger and less frequent (D27): a bit more water per hour each time,
  // so checking in less often isn't a loss and long crops become the best use of water.
  { everyMs: 30 * MINUTE, amount: 12 },
  { everyMs: 1 * HOUR, amount: 30 },
  { everyMs: 2 * HOUR, amount: 80 },
];
export type WellBatch = (typeof WELL_BATCHES)[number];

export interface PlotUnlock {
  cost: number;
  buildMs: number;
}

/** Each extra plot, in unlock order: plots 2–12, one ladder (D99, the designer's numbers; sim #56). */
export const PLOT_UNLOCKS: PlotUnlock[] = [
  { cost: 10, buildMs: 10 * SECOND },
  { cost: 25, buildMs: 1 * MINUTE },
  { cost: 45, buildMs: 3 * MINUTE },
  { cost: 70, buildMs: 10 * MINUTE },
  { cost: 110, buildMs: 30 * MINUTE },
  { cost: 180, buildMs: 1 * HOUR },
  { cost: 300, buildMs: 2 * HOUR },
  { cost: 500, buildMs: 4 * HOUR },
  { cost: 800, buildMs: 8 * HOUR },
  { cost: 1200, buildMs: 12 * HOUR },
  { cost: 1800, buildMs: 16 * HOUR },
];

/** Plots you can have before researching a bigger garden. */
/**
 * The garden is a fixed grid so neighbors never change (herbs help the plots next to them).
 * It's split into fenced areas (KC, 2026-12-08): the left 2×3 is yours from the start, the right
 * 2×3 opens with 🌱 Soil 2. Inside an open area any tile can be unlocked; the price
 * depends on how many plots you own, not which one. How big gardens get long term: not decided.
 */
export const GARDEN = {
  /** The header shows the player's own garden name (KC, rails Q4); this until they change it. [PLACEHOLDER] */
  defaultName: 'My Garden',
  columns: 4,
  size: 12,
  /** Where your first plot is. [PLACEHOLDER: middle row of the left area] */
  startPlot: 5,
  /** Which area a tile is in: 0 is open from the start, 1 needs 🌱 Soil 2. */
  areaOf: (i: number) => (i % 4 < 2 ? 0 : 1),
};
