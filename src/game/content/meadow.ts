// The Meadow start, raise stages and the two cores (slow and bloom). Part of the content tables; see ./index.ts.
import type { PatternId } from './looks';
import type { PersonalityId } from './personalities';
import type { PlantId } from './plants';
import { HOUR, MINUTE, SECOND } from './time';
import type { StageRung } from '../stages';

/**
 * The "Meadow start" proof of concept (cute-first §5 step 0; KC, 2026-12-10): `npm run meadow` starts a new save with
 * rooted friends already in the Meadow and pairs them on a short ladder. The normal game doesn't read this.
 */
export const MEADOW_START = {
  /**
   * The gardener's elders a fresh save starts with (the first-friend slice, D208): one kind in three primaries, all plain,
   * all in flower, three voices. `colour`: set outright; `end`: their colour at that end of their kind's range (−1 the
   * low hue end, +1 the high one); neither: rolled. Names: Old Rowan, Old Linden, Old Yew (KC, D237; tree names and
   * titles stay out of FRIENDS.names). [PLACEHOLDER: kind (corn); voices: red spicy, yellow eager, blue generous; the hues are the Looks slice's red, yellow and blue (KC, 2026-12-10: "rby")]
   */
  friends: [
    { name: 'Old Rowan', plant: 'corn', personality: 'spicy', colour: { hue: 2, saturation: 75, brightness: 80 }, pattern: { kind: 'plain' } },
    { name: 'Old Linden', plant: 'corn', personality: 'eager', colour: { hue: 55, saturation: 80, brightness: 88 }, pattern: { kind: 'plain' } },
    { name: 'Old Yew', plant: 'corn', personality: 'generous', colour: { hue: 225, saturation: 70, brightness: 78 }, pattern: { kind: 'plain' } },
  ] as {
    name: string; plant: PlantId; personality: PersonalityId; end?: -1 | 1; colour?: { hue: number; saturation: number; brightness: number };
    pattern: { kind: PatternId; colour?: { hue: number; saturation: number; brightness: number } };
  }[],
  /**
   * A pair's child planted in a bed sprouts in at most this long (a quicker kind keeps its own time; its personality's
   * bonus applies). The cradle row's seeds sprout on the stage ladder instead (RAISE_STAGES). [PLACEHOLDER: 3 s (D245)]
   */
  childGrowMs: 3 * SECOND,
  /**
   * Bees (B4-1, D220; were nursery spots, D183 items 3–4): 1 at the start, a 2nd once the 5th pairing starts (with one
   * bee that's the first after the 4th pairing's stowaway, #108 A), a 3rd after the 10th, free and by themselves, but
   * never more than your friends in the Meadow (D229; at least one, bees.ts); each climbs its own ladder.
   * [PLACEHOLDER: D288: bee 2 once your 3rd friend is in the Meadow, bee 3 after the 10th pairing; was the 5th (#108 A)]
   */
  bees: { start: 1, after: [{ friends: 3 }, 10] } as { start: number; after: readonly (number | { friends: number })[] },
  /**
   * The POC's B+ pace over the play pace. `friendStages` ∞: a kept child is Grown and ready to move to the Meadow the
   * moment it's kept (D183 item 1) [PLACEHOLDER: 0; the first-friend slice sets real raising time]. `motherUpkeep` 0:
   * Meadow plants drink no water, so no one naps for a seat and everyone stays awake (D183 item 2: the seat rule is
   * paused with the water economy, D178); resting by choice still works.
   */
  pace: { friendStages: Infinity, motherUpkeep: 0 },
  /** [PLACEHOLDER: enough to buy a few crops; the proposal says only "the player isn't stuck"] */
  coins: 100,
  /** Beds owned at the start (the proposal's "2 beds"). */
  plots: 2,
};

/**
 * The stage ladder (B's thin slice, batch 1; D257, D263; Meadow builds only, both cores' shared opening): a friend
 * raised in the cradle row grows sprout → leaves → bud → bloom (stages.ts). One rung per friend, by their friend number
 * when the seed is planted (friends raised so far + 1); the last rung repeats. Each rung: `sproutMs` from planting to
 * the sprout; `stagesMs` the sprout's, the leaves' and the bud's lengths in turn, counted from the sprout (fewer: the
 * later stages are skipped); `afterNameMs` the least time from the name to the bloom (nothing blooms before the name).
 * [PLACEHOLDER: Simon's run (c52b851); friend 2's sprout 15 s while KC picks 10 or 15 s (#113)]
 */
