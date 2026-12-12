// Settle later (D273; Meadow builds only): an open-handed friend (no lean) picks one for good: sun shares nectar, shade shares dew.
// Once only: a friend with a lean can't be asked again. Pure rules.

import type { Lean } from './content';
import type { GameState, Result } from './state';

/** Settle the open-handed friend at `index` on a lean. */
export function settleLean(state: GameState, index: number, lean: Lean): Result {
  const m = state.mothers?.[index];
  if (!m) return { ok: false, error: 'No friend there' };
  if (m.lean) return { ok: false, error: `${m.name} has settled already` };
  return { ok: true, state: { ...state, mothers: state.mothers!.map((x, i) => (i === index ? { ...x, lean } : x)) } };
}
