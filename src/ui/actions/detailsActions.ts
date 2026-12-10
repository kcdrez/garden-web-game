import { isSelected, type Selection } from '../uiState';
import type { ActionContext, DetailsActions } from './types';

/** Open a tile's details (closing a picked pot's card). */
export const openDetails = (patchUi: ActionContext['patchUi'], at: Selection['at'], index: number): void =>
  patchUi({ selected: { at, index }, selectedPot: null });

export function detailsActions({ ui, patchUi, pulse }: ActionContext): DetailsActions {
  const showDetails: DetailsActions['showDetails'] = (at, index, open) => {
    if (open) openDetails(patchUi, at, index);
    // A late close from a tile that's no longer the open one doesn't close the new one.
    else if (isSelected(ui, at, index)) patchUi({ selected: null });
  };
  return {
    showDetails,
    showBuildDetails: (at, index, open, coinsShort) => {
      showDetails(at, index, open);
      if (open && coinsShort) pulse('coins');
    },
  };
}
