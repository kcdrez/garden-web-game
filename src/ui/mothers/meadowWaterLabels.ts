// The Meadow's water words (artist's final words, phase-3 words §1, D155 item 3): plants drink, the Well has room, no
// share math. The Well's Meadow row and its More info (upkeep, room, who wakes next), and the cups note in the Meadow.

import type { WellMothers } from '../../game/wellMothers';

/** Do Meadow plants drink here? Not in the Meadow start (D183 item 2: no upkeep), so its water words don't show. */
export const meadowDrinks = (w: WellMothers): boolean => w.upkeepEach > 0;

/** The Well's Meadow row, under the cups: `−6 💧/hr for awake plants`. */
export const flowLineText = (w: WellMothers): string => `−${w.upkeepAll} 💧/hr for awake plants`;

/** Under the cups in the Meadow place (W1): the status alone; what the Meadow is for is its about line (D139). */
export const mothersNoteText = (w: WellMothers): string => `Awake plants drink ${w.upkeepAll} 💧/hr in all.`;

/** The Well's More info: what each awake plant drinks. */
export const upkeepEachText = (w: WellMothers): string =>
  `All plants awake in the Garden drink ${w.upkeepEach} 💧/hr each. Resting plants drink nothing.`;

/** The Well's More info: how many can be awake (the Well keeps most of its Water for planting; no share math). */
export const plantingShareText = (w: WellMothers): string =>
  `The Well keeps most of its Water for planting, so up to ${w.seats} can be awake.`;

/** Who wakes next: the first plant resting for the Well, room for more awake, or none (the next to move rests). D107. */
export function nextToWakeText(w: WellMothers): string {
  if (w.nextToDrink) return `${w.nextToDrink} wakes next, when the Well has room.`;
  if (w.freeSeats === 0) return 'No room to spare: the next plant to move to the Garden rests.';
  if (w.freeSeats === 1) return 'Room for 1 more: the next plant to move to the Garden is awake.';
  return `Room for ${w.freeSeats} more: the next ${w.freeSeats} to move to the Garden are awake.`;
}
