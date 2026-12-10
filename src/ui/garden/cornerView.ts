// What each plot corner shows (D52): a pot, a pot being made, a ＋ to set a waiting pot down or to
// make one, a dimmed ＋ with no open plot beside it, or nothing. Pure.

import type { PlantKind } from '../../game/content';
import { POT } from '../../game/content';
import { cornerHasOpenPlot } from '../../game/pots';
import { hasResearched } from '../../game/research';
import type { GameState } from '../../game/state';

export type CornerView = 'pot' | 'making' | 'setDown' | 'make' | 'noPlot' | null;

/** ＋ corners show once Herbs 1 is learned: on the Herbs kind, or on every kind while a pot waits. */
export const spotsShown = (s: GameState, kind: PlantKind): boolean =>
  hasResearched(s, POT.giftWith) && (kind === 'herb' || s.loosePots > 0);

/** What corner `c` shows; pots and pots being made show on every kind. */
export function cornerView(s: GameState, c: number, kind: PlantKind): CornerView {
  if (s.pots[c]) return 'pot';
  if (s.potBuild?.corner === c) return 'making';
  if (!spotsShown(s, kind)) return null;
  if (!cornerHasOpenPlot(s, c)) return 'noPlot';
  return s.loosePots > 0 ? 'setDown' : 'make';
}
