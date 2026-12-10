import { PLANTS, type PlantId, type PlantKind } from '../../game/content';
import { seenSeeds } from '../../game/seedReveal';
import { revealLater } from '../common/reveal';
import { seedForKind } from './gardenActions';
import { showPlace } from './panelActions';
import type { ActionContext, LinkActions } from './types';

/** Links in plain text and callout shortcuts (#51, D40): each goes where its name points, in one tap. */
export function linkActions({ game, ui, patchUi }: ActionContext): LinkActions {
  /** A plant's seed (D40): its tab, and the packet selected (a "next" packet only glows); it glows once. */
  const showSeed = (plant: PlantId) => {
    const kind = PLANTS[plant].kind;
    if (seenSeeds(game).includes(plant)) patchUi({ kind, selectedSeed: plant, selectedLine: null });
    else patchUi({ kind });
    revealLater(`.packet[data-plant="${plant}"]`, 'center', true);
  };
  /** A kind's seeds (D40): its tab, keeping or picking a seed of that kind as the tab does; the tab glows once. */
  const showKind = (kind: PlantKind) => {
    patchUi({ kind, selectedSeed: seedForKind(game, ui.selectedSeed, kind), selectedLine: null });
    revealLater(`.kind[data-kind="${kind}"]`, 'center', true);
  };
  return {
    goTo: (target) => {
      if (target.to === 'place') showPlace(patchUi, target.place);
      else if (target.to === 'seed') showSeed(target.plant);
      else showKind(target.kind);
    },
  };
}
