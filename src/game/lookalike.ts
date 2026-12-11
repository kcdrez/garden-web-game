// Repeats are marked, never refused (D231; Meadow builds): a seed whose look matches a friend you have reads
// "looks like Thimble" (never an elder, #207). A look matches on kind, colour name and shown pattern; a seed that
// carries something different isn't a repeat. Compared by colour name for now (#106 may need the exact colour later):
// only `lookKey` says what "alike" means. Pure: state in, a name out.

import type { PlantColour } from './colour';
import { midHue, wrapHue } from './colour';
import { colourName } from './colourNames';
import { yourRooted } from './family';
import type { PlantId } from './content';
import { isHybrid, seedlingKind } from './hatch';
import type { Mother } from './mothers';
import { carriedCopy, podPreview, shownKind, type Pattern, type PatternCopies } from './patterns';
import type { GameState } from './state';

/** What a look is compared on: a plant's kind, colour and pattern copies (or the pattern worn, without copies). */
export interface Look {
  plant: PlantId;
  colour?: PlantColour;
  pattern?: Pattern;
  copies?: PatternCopies;
}

/** A friend you have, by name, and their look. */
type NamedLook = Look & { name: string };

/** The one place "looks alike" is defined: kind, colour name, the pattern shown and the one carried. */
export function lookKey({ plant, colour, pattern, copies }: Look): string {
  const shown = copies ? shownKind(copies) : (pattern?.kind ?? 'plain');
  const carried = copies ? (carriedCopy(copies)?.kind ?? '') : '';
  return [plant, colour ? colourName(colour) : '', shown, carried].join('|');
}

/**
 * Your friends with a look: your own in the Meadow (never the elders, #207: a seed isn't a repeat of the gardener's
 * old things), and those named in the row, still growing.
 */
function friendLooks(s: GameState): NamedLook[] {
  const rooted: NamedLook[] = yourRooted(s).map((i) => s.mothers![i]);
  const growing = s.nursery.flatMap(({ clearing }) =>
    (clearing?.stage === 'planted' && clearing.friend ? [{ ...clearing.seedling, name: clearing.friend.name }] : []));
  return [...rooted, ...growing];
}

/** The first friend you have who looks like `look` (D231), or null. */
export function lookalikeOf(s: GameState, look: Look): string | null {
  const key = lookKey(look);
  return friendLooks(s).find((f) => lookKey(f) === key)?.name ?? null;
}

/** A pair's blend before any wiggle (the hues' midpoint; opposite hues take one side), enough to name its colour. */
const midColour = (a: PlantColour, b: PlantColour): PlantColour =>
  ({ hue: wrapHue(midHue(a.hue, b.hue, () => 0)), saturation: a.saturation, brightness: a.brightness });

/** Before the bee flies: whom a pair's pod looks like when all four of its seeds would match one friend (D231), or null. */
export function pairLookalike(s: GameState, a: Mother, b: Mother): string | null {
  const plant = seedlingKind(a.plant, b.plant);
  if (!a.copies || !b.copies || !a.colour || !b.colour || isHybrid(plant)) return null;
  const colour = midColour(a.colour, b.colour);
  const names = podPreview(a.copies, b.copies).map((cell) => (cell === 'new' ? null : lookalikeOf(s, { plant, colour, copies: cell })));
  return names[0] && names.every((n) => n === names[0]) ? names[0] : null;
}
