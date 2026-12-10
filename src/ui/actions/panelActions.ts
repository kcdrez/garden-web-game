import { PLANTS, RESEARCH, researchName, type ChapterId, type ResearchId } from '../../game/content';
import { startBoxes } from '../../game/boxes';
import { buildHive } from '../../game/hive';
import { almanacOpen, startResearch } from '../../game/research';
import { sellSeed } from '../../game/seeds';
import { upgradeWell } from '../../game/well';
import { gameNow } from '../../clock';
import { loadBook, saveBook, savePlace } from '../../storage';
import { arrivalBook } from '../almanac/openBook';
import { revealLater } from '../common/reveal';
import { isDesktop } from '../common/useMediaQuery';
import { HOME } from '../panels/tabs';
import { pushPlaceHash } from '../panels/usePlaceHash';
import { researchCallout } from './nudges';
import { placePatch, type Place, type UiState } from '../uiState';
import type { ActionContext, PanelActions } from './types';

/** What moving between places needs: the game (the Almanac's book on arrival), the open place, and a way to change it. */
type PlaceContext = Pick<ActionContext, 'game' | 'ui' | 'patchUi'>;

/** Arriving at the Almanac from another place: the book that opens (spec §3, rules 2–4; a link's rule 1 is `showResearch`). */
const bookPatch = ({ game, ui }: PlaceContext, place: Place): Partial<UiState> =>
  (place === 'research' && ui.place !== 'research' ? { book: arrivalBook(game, gameNow(), loadBook()) } : {});

/**
 * Show a place's panel, remembered for the next load. Dropping a requirement link's glow makes it play once per tap,
 * not on return (KC #34). Below 1200px a place is a room (D120): it opens at the top (so does the open tab, tapped
 * again), and a tile's details close with the screen they were on. The URL is left alone (back/forward use this).
 */
export function openPlace(ctx: PlaceContext, place: Place): void {
  const desktop = isDesktop();
  savePlace(place);
  if (!desktop) window.scrollTo(0, 0);
  ctx.patchUi({ ...placePatch(desktop, ctx.ui.place, place), ...bookPatch(ctx, place) });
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

/** Open one Almanac book (the one that was open closes), or none; remembered on this device (spec §3). */
function openBook({ patchUi }: Pick<ActionContext, 'patchUi'>, book: ChapterId | null): void {
  saveBook(book);
  patchUi({ book });
}

/** Go to the Almanac with this level's chapter open and glowing (a requirement link, R2 #16; spec §3 rule 1). */
export function showResearch(ctx: PlaceContext, id: ResearchId): void {
  // A locked Almanac has no chapter to glow: open it as a place link does (its lock line says why, #33).
  if (!almanacOpen(ctx.game)) return showPlace(ctx, 'research');
  const chapter = RESEARCH[id].chapter;
  goToPlace(ctx, 'research');
  openBook(ctx, chapter);
  ctx.patchUi({ glow: { chapter, n: (ctx.ui.glow?.n ?? 0) + 1 } });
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
    toggleBook: (chapter) => openBook(ctx, ctx.ui.book === chapter ? null : chapter),
    explainResearch: (id, at) => nudge(at, researchCallout(id, () => showResearch(ctx, id))),
  };
}
