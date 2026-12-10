import { PLANTS, RESEARCH, researchName, type ResearchId } from '../../game/content';
import { startBoxes } from '../../game/boxes';
import { buildHive } from '../../game/hive';
import { almanacOpen, startResearch } from '../../game/research';
import { sellSeed } from '../../game/seeds';
import { upgradeWell } from '../../game/well';
import { savePlace } from '../../storage';
import { revealLater } from '../common/reveal';
import { isDesktop } from '../common/useMediaQuery';
import { HOME } from '../panels/tabs';
import { pushPlaceHash } from '../panels/usePlaceHash';
import { researchCallout } from './nudges';
import { placePatch, type Place } from '../uiState';
import type { ActionContext, PanelActions } from './types';

/** What moving between places needs: the open place, and a way to change it. */
type PlaceContext = Pick<ActionContext, 'ui' | 'patchUi'>;

/**
 * Show a place's panel, remembered for the next load. Dropping a requirement link's glow makes it play once per tap,
 * not on return (KC #34). Below 1200px a place is a room (D120): it opens at the top (so does the open tab, tapped
 * again), and a tile's details close with the screen they were on. The URL is left alone (back/forward use this).
 */
export function openPlace({ ui, patchUi }: PlaceContext, place: Place): void {
  const desktop = isDesktop();
  savePlace(place);
  if (!desktop) window.scrollTo(0, 0);
  patchUi(placePatch(desktop, ui.place, place));
}

/** Go to a place: open it, and give it its own URL and history entry (#29). */
export function goToPlace(ctx: PlaceContext, place: Place): void {
  pushPlaceHash(place);
  openPlace(ctx, place);
}

/** A plot or pot is the target: below 1200px bring up the Garden tab first (desktop's bed is always on screen). */
export function showGarden(ctx: PlaceContext): void {
  if (!isDesktop()) goToPlace(ctx, HOME);
}

/** The place panel's title (focusable, `tabIndex={-1}`); its scroll margin clears the sticky top bar. */
export const PLACE_TITLE = '.place-panel h2';

/** Go to a place as a link does (#51): open it, bring its title into view with focus, and glow the title once. */
export function showPlace(ctx: PlaceContext, place: Place): void {
  goToPlace(ctx, place);
  revealLater(PLACE_TITLE, 'start', true);
}

/** Go to the Almanac and make this level's chapter glow (a requirement link, R2 #16). */
export function showResearch(ctx: Pick<ActionContext, 'game' | 'ui' | 'patchUi'>, id: ResearchId): void {
  // A locked Almanac has no chapter to glow: open it as a place link does (its lock line says why, #33).
  if (!almanacOpen(ctx.game)) return showPlace(ctx, 'research');
  goToPlace(ctx, 'research');
  ctx.patchUi({ glow: { chapter: RESEARCH[id].chapter, n: (ctx.ui.glow?.n ?? 0) + 1 } });
}

export function panelActions(ctx: ActionContext): PanelActions {
  const { apply, nudge } = ctx;
  const setPlace: PanelActions['setPlace'] = (place) => goToPlace(ctx, place);
  return {
    returnSeed: (id) => apply((g, t) => sellSeed(g, id, t), `Returned a ${PLANTS[id].name.toLowerCase()} seed`),
    research: (id) => apply((g, t) => startResearch(g, id, t), `Studying ${researchName(id)}`),
    buildHive: () => apply(buildHive, 'Building a beehive'),
    upgradeWell: () => apply(upgradeWell, 'Making the Well bigger'),
    buildBoxes: () => apply(startBoxes, 'Adding a box to the Hive'),
    setPlace,
    showResearch: (id) => showResearch(ctx, id),
    explainResearch: (id, at) => nudge(at, researchCallout(id, () => showResearch(ctx, id))),
  };
}
