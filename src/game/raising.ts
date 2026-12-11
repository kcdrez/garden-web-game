// Raising a friend (the first-friend slice's R2, D190, and S2, D194; Meadow builds only): a pair's seedling planted in a
// bed sprouts (its fixed grow time), and at sprout they speak first, then you name them. Then leaves, then a flower, each
// at its time from planting and each waiting for your tap; a friend in flower can move to the Meadow and pair. Only
// the first friend is fast (PM call 7). Pure rules: `now`, the B+ `pace` and the `rng` come in as arguments.

import { FIRST_FRIEND, type BPlusPace } from './content';
import type { Rng } from './colour';
import type { Friend } from './friends';
import { newGift } from './gifts';
import { cleanName } from './names';
import { tileStatus } from './plots';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A friend being raised: when their leaves and flower are due, and when the player tapped the leaves. */
export interface Raise {
  leavesAt: number;
  flowerAt: number;
  leavesTapped?: number;
}

/** Where a friend is in their raise: each step after the sprout waits for the player's tap once it's due. */
export type RaiseStage =
  | { kind: 'sprout'; leavesInMs: number }
  | { kind: 'leavesDue' }
  | { kind: 'leaves'; flowerInMs: number }
  | { kind: 'flowerDue' };

/** Their raise stage at `now`. */
export function raiseStage(raise: Raise, now: number): RaiseStage {
  if (raise.leavesTapped === undefined) return now < raise.leavesAt ? { kind: 'sprout', leavesInMs: raise.leavesAt - now } : { kind: 'leavesDue' };
  return now < raise.flowerAt ? { kind: 'leaves', flowerInMs: raise.flowerAt - now } : { kind: 'flowerDue' };
}

/** Is this the player's first friend (none in the Meadow but the elders, none on a bed)? Only they are fast. */
const isFirstFriend = (s: GameState): boolean => (s.mothers ?? []).every((m) => m.elder) && !s.plots.some((p) => p?.friend);

/** The raise of a friend planted at `plantedAt`, named in `s`: the first friend's fast times, or the later ones. */
const newRaise = (s: GameState, plantedAt: number): Raise => {
  const times = isFirstFriend(s) ? FIRST_FRIEND.raise.first : FIRST_FRIEND.raise.later;
  return { leavesAt: plantedAt + times.leavesMs, flowerAt: plantedAt + times.flowerMs };
};

/** Is the plant on this tile a pair's seedling that has sprouted and has no name yet (S2: it speaks, then you name it)? */
export function isUnnamedSprout(s: GameState, tile: number, now: number): boolean {
  const plot = s.plots[tile];
  return !!plot?.hatch && !plot.friend && tileStatus(s, tile, now).kind === 'ready';
}

/**
 * Name the sprout on this tile: they become a friend being raised, with the personality they sprouted with. Their gift
 * is kept for the save's shape (hidden in the Meadow builds, D185); they have no stage times of their own (the raise is).
 */
export function nameSprout(state: GameState, tile: number, now: number, pace: BPlusPace, typed: string, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  if (!plot || !isUnnamedSprout(s, tile, now)) return { ok: false, error: 'No sprout to name there' };
  const name = cleanName(typed);
  if (!name) return { ok: false, error: 'They need a name' };
  const friend: Friend = {
    name, personality: plot.hatch!.personality, since: now, gift: newGift(now, pace, rng), stages: { grownMs: 0, readyMs: 0 },
    raise: newRaise(s, plot.plantedAt),
  };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend };
  return { ok: true, state: { ...s, plots } };
}

/** Tap the leaves on the friend on this tile, once they're due: they show, and the friend says so. */
export function growLeaves(state: GameState, tile: number, now: number): Result {
  const s = settle(state, now);
  const plot = s.plots[tile];
  const raise = plot?.friend?.raise;
  if (!plot?.friend || !raise || raiseStage(raise, now).kind !== 'leavesDue') return { ok: false, error: 'No leaves yet' };
  const plots = s.plots.slice();
  plots[tile] = { ...plot, friend: { ...plot.friend, raise: { ...raise, leavesTapped: now }, said: { line: 'leaves', at: now } } };
  return { ok: true, state: { ...s, plots } };
}
