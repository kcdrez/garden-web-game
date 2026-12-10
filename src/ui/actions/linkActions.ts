import { PLANTS, type PlantId, type PlantKind } from '../../game/content';
import { seenSeeds } from '../../game/seedReveal';
import { revealLater } from '../common/reveal';
import { isDesktop } from '../common/useMediaQuery';
import type { UiState } from '../uiState';
import { seedForKind } from './gardenActions';
import { showPlace } from './panelActions';
import type { ActionContext, LinkActions } from './types';

/** On desktop the tray lives in the Seeds place (D47), so a link to a seed or a kind opens it there. */
const trayPlace = (): Partial<UiState> => (isDesktop() ? { place: 'seeds', glow: null } : {});

/** Links in plain text and callout shortcuts (#51, D40): each goes where its name points, in one tap. */
export function linkActions({ game, ui, patchUi }: ActionContext): LinkActions {
  /** A plant's seed (D40): its tab, and the packet selected (a "next" packet only glows); it glows once. */
  const showSeed = (plant: PlantId) => {
    const kind = PLANTS[plant].kind;
    if (seenSeeds(game).includes(plant)) patchUi({ ...trayPlace(), kind, selectedSeed: plant, selectedLine: null });
    else patchUi({ ...trayPlace(), kind });
    revealLater(`.packet[data-plant="${plant}"]`, 'center', true);
  };
  /** A kind's seeds (D40): its tab, keeping or picking a seed of that kind as the tab does; the tab glows once. */
  const showKind = (kind: PlantKind) => {
    patchUi({ ...trayPlace(), kind, selectedSeed: seedForKind(game, ui.selectedSeed, kind), selectedLine: null });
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
