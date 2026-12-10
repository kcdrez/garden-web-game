// The seed card's need lines (D36, style guide §4 "Seed card", "Short"): one per thing a seed is
// short of, with how to get it. Pure: shortfalls in, words out.

import type { PlantShortfall } from '../../game/plots';
import { withPlaceLink, type LinkedText } from '../common/links';
import { formatDuration } from '../format';

/** When more water comes: `next +5 in 1m`, or `the Well is filling` if no batch is due. */
const nextBatch = (nextInMs: number | null, batch: number): string =>
  nextInMs === null ? 'The Well is filling' : `Next +${batch} in ${formatDuration(nextInMs)}`;

/** `Coin` or `Coins` for `n` of them (a name, D106 R1). */
const coinWord = (n: number): string => (n === 1 ? 'Coin' : 'Coins');

/** `12 Coins`, `1 Coin` (screen-reader words). */
export const coinCount = (n: number): string => `${n} ${coinWord(n)}`;

/** `3 more Coins`, `1 more Coin` (screen-reader words). */
export const moreCoins = (n: number): string => `${n} more ${coinWord(n)}`;

/**
 * The visible line: `Need 3 more 🪙`, `Need 2 more 💧 · next +5 in 1m`, or the well
 * too small with a link to it (#51). `batch`: water per batch.
 */
export function needLine(short: PlantShortfall, batch: number): LinkedText {
  switch (short.kind) {
    case 'coins':
      return { before: `Need ${short.missing} more 🪙` };
    case 'water':
      return { before: `Need ${short.missing} more 💧 · ${nextBatch(short.nextInMs, batch)}` };
    case 'well':
      return withPlaceLink(`Well holds ${short.capacity} · Make it bigger at the `, 'well');
  }
}

/**
 * An herb with no empty pot on the bed (D49): `Need an empty 🪴 pot · Place one`; the link enters the 🪴 placing mode
 * (D147 item 6). The 🪴 is said once, in the need, so the link doesn't repeat it (artist, 2026-12-10).
 */
export const potNeedLine = (): LinkedText => ({ before: 'Need an empty 🪴 pot · ', link: { to: 'placePot' } });

/** The pot need line's screen-reader sentence. */
export const potNeedWords = (waiting: boolean): string =>
  `Short: need an empty pot; ${waiting ? 'set the waiting one' : 'the builder can make one'} on an empty corner.`;

/** The screen-reader sentence it adds; no ticking time, so the card never re-announces. */
export function needWords(short: PlantShortfall): string {
  switch (short.kind) {
    case 'coins':
      return `Short: need ${moreCoins(short.missing)}.`;
    case 'water':
      return `Short: need ${short.missing} more Water; the Well is filling.`;
    case 'well':
      return `Short: your Well holds ${short.capacity}; make it bigger at the Well.`;
  }
}
