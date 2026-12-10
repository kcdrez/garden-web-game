// What each plot corner shows (D52, D147 item 6): a pot, a pot being made, and only in the 🪴 placing mode a ＋ where a
// pot would help an open plot (to set a waiting pot down, or to make one), else nothing. No dim corners, ever. Pure.

import { POT } from '../../game/content';
import { potJobsOpen } from '../../game/potBuilds';
import { cornerHasOpenPlot, hasEmptyPot } from '../../game/pots';
import { hasResearched } from '../../game/research';
import type { GameState } from '../../game/state';
import { pickedHerb, type UiState } from '../uiState';

export type CornerView = 'pot' | 'making' | 'setDown' | 'make' | null;

/** Can pots be placed at all: once Herbs 1 is learned (it gives the first pot). */
export const potsOpen = (s: GameState): boolean => hasResearched(s, POT.giftWith);

/**
 * `🪴 Place a pot` on the Herbs tab (D147 item 6): only while no other way in is showing (phase-3 words §7). Hidden
 * while placing, while a pot is waiting (its chip says Place), and while the picked herb's card has the pot need line.
 */
export function placePotShown(s: GameState, ui: Pick<UiState, 'placing' | 'selectedSeed' | 'picked'>): boolean {
  const needLineShows = pickedHerb(s, ui) !== null && !hasEmptyPot(s);
  return potsOpen(s) && !ui.placing && s.loosePots === 0 && !needLineShows;
}

/** What corner `c` shows; pots and pots being made always, ＋ only while `placing` (to make one, only while pot jobs are open). */
export function cornerView(s: GameState, c: number, placing: boolean): CornerView {
  if (s.pots[c]) return 'pot';
  if (s.potBuild?.corner === c) return 'making';
  if (!placing || !cornerHasOpenPlot(s, c)) return null;
  if (s.loosePots > 0) return 'setDown';
  return potJobsOpen(s) ? 'make' : null;
}
