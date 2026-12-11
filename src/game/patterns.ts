// Patterns (the Looks slice, D182 items 2 and 5): a dial the player steers by pairing. A child takes one parent's
// pattern together with that pattern's colour, 50/50; two parents with the same pattern make the next one along the
// ring, in the paint-mix of their pattern colours, except that plain × plain stays plain, always (D209: patterns enter
// the world only at the spots moment, sport.ts). Nothing is hidden: everything a child can get is on a parent. Pure
// rules: the `rng` comes in as an argument.

import { PATTERN_RING, type PatternId } from './content';
import { blendColour, type PlantColour, type Rng } from './colour';

/** A pattern and its colour (as bred; the art draws it at 3:1 against the body, see patternInk). Plain has no colour. */
export interface Pattern {
  kind: PatternId;
  colour?: PlantColour;
}

/** What a parent passes on: their body colour and their pattern. */
export interface Looks {
  colour: PlantColour;
  pattern: Pattern;
}

/** The pattern after `kind` on the ring (the last steps back to plain). */
export const nextPattern = (kind: PatternId): PatternId => PATTERN_RING[(PATTERN_RING.indexOf(kind) + 1) % PATTERN_RING.length];

/** A parent's pattern colour for mixing: its pattern's (or its body colour, for one stored without). */
const mixingColour = (parent: Looks): PlantColour => parent.pattern.colour ?? parent.colour;

/** The new pattern two parents sharing one make: the next along, in their pattern colours mixed (none for plain). */
function stepPattern(a: Looks, b: Looks, rng: Rng): Pattern {
  const kind = nextPattern(a.pattern.kind);
  return kind === 'plain' ? { kind } : { kind, colour: blendColour(mixingColour(a), mixingColour(b), rng) };
}

/** A child's pattern: both plain → plain (D209); the same pattern on both → the next along; else one parent's, 50/50. */
export function inheritPattern(a: Looks, b: Looks, rng: Rng): Pattern {
  if (a.pattern.kind === 'plain' && b.pattern.kind === 'plain') return { kind: 'plain' };
  if (a.pattern.kind === b.pattern.kind) return stepPattern(a, b, rng);
  return rng() < 0.5 ? a.pattern : b.pattern;
}
