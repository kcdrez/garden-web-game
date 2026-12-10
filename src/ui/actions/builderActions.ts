import { revealLater } from '../common/reveal';
import { anchorSelector } from '../toastPlacement';
import { goToPlace, PLACE_TITLE } from './panelActions';
import type { ActionContext, BuilderActions } from './types';

export function builderActions({ patchUi }: ActionContext): BuilderActions {
  return {
    openBuilderTarget: (target) => {
      if (target.at === 'plot') return revealLater(anchorSelector(target), 'center');
      goToPlace(patchUi, target.place);
      revealLater(PLACE_TITLE, 'start');
    },
  };
}
