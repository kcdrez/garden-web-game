// B+ plant friends (plan 2026-12-09, step 2): "let it stay", names, personality, stages, and
// collecting her gift. Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.

import {
  BPLUS_PACE,
  FRIENDS,
  PERSONALITY_IDS,
  PLANTS,
  type BPlusPace,
  type PersonalityId,
  type PlantId,
} from './content';
import type { Rng } from './colour';
import { plotPersonality } from './lineBonus';
import { pacedMs } from './pace';
import { newGift, takeGift, type Gift } from './gifts';
import type { Plot } from './growth';
import type { GameState, Result } from './state';
import { tileStatus } from './plots';
import { settle } from './settle';
import { isStuck } from './stuck';
import { cleanName } from './names';
import { seededRng, seedFrom } from './seededRng';
import { notesOpen } from './research';
import { openWatering } from './petals';
import type { Said } from './voice';
import { raiseStage, type Raise } from './raising';

/** A plant that stayed: named, with a personality, giving gifts that wait like ripe crops. */
export interface Friend {
  name: string;
  personality: PersonalityId;
  /** When she was asked to stay. */
  since: number;
  /** The gift on its way: start + paced duration (stored at start), and its roll (see gifts.ts). */
  gift: Gift;
  /**
   * Paced time from `since` until she's Grown and until she's ready to graduate, stored when she
   * stays. Missing on friends from before step 4: read at the default pace (see `friendStages`).
   */
  stages?: { grownMs: number; readyMs: number };
  /** Their latest line from something you did (D50, see voice.ts). Missing: being named, at `since`. */
  said?: Said;
  /** When the newest line the player has seen was said (a newer one arrives with a halo). Missing: none seen. */
  heard?: number;
  /** The first-friend slice: being raised on the bed (raising.ts); their stages are the raise's. Missing: not raised. */
  raise?: Raise;
}

/**
 * 💛 Let it stay opens with 📖 notes, once a 🌱 Soil or 💧 Water level is learned (R16 H0, KC
 * 2026-12-10). Every player has made honey with flowers before their first friend, and both
 * gift currencies are open before the first gift.
 */
export const friendsUnlocked = (s: GameState) => notesOpen(s);

/** Can a plant of this kind be kept once it's ready (test 1: radish and pumpkin)? */
export const canBeKept = (kind: PlantId): boolean => FRIENDS.kinds.includes(kind);

/** Is keeping open and this kind keepable? Only then does its 💛 show (D103: no promise before the verb opens). */
export const keepingOpenFor = (s: GameState, kind: PlantId): boolean => friendsUnlocked(s) && canBeKept(kind);

/** Is this kind keepable but keeping not open yet? Its words then say which levels open it (j1). */
export const keepingLockedFor = (s: GameState, kind: PlantId): boolean => !friendsUnlocked(s) && canBeKept(kind);

/** Has the player ever kept a plant: one on the bed or in the Meadow? */
const hasKept = (s: GameState): boolean => s.plots.some((p) => !!p?.friend) || (s.mothers?.length ?? 0) > 0;

/**
 * Should this ready tile wear the keep heart (D151 item 1b)? While keeping is new: it's open and nothing is kept yet;
 * then the mark retires (the packet heart and the Keep button carry on).
 */
export const showsKeepHeart = (s: GameState, tile: number, now: number): boolean => !hasKept(s) && canBefriend(s, tile, now);

/** Can the plant on this tile be asked to stay right now? */
export function canBefriend(s: GameState, tile: number, now: number): boolean {
  const plot = s.plots[tile];
  return (
    !!plot && !plot.friend && friendsUnlocked(s) && canBeKept(plot.plant) && tileStatus(s, tile, now).kind === 'ready'
  );
}

/** A suggested name: a random one no current friend or mother has (any name once all are taken). */
export function suggestName(s: GameState, rng: Rng): string {
  const taken = new Set([...s.plots.flatMap((p) => (p?.friend ? [p.friend.name] : [])), ...(s.mothers ?? []).map((m) => m.name)]);
  const free = FRIENDS.names.filter((n) => !taken.has(n));
  const pool = free.length ? free : FRIENDS.names;
  return pool[Math.floor(rng() * pool.length)];
}

/**
 * The plant's own rolls (D115): seeded by when and where it was planted, so Keep → Undo → Keep
 * meets the same personality and the same first gift.
 */
export const plotRng = (plot: Pick<Plot, 'plantedAt'>, tile: number): Rng => seededRng(seedFrom(plot.plantedAt, tile));

/**
 * Keep a ready plant as a friend: the name the player typed (or, without one, a suggested name),
 * a personality (50/50, or her line's), and their first gift starts. The rolls come from the plant
 * (`plotRng`) unless a test passes its own `rng`.
 */
