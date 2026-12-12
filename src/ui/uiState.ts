import { PLANTS, TUTORIAL, type ChapterId, type PlantId } from '../game/content';
import { cornerTiles } from '../game/corners';
import { pouchOf } from '../game/lineSeeds';
import { seenSeeds } from '../game/seedReveal';
import { signKind } from '../game/seedSigns';
import { seenTabs, tabOf, type SeedTab } from '../game/seedTabs';
import type { GameState } from '../game/state';
import { trayTab } from './garden/labels';

/** The places on the rail (the panel beside it shows one). Seeds is one only on desktop (D47). */
export type Place = 'seeds' | 'well' | 'mothers' | 'bees' | 'research';

/** What a details popover is open on: a plot, a mother in the Mothers place, the fenced land (index 0, D41), a ＋ corner (make a pot, D52), a pot (D48), the clearing's seedling (index 0, test 2) or a bee (its number). */
export type Selection = { at: 'plot' | 'mother' | 'land' | 'corner' | 'pot' | 'seedling' | 'bee'; index: number };

/** A packet picked from the tray that isn't a shop seed: a mother's line seeds, or a pair's seedling (test 2); by index. */
export type Packet = { from: 'line' | 'seedling'; index: number };

/** An Almanac chapter a requirement link pointed at: it glows once (`n` restarts the glow). */
export type Glow = { chapter: ChapterId; n: number };

/** The 🪴 placing mode (D147 item 6): ＋ corners show, and `preview` is the ＋ tapped once (its plots light up), or null. */
export type PotPlacing = { preview: number | null };

/** What the player is looking at (not saved with the game; the place is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** Line seeds or a seedling picked instead of `selectedSeed`, or null. */
  picked: Packet | null;
  /** Which tab the seed tray shows: a kind, or Hybrids (D165). */
  kind: SeedTab;
  /** The herb last planted in a pot this visit: an empty pot picks it again (#101), or null. */
  lastHerb: PlantId | null;
  /** The tile whose details are open beside it, or null. */
  selected: Selection | null;
  place: Place;
  glow: Glow | null;
  /** The Almanac's open book (one at a time, spec §3), or null when every book is closed. */
  book: ChapterId | null;
  /** Placing a pot (D147 item 6), or null: outside the mode the bed shows only real pots. */
  placing: PotPlacing | null;
  /** The open tab's row-marker sign is on (D164): its card shows in the seed card's slot; the picked seed stays picked. */
  signOn: boolean;
  /** The sale toast has said which levels open keeping (j1): once a session, so it's not saved. */
  keepHintSaid: boolean;
  /** The guest book is open in the Meadow's dock (D274); it and a friend's card take turns. */
  guestBook: boolean;
  /** The gardener's tutorial lines dismissed this visit (D295), by their text; not saved. */
  gardenerDismissed: string[];
  /** A friend who just bloomed (#108): their details open on "Who should they visit?" until anything else is opened. */
  prompted: number | null;
}

/** The UI on opening the game, at the remembered place, with the Almanac book that opens on arrival. */
export const startingUi = (place: Place, book: ChapterId | null = null): UiState => ({
  selectedSeed: 'radish',
  picked: null,
  kind: 'veggie',
  lastHerb: null,
  selected: null,
  place,
  glow: null,
  book,
  placing: null,
  signOn: false,
  keepHintSaid: false,
  guestBook: false,
  gardenerDismissed: [],
  prompted: null,
});

/** A patch that picks a packet or changes the tab turns the sign off (phase-3 words §8), unless it sets the sign itself. */
const picksSomething = (p: Partial<UiState>): boolean => 'selectedSeed' in p || 'picked' in p || 'kind' in p;

/**
 * The UI after a patch: the sign goes off when something else is picked, and a bloom's prompt goes once the details
 * change (it asks once).
 */
export const patched = (u: UiState, p: Partial<UiState>): UiState => ({
  ...u, ...p, signOn: 'signOn' in p ? !!p.signOn : u.signOn && !picksSomething(p),
  guestBook: 'guestBook' in p ? !!p.guestBook : p.selected ? false : u.guestBook,
  prompted: 'prompted' in p ? p.prompted! : 'selected' in p ? null : u.prompted,
});

/** A friend just bloomed (#108): their details open, asking who they should visit. */
export const bloomPrompt = (index: number): Partial<UiState> => ({ selected: { at: 'mother', index }, prompted: index });

