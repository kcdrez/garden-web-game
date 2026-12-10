import { useEffect, useRef } from 'react';
import type { PlantId } from '../../game/content';
import type { Plot } from '../../game/growth';
import type { GameState } from '../../game/state';
import { atPlot } from '../toastPlacement';
import type { Say } from '../useToast';
import { learnedRelativeMessage } from './seedingLabels';

/** The kinds in `relatives` that weren't `known`, in the order learned. */
export const newlyLearned = (known: PlantId[], relatives: PlantId[]): PlantId[] => relatives.filter((id) => !known.includes(id));

/** The plot that was going to seed for `child`, or null. */
export const headTile = (plots: (Plot | null)[], child: PlantId): number | null => {
  const tile = plots.findIndex((p) => p?.seeding?.gives === child);
  return tile < 0 ? null : tile;
};

/**
 * The done toast (`learnedRelativeMessage`) once per kind learned by going to seed: live, or once on
 * return for a head that finished while away (`loaded`: the save as loaded, before its timers settle). On phones it
 * sits at the plot the head was on (toast placement B).
 */
export function useLearnedToast(loaded: GameState, s: GameState, say: Say) {
  const lastRelatives = useRef(loaded.relatives);
  const lastPlots = useRef(loaded.plots);
  useEffect(() => {
    const fresh = newlyLearned(lastRelatives.current, s.relatives);
    lastRelatives.current = s.relatives;
    if (!fresh.length) return;
    const child = fresh[fresh.length - 1];
    const tile = headTile(lastPlots.current, child);
    say({ text: learnedRelativeMessage(child), ...(tile === null ? {} : { anchor: atPlot(tile) }) });
  }, [s.relatives]);
  // Declared after the toast effect, so on the render where the head finishes it still reads the plots from before.
  useEffect(() => { lastPlots.current = s.plots; }, [s.plots]);
}
