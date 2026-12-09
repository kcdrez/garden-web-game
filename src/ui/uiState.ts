import type { PlantId, PlantKind } from '../game/content';

export type Tab = 'well' | 'bees' | 'research' | 'shop' | 'mothers';

/** What a details popover is open on: a plot, or a mother in the mother garden. */
export type Selection = { at: 'plot' | 'mother'; index: number };

/** What the player is looking at (not saved with the game; the tab is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** Which kind of seed the seed bar and shop show (sub-tabs). */
  kind: PlantKind;
  /** The herb pot you tapped (its plots light up and its buttons show under the garden), or null. */
  selectedPot: number | null;
  /** The tile whose details are open beside it, or null. */
  selected: Selection | null;
  tab: Tab;
}

/** The UI on opening the game, on the remembered tab. */
export const startingUi = (tab: Tab): UiState => ({
  selectedSeed: 'radish',
  kind: 'veggie',
  selectedPot: null,
  selected: null,
  tab,
});

/** Are this tile's details open? */
export const isSelected = (ui: UiState, at: Selection['at'], index: number): boolean =>
  ui.selected?.at === at && ui.selected.index === index;
