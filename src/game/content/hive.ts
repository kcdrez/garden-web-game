// The Hive and its Boxes upgrade levels. Part of the content tables; see ./index.ts.
import type { PlantId } from './plants';
import { MINUTE } from './time';

/** The beehive (D20): a workshop that turns flowers into honey, one at a time. */
export const HIVE = {
  /** The hive can be built once this plant first blooms (is ready) in the garden (D62): a bee finds it. */
  opensWithBloom: 'sunflower' as PlantId,
  // 100 → 90 (D54; strawberry-drink sim §3): a climber who builds before replanting gets the hive
  // no later than a saver. 95 fails by 1 🪙 to the build guard that keeps a seed's worth.
  cost: 90,
  buildMs: 10 * MINUTE,
  /** Flowers the hive holds at once before 📦 Boxes (each Boxes level holds one more; D131). */
  capacity: 5,
  // Each flower has its own time in the hive (PlantDef.hiveMs): quick flowers suit players who are around, slow
  // rich ones suit players who leave (KC, 2026-12-08). 🐝 Busy wings shortens every flower's time (BEE_KNOB_LEVELS).
};

/**
 * 📦 Boxes (D29, D131): a Hive knob built with the builder for coins. Level n (row n − 1) holds one more flower
 * (HIVE.capacity + n). Costs 60 🪙 × 1.35 a level and 10 m × 1.4 a level, rounded (the plan's table).
 * [PLACEHOLDER: Boxes prices, until #38's next run]
 */
export const BOXES_LEVELS: { cost: number; buildMs: number }[] = [
  { cost: 60, buildMs: 10 * MINUTE },
  { cost: 81, buildMs: 14 * MINUTE },
  { cost: 109, buildMs: 20 * MINUTE },
  { cost: 148, buildMs: 27 * MINUTE },
  { cost: 199, buildMs: 38 * MINUTE },
  { cost: 269, buildMs: 54 * MINUTE },
  { cost: 363, buildMs: 75 * MINUTE },
  { cost: 490, buildMs: 105 * MINUTE },
  { cost: 662, buildMs: 148 * MINUTE },
  { cost: 894, buildMs: 207 * MINUTE },
  { cost: 1206, buildMs: 289 * MINUTE },
  { cost: 1629, buildMs: 405 * MINUTE },
  { cost: 2199, buildMs: 567 * MINUTE },
  { cost: 2968, buildMs: 794 * MINUTE },
  { cost: 4007, buildMs: 1111 * MINUTE },
];
