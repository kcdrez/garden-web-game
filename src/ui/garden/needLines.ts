// The seed card's need lines (D36, style guide §4 "Seed card", "Short"): one per thing a seed is
// short of, with how to get it. Pure: shortfalls in, words out.

import type { PlantShortfall } from '../../game/plots';
import { withPlaceLink, type LinkedText } from '../common/links';
import { formatDuration } from '../format';

/** When more water comes: `next +5 in 1m`, or `the well is filling` if no batch is due. */
const nextBatch = (nextInMs: number | null, batch: number): string =>
  nextInMs === null ? 'the well is filling' : `next +${batch} in ${formatDuration(nextInMs)}`;

/** `3 more coins`, `1 more coin` (screen-reader words). */
export const moreCoins = (n: number): string => `${n} more coin${n === 1 ? '' : 's'}`;

/**
 * The visible line: `Need 3 more 🪙 · sell a harvest`, `Need 2 more 💧 · next +5 in 1m`, or the well
 * too small with a link to it (#51). `batch`: water per batch.
 */
export function needLine(short: PlantShortfall, batch: number): LinkedText {
  switch (short.kind) {
    case 'coins':
      return { before: `Need ${short.missing} more 🪙 · sell a harvest` };
    case 'water':
      return { before: `Need ${short.missing} more 💧 · ${nextBatch(short.nextInMs, batch)}` };
    case 'well':
      return withPlaceLink(`Well holds ${short.capacity} · make it bigger at the `, 'well');
  }
}

/**
 * An herb with no empty pot on the bed (D49): `Need an empty 🪴 pot · set yours on a ＋` while one
 * waits by the bed, else `… make one on a ＋`. Not a link: a ＋ isn't a place.
 */
export const potNeedLine = (waiting: boolean): LinkedText =>
  ({ before: `Need an empty 🪴 pot · ${waiting ? 'set yours' : 'make one'} on a ＋` });

/** The pot need line's screen-reader sentence. */
export const potNeedWords = (waiting: boolean): string =>
  `Short: need an empty pot; ${waiting ? 'set the waiting one' : 'the builder can make one'} on an empty corner.`;

/** The screen-reader sentence it adds; no ticking time, so the card never re-announces. */
export function needWords(short: PlantShortfall): string {
  switch (short.kind) {
    case 'coins':
      return `Short: need ${moreCoins(short.missing)}; sell a harvest.`;
    case 'water':
      return `Short: need ${short.missing} more water; the well is filling.`;
    case 'well':
      return `Short: your well holds ${short.capacity}; make it bigger at the Well.`;
  }
}
