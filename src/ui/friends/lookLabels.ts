// The Looks slice's words (Arthur's spec §2; D180–D182): a plant's look in words, so nobody has to read colour, and the
// lineage line. Pure: looks and names in, words out. `[PLACEHOLDER: names last; the lineage wording is Desmond's]`

import type { PlantColour } from '../../game/colour';
import { colourName } from '../../game/colourNames';
import { PLANTS, type PatternId, type PlantId } from '../../game/content';
import { carriedCopy, shownKind, type Pattern, type PatternCopies } from '../../game/patterns';

/** A pattern in words, its colour lower case: `butter spots`, `dipped in butter`; plain says nothing. */
export function patternWords(pattern: Pattern): string | null {
  if (pattern.kind === 'plain' || !pattern.colour) return null;
  const c = colourName(pattern.colour).toLowerCase();
  return pattern.kind === 'dipped' ? `dipped in ${c}` : `${c} ${pattern.kind}`;
}

/** A look in words: `Plum pumpkin, butter spots`, `Poppy pumpkin`, `Mint hybrid`. */
export function lookWords(plant: PlantId, colour: PlantColour, pattern?: Pattern): string {
  const body = `${colourName(colour)} ${PLANTS[plant].name.toLowerCase()}`;
  const marks = pattern ? patternWords(pattern) : null;
  return marks ? `${body}, ${marks}` : body;
}

/** A seed or friend wearing each pattern, in a word. [PLACEHOLDER: words, D221] */
const WEARS: Record<PatternId, string> = {
  plain: 'plain', spots: 'spotted', stripes: 'striped', rings: 'ringed', patches: 'patched', dipped: 'dipped',
};

/**
 * Two copies in words, lower case (D222): what shows, then what's carried. `spotted`, `plain`, `carries spots` (a plain
 * carrier), `striped, carries spots`. [PLACEHOLDER: words]
 */
export function copiesWords(copies: PatternCopies): string {
  const shown = shownKind(copies);
  const carried = carriedCopy(copies);
  if (!carried) return WEARS[shown];
  return shown === 'plain' ? `carries ${carried.kind}` : `${WEARS[shown]}, carries ${carried.kind}`;
}

/**
 * A friend's card when their copies differ (D222): `Shows plain · Carries plum spots`; null when both copies are one
 * kind (the look line says it all). [PLACEHOLDER: words]
 */
export function carriesText(copies: PatternCopies): string | null {
  const carried = carriedCopy(copies);
  if (!carried) return null;
  return `Shows ${shownKind(copies)} · Carries ${patternWords(carried) ?? carried.kind}`;
}

/** The lineage's first line: `Child of Bramble and Moss`, or `Child of Bramble` for an elder's own seed (PM call 8). */
export const childOfText = (a: string, b: string): string => `Child of ${a === b ? a : `${a} and ${b}`}`;

/** The generations' word: 2 grandchild, 3 great-grandchild, 4 great-great-grandchild. */
const descendant = (generations: number): string => `${'great-'.repeat(Math.max(0, generations - 2))}grandchild`;

/** The lineage's second line: `Moss's great-grandchild`; none for a child (the first line says it). */
export const ancestorText = (name: string, generations: number): string | null =>
  generations < 2 ? null : `${name}'s ${descendant(generations)}`;
