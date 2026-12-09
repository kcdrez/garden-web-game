import { PLANTS, RESEARCH, researchName } from '../../game/content';
import { buildHive } from '../../game/hive';
import { startResearch } from '../../game/research';
import { buySeed, sellSeed } from '../../game/seeds';
import { upgradeWell } from '../../game/well';
import { savePlace } from '../../storage';
import { researchCallout } from './nudges';
import type { ActionContext, PanelActions } from './types';

export function panelActions({ ui, apply, patchUi, nudge }: ActionContext): PanelActions {
  const setPlace: PanelActions['setPlace'] = (place) => {
    savePlace(place);
    patchUi({ place });
  };
  const showResearch: PanelActions['showResearch'] = (id) => {
    savePlace('research');
    patchUi({ place: 'research', glow: { chapter: RESEARCH[id].chapter, n: (ui.glow?.n ?? 0) + 1 } });
  };
  return {
    buy: (id) => {
      apply((g, t) => buySeed(g, id, t), `Bought a ${PLANTS[id].name} seed.`);
      patchUi({ selectedSeed: id });
    },
    returnSeed: (id) => apply((g, t) => sellSeed(g, id, t), `Returned a ${PLANTS[id].name} seed.`),
    research: (id) => apply((g, t) => startResearch(g, id, t), `Studying ${researchName(id)}.`),
    buildHive: () => apply(buildHive, 'Building a beehive.'),
    upgradeWell: () => apply(upgradeWell, 'Making the well bigger.'),
    setPlace,
    showResearch,
    explainResearch: (id, at) => nudge(at, researchCallout(id, () => showResearch(id))),
  };
}
