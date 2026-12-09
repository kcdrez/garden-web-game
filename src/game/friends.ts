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
import { pacedMs } from './pace';
import { newGift, takeGift, type Gift, type Kind } from './gifts';
import type { GameState, Result } from './state';
import { tileStatus } from './plots';
import { settle } from './settle';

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
}

/** 💛 Let it stay opens with your first harvest of FRIENDS.unlockAfterHarvesting. */
export const friendsUnlocked = (s: GameState) => s.harvested[FRIENDS.unlockAfterHarvesting] > 0;

/** Can the plant on this tile be asked to stay right now? */
export function canBefriend(s: GameState, tile: number, now: number): boolean {
  const plot = s.plots[tile];
  return (
    !!plot && !plot.friend && friendsUnlocked(s) && FRIENDS.kinds.includes(plot.plant) && tileStatus(s, tile, now).kind === 'ready'
  );
}

/** A random name no current friend or mother has (any name once all are taken). */
function pickName(s: GameState, rng: Rng): string {
  const taken = new Set([...s.plots.flatMap((p) => (p?.friend ? [p.friend.name] : [])), ...(s.mothers ?? []).map((m) => m.name)]);
  const free = FRIENDS.names.filter((n) => !taken.has(n));
  const pool = free.length ? free : FRIENDS.names;
  return pool[Math.floor(rng() * pool.length)];
}

/** Keep a ready plant as a friend: a name, a personality (50/50) and her first gift starts. */
export function letItStay(state: GameState, tile: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!friendsUnlocked(s)) return { ok: false, error: `Harvest a ${PLANTS[FRIENDS.unlockAfterHarvesting].name} first.` };
  if (!plot) return { ok: false, error: 'Nothing planted there.' };
  if (plot.friend) return { ok: false, error: 'She is already staying.' };
  if (!FRIENDS.kinds.includes(plot.plant)) return { ok: false, error: `A ${PLANTS[plot.plant].name} can't stay yet.` };
  if (tileStatus(s, tile, now).kind !== 'ready') return { ok: false, error: 'Only a ready plant can stay.' };
  const name = pickName(s, rng);
  const personality: PersonalityId = PERSONALITY_IDS[Math.floor(rng() * PERSONALITY_IDS.length)];
  const stages = designStages(plot.plant);
  const friend: Friend = {
    name, personality, since: now, gift: newGift(now, pace, rng),
    stages: { grownMs: pacedMs(stages.grownMs, pace, 'friendStages'), readyMs: pacedMs(stages.readyMs, pace, 'friendStages') },
  };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend };
  return { ok: true, state: { ...s, plots } };
}

// ---------- Stages (step 4): Friend → Grown → "I think I'm ready" → graduate ----------

/** Design-time stage timings for a kind that can stay. */
const designStages = (plant: PlantId) => FRIENDS.stages[plant] ?? { grownMs: 0, readyMs: 0 };

export type FriendStage =
  | { kind: 'friend'; grownInMs: number }
  | { kind: 'grown'; readyInMs: number }
  | { kind: 'ready' };

/**
 * Her stage from `since` and her stored (paced) timings. A friend from before step 4 has none
 * stored, so hers read at the default pace. In test 1 Grown changes only her looks.
 */
export function friendStage(plot: Kind, friend: Friend, now: number): FriendStage {
  const { grownMs, readyMs } = friend.stages ?? {
    grownMs: pacedMs(designStages(plot.plant).grownMs, BPLUS_PACE, 'friendStages'),
    readyMs: pacedMs(designStages(plot.plant).readyMs, BPLUS_PACE, 'friendStages'),
  };
  const age = now - friend.since;
  if (age < grownMs) return { kind: 'friend', grownInMs: grownMs - age };
  if (age < readyMs) return { kind: 'grown', readyInMs: readyMs - age };
  return { kind: 'ready' };
}

/** Collect a friend's ripe gift into your currencies; the next one starts ripening now. */
export function collectGift(state: GameState, tile: number, now: number, pace: BPlusPace, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!plot?.friend) return { ok: false, error: 'No friend there.' };
  const taken = takeGift(s, plot, plot.friend, now, pace, rng);
  if (!taken.ok) return taken;
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...plot.friend, gift: taken.gift } };
  return { ok: true, state: { ...s, ...taken.wallet, plots } };
}
