import type { ChapterId, PlantId, PlantKind } from '../game/content';
import type { HarvestUse } from '../game/harvest';

/** The places on the rail (the panel beside it shows one). */
export type Place = 'well' | 'mothers' | 'bees' | 'research' | 'shop';

/** What a details popover is open on: a plot, or a mother in the Mothers place. */
export type Selection = { at: 'plot' | 'mother'; index: number };

/** An Almanac chapter a requirement link pointed at: it glows once (`n` restarts the glow). */
export type Glow = { chapter: ChapterId; n: number };

/** What the player is looking at (not saved with the game; the place is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** Which kind of seed the seed bar and shop show (sub-tabs). */
  kind: PlantKind;
  /** The herb pot you tapped (its plots light up and its buttons show under the garden), or null. */
  selectedPot: number | null;
  /** The tile whose details are open beside it, or null. */
  selected: Selection | null;
  place: Place;
  glow: Glow | null;
  /** "Harvest to" (D24): where one tap on a ready plot sends it this visit, or null (each plot asks). Never saved. */
  harvestTo: HarvestUse | null;
}

/** The UI on opening the game, at the remembered place. */
export const startingUi = (place: Place): UiState => ({
  selectedSeed: 'radish',
  kind: 'veggie',
  selectedPot: null,
  selected: null,
  place,
  glow: null,
  harvestTo: null,
});

/** Are this tile's details open? */
export const isSelected = (ui: UiState, at: Selection['at'], index: number): boolean =>
  ui.selected?.at === at && ui.selected.index === index;
