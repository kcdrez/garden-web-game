// What each plot corner shows (D52, D147 item 6): a pot, a pot being made, and only in the 🪴 placing mode a ＋ where a
// pot would help an open plot (to set a waiting pot down, or to make one), else nothing. No dim corners, ever. Pure.

import { POT } from '../../game/content';
import { cornerHasOpenPlot } from '../../game/pots';
import { hasResearched } from '../../game/research';
import type { GameState } from '../../game/state';

export type CornerView = 'pot' | 'making' | 'setDown' | 'make' | null;

/** Can pots be placed at all: once Herbs 1 is learned (it gives the first pot). */
export const potsOpen = (s: GameState): boolean => hasResearched(s, POT.giftWith);

/** What corner `c` shows; pots and pots being made always, ＋ only while `placing`. */
export function cornerView(s: GameState, c: number, placing: boolean): CornerView {
  if (s.pots[c]) return 'pot';
  if (s.potBuild?.corner === c) return 'making';
  if (!placing || !cornerHasOpenPlot(s, c)) return null;
  return s.loosePots > 0 ? 'setDown' : 'make';
}