export function letItStay(state: GameState, tile: number, now: number, pace: BPlusPace, rng?: Rng, typed?: string): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!friendsUnlocked(s)) return { ok: false, error: 'You can keep a plant once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac' };
  if (!plot) return { ok: false, error: 'Nothing planted there' };
  if (plot.friend) return { ok: false, error: 'Already kept' };
  if (!canBeKept(plot.plant)) return { ok: false, error: `A ${PLANTS[plot.plant].name.toLowerCase()} can't be kept yet` };
  if (tileStatus(s, tile, now).kind !== 'ready') return { ok: false, error: 'Only a ready plant can be kept' };
  const roll = rng ?? plotRng(plot, tile);
  const name = typed === undefined ? suggestName(s, roll) : cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  // A line or seedling crop keeps its personality (step 6, test 2); the draw still happens, so the rolls after it don't move.
  const rolled: PersonalityId = PERSONALITY_IDS[Math.floor(roll() * PERSONALITY_IDS.length)];
  const personality = plotPersonality(plot) ?? rolled;
  const stages = designStages(plot.plant);
  const friend: Friend = {
    name, personality, since: now, gift: newGift(now, pace, roll),
    stages: { grownMs: pacedMs(stages.grownMs, pace, 'friendStages'), readyMs: pacedMs(stages.readyMs, pace, 'friendStages') },
  };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend };
  const after = { ...s, plots };
  if (isStuck(after, now)) return { ok: false, error: 'Sell this one so you can buy seeds' };
  return { ok: true, state: after };
}

// ---------- Stages (step 4): Friend → Grown → "I think I'm ready" → graduate ----------

/** Design-time stage timings for a kind that can stay. */
const designStages = (plant: PlantId) => FRIENDS.stages[plant] ?? { grownMs: 0, readyMs: 0 };

export type FriendStage =
  | { kind: 'friend'; grownInMs: number }
  | { kind: 'grown'; readyInMs: number }
  | { kind: 'ready' };

/**
 * Paced time from `since` until they're Grown and until they're ready. A friend from before step 4
 * has none stored, so theirs read at the default pace.
 */
export const stageTimes = (plot: Pick<Plot, 'plant'>, friend: Friend): { grownMs: number; readyMs: number } =>
  friend.stages ?? {
    grownMs: pacedMs(designStages(plot.plant).grownMs, BPLUS_PACE, 'friendStages'),
    readyMs: pacedMs(designStages(plot.plant).readyMs, BPLUS_PACE, 'friendStages'),
  };

/** A friend being raised (raising.ts): ready once their flower is due, else still growing until it is. */
function raisedStage(raise: Raise, now: number): FriendStage {
  const stage = raiseStage(raise, now);
  return stage.kind === 'flowerDue' ? { kind: 'ready' } : { kind: 'friend', grownInMs: Math.max(0, raise.flowerAt - now) };
}

/** Their stage from `since` and their stage times (or their raise). In test 1 Grown changes only their looks. */
export function friendStage(plot: Pick<Plot, 'plant'>, friend: Friend, now: number): FriendStage {
  if (friend.raise) return raisedStage(friend.raise, now);
  const { grownMs, readyMs } = stageTimes(plot, friend);
  const age = now - friend.since;
  if (age < grownMs) return { kind: 'friend', grownInMs: grownMs - age };
  if (age < readyMs) return { kind: 'grown', readyInMs: readyMs - age };
  return { kind: 'ready' };
}

/** Rename the friend on this tile (any time; it's free). */
export function renameFriend(s: GameState, tile: number, typed: string): Result {
  const plot = s.plots[tile];
  if (!plot?.friend) return { ok: false, error: 'No one there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...plot.friend, name } };
  return { ok: true, state: { ...s, plots } };
}

/**
 * Collect a friend's ripe gift into your currencies; the next one starts ripening now. Watering
 * opens (P2), and after their first gift they say so (D50; a friend's first gift started at `since`).
 */
export function collectGift(state: GameState, tile: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!plot?.friend) return { ok: false, error: 'No one there' };
  const taken = takeGift(s, plot.friend, now, pace, rng);
  if (!taken.ok) return taken;
  const plots = s.plots.slice();
  const first = plot.friend.gift.startedAt === plot.friend.since;
  const said: { said?: Said } = first ? { said: { line: 'firstGift', at: now } } : {};
  plots[tile] = { ...plot, friend: { ...plot.friend, gift: taken.gift, ...said } };
  return { ok: true, state: openWatering({ ...s, ...taken.wallet, plots }) };
}
