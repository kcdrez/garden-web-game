// Words for pot corners, pots being made and pots waiting (D52, spec "pot builds"). Pure: numbers in, words out.

import { PLANTS, type PlantId } from '../../game/content';
import { formatDuration } from '../format';

/** What a ＋ corner says: the visible hover tip (desktop) and the screen-reader label. */
export type SpotWords = { tip: string; label: string };

/** A ＋ corner with every plot beside it locked (KC #38). */
export const NO_PLOT_SPOT: SpotWords = { tip: 'No open plot beside it', label: 'No open plot beside it' };

/** A ＋ corner while a pot waits: one tap sets it down. */
export const SET_DOWN_SPOT: SpotWords = { tip: 'Set down a pot', label: 'Set down a pot here' };

/** A ＋ corner with no pot waiting: it opens Make a pot here, at this price. */
export const makePotSpot = (cost: number): SpotWords => ({
  tip: `Make a pot here · −${cost} 🪙`,
  label: `Make a pot here, ${cost} coins, uses the builder`,
});

/** A pot being made, on hover (desktop): `Making a pot · 4m left`. */
export const potMakingTip = (remainingMs: number): string => `Making a pot · ${formatDuration(remainingMs)} left`;

/** The "pots waiting" chip: `1 pot waiting` and what a screen reader hears. */
export function loosePotWords(n: number): { text: string; label: string } {
  const text = `${n} pot${n === 1 ? '' : 's'} waiting`;
  return { text, label: `${text} by the bed. Set ${n === 1 ? 'it' : 'one'} on an empty corner.` };
}

/** Pick up's subline: `waits by the bed`, or `digs up the basil first` with an herb in the pot. */
export const pickUpSub = (herb: PlantId | null): string =>
  herb ? `digs up the ${PLANTS[herb].name.toLowerCase()} first` : 'waits by the bed';
