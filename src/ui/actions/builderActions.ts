import { revealLater } from '../common/reveal';
import { anchorSelector } from '../toastPlacement';
import { goToPlace } from './panelActions';
import type { ActionContext, BuilderActions } from './types';

/** The place panel's title (focusable, `tabIndex={-1}`); its scroll margin clears the sticky top bar. */
const PLACE_TITLE = '.place-panel h2';

export function builderActions({ patchUi }: ActionContext): BuilderActions {
  return {
    openBuilderTarget: (target) => {
      if (target.at === 'plot') return revealLater(anchorSelector(target), 'center');
      goToPlace(patchUi, target.place);
      revealLater(PLACE_TITLE, 'start');
    },
  };
}
