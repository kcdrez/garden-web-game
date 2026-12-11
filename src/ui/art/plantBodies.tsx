import type { ReactElement } from 'react';
import type { BodyFrame } from './patternMask';

// The patternable bodies (Looks slice spec §4's body table): what's drawn under the body, the body's shapes (drawn as
// the fill, as the pattern's clip, and again as the outline on top), and the frame a mask is placed from.

/** A body's shapes, given the class each copy wears (`art-body`, none inside the clip, `art-line`). */
type Shapes = (className?: string) => ReactElement[];

export type PlantBody = BodyFrame & { under: ReactElement; shapes: Shapes };

/** Leaves shared by both sprouts. */
export const SproutLeaves = () => (
  <g className="art-leaf">
    <path d="M16 20 C 9 19 7 12 9 9 C 14 10 16 15 16 20 Z" />
    <path d="M16 20 C 23 19 25 12 23 9 C 18 10 16 15 16 20 Z" />
  </g>
);

/** The radish's grown tuft of leaves (the hybrid wears it too). */
export const RadishTuft = () => (
  <g className="art-leaf">
    <path d="M16 12 C 10 11 8 4 10 2 C 15 3 16 8 16 12 Z" />
    <path d="M16 12 C 22 11 24 4 22 2 C 17 3 16 8 16 12 Z" />
  </g>
);

const PUMPKIN_LOBES: [number, number, number, number][] = [[10, 19, 7, 9], [22, 19, 7, 9], [16, 19, 6, 9.5]];

/** One path as a body's only shape. */
const onePath = (d: string): Shapes => (className) => [<path key="p" className={className} d={d} />];

export const BODIES: Record<'pumpkin' | 'radish', { grown: PlantBody; sprout: PlantBody }> = {
  pumpkin: {
    // A wide ribbed pumpkin with a stem.
    grown: {
      under: <path className="art-stem" d="M15 10 C 15 7 16 5 19 4 L 19 6 C 17.5 7 17 8.5 17 10 Z" />,
      shapes: (className) => PUMPKIN_LOBES.map(([cx, cy, rx, ry]) => <ellipse key={cx} className={className} cx={cx} cy={cy} rx={rx} ry={ry} />),
      box: [3, 9.5, 29, 28.5], centre: [16, 19],
    },
    // A small round fruit between two leaves.
    sprout: {
      under: <SproutLeaves />,
      shapes: (className) => [<ellipse key="e" className={className} cx={16} cy={24} rx={6} ry={4.5} />],
      box: [10, 19.5, 22, 28.5], centre: [16, 24],
    },
  },
  radish: {
    // A round root with a thin tail and a tuft of leaves (the mask's box leaves the tail out).
    grown: { under: <RadishTuft />, shapes: onePath('M16 30 L 14 25 C 7 24 6 13 16 12 C 26 13 25 24 18 25 Z'), box: [7.5, 12, 24.5, 25], centre: [16, 18.5] },
    // The top of the root peeks out of the soil between two leaves.
    sprout: { under: <SproutLeaves />, shapes: onePath('M10 27 C 10 21 22 21 22 27 Z'), box: [10, 22.5, 22, 27], centre: [16, 25] },
  },
};