const FRIEND_4_STAGES = { sproutMs: 20 * SECOND, stagesMs: [45 * SECOND, 60 * SECOND, 90 * SECOND], afterNameMs: 0 };
/** Friend 5 on: friend 4's times ×1.5 (Simon's S1). */
const LATER_STAGES_TIMES = 1.5;
export const RAISE_STAGES: readonly StageRung[] = [
  /** The elder's pick: a sprout only, blooming 6 s after their name. */
  { sproutMs: 3 * SECOND, stagesMs: [], afterNameMs: 6 * SECOND },
  { sproutMs: 15 * SECOND, stagesMs: [20 * SECOND, 30 * SECOND, 40 * SECOND], afterNameMs: 0 },
  { sproutMs: 15 * SECOND, stagesMs: [30 * SECOND, 45 * SECOND, 60 * SECOND], afterNameMs: 0 },
  FRIEND_4_STAGES,
  {
    sproutMs: FRIEND_4_STAGES.sproutMs * LATER_STAGES_TIMES,
    stagesMs: FRIEND_4_STAGES.stagesMs.map((ms) => ms * LATER_STAGES_TIMES),
    afterNameMs: 0,
  },
];

/**
 * The Meadow's two cores, for KC's real day on each (D239, D240): one per build (mode.ts). Each has:
 * - `pairingLadderMs`: each bee's flight, by the flights it has carried (the last step repeats). The child's look shows
 *   the moment the seed opens, so this is the whole wait to see it. The elder's pick isn't a flight: it opens at once
 *   (D263; elderSeeds.ts);
 * - `beeRestMs`: how long a bee rests after each flight, by the flights it carried before it (the last step repeats:
 *   `[0]`: never rests). Friends never rest under either core.
 * Raising a friend is the stage ladder under both (RAISE_STAGES).
 */
/**
 * The opening both cores share (#108 option A, then B's slice, D263): each bee's first flights. Then each core's own
 * later steps (CORES). [PLACEHOLDER: Simon's run (c52b851): 10 s, 2:30, 3 min]
 */
const OPENING_FLIGHTS_MS = [10 * SECOND, 150 * SECOND, 3 * MINUTE];

export const CORES = {
  /**
   * The slow clock (D248, Simon's A), with the shared opening: each bee's ladder goes on past 15 min.
   * [PLACEHOLDER: Simon rechecks; flights 10 s, 2:30, 3 min, then 5, 10, 15, 30 min, 1, 2, then 4 h]
   */
  slow: {
    pairingLadderMs: [
      ...OPENING_FLIGHTS_MS, 5 * MINUTE, 10 * MINUTE, 15 * MINUTE, 30 * MINUTE, 1 * HOUR, 2 * HOUR, 4 * HOUR,
    ],
    beeRestMs: [0],
  },
  /**
   * The bloom clock (D247, Simon's Cbee), with the shared opening: then quick flights, and the wait sits on the hive:
   * each bee rests after a flight, none for its first five (a free hive start). [PLACEHOLDER: Simon rechecks; flights
   * 10 s, 2:30, 3 min, then 10 s (the core's own later flight, the rests take over); rests 0 ×5, then 1, 5, 30 min,
   * 1 h, then 4 h (D250)]
   */
  bloom: {
    pairingLadderMs: [...OPENING_FLIGHTS_MS, 10 * SECOND],
    beeRestMs: [0, 0, 0, 0, 0, 1 * MINUTE, 5 * MINUTE, 30 * MINUTE, 1 * HOUR, 4 * HOUR],
  },
};

/** A Meadow core (D239): `slow` or `bloom`. */
export type Core = keyof typeof CORES;

/** How many spots the Garden has (D284). [PLACEHOLDER: D284 Garden spot count] */
export const GARDEN_SPOTS = 12;

/**
 * A bloomed friend nobody moves goes to the first free Garden spot on their own this long after their bloom (D294);
 * with the Garden full they wait until a spot frees. [PLACEHOLDER: #126, 30 s; Desmond sets the wait]
 */
export const AUTO_MOVE_AFTER_MS = 30 * SECOND;
