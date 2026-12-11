// The phone and tablet tab bar (D120): which place each tab is, their order, and what's on screen for
// the open one. Pure. The Garden tab is the Seeds place (`seeds`): on desktop Seeds is the tray beside
// the bed; below 1200px the tray sits under the bed, so "Seeds open" means the Garden room.

import type { Place } from '../uiState';
import { GARDEN_TAB_NAME } from './placeNames';
import type { PlaceInfo } from './places';

/** The Garden tab's place: home, the raised button in the centre. */
export const HOME: Place = 'seeds';

/** A full bar's slots; with fewer (the Meadow start hides two places) they're centred at the tablet width. */
export const FULL_BAR = 5;

/** The Garden tab: always open; `ready` is the bed's ready pips (its badge while you're away). */
export const gardenTab = (ready: number): PlaceInfo => ({ id: HOME, ...GARDEN_TAB_NAME, open: true, status: '', ready });

/**
 * The bar's slots, left to right: the rooms in rail order (unlock order, D67) with the Garden in the centre
 * (Well · Hive · Garden · Almanac · Meadow). [Later, with a sixth room: `More` takes the first slot.]
 */
export const tabSlots = (rooms: PlaceInfo[], garden: PlaceInfo): PlaceInfo[] => {
  const middle = Math.floor(rooms.length / 2);
  return [...rooms.slice(0, middle), garden, ...rooms.slice(middle)];
};

/** What's on screen: desktop shows the scene and the places side by side (D47); below 1200px one room, the Garden or a place. */
export const roomParts = (desktop: boolean, place: Place): { scene: boolean; panel: boolean } => ({
  scene: desktop || place === HOME,
  panel: desktop || place !== HOME,
});
