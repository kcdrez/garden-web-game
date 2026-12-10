// Links in plain text (#51, D40): a name with a place behind it. Pure: targets in, words out.

import { PLACE_NAMES } from '../panels/places';
import type { Place } from '../uiState';

/** Where a link goes: a place on the rail. */
export type LinkTarget = { to: 'place'; place: Place };

/** A sentence with at most one link in it (D40: first mention only): the words around it and where it goes. */
export type LinkedText = { before: string; link?: LinkTarget; after?: string };

/** A link's visible words (`🪣 Well`) and what a screen reader hears (`Go to Well`). */
export function linkWords(target: LinkTarget): { text: string; label: string } {
  const { name, emoji } = PLACE_NAMES[target.place];
  return { text: `${emoji} ${name}`, label: `Go to ${name}` };
}

/** A sentence with a place link: `withPlaceLink('the ', 'well', ' is short')`. */
export const withPlaceLink = (before: string, place: Place, after = ''): LinkedText => ({ before, link: { to: 'place', place }, after });

/** The sentence as plain words, link included (`… at the 🪣 Well`): for keys and tests. */
export const plainText = ({ before, link, after = '' }: LinkedText): string => `${before}${link ? linkWords(link).text : ''}${after}`;
