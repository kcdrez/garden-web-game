import type { PlantId, PlantKind } from '../../game/content';
import { seenSeeds } from '../../game/seedReveal';
import { tabOf } from '../../game/seedTabs';
import { revealLater } from '../common/reveal';
import { HOME } from '../panels/tabs';
import { seedForTab } from './gardenActions';
import { goToPlace, showPlace, showResearch } from './panelActions';
import { startPlacing } from './potModeActions';
import type { ActionContext, LinkActions } from './types';

/** Links in plain text and callout shortcuts (#51, D40): each goes where its name points, in one tap. */
export function linkActions(ctx: ActionContext): LinkActions {
  const { game, ui, patchUi } = ctx;
  /** The tray is in the Seeds place: desktop's Seeds panel (D47), the Garden tab below 1200px (D120). */
  const showTray = () => goToPlace(ctx, HOME);
  /** A plant's seed (D40): its tab, and the packet selected (a "next" packet only glows); it glows once. */
  const showSeed = (plant: PlantId) => {
    const kind = tabOf(plant);
    showTray();
    if (seenSeeds(game).includes(plant)) patchUi({ kind, selectedSeed: plant, picked: null });
    else patchUi({ kind });
    revealLater(`.packet[data-plant="${plant}"]`, 'center', true);
  };
  /** A kind's seeds (D40): its tab, keeping or picking a seed of that kind as the tab does; the tab glows once. */
  const showKind = (kind: PlantKind) => {
    showTray();
    patchUi({ kind, selectedSeed: seedForTab(game, ui.selectedSeed, kind), picked: null });
    revealLater(`.kind[data-kind="${kind}"]`, 'center', true);
  };
  return {
    goTo: (target) => {
      if (target.to === 'place') showPlace(ctx, target.place);
      else if (target.to === 'seed') showSeed(target.plant);
      else if (target.to === 'kind') showKind(target.kind);
      else if (target.to === 'research') showResearch(ctx, target.id);
      else startPlacing(ctx);
    },
  };
}
