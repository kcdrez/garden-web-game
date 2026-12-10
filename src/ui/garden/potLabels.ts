// Words for pot corners, pots being made and pots waiting (D52, spec "pot builds"), and a pot's details
// (D48, spec batch §2). Pure: numbers in, words out.

import { PLANTS, type PlantId } from '../../game/content';
import { formatDuration, herbText } from '../format';
import { spokenDuration } from './recipe';

/** A ＋ corner read out (no hover tips, D151 item 6): while a pot waits a tap sets it down; else it makes one, at this price. */
export const SET_DOWN_LABEL = 'Set down a pot here';
export const makePotLabel = (cost: number): string => `Make an herb pot here, ${cost} Coins, uses the builder`;

/** The ＋ corner's build button (D147 item 8, KC's words). */
export const MAKE_HERB_POT = 'Make herb pot';

/** The placing mode's bar (D151 item 6): what to do, and how to leave. */
export const PLACING_TEXT = '🪴 Place a pot · Tap a ＋';
export const PLACE_A_POT = '🪴 Place a pot';
/** The herb need line's link to the placing mode, after `Need an empty 🪴 pot · ` (the 🪴 is said once). */
export const PLACE_ONE = 'Place one';

/** A ＋ corner's build details head (#94): the thing, not the verb; the builder's row says the same (D60). */
export const HERB_POT = { face: '🪴', title: 'Herb pot', sub: 'Helps the plots around it' };

/** The "pots waiting" chip: `1 🪴 pot waiting · Place` (never "pot" without 🪴, D147 item 8; a tap places it, D151 item 6). */
export function loosePotWords(n: number): { text: string; label: string } {
  const pots = `pot${n === 1 ? '' : 's'} waiting`;
  return { text: `${n} 🪴 ${pots} · Place`, label: `${n} ${pots} by the bed. Place ${n === 1 ? 'it' : 'one'}` };
}

/** Pick up's subline: `Waits by the bed`, or `Digs up the basil first` with an herb in the pot. */
export const pickUpSub = (herb: PlantId | null): string =>
  herb ? `Digs up the ${PLANTS[herb].name.toLowerCase()} first` : 'Waits by the bed';

// A pot's details (D48, #101, spec batch §2).

/** An empty pot's details title, and its hover tip (desktop). */
export const EMPTY_POT_TITLE = 'Empty pot';

/** An empty pot's subline: what the next tap does, `Next tap plants 🌿 basil`. */
export const nextTapPlants = (herb: PlantId): string => `Next tap plants ${PLANTS[herb].emoji} ${PLANTS[herb].name.toLowerCase()}`;

/** A growing herb's subline, and its box's row label. */
export const GROWING_POT_SUB = 'Helps once grown';
export const HELPS_IN = 'Helps in:';

/** A full herb's subline: `Helping 4 plots`, `Helping 1 plot`. */
export const potHelpSub = (helping: number): string => `Helping ${helping} plot${helping === 1 ? '' : 's'}`;

/** A full herb's take is a snip (D150: Pick → Snip for herbs, so it never reads as `🪴 Pick up pot`): its box's title. */
export const SNIP = 'Snip';

/**
 * The snip's note: snipping replants it, so its help stops for the regrow time (the brief's (e) words with Snip, D150).
 * Artist's final words (2026-12-10): the brief's (e) sentence with Snip, unchanged.
 */
export const snipNote = (ms: number): string => `Snip it and its help stops for ${formatDuration(ms)} while it regrows.`;

/** What an herb does, in one line on its popover (D147 item 6): `🌿 Nearby plots grow 1.5× faster` (the seed card's words). */
export const herbHelpLine = (herb: PlantId): string => {
  const text = herbText(PLANTS[herb]);
  return `${PLANTS[herb].emoji} ${text[0].toUpperCase()}${text.slice(1)}`;
};

/** A pot read out: `Empty pot`, `Empty pot, plant basil` (an herb picked: the tap plants it). */
export const emptyPotLabel = (picked: PlantId | null): string =>
  picked ? `${EMPTY_POT_TITLE}, plant ${PLANTS[picked].name.toLowerCase()}` : EMPTY_POT_TITLE;

/** A growing pot read out: `Basil pot, growing, helps in 39 minutes`. */
export const growingPotLabel = (herb: PlantId, msToFull: number): string =>
  `${PLANTS[herb].name} pot, growing, helps in ${spokenDuration(msToFull)}`;

/** A full pot read out: `Basil pot, fully grown, helping 4 plots`. */
export const fullPotLabel = (herb: PlantId, helping: number): string =>
  `${PLANTS[herb].name} pot, fully grown, ${potHelpSub(helping).toLowerCase()}`;
