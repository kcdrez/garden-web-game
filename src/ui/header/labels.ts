// Words for the currencies in the top bar (R2 #5). [PLACEHOLDER: explanations kept from the old
// tooltips until the UI designer's copy pass]

import type { Currency } from '../../game/content';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import type { CalloutInfo } from '../callout/useCallout';
import { wellShortcut } from '../actions/nudges';
import { PLACE_NAMES } from '../panels/placeNames';
import type { Place } from '../uiState';

/** Everything in the top bar: water and the three currencies. */
export type Resource = 'water' | Currency;

export const RESOURCE_EMOJI: Record<Resource, string> = { water: '💧', ...CURRENCY_EMOJI };

/** A currency's name: the small word under its number (desktop) and its callout's title. */
export const CURRENCY_WORD: Record<Currency, string> = { coins: 'Coins', honey: 'Honey', notes: 'Notes' };

const CURRENCY_HELP: Record<Currency, string> = {
  coins: 'For seeds, plots and upgrades.',
  honey: 'Bees make it from flowers. Spend it in the Almanac.',
  notes: 'You get them from harvests. Spend them in the Almanac.',
};

/**
 * Where a currency's callout shortcut goes, always shown, a locked place too (D141, amends D109): where you get more.
 * Honey → Hive, Notes → Almanac, Coins → Seeds (planting makes coins; on phones it lands on the Garden tab).
 */
export const CURRENCY_PLACE: Record<Currency, Place> = { coins: 'seeds', honey: 'bees', notes: 'research' };

/** Tapping a currency: `🍯 Honey · 14`, what it's for, and its shortcut (`Seeds ›`, `Hive ›`, `Almanac ›`). */
export function currencyCallout(c: Currency, amount: number, go: () => void): CalloutInfo {
  const info = { title: `${CURRENCY_EMOJI[c]} ${CURRENCY_WORD[c]} · ${amount}`, sub: CURRENCY_HELP[c] };
  return { ...info, go: { label: `${PLACE_NAMES[CURRENCY_PLACE[c]].name} ›`, onGo: go } };
}

/** Water's word line: the next batch (`+5 in 14m`), or `Full`. */
export const nextBatchText = (nextInMs: number | null, amount: number): string =>
  nextInMs === null ? 'Full' : `+${amount} in ${formatDuration(nextInMs)}`;

/** Tapping the water: `💧 Water · 78 / 160`, when the next batch comes, and `Well ›` (where you make it bigger, #51). */
export function waterCallout(amount: number, capacity: number, nextInMs: number | null, batch: number, goWell: () => void): CalloutInfo {
  const next = nextInMs === null ? 'The Well is full.' : `${batch} more come in ${formatDuration(nextInMs)}.`;
  return { title: `💧 Water · ${amount} / ${capacity}`, sub: `For planting and watering. ${next}`, go: wellShortcut(goWell) };
}
