import { isSelected, type Selection } from '../uiState';
import type { ActionContext, DetailsActions } from './types';

/** Open a tile's details. */
export const openDetails = (patchUi: ActionContext['patchUi'], at: Selection['at'], index: number): void =>
  patchUi({ selected: { at, index } });

export function detailsActions({ ui, patchUi, pulse }: ActionContext): DetailsActions {
  const showDetails: DetailsActions['showDetails'] = (at, index, open) => {
    if (open) openDetails(patchUi, at, index);
    // A late close from a tile that's no longer the open one doesn't close the new one.
    else if (isSelected(ui, at, index)) patchUi({ selected: null });
  };
  return {
    showDetails,
    showGuestBook: (open) => patchUi(open ? { guestBook: true, selected: null } : { guestBook: false }),
    showBuildDetails: (at, index, open, coinsShort) => {
      showDetails(at, index, open);
      if (open && coinsShort) pulse('coins');
    },
  };
}
