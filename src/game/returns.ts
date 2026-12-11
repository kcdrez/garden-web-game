// Coming back (the first-friend slice, Meadow builds only; PM call 5): an open game notes up to when the player was
// there (`lastSeen`); opening it (or the tab coming back) ≥ FIRST_FRIEND.returnMs after that is a *return*. While open,
// the note moves on only by the time the player was there, so a dev clock skip counts as time away (PM call 5). A
// return brings the next elder's seed offer (G1, elderSeeds.ts), and after ≥ FIRST_FRIEND.huffMs a spicy friend's huff
// (H1, D186 item 1): one line that ends warm, never the same one twice in a row, no state beyond the line shown.
// Nothing is ever lost by being away (F6).
// Pure rules: `now` and the `rng` come in as arguments.

import { FIRST_FRIEND } from './content';
import type { Rng } from './colour';
import { offerOnReturn } from './elderSeeds';
import type { GameState } from './state';

/** A huff on show: who says it (their index in the Meadow), which line, when, and whether the player closed it. */
export interface Huff {
  mother: number;
  line: number;
  at: number;
  closed?: true;
}

/** Is opening the game at `now` a return (seen before, and long enough ago)? */
export const isReturn = (s: GameState, now: number): boolean => s.lastSeen !== undefined && now - s.lastSeen >= FIRST_FRIEND.returnMs;

/** Who huffs: the newest of your spicy friends in the Meadow, else a spicy elder; null with no spicy one there. */
function huffer(s: GameState): number | null {
  const spicy = (s.mothers ?? []).flatMap((m, i) => (m.personality === 'spicy' ? [{ i, elder: !!m.elder }] : []));
  const pick = spicy.filter((x) => !x.elder).pop() ?? spicy[0];
  return pick ? pick.i : null;
}

/** A huff line, never the one shown last time. */
function huffLine(last: number | undefined, rng: Rng): number {
  const lines = FIRST_FRIEND.huff.map((_, i) => i).filter((i) => i !== last);
  return lines[Math.floor(rng() * lines.length)];
}

/** The game after a return at `now`: the next offer, and a huff after a long enough time away. */
function welcomeBack(s: GameState, now: number, rng: Rng): GameState {
  const offered = offerOnReturn(s);
  const who = now - s.lastSeen! >= FIRST_FRIEND.huffMs ? huffer(offered) : null;
  return who === null ? offered : { ...offered, huff: { mother: who, line: huffLine(s.huff?.line, rng), at: now } };
}

/** The game opened (or its tab came back) at `now`: a return is welcomed; either way the player is here from now. */
export function openGame(s: GameState, now: number, rng: Rng = Math.random): GameState {
  if (!s.gardener) return s;
  return { ...(isReturn(s, now) ? welcomeBack(s, now, rng) : s), lastSeen: now };
}

/**
 * The game still open at `now`, the player there for `presentMs` more since the last note: a return if a skip took the
 * clock far enough; else the note moves on by that time, once it's at least FIRST_FRIEND.seenEveryMs (so a save isn't
 * written each second). The same object when nothing changes.
 */
export function stayInGame(s: GameState, now: number, presentMs: number, rng: Rng = Math.random): GameState {
  if (!s.gardener) return s;
  if (s.lastSeen === undefined || isReturn(s, now)) return openGame(s, now, rng);
  if (presentMs < FIRST_FRIEND.seenEveryMs) return s;
  return { ...s, lastSeen: Math.min(now, s.lastSeen + presentMs) };
}

/** The player closed the huff (it stays remembered, so the next one differs). */
export const closeHuff = (s: GameState): GameState => (s.huff && !s.huff.closed ? { ...s, huff: { ...s.huff, closed: true } } : s);
