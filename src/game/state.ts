// The game's saved state and a new game. Pure rules: no browser code, no clocks; every rule takes
// `now` (ms) as an argument, so the same modules can run on a server later and tests control time.
// State stores timestamps; everything time-based is computed when read (no ticking; see settle.ts).

import type { BeeRest } from './beeRest';
import type { Errand } from './errand';
import { GARDEN, PLANT_IDS, START, WELL_LEVELS, type GuestId, type JarId, type PlantId } from './content';
import { CORNERS } from './corners';
import type { Plot } from './growth';
import type { Gardener } from './elderSeeds';
import type { HarvestChoice } from './harvestChoices';
import type { HiveState } from './hive';
import type { Seedling } from './hatch';
import type { Mother } from './mothers';
import type { Unlocks } from './unlocks';
import type { NurserySpot } from './nursery';
import type { Watering } from './petals';
import type { PlotBuild } from './plotUnlocks';
import type { PotBuild } from './potBuilds';
import type { Pot } from './pots';
import type { ResearchState } from './research';
import type { Huff } from './returns';
import type { Helper } from './tending';
import type { WaterState, WellState } from './well';

export interface GameState {
  version: 42;
  /** Real time the save began (the playtest timer, playTime.ts). Missing in saves made before it existed. */
  startedAt?: number;
  /** The player's name for their garden (the header; neighbors later). */
  gardenName: string;
  coins: number;
  honey: number;
  /** 📖 Notes: harvests put into the Almanac (research currency with honey). */
  notes: number;
  water: WaterState;
  well: WellState;
  /** The plot being built, or null. */
  plotBuild: PlotBuild | null;
  seeds: Record<PlantId, number>;
  /** Seeds in hand that were given, not bought (the tutorial's gift): they're never returned for coins. */
  giftSeeds: PlantId[];
  /** How many of each plant you've ever harvested (unlocks, later a collection book). */
  harvested: Record<PlantId, number>;
  hive: HiveState;
  research: ResearchState;
  /** Every tile in the garden grid (GARDEN.size). Locked tiles are always null. */
  plots: (Plot | null)[];
  /** Which tiles you own. */
  owned: boolean[];
  /** One entry per plot corner (see `cornerTiles`): a pot, or null for none. */
  pots: (Pot | null)[];
  /** Pots you own that wait by the bed, not on a corner (D52). They hold nothing. */
  loosePots: number;
  /** The pot the builder is making at a corner, or null. */
  potBuild: PotBuild | null;
  /** Kinds learned by going to seed (D29 slice 1, D76), in the order learned: their seeds can be bought. */
  relatives: PlantId[];
  /** Seeds you've met (they show in the seed tray; see seedReveal.ts), in the order they appeared. */
  seedsSeen: PlantId[];
  /** Harvest choices the player has been shown (others get a "new" mark; see harvestChoices.ts). */
  choicesSeen: HarvestChoice[];
  /** B+: mothers in the mother garden, in graduation order. Missing means none yet. */
  mothers?: Mother[];
  /** P2 (D50): whether watering has opened, and been used. Missing means not open yet. */
  watering?: Watering;
  /**
   * The Meadow's nursery (test 2's clearing; D183, B4-1): where each pair's seed lies, then their seedling until it's
   * taken. Places never used are missing (read as empty, see nursery.ts).
   */
  nursery: NurserySpot[];
  /** The bees that have come (B4-1): how many pairings each has carried, its ladder rung (bees.ts). Missing means none yet. */
  bees?: number[];
  /** Each bee's rest after its latest flight (D247, the bloom core; beeRest.ts), by bee. Missing means none. */
  beeRests?: Record<number, BeeRest>;
  /** Each bee's treat errand, from its start until its find is taken (D296; errand.ts), by bee. Missing means none. */
  errands?: Record<number, Errand>;
  /** Test 2: pairs' seedlings in the seed tray, in the order they were taken. */
  seedlings: Seedling[];
  /** Pairings started so far, by every bee (more bees come by it, see bees.ts). Missing means none. */
  pairings?: number;
  /** The first-friend slice (Meadow builds only): the elders' own seeds given (the pick, the gifts earned). Missing: not that start. */
  gardener?: Gardener;
  /** The first-friend slice: when the open game was last seen (a return is measured from it, see returns.ts). */
  lastSeen?: number;
  /** The first-friend slice: the latest return's huff (H1), until closed. Missing: none. */
  huff?: Huff;
  /** The one helper, while it's busy tending (tending.ts). Missing: free. */
  helper?: Helper;
  /** What's in each jar (dew.ts), by jar. Missing: all empty. */
  jars?: Partial<Record<JarId, number>>;
  /** The guest book (nectarTable.ts): the guests who have visited. Missing: none yet. */
  guests?: GuestId[];
  /** Build unlock gating (unlocks.ts): the features opened so far, never closed again. Missing: none yet. */
  unlocks?: Unlocks;
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

/** A result with `then` applied to its state when it worked (a refusal passes through). */
export const afterOk = (r: Result, then: (s: GameState) => GameState): Result => (r.ok ? { ok: true, state: then(r.state) } : r);

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 42,
    startedAt: now,
    gardenName: GARDEN.defaultName,
    coins: START.coins,
    honey: 0,
    notes: 0,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null, batchesFrom: now },
    plotBuild: null,
    seeds: counts(0),
    giftSeeds: [],
    harvested: counts(0),
    hive: {
      unlocked: false, built: false, buildStartedAt: null, queue: [], since: now, boxes: 0, boxesStartedAt: null, madeHoney: false,
    },
    research: { done: [], current: null },
    plots: Array.from({ length: GARDEN.size }, () => null),
    owned: Array.from({ length: GARDEN.size }, (_, i) => i === GARDEN.startPlot),
    pots: Array.from({ length: CORNERS }, () => null),
    loosePots: 0,
    potBuild: null,
    relatives: [],
    seedsSeen: [],
    choicesSeen: ['sell'],
    nursery: [],
    seedlings: [],
  };
}
