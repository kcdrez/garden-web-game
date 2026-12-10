import { revealLater, scrollLater } from '../common/reveal';
import { anchorSelector, atPlot } from '../toastPlacement';
import { openDetails } from './detailsActions';
import { seedForKind } from './gardenActions';
import { showGarden, showPlace } from './panelActions';
import type { ActionContext, BuilderActions } from './types';

export function builderActions(ctx: ActionContext): BuilderActions {
  const { game, ui, patchUi, pulse } = ctx;
  return {
    openClearPlot: (index, coinsShort) => {
      showGarden(ctx);
      scrollLater(anchorSelector(atPlot(index)));
      openDetails(patchUi, 'plot', index);
      if (coinsShort) pulse('coins');
    },
    // The ＋ corners show on the Herbs kind (desktop: the kind only, the open place stays, D47).
    openMakePot: (corner, coinsShort) => {
      showGarden(ctx);
      patchUi({ kind: 'herb', selectedSeed: seedForKind(game, ui.selectedSeed, 'herb'), picked: null });
      patchUi({ placing: { preview: corner } });
      openDetails(patchUi, 'corner', corner);
      scrollLater(`.pot-spot[data-corner="${corner}"]`);
      if (coinsShort) pulse('coins');
    },
    // A busy chip's tap glows its job every time, even when it's already on screen (D86).
    openBuilderTarget: (target) => {
      if (target.at !== 'place') showGarden(ctx);
      if (target.at === 'plot') return revealLater(anchorSelector(target), 'center', true);
      if (target.at === 'pot') return revealLater(anchorSelector({ at: 'pot', index: target.corner }), 'center', true);
      showPlace(ctx, target.place);
    },
  };
}
