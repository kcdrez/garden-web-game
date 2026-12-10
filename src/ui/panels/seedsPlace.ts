// Seeds as a place (desktop B, D47): where the panel opens, what it does when the window crosses
// 1200px, and which places are remembered. Pure: the width and the remembered place come in.

import type { GameState } from '../../game/state';
import type { Place, UiState } from '../uiState';
import { PLACE_NAMES } from './placeNames';
import type { PlaceInfo } from './places';
import { seedsPick } from './seedsStatus';

/** The place a phone or tablet opens on: the remembered one, or the Well. */
const placeBelowDesktop = (remembered: Place | null): Place => (remembered && remembered !== 'seeds' ? remembered : 'well');

/** On load: desktop opens on Seeds whatever was remembered; below 1200px, the remembered place. */
export const startPlace = (desktop: boolean, remembered: Place | null): Place => (desktop ? 'seeds' : placeBelowDesktop(remembered));

/** After crossing 1200px: going down with Seeds open shows the remembered place; anything else stays. */
export const placeAfterResize = (desktop: boolean, place: Place, remembered: Place | null): Place =>
  !desktop && place === 'seeds' ? placeBelowDesktop(remembered) : place;

/** Seeds is never remembered, so a phone's remembered place stays a real place. */
export const isRemembered = (place: Place): boolean => place !== 'seeds';

/** The Seeds rail entry: always open, no build state; its status is the pick. */
export const seedsEntry = (s: GameState, ui: UiState, now: number): PlaceInfo => {
  const pick = seedsPick(s, ui, now);
  return { id: 'seeds', ...PLACE_NAMES.seeds, open: true, status: `${pick.plant} ${pick.detail}`, pick };
};
