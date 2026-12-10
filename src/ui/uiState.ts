import { PLANTS, TUTORIAL, type ChapterId, type PlantId, type PlantKind } from '../game/content';
import { cornerTiles } from '../game/corners';
import { pouchOf } from '../game/lineSeeds';
import { seenSeeds } from '../game/seedReveal';
import type { GameState } from '../game/state';

/** The places on the rail (the panel beside it shows one). Seeds is one only on desktop (D47). */
export type Place = 'seeds' | 'well' | 'mothers' | 'bees' | 'research';

/** What a details popover is open on: a plot, a mother in the Mothers place, the fenced land (index 0, D41), a ＋ corner (make a pot, D52) or a pot (D48). */
export type Selection = { at: 'plot' | 'mother' | 'land' | 'corner' | 'pot'; index: number };

/** An Almanac chapter a requirement link pointed at: it glows once (`n` restarts the glow). */
export type Glow = { chapter: ChapterId; n: number };

/** What the player is looking at (not saved with the game; the place is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** A mother whose line seeds are picked instead (her index in the mother garden), or null. */
  selectedLine: number | null;
  /** Which kind of seed the seed tray shows (its tabs). */
  kind: PlantKind;
  /** The herb last planted in a pot this visit: an empty pot picks it again (#101), or null. */
  lastHerb: PlantId | null;
  /** The tile whose details are open beside it, or null. */
  selected: Selection | null;
  place: Place;
  glow: Glow | null;
}

/** The UI on opening the game, at the remembered place. */
export const startingUi = (place: Place): UiState => ({
  selectedSeed: 'radish',
  selectedLine: null,
  kind: 'veggie',
  lastHerb: null,
  selected: null,
  place,
  glow: null,
});

/** A seed in your hand: its kind's tab, and the seed picked (not a line). */
export const seedPicked = (seed: PlantId): Partial<UiState> => ({ kind: PLANTS[seed].kind, selectedSeed: seed, selectedLine: null });

/** The gardener's gift lands in your hand (D62). */
export const giftPicked = (): Partial<UiState> => seedPicked(TUTORIAL.gift.seed);

/** The herb an empty pot's tap plants: the picked seed, if it's an herb and no line is picked; else null. */
export const pickedHerb = (s: GameState, ui: Pick<UiState, 'selectedSeed' | 'selectedLine'>): PlantId | null =>
  activeLine(s, ui) === null && PLANTS[ui.selectedSeed].kind === 'herb' ? ui.selectedSeed : null;

/** The herb an empty pot picks when none is (#101): the last one planted, else the first shown. */
export const herbToPick = (s: GameState, ui: Pick<UiState, 'lastHerb'>): PlantId | null => ui.lastHerb ?? seenSeeds(s, 'herb')[0] ?? null;

/** Are this tile's details open? */
export const isSelected = (ui: UiState, at: Selection['at'], index: number): boolean =>
  ui.selected?.at === at && ui.selected.index === index;

/** The plots that light up: those around a pot or a ＋ corner whose details are open. */
export function touchedTiles(ui: Pick<UiState, 'selected'>): number[] {
  const sel = ui.selected;
  return sel && (sel.at === 'pot' || sel.at === 'corner') ? cornerTiles(sel.index) : [];
}

/** The picked line, while her pouch still has seeds (then planting falls back to the picked seed). */
export const activeLine = (s: GameState, ui: Pick<UiState, 'selectedLine'>): number | null => {
  const m = ui.selectedLine === null ? undefined : s.mothers?.[ui.selectedLine];
  return m && pouchOf(m) > 0 ? ui.selectedLine : null;
};

/** The kind of plant a tap on an empty plot would plant: the picked line's, else the picked seed. */
export const plantingId = (s: GameState, ui: UiState): PlantId => {
  const line = activeLine(s, ui);
  return line === null ? ui.selectedSeed : s.mothers![line].plant;
};
