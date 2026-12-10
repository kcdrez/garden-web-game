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
const headTile = (plots: (Plot | null)[], child: PlantId): number | null => {
  const tile = plots.findIndex((p) => p?.seeding?.gives === child);
  return tile < 0 ? null : tile;
};

/**
 * `🪻 Lavender is in your seeds · tap an empty plot to plant` once per kind learned by going to seed: live, or once on
 * return for a head that finished while away (`loaded`: the save as loaded, before its timers settle). On phones it
 * sits at the plot the head was on (toast placement B).
 */
export function useLearnedToast(loaded: GameState, s: GameState, say: Say) {
  const last = useRef<{ relatives: PlantId[]; plots: (Plot | null)[] }>(loaded);
  useEffect(() => {
    const fresh = newlyLearned(last.current.relatives, s.relatives);
    const before = last.current.plots;
    last.current = s;
    if (!fresh.length) return;
    const child = fresh[fresh.length - 1];
    const tile = headTile(before, child);
    say({ text: learnedRelativeMessage(child), ...(tile === null ? {} : { anchor: atPlot(tile) }) });
  }, [s.relatives]);
}
