import { isSelected } from '../uiState';
import type { ActionContext, DetailsActions } from './types';

export function detailsActions({ ui, patchUi }: ActionContext): DetailsActions {
  return {
    showDetails: (at, index, open) => {
      if (open) patchUi({ selected: { at, index }, selectedPot: null });
      // A late close from a tile that's no longer the open one doesn't close the new one.
      else if (isSelected(ui, at, index)) patchUi({ selected: null });
    },
  };
}
