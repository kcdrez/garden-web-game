// The spots moment (T2, D207; PM calls 2–3; Meadow builds only): the seed from the player's 4th pairing opens spotted,
// whoever its parents are, in a colour from outside the garden. It can't be missed: the trigger is "this pairing or
// later, while nothing in your family has a pattern", so if that seed never reaches your family the next one carries the
// spots. Plain × plain stays plain otherwise (D209), so patterns enter the world only here. Pure: state in, seedling out.

import type { PlantColour } from './colour';
import { COLOUR_NAMES } from './content';
import { familyMembers } from './family';
import type { Seedling } from './hatch';
import type { GameState } from './state';

/** How far apart two hues are on the wheel, the short way round (0–180°). */
const hueGap = (a: number, b: number): number => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};

/** How near a hue comes to the nearest of `bodies` (180° with none). */
const nearestGap = (hue: number, bodies: PlantColour[]): number => Math.min(180, ...bodies.map((b) => hueGap(hue, b.hue)));

/**
 * The outside colour: of the 16 named colours, the one whose hue is farthest from every body colour given (a tie goes to
 * the one listed first), as its reference colour. [PLACEHOLDER: PM call 3; the art draws it at 3:1 on the body]
 */
export function outsideColour(bodies: PlantColour[]): PlantColour {
  const best = COLOUR_NAMES.reduce((a, b) => (nearestGap(b.hue, bodies) > nearestGap(a.hue, bodies) ? b : a));
  return { ...best.ref };
}

/** Does anything in your family wear a pattern yet? */
export const familyHasPattern = (s: GameState): boolean => familyMembers(s).some((m) => !!m.pattern && m.pattern.kind !== 'plain');

/** Every body colour in the family and the Meadow's elders, and the seedling's own. */
function bodiesAround(s: GameState, seedling: Seedling): PlantColour[] {
  const elders = (s.mothers ?? []).filter((m) => m.elder);
  return [...familyMembers(s), ...elders, seedling].flatMap((m) => (m.colour ? [m.colour] : []));
}

/**
 * The seedling of pairing number `pairing` (counting from 1), spotted in the outside colour when that's `spotsAt` or
 * later and nothing in the family has a pattern yet; else as rolled. A kind that takes no pattern (no `pattern`) stays.
 */
export function withSport(s: GameState, seedling: Seedling, pairing: number, spotsAt: number): Seedling {
  if (pairing < spotsAt || !seedling.pattern || familyHasPattern(s)) return seedling;
  return { ...seedling, pattern: { kind: 'spots', colour: outsideColour(bodiesAround(s, seedling)) }, sport: true };
}
