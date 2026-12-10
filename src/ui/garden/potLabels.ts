// Words for pot corners, pots being made and pots waiting (D52, spec "pot builds"), and a pot's details
// (D48, spec batch §2). Pure: numbers in, words out.

import { PLANTS, type PlantId } from '../../game/content';
import { formatDuration } from '../format';
import { digUpSubline } from './labels';
import { spokenDuration } from './recipe';

/** What a ＋ corner says: the visible hover tip (desktop) and the screen-reader label. */
export type SpotWords = { tip: string; label: string };

/** A ＋ corner with every plot beside it locked (KC #38). */
export const NO_PLOT_SPOT: SpotWords = { tip: 'No open plot beside it', label: 'No open plot beside it' };

/** A ＋ corner while a pot waits: one tap sets it down. */
export const SET_DOWN_SPOT: SpotWords = { tip: 'Set down a pot', label: 'Set down a pot here' };

/** A ＋ corner with no pot waiting: it opens Make a pot here, at this price. */
export const makePotSpot = (cost: number): SpotWords => ({
  tip: `Make a pot here · −${cost} 🪙`,
  label: `Make a pot here, ${cost} Coins, uses the builder`,
});

/** A ＋ corner's build details head (#94): the thing, not the verb; the builder's row says the same (D60). */
export const HERB_POT = { face: '🪴', title: 'Herb pot', sub: 'Helps the plots around it' };

/** A pot being made, on hover (desktop): `Making a pot · 4m left`. */
export const potMakingTip = (remainingMs: number): string => `Making a pot · ${formatDuration(remainingMs)} left`;

/** The "pots waiting" chip: `1 pot waiting` and what a screen reader hears. */
export function loosePotWords(n: number): { text: string; label: string } {
  const text = `${n} pot${n === 1 ? '' : 's'} waiting`;
  return { text, label: `${text} by the bed. Set ${n === 1 ? 'it' : 'one'} on an empty corner.` };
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
export const HELPS_IN = 'Helps in';

/** A full herb's subline: `Helping 4 plots`, `Helping 1 plot`. */
export const potHelpSub = (helping: number): string => `Helping ${helping} plot${helping === 1 ? '' : 's'}`;

/** A full herb's note: picking replants it, so its help stops for the regrow time. */
export const pickPausesHelp = (ms: number): string => `Picking it pauses its help for ${formatDuration(ms)}.`;

/** Dig up's subline on a pot that has given something: nothing comes back. */
export const DIG_UP_POT_NOTHING_BACK = 'Frees the pot · nothing comes back';

/** A pot's Dig up subline: the seed comes back (as on a plot), or nothing does. */
export const potDigUpSub = (seedBack: boolean): string => (seedBack ? digUpSubline(true) : DIG_UP_POT_NOTHING_BACK);

/** A pot read out: `Empty pot`, `Empty pot, plant basil` (an herb picked: the tap plants it). */
export const emptyPotLabel = (picked: PlantId | null): string =>
  picked ? `${EMPTY_POT_TITLE}, plant ${PLANTS[picked].name.toLowerCase()}` : EMPTY_POT_TITLE;

/** A growing pot read out: `Basil pot, growing, helps in 39 minutes`. */
export const growingPotLabel = (herb: PlantId, msToFull: number): string =>
  `${PLANTS[herb].name} pot, growing, helps in ${spokenDuration(msToFull)}`;

/** A full pot read out: `Basil pot, fully grown, helping 4 plots`. */
export const fullPotLabel = (herb: PlantId, helping: number): string =>
  `${PLANTS[herb].name} pot, fully grown, ${potHelpSub(helping).toLowerCase()}`;
