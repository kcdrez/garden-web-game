// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).
// `settle` applies timers that have finished (builds, research, the hive) as of `now`.
//
// Import cycle (SRP refactor plan, decision 1 A): feature files (well.ts, …) import `settle` from
// here, and `settle` uses their timers. That's safe because every import is used only inside
// functions: never call another rules module's function at module top level.

import {
  PLANT_IDS,
  GARDEN,
  START,
  BATCH_LEVELS,
  WELL_LEVELS,
  type PersonalityId,
  type PetalId,
  type PlantId,
  type ResearchId,
} from './content';
import type { PlantColour } from './colour';
import { syncPauses } from './drinking';
import { CORNERS } from './corners';
import type { Plot } from './growth';
import type { Pot } from './pots';
import { plotBuildDoneAt } from './plotUnlocks';
import { hiveBuildDoneAt, runHive } from './hive';
import { researchDoneAt } from './research';
import { rebaseWater, tankBatch, waterFor, wellBatch, wellUpgradeDoneAt } from './well';

/** A plant that stayed: named, with a personality, giving gifts that wait like ripe crops. */
export interface Friend {
  name: string;
  personality: PersonalityId;
  /** When she was asked to stay. */
  since: number;
  /** The gift on its way: start + paced duration (stored at start), and its roll (see friends.ts). */
  gift: Gift;
  /**
   * Paced time from `since` until she's Grown and until she's ready to graduate, stored when she
   * stays. Missing on friends from before step 4: read at the default pace (see `friendStages`).
   */
  stages?: { grownMs: number; readyMs: number };
}

/**
 * A friend who graduated (B+ step 4): she left her plot for the mother garden and keeps giving
 * gifts. No petals (her odds are her personality's). She drinks from the well, naps when there's
 * no seat, or rests when you switch her to 🌙 (step 5, see drinking.ts).
 */
export interface Mother {
  name: string;
  personality: PersonalityId;
  plant: PlantId;
  colour?: PlantColour;
  /** When she was asked to stay, and when she graduated. */
  since: number;
  graduatedAt: number;
  /** Her gift ripens on drinking time only: `startedAt` moves on by the time she spent not drinking. */
  gift: Gift;
  /** Water per real hour while she drinks (paced, stored at graduation). Missing: MOTHERS.upkeepPerHour. */
  upkeep?: number;
  /** 🌙 Switched to rest by the player: she doesn't drink or take a seat. */
  resting?: boolean;
  /** Her place in the seat line (lower drinks first). Missing: `graduatedAt` (oldest first). */
  seat?: number;
  /** Set while she isn't drinking (napping or resting): when her gift timer paused. */
  pausedAt?: number;
}

/** One gift. `roll` in [0, 1) is drawn when the timer starts and read against her odds once ripe. */
export interface Gift {
  startedAt: number;
  ms: number;
  roll: number;
  /** Petals filled for this gift (they steer and grow it, and clear when it ripens). */
  petals?: PetalId[];
}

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

// ---------- Settling finished timers ----------

/** Pause or resume mothers' gifts to match who drinks as of `at`. Same object if nothing changed. */
function syncMothers(s: GameState, at: number): GameState {
  if (!s.mothers?.length) return s;
  const mothers = syncPauses(s.mothers, wellBatch(s), at);
  return mothers === s.mothers ? s : { ...s, mothers };
}

/**
 * Change the mothers as of `now` (graduate, rest, wake, collect): water is recorded first, so
 * batches so far count with the old drinkers; then gifts pause or resume for the new ones.
 */
export function changeMothers(s: GameState, now: number, mothers: Mother[]): GameState {
  const water = rebaseWater(waterFor(s.water, s.well, now, tankBatch(s)), now);
  return syncMothers({ ...s, water, mothers }, now);
}
/** Apply every timer that has finished by `now`. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): GameState {
  let s = state;

  const plotDone = plotBuildDoneAt(s);
  if (plotDone !== null && now >= plotDone) {
    const owned = s.owned.slice();
    owned[s.plotBuild!.index] = true;
    s = { ...s, owned, plotBuild: null };
  }

  const hiveDone = hiveBuildDoneAt(s);
  if (hiveDone !== null && now >= hiveDone) {
    s = { ...s, hive: { ...s.hive, built: true, buildStartedAt: null } };
  }

  // Research can change how fast the hive works, so run the hive up to the moment research
  // finishes, apply it, then run the hive on to `now`.
  const researchDone = researchDoneAt(s);
  if (researchDone !== null && now >= researchDone) {
    s = runHive(s, researchDone);
    const id = s.research.current!.id;
    // Bigger batches start from the moment it's done: keep the water so far, then count anew.
    if (BATCH_LEVELS.includes(id)) {
      const before = waterFor(s.water, s.well, researchDone, tankBatch(s));
      s = { ...s, water: rebaseWater(before, researchDone), well: { ...s.well, batchesFrom: researchDone } };
    }
    s = { ...s, research: { done: [...s.research.done, id], current: null } };
    // A bigger flow opens seats: napping mothers wake (and their gifts resume) from that moment.
    s = syncMothers(s, researchDone);
  }
  s = runHive(s, now);

  const wellDone = wellUpgradeDoneAt(s);
  if (wellDone !== null && now >= wellDone) {
    // The upgrade keeps the water you have (KC, 2026-12-08).
    const before = waterFor(s.water, s.well, wellDone, tankBatch(s));
    s = { ...s, water: rebaseWater(before, wellDone), well: { ...s.well, level: s.well.level + 1, upgradeStartedAt: null } };
  }
  // Every change of drinkers already synced at its moment, so this is a no-op except for mothers
  // from before step 5 (they had no pauses): treated as drinking until now.
  return syncMothers(s, now);
}
