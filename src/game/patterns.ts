// Patterns (the Looks slice, D182 items 2 and 5; two copies, D221–D223): every plant holds two copies of the pattern
// trait, one from each parent, and wears one. Plain hides patterns (D1); between two patterns, the newer on the ring shows
// (`[PLACEHOLDER: order]`). A pairing's square is its four cells, one copy from each parent (the pod, pod.ts). Real
// Mendel never makes a new pattern, so one rule sits on top: a square whose four cells would all wear the same pattern
// (not plain) has one cell that's the next pattern on the ring instead, in the parents' pattern colours mixed; the last on
// the ring stops (D223). Plain × plain never makes a pattern (D209 at copy level). Pure rules: the `rng` comes in.

import { PATTERN_RING, type PatternId } from './content';
import { blendColour, type PlantColour, type Rng } from './colour';

/** A pattern and its colour (as bred; the art draws it at 3:1 against the body, see patternInk). Plain has no colour. */
export interface Pattern {
  kind: PatternId;
  colour?: PlantColour;
}

/** A plant's two copies of the pattern trait, one from each parent. */
export type PatternCopies = [Pattern, Pattern];

/** A plant's pattern trait: what it wears, and the two copies it passes on. */
export interface PatternLooks {
  pattern: Pattern;
  copies: PatternCopies;
}

/** What a parent passes on: their body colour, what they wear and their two copies. */
export type Looks = PatternLooks & { colour: PlantColour };

/** The pattern after `kind` on the ring; the last stays itself (D223: something new is never plain). */
export function nextPattern(kind: PatternId): PatternId {
  const i = PATTERN_RING.indexOf(kind);
  return PATTERN_RING[Math.min(i + 1, PATTERN_RING.length - 1)];
}

/** How strongly a copy shows: plain hides every pattern (D1); else the newer on the ring shows over the older. */
const strength = (kind: PatternId): number => (kind === 'plain' ? PATTERN_RING.length : PATTERN_RING.indexOf(kind));

/** The kind two copies wear. */
export const shownKind = ([a, b]: PatternCopies): PatternId => (strength(a.kind) >= strength(b.kind) ? a.kind : b.kind);

const sameColour = (a?: PlantColour, b?: PlantColour): boolean =>
  a?.hue === b?.hue && a?.saturation === b?.saturation && a?.brightness === b?.brightness;

/** What two copies wear: the shown kind in its copy's colour; two copies of it in different colours mix (as built). */
export function wornPattern(copies: PatternCopies, rng: Rng): Pattern {
  const kind = shownKind(copies);
  const [a, b] = copies.filter((c) => c.kind === kind);
  if (kind === 'plain') return { kind };
  if (!b || sameColour(a.colour, b.colour)) return a;
  return { kind, colour: blendColour(a.colour!, b.colour!, rng) };
}

/** Two copies of one pattern: the elders and G1's seeds (two plain), the stowaway (two spots), old saves. */
export const twoCopiesOf = (pattern: Pattern): PatternCopies => [pattern, pattern];

/** The square's four cells, one copy from each parent: a₁b₁, a₁b₂, a₂b₁, a₂b₂. */
export const squareCells = (a: PatternCopies, b: PatternCopies): PatternCopies[] =>
  a.flatMap((x) => b.map((y): PatternCopies => [x, y]));

/** A parent's pattern colour for mixing: what they wear's (or their body colour, for plain). */
const mixingColour = (parent: Looks): PlantColour => parent.pattern.colour ?? parent.colour;

/** The new pattern two parents make (two copies of the next along), in their pattern colours mixed. */
function newPatternCell(kind: PatternId, a: Looks, b: Looks, rng: Rng): PatternCopies {
  return twoCopiesOf({ kind, colour: blendColour(mixingColour(a), mixingColour(b), rng) });
}

/** The pattern a square steps from: the one all four cells would wear (not plain, not the ring's last), or null. */
export function stepsFrom(a: PatternCopies, b: PatternCopies): PatternId | null {
  const kinds = new Set(squareCells(a, b).map(shownKind));
  const [kind] = kinds;
  return kinds.size > 1 || kind === 'plain' || nextPattern(kind) === kind ? null : kind;
}

/** A pod's cell before the bee flies: its two copies, or `new` for the "something new" seed (its colour not mixed yet). */
export type PodPreview = PatternCopies | 'new';

/**
 * What a pairing's pod will hold, shown before the bee flies (D221): the square's cells, the last one `new` when all four
 * would wear the same pattern. Plain × plain never steps (D209). Pure: no rolls.
 */
export function podPreview(a: PatternCopies, b: PatternCopies): PodPreview[] {
  const cells = squareCells(a, b);
  return stepsFrom(a, b) ? [...cells.slice(0, 3), 'new'] : cells;
}

/** The square's cells after the "something new" rule, the new one rolled in the parents' pattern colours mixed. */
export function podCells(a: Looks, b: Looks, rng: Rng): PatternCopies[] {
  const from = stepsFrom(a.copies, b.copies);
  return podPreview(a.copies, b.copies).map((cell) => (cell === 'new' ? newPatternCell(nextPattern(from!), a, b, rng) : cell));
}

/** Two copies as one key, in either order (a₁b₂ and a₂b₁ are the same seed). */
export const copiesKey = (copies: PatternCopies): string => copies.map((c) => JSON.stringify(c)).sort().join('|');

/** The four pattern looks a pairing's pod holds, each worn as its copies show; the same copies wear the same look. */
export function podLooks(a: Looks, b: Looks, rng: Rng): PatternLooks[] {
  const worn = new Map<string, Pattern>();
  return podCells(a, b, rng).map((copies) => {
    const key = copiesKey(copies);
    if (!worn.has(key)) worn.set(key, wornPattern(copies, rng));
    return { pattern: worn.get(key)!, copies };
  });
}

/** A plant's pattern trait as stored, for copying onto what it becomes (none for a plant without one). */
export const patternTrait = ({ pattern, copies }: Partial<PatternLooks>): Partial<PatternLooks> =>
  ({ ...(pattern ? { pattern } : {}), ...(copies ? { copies } : {}) });

/** Does this plant wear or carry a pattern (any copy not plain)? */
export const hasPatternCopy = ({ pattern, copies }: Partial<PatternLooks>): boolean =>
  [pattern, ...(copies ?? [])].some((p) => !!p && p.kind !== 'plain');

/** The copy a plant carries but doesn't show ("carries Y", D222), or null when both copies are the same kind. */
export function carriedCopy(copies: PatternCopies): Pattern | null {
  const shown = shownKind(copies);
  return copies.find((c) => c.kind !== shown) ?? null;
}
