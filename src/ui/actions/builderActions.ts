import { revealLater, scrollLater } from '../common/reveal';
import { anchorSelector, atPlot } from '../toastPlacement';
import { openDetails } from './detailsActions';
import { seedForKind } from './gardenActions';
import { goToPlace, PLACE_TITLE } from './panelActions';
import type { ActionContext, BuilderActions } from './types';

export function builderActions({ game, ui, patchUi, pulse }: ActionContext): BuilderActions {
  return {
    openClearPlot: (index, coinsShort) => {
      document.querySelector(anchorSelector(atPlot(index)))?.scrollIntoView({ block: 'center' });
      openDetails(patchUi, 'plot', index);
      if (coinsShort) pulse('coins');
    },
    // The ＋ corners show on the Herbs kind (desktop: the kind only, the open place stays, D47).
    openMakePot: (corner, coinsShort) => {
      patchUi({ kind: 'herb', selectedSeed: seedForKind(game, ui.selectedSeed, 'herb'), selectedLine: null });
      openDetails(patchUi, 'corner', corner);
      scrollLater(`.pot-spot[data-corner="${corner}"]`);
      if (coinsShort) pulse('coins');
    },
    openBuilderTarget: (target) => {
      if (target.at === 'plot') return revealLater(anchorSelector(target), 'center');
      if (target.at === 'pot') return revealLater(anchorSelector({ at: 'pot', index: target.corner }), 'center');
      goToPlace(patchUi, target.place);
      revealLater(PLACE_TITLE, 'start');
    },
  };
}
