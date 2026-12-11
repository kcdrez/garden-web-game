// Seeds as a place (desktop B, D47): where the game opens, and its rail entry. Below 1200px the same
// place is the Garden tab (D120), so a crossing of 1200px keeps whatever is open. Pure.

import type { GameState } from '../../game/state';
import type { Place, UiState } from '../uiState';
import { PLACE_NAMES } from './placeNames';
import type { PlaceInfo } from './places';
import { seedsPick } from './seedsStatus';
import { SHOWS } from '../../mode';

/**
 * On load: the place the URL names wins (#29); without one, desktop opens on Seeds whatever was remembered (D47) and
 * below 1200px the remembered tab, else the Garden.
 */
export const startPlace = (desktop: boolean, linked: Place | null, remembered: Place | null): Place =>
  linked ?? (desktop ? 'seeds' : remembered ?? 'seeds');

/** The Seeds rail entry: always open, no build state; its status is the pick. */
export const seedsEntry = (s: GameState, ui: UiState, now: number): PlaceInfo => {
  const pick = seedsPick(s, ui, now, SHOWS.shop);
  return { id: 'seeds', ...PLACE_NAMES.seeds, open: true, status: `${pick.plant} ${pick.detail}`, pick };
};
