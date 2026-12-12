// First-session pieces: NAMES, POT (herb pots), TUTORIAL, START. Part of the content tables; see ./index.ts.
import type { PlantId } from './plants';
import type { ResearchId } from './research';
import { MINUTE } from './time';

/** Names the player types (their garden, their friends). [PLACEHOLDER: 24 characters] */
export const NAMES = { maxLength: 24 };

/**
 * Herb pots (D52, KC 2026-12-09): the builder makes them, you set them down on plot corners.
 * Pot 1 is a gift with 🌿 Herbs 1 (already built, loose); every pot after is a 👷 job. The ladder
 * counts the pots you own (placed or loose); the last step repeats.
 */
export const POT = {
  /** The research that gives the first pot. */
  giftWith: 'herbs1' as ResearchId,
  /** Pot 2, 3, 4 and on: the builder's time. */
  buildMs: [5 * MINUTE, 15 * MINUTE, 30 * MINUTE],
  /** Pot 2, 3, 4, 5, 6 and on: coins. [PLACEHOLDER: the cap at 1,200, the plot ladder's 12 h price] */
  costs: [150, 300, 500, 800, 1200],
};

/**
 * The three-crop tutorial (D62, D66): radish → carrot → pumpkin. Until the first pumpkin is harvested
 * only these seeds and the plots up to `plots` are open; that harvest ends it with the master
 * gardener's line and gift.
 */
export const TUTORIAL = {
  seeds: ['radish', 'carrot', 'pumpkin'] as PlantId[],
  /** Its first harvest ends the tutorial. */
  endsWith: 'pumpkin' as PlantId,
  /** Plots you can have during it (D64: plot 2 stays open, plots 3–4 are held). */
  plots: 2,
  /** The gardener's gift: one seed and some water: an onion's worth, so the first free choice can be slow (D174, option E). */
  gift: { seed: 'sunflower' as PlantId, water: 16 },
  /** The master gardener (🧑‍🌾, distinct from the 👷 builder) and their one line. [PLACEHOLDER: copy, PM to confirm; judged in play] */
  gardener: { face: '🧑‍🌾', line: "Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive." },
};

export const START = {
  /** One coin, enough for the 1-coin radish; no seed in hand (D35, KC 2026-12-11). */
  coins: 1,
  /**
   * Starting water; the well can hold more (its capacity) and refills over time. 24 → 30 (D174): one more tutorial
   * pumpkin, so the onion and the Hive both fit in the first session.
   */
  water: 30,
  plots: 1,
};
