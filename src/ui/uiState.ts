import type { PlantId, PlantKind } from '../game/content';

export type Tab = 'well' | 'bees' | 'research' | 'shop' | 'mothers';

/** What the player is looking at (not saved with the game; the tab is remembered on its own). */
export interface UiState {
  selectedSeed: PlantId;
  /** Which kind of seed the seed bar and shop show (sub-tabs). */
  kind: PlantKind;
  /** The herb pot you tapped (its plots light up and its buttons show under the garden), or null. */
  selectedPot: number | null;
  /** The friend plot you tapped (her card shows under the garden), or null. */
  selectedFriend: number | null;
  tab: Tab;
}

/** The UI on opening the game, on the remembered tab. */
export const startingUi = (tab: Tab): UiState => ({
  selectedSeed: 'radish',
  kind: 'veggie',
  selectedPot: null,
  selectedFriend: null,
  tab,
});
