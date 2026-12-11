// Words for the pod (D221–D223): what a pairing's four seeds will be, said in the picker before the bee flies, and the
// pod's open card. Pure: copies in, words out. [PLACEHOLDER: words; the drawn 2×2 grid waits for the UI/UX pass, D215]

import { PATTERN_RING } from '../../game/content';
import { isHybrid, seedlingKind } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import { carriedCopy, podPreview, shownKind, type PatternCopies, type PodPreview } from '../../game/patterns';
import { copiesWords } from '../friends/lookLabels';

/** The "something new" seed before it's made: honest that it isn't the parents' pattern, without saying what (B2-1). */
export const SOMETHING_NEW = 'something new';

/** On the pod's open card: the pick, and the light line for the rest (D223 item 3). */
export const PICK_ONE = 'Tap the one to raise. The others drift off on the wind.';

/** A seed that looks like a friend you have (D231): `Looks like Thimble`. [PLACEHOLDER: words] */
export const looksLikeText = (name: string): string => `Looks like ${name}`;

/** The picker's pod line with whom all four would look like (D231): `Plain, looks like Thimble`. [PLACEHOLDER: words] */
export const podLineWithLookalike = (line: string, name: string | null): string =>
  (name ? `${line}, looks like ${name}` : line);

/** A word as it starts a line. */
const capital = (words: string): string => words[0].toUpperCase() + words.slice(1);

/** One seed of a pod in words, as it starts a line: `Spotted`, `Carries spots`, `Plain`, or `Something new`. */
const cellWords = (cell: PodPreview): string => capital(cell === 'new' ? SOMETHING_NEW : copiesWords(cell));

/** A seed in words as it starts a line, for its button on the pod card: `Spotted`, `Carries spots`. */
export const seedWords = (copies: PatternCopies): string => capital(copiesWords(copies));

/** How far along a cell is, for the line's order: something new, then the newest shown, a carrier before a non-carrier. */
const rank = (cell: PodPreview): number =>
  (cell === 'new' ? Infinity : PATTERN_RING.indexOf(shownKind(cell)) * 2 + (carriedCopy(cell) ? 1 : 0));

/**
 * A pod's four seeds in words, newest first: `Spotted · Carries spots · Carries spots · Plain` (each part a capital,
 * D154 d1); one word when all four are alike (it opens straight to that seed): `Plain`, `Carries spots`.
 */
export function podLineText(cells: PodPreview[]): string {
  const words = [...cells].sort((a, b) => rank(b) - rank(a)).map(cellWords);
  return new Set(words).size === 1 ? words[0] : words.join(' · ');
}

/** What a pair's pod will hold, in words, or null when it holds no patterns (a hybrid, the normal game's plants). */
export function pairOutcomeText(a: Mother, b: Mother): string | null {
  if (!a.copies || !b.copies || isHybrid(seedlingKind(a.plant, b.plant))) return null;
  return podLineText(podPreview(a.copies, b.copies));
}
