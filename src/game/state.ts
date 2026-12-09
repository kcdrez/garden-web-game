// The game's saved state and a new game. Pure rules: no browser code, no clocks; every rule takes
// `now` (ms) as an argument, so the same modules can run on a server later and tests control time.
// State stores timestamps; everything time-based is computed when read (no ticking; see settle.ts).

import { GARDEN, PLANT_IDS, START, WELL_LEVELS, type PlantId, type ResearchId } from './content';
import { CORNERS } from './corners';
import type { Mother } from './mothers';
import type { Plot } from './growth';
import type { Pot } from './pots';

export interface GameState {
  version: 16;
  coins: number;
  honey: number;
  /** 📖 Notes: harvests put into the Almanac (research currency with honey). */
  notes: number;
  /** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
  water: { amount: number; updatedAt: number };
  /** `level` is the well's size. `batchesFrom`: batches of water arrive every WELL_BATCH.everyMs from here. */
  well: { level: number; upgradeStartedAt: number | null; batchesFrom: number };
  /** The plot being built (which tile, since when), or null. */
  plotBuild: { index: number; startedAt: number } | null;
  seeds: Record<PlantId, number>;
  /** How many of each plant you've ever harvested (unlocks, later a collection book). */
  harvested: Record<PlantId, number>;
  /**
   * The beehive. `queue` holds flowers in order; the first one has been turning into honey since
   * `since`. Honey made is computed on read (see `settle`).
   */
  hive: { built: boolean; buildStartedAt: number | null; queue: PlantId[]; since: number; /** Mint's extra honey, per queued flower. */ extra?: number[] };
  /** Research has its own slot, separate from the builder (D20). */
  research: { done: ResearchId[]; current: { id: ResearchId; startedAt: number } | null };
  /** Every tile in the garden grid (GARDEN.size). Locked tiles are always null. */
  plots: (Plot | null)[];
  /** Which tiles you own. */
  owned: boolean[];
  /** One entry per plot corner (see `cornerTiles`): a pot, or null for none. */
  pots: (Pot | null)[];
  /** B+: mothers in the mother garden, in graduation order. Missing means none yet. */
  mothers?: Mother[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 16,
    coins: START.coins,
    honey: 0,
    notes: 0,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null, batchesFrom: now },
    plotBuild: null,
    seeds: { ...counts(0), ...START.seeds },
    harvested: counts(0),
    hive: { built: false, buildStartedAt: null, queue: [], since: now },
    research: { done: [], current: null },
    plots: Array.from({ length: GARDEN.size }, () => null),
    owned: Array.from({ length: GARDEN.size }, (_, i) => i === GARDEN.startPlot),
    pots: Array.from({ length: CORNERS }, () => null),
  };
}
