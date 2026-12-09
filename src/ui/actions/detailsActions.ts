import { isSelected } from '../uiState';
import type { ActionContext, DetailsActions } from './types';

export function detailsActions({ ui, patchUi, pulse }: ActionContext): DetailsActions {
  const showDetails: DetailsActions['showDetails'] = (at, index, open) => {
    if (open) patchUi({ selected: { at, index }, selectedPot: null });
    // A late close from a tile that's no longer the open one doesn't close the new one.
    else if (isSelected(ui, at, index)) patchUi({ selected: null });
  };
  return {
    showDetails,
    showClearDetails: (index, open, coinsShort) => {
      showDetails('plot', index, open);
      if (open && coinsShort) pulse('coins');
    },
  };
}
