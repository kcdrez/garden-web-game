import { revealLater } from '../common/reveal';
import { anchorSelector, atPlot } from '../toastPlacement';
import { openDetails } from './detailsActions';
import { goToPlace, PLACE_TITLE } from './panelActions';
import type { ActionContext, BuilderActions } from './types';

export function builderActions({ patchUi, pulse }: ActionContext): BuilderActions {
  return {
    openClearPlot: (index, coinsShort) => {
      document.querySelector(anchorSelector(atPlot(index)))?.scrollIntoView({ block: 'center' });
      openDetails(patchUi, 'plot', index);
      if (coinsShort) pulse('coins');
    },
    openBuilderTarget: (target) => {
      if (target.at === 'plot') return revealLater(anchorSelector(target), 'center');
      goToPlace(patchUi, target.place);
      revealLater(PLACE_TITLE, 'start');
    },
  };
}
