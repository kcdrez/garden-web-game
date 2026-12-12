// The stage moments (B's slice, batch 2; Meadow builds only): at the leaves a friend asks to lean toward the sun or the
// shade, one tap, theirs for good; at the bud they tell what they love (drawn at the naming, no tap: raising.ts).
// Neither changes odds, genes or time. Pure rules: `now` comes in as an argument.

import type { Lean } from './content';
import { plantedIn } from './cradle';
import { changeSpot } from './nursery';
import { isRaised, raiseNow } from './raising';
import { settle } from './settle';
import type { GameState, Result } from './state';
import { leanUnlocked } from './unlocks';

/** Can the friend in place `spot` be asked their lean now? On leaves or bud (open until the bloom), not yet answered. */
export function canLean(s: GameState, spot: number, now: number): boolean {
  const cell = plantedIn(s, spot);
  if (!leanUnlocked(s) || !cell || !isRaised(cell) || cell.friend.raise.lean) return false;
  return raiseNow(cell, now).stage !== 'sprout';
}

/** Set the lean of the friend in place `spot`: theirs for good, no Undo needed (nothing is spent). */
export function leanToward(state: GameState, spot: number, lean: Lean, now: number): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  if (!cell || !isRaised(cell) || !canLean(s, spot, now)) return { ok: false, error: 'Not asked yet' };
  const friend = { ...cell.friend, raise: { ...cell.friend.raise, lean } };
  return { ok: true, state: changeSpot(s, spot, () => ({ clearing: { ...cell, friend } })) };
}

/** What the friend in this place tells you they love, once they're on the bud (kept for good); else undefined. */
export function lovesNow(s: GameState, spot: number, now: number): string | undefined {
  const cell = plantedIn(s, spot);
  return cell && isRaised(cell) && raiseNow(cell, now).stage === 'bud' ? cell.friend.raise.loves : undefined;
}
