// The pollinating bee's route over the Meadow (bee-path spec §1, D126): where it lands, measured once from the page.
// Pure: boxes in (relative to anything, as long as it's the same for all), the bee's custom properties out.

/** A box on the page, as `getBoundingClientRect` gives it. */
export type Box = { left: number; top: number; width: number; height: number };

/** A point the bee's top-left corner goes to, relative to the field. */
type Point = [x: number, y: number];

/** The custom properties the bee's keyframes read: three stops, the reduced-motion rest point, the facing per leg. */
export type BeeRoute = Record<`--${string}`, string>;

/** Lands on a parent: the art's upper right (62% across, just above its top), as the garden's resting bee sits. */
const landOn = (field: Box, art: Box, half: number): Point =>
  [art.left - field.left + art.width * 0.62 - half, art.top - field.top - half * 0.4];

/** Keeps a stop inside the field's top edge: a seed in the cradle row above it would clip the bee out of sight. */
const insideField = ([x, y]: Point): Point => [x, Math.max(0, y)];

/** Hovers just above the seed's middle (at the field's top edge when the seed is above the field). */
const hoverOver = (field: Box, seed: Box, half: number): Point =>
  insideField([seed.left - field.left + seed.width / 2 - half, seed.top - field.top - half * 1.6]);

/** Rests on the seed's shoulder (reduced motion: no flight). */
const restOn = (field: Box, seed: Box, half: number): Point =>
  insideField([seed.left - field.left + seed.width * 0.7 - half, seed.top - field.top - half * 0.3]);

/** The emoji faces left: mirrored (−1) on a leg that goes right. */
const facing = (from: Point, to: Point): number => (to[0] > from[0] ? -1 : 1);

const px = (n: number): string => `${n.toFixed(1)}px`;

/**
 * The route Pip → Moss → the seed → Pip, as the bee's custom properties: `--ax --ay` (stop 1, the first-picked parent),
 * `--bx --by` (stop 2), `--sx --sy` (the seed), `--rx --ry` (reduced motion's rest), `--f1 --f2 --f3` (facing per leg).
 * `half` is half the bee's size.
 */
export function beeRoute(field: Box, first: Box, second: Box, seed: Box, half: number): BeeRoute {
  const a = landOn(field, first, half), b = landOn(field, second, half);
  const s = hoverOver(field, seed, half), r = restOn(field, seed, half);
  return {
    '--ax': px(a[0]), '--ay': px(a[1]), '--bx': px(b[0]), '--by': px(b[1]),
    '--sx': px(s[0]), '--sy': px(s[1]), '--rx': px(r[0]), '--ry': px(r[1]),
    '--f1': String(facing(a, b)), '--f2': String(facing(b, s)), '--f3': String(facing(s, a)),
  };
}