/**
 * Going to a place: a requirement link's glow is dropped, so it plays once per tap (KC #34). Below 1200px a new
 * place is a new room (D120), so a tile's details on the room you left close with it, and so does placing a pot.
 */
export const placePatch = (desktop: boolean, from: Place, to: Place): Partial<UiState> =>
  desktop || from === to ? { place: to, glow: null } : { place: to, glow: null, selected: null, placing: null };

/**
 * The tray's sign is on and the open tab still has one (D164): its card shows in the seed card's slot, the pick loses its
 * green, and an empty plot's tap turns the sign off instead of planting (D173 item 2).
 */
export const signShowing = (s: GameState, ui: Pick<UiState, 'signOn' | 'kind'>): boolean =>
  ui.signOn && signKind(s, trayTab(ui.kind, seenTabs(s))) !== null;

/** A seed in your hand: its tab, and the seed picked (not a line). */
export const seedPicked = (seed: PlantId): Partial<UiState> => ({ kind: tabOf(seed), selectedSeed: seed, picked: null });

/** The gardener's gift lands in your hand (D62). */
export const giftPicked = (): Partial<UiState> => seedPicked(TUTORIAL.gift.seed);

/** The herb an empty pot's tap plants: the picked seed, if it's an herb and no line is picked; else null. */
export const pickedHerb = (s: GameState, ui: Pick<UiState, 'selectedSeed' | 'picked'>): PlantId | null =>
  activeLine(s, ui) === null && PLANTS[ui.selectedSeed].kind === 'herb' ? ui.selectedSeed : null;

/** The herb an empty pot picks when none is (#101): the last one planted, else the first shown. */
export const herbToPick = (s: GameState, ui: Pick<UiState, 'lastHerb'>): PlantId | null => ui.lastHerb ?? seenSeeds(s, 'herb')[0] ?? null;

/** Are this tile's details open? */
export const isSelected = (ui: UiState, at: Selection['at'], index: number): boolean =>
  ui.selected?.at === at && ui.selected.index === index;

/** The corner whose plots are previewed: a pot or ＋ whose details are open, else the ＋ tapped once while placing. */
function previewCorner(ui: Pick<UiState, 'selected' | 'placing'>): number | null {
  const sel = ui.selected;
  if (sel && (sel.at === 'pot' || sel.at === 'corner')) return sel.index;
  return ui.placing?.preview ?? null;
}

/** The plots a pot there would help, previewed (D151 item 6, instead of the yellow outline): the open ones around that corner. */
export function previewTiles(s: GameState, ui: Pick<UiState, 'selected' | 'placing'>): number[] {
  const corner = previewCorner(ui);
  return corner === null ? [] : cornerTiles(corner).filter((t) => s.owned[t]);
}

/** The herb icon on previewed plots (colour never alone): the pot's herb, else the herb an empty pot would take, else 🪴. */
export function previewIcon(s: GameState, ui: UiState): string {
  const sel = ui.selected;
  const herb = sel?.at === 'pot' ? s.pots[sel.index]?.herb?.plant : herbToPick(s, ui);
  return herb ? PLANTS[herb].emoji : '🪴';
}

/** The index of the picked packet of this kind, or null. */
const pickedIndex = (ui: Pick<UiState, 'picked'>, from: Packet['from']): number | null =>
  ui.picked?.from === from ? ui.picked.index : null;

/** The picked line, while her pouch still has seeds (then planting falls back to the picked seed). */
export const activeLine = (s: GameState, ui: Pick<UiState, 'picked'>): number | null => {
  const index = pickedIndex(ui, 'line');
  const m = index === null ? undefined : s.mothers?.[index];
  return m && pouchOf(m) > 0 ? index : null;
};

/** The picked seedling, while it's still in the tray (test 2). */
export const activeSeedling = (s: GameState, ui: Pick<UiState, 'picked'>): number | null => {
  const index = pickedIndex(ui, 'seedling');
  return index !== null && s.seedlings[index] ? index : null;
};

/**
 * The kind of plant a tap on an empty plot would plant: the picked seedling's or line's, else the picked seed; with the
 * shop hidden (`shop` false, D211), null for none.
 */
export const plantingId = (s: GameState, ui: UiState, shop = true): PlantId | null => {
  const seedling = activeSeedling(s, ui);
  if (seedling !== null) return s.seedlings[seedling].plant;
  const line = activeLine(s, ui);
  if (line !== null) return s.mothers![line].plant;
  return shop ? ui.selectedSeed : null;
};
