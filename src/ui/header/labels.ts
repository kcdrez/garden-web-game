// Words for the currencies in the top bar (R2 #5). [PLACEHOLDER: explanations kept from the old
// tooltips until the UI designer's copy pass]

import type { Currency } from '../../game/content';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import type { CalloutInfo } from '../callout/useCallout';
import { wellShortcut } from '../actions/nudges';

/** Everything in the top bar: water and the three currencies. */
export type Resource = 'water' | Currency;

export const RESOURCE_EMOJI: Record<Resource, string> = { water: '💧', ...CURRENCY_EMOJI };

/** The small word under a currency's number (desktop). */
export const CURRENCY_WORD: Record<Currency, string> = { coins: 'coins', honey: 'honey', notes: 'notes' };

const CURRENCY_NAME: Record<Currency, string> = { coins: 'Coins', honey: 'Honey', notes: 'Notes' };
const CURRENCY_HELP: Record<Currency, string> = {
  coins: 'For seeds, plots and upgrades.',
  honey: 'Bees make it from flowers. Spend it in the Almanac.',
  notes: 'Put a harvest in the Almanac instead of selling it. For research.',
};

/** Currencies spent in the Almanac: their callout gets its shortcut once it's open (#51). */
const SPENT_IN_ALMANAC: Currency[] = ['honey', 'notes'];

/** Tapping a currency: `🍯 Honey · 14` and what it's for; honey and notes add `Almanac ›` when `goAlmanac` is given. */
export function currencyCallout(c: Currency, amount: number, goAlmanac?: () => void): CalloutInfo {
  const info = { title: `${CURRENCY_EMOJI[c]} ${CURRENCY_NAME[c]} · ${amount}`, sub: CURRENCY_HELP[c] };
  return goAlmanac && SPENT_IN_ALMANAC.includes(c) ? { ...info, go: { label: 'Almanac ›', onGo: goAlmanac } } : info;
}

/** Water's word line: the next batch (`+5 in 14m`), or `full`. */
export const nextBatchText = (nextInMs: number | null, amount: number): string =>
  nextInMs === null ? 'full' : `+${amount} in ${formatDuration(nextInMs)}`;

/** Tapping the water: `💧 Water · 78 / 160`, when the next batch comes, and `Well ›` (where you make it bigger, #51). */
export function waterCallout(amount: number, capacity: number, nextInMs: number | null, batch: number, goWell: () => void): CalloutInfo {
  const next = nextInMs === null ? 'The Well is full.' : `+${batch} in ${formatDuration(nextInMs)}.`;
  return { title: `💧 Water · ${amount} / ${capacity}`, sub: `Each crop needs some. ${next}`, go: wellShortcut(goWell) };
}
