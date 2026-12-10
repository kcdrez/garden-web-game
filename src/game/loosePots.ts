// Loose pots (D52): pots you own that wait by the bed. Setting one down on a corner and picking one
// up are instant and free (no builder), and you never lose a pot. Pure rules: `now` comes in as an argument.

import { POT, type ResearchId } from './content';
import { cornerFree } from './potBuilds';
import { cornerHasOpenPlot, removeHerb } from './pots';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** Settle step: finishing 🌿 Herbs 1 gives the first pot, already built, waiting by the bed. */
export const givePotGift = (s: GameState, learned: ResearchId): GameState =>
  learned === POT.giftWith ? { ...s, loosePots: s.loosePots + 1 } : s;

/** Set a loose pot down on a free corner with an open plot beside it. */
export function setDownPot(state: GameState, corner: number, now: number): Result {
  const s = settle(state, now);
  if (s.loosePots < 1) return { ok: false, error: 'No pot waiting by the bed.' };
  if (!cornerFree(s, corner)) return { ok: false, error: 'There is already a pot there.' };
  if (!cornerHasOpenPlot(s, corner)) return { ok: false, error: 'A pot needs an open plot beside it.' };
  const pots = s.pots.slice();
  pots[corner] = { herb: null };
  return { ok: true, state: { ...s, pots, loosePots: s.loosePots - 1 } };
}

/** Pick a placed pot up: it waits by the bed, empty. An herb in it is dug up first (seed back if it hasn't given anything). */
export function pickUpPot(state: GameState, corner: number, now: number): Result {
  let s = settle(state, now);
  if (!s.pots[corner]) return { ok: false, error: 'No pot there.' };
  if (s.pots[corner]!.herb) {
    const dug = removeHerb(s, corner, now);
    if (!dug.ok) return dug;
    s = dug.state;
  }
  const pots = s.pots.slice();
  pots[corner] = null;
  return { ok: true, state: { ...s, pots, loosePots: s.loosePots + 1 } };
}
