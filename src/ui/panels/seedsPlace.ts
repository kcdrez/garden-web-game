// Seeds as a place (desktop B, D47): where the game opens, and its rail entry. Below 1200px the same
// place is the Garden tab (D120), so a crossing of 1200px keeps whatever is open. Pure.

import type { GameState } from '../../game/state';
import type { Place, UiState } from '../uiState';
import { PLACE_NAMES } from './placeNames';
import type { PlaceInfo } from './places';
import { seedsPick } from './seedsStatus';

/** On load: desktop opens on Seeds whatever was remembered (D47); below 1200px the remembered tab, else the Garden. */
export const startPlace = (desktop: boolean, remembered: Place | null): Place => (desktop ? 'seeds' : remembered ?? 'seeds');

/** The Seeds rail entry: always open, no build state; its status is the pick. */
export const seedsEntry = (s: GameState, ui: UiState, now: number): PlaceInfo => {
  const pick = seedsPick(s, ui, now);
  return { id: 'seeds', ...PLACE_NAMES.seeds, open: true, status: `${pick.plant} ${pick.detail}`, pick };
};
