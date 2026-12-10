import { PLANTS, RESEARCH, researchName } from '../../game/content';
import { buildHive } from '../../game/hive';
import { almanacOpen, startResearch } from '../../game/research';
import { sellSeed } from '../../game/seeds';
import { upgradeWell } from '../../game/well';
import { savePlace } from '../../storage';
import { revealLater } from '../common/reveal';
import { isRemembered } from '../panels/seedsPlace';
import { researchCallout } from './nudges';
import type { Place } from '../uiState';
import type { ActionContext, PanelActions } from './types';

/** Show a place's panel (remembered, except Seeds, D47). Dropping a requirement link's glow makes it play once per tap, not on return (KC #34). */
export function goToPlace(patchUi: ActionContext['patchUi'], place: Place): void {
  if (isRemembered(place)) savePlace(place);
  patchUi({ place, glow: null });
}

/** The place panel's title (focusable, `tabIndex={-1}`); its scroll margin clears the sticky top bar. */
export const PLACE_TITLE = '.place-panel h2';

/** Go to a place as a link does (#51): open it, bring its title into view with focus, and glow the title once. */
export function showPlace(patchUi: ActionContext['patchUi'], place: Place): void {
  goToPlace(patchUi, place);
  revealLater(PLACE_TITLE, 'start', true);
}

export function panelActions({ game, ui, apply, patchUi, nudge }: ActionContext): PanelActions {
  const setPlace: PanelActions['setPlace'] = (place) => goToPlace(patchUi, place);
  const showResearch: PanelActions['showResearch'] = (id) => {
    // A locked Almanac has no chapter to glow: open it as a place link does (its lock line says why, #33).
    if (!almanacOpen(game)) return showPlace(patchUi, 'research');
    savePlace('research');
    patchUi({ place: 'research', glow: { chapter: RESEARCH[id].chapter, n: (ui.glow?.n ?? 0) + 1 } });
  };
  return {
    returnSeed: (id) => apply((g, t) => sellSeed(g, id, t), `Returned a ${PLANTS[id].name.toLowerCase()} seed`),
    research: (id) => apply((g, t) => startResearch(g, id, t), `Studying ${researchName(id)}`),
    buildHive: () => apply(buildHive, 'Building a beehive'),
    upgradeWell: () => apply(upgradeWell, 'Making the Well bigger'),
    setPlace,
    showResearch,
    explainResearch: (id, at) => nudge(at, researchCallout(id, () => showResearch(id))),
  };
}
