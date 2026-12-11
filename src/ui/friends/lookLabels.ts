// The Looks slice's words (Arthur's spec §2; D180–D182): a plant's look in words, so nobody has to read colour, and the
// lineage line. Pure: looks and names in, words out. `[PLACEHOLDER: names last; the lineage wording is Desire's]`

import type { PlantColour } from '../../game/colour';
import { colourName } from '../../game/colourNames';
import { PLANTS, type PlantId } from '../../game/content';
import type { Pattern } from '../../game/patterns';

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

/** The lineage's first line: `Child of Bramble and Moss`, or `Child of Bramble` for an elder's own seed (PM call 8). */
export const childOfText = (a: string, b: string): string => `Child of ${a === b ? a : `${a} and ${b}`}`;

/** The generations' word: 2 grandchild, 3 great-grandchild, 4 great-great-grandchild. */
const descendant = (generations: number): string => `${'great-'.repeat(Math.max(0, generations - 2))}grandchild`;

/** The lineage's second line: `Moss's great-grandchild`; none for a child (the first line says it). */
export const ancestorText = (name: string, generations: number): string | null =>
  generations < 2 ? null : `${name}'s ${descendant(generations)}`;
