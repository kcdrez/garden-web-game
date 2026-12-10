import type { ChapterId, PlantId, PlantKind } from '../game/content';
import { pouchOf } from '../game/lineSeeds';
import type { GameState } from '../game/state';

/** The places on the rail (the panel beside it shows one). Seeds is one only on desktop (D47). */
export type Place = 'seeds' | 'well' | 'mothers' | 'bees' | 'research';

/** What a details popover is open on: a plot, a mother in the Mothers place, or the fenced land (index 0, D41). */
export type Selection = { at: 'plot' | 'mother' | 'land'; index: number };

/** An Almanac chapter a requirement link pointed at: it glows once (`n` restarts the glow). */
export type Glow = { chapter: ChapterId; n: number };

/** What the player is looking at (not saved with the game; the place is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** A mother whose line seeds are picked instead (her index in the mother garden), or null. */
  selectedLine: number | null;
  /** Which kind of seed the seed tray shows (its tabs). */
  kind: PlantKind;
  /** The herb pot you tapped (its plots light up and its buttons show under the garden), or null. */
  selectedPot: number | null;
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
  selectedPot: null,
  selected: null,
  place,
  glow: null,
});

/** Are this tile's details open? */
export const isSelected = (ui: UiState, at: Selection['at'], index: number): boolean =>
  ui.selected?.at === at && ui.selected.index === index;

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
