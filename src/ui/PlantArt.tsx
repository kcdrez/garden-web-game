import type { CSSProperties, ReactElement } from 'react';
import type { PlantColour } from '../game/colour';
import type { PlantId } from '../game/content';

// Simple tinted SVG art for B+ plants (KC, plan 2026-12-09 Q4: "simple, very primitive").
// The body is filled with the plant's own colour; an ink outline keeps it readable on any hue.
// [PLACEHOLDER: art is the developer's stand-in until the UI designer draws the sprites]

/** CSS colour for a hue/saturation/brightness colour (HSB → HSL, which CSS understands). */
export function cssColour({ hue, saturation, brightness }: PlantColour): string {
  const s = saturation / 100;
  const v = brightness / 100;
  const l = v * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return `hsl(${hue} ${(sl * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%)`;
}

/** Leaves shared by both sprouts. */
const SproutLeaves = () => (
  <g className="art-leaf">
    <path d="M16 20 C 9 19 7 12 9 9 C 14 10 16 15 16 20 Z" />
    <path d="M16 20 C 23 19 25 12 23 9 C 18 10 16 15 16 20 Z" />
  </g>
);

const SPRITES: Partial<Record<PlantId, { sprout: ReactElement; grown: ReactElement }>> = {
  radish: {
    // The top of the root peeks out of the soil between two leaves.
    sprout: (
      <>
        <SproutLeaves />
        <path className="art-body" d="M10 27 C 10 21 22 21 22 27 Z" />
      </>
    ),
    // A round root with a thin tail and a tuft of leaves.
    grown: (
      <>
        <g className="art-leaf">
          <path d="M16 12 C 10 11 8 4 10 2 C 15 3 16 8 16 12 Z" />
          <path d="M16 12 C 22 11 24 4 22 2 C 17 3 16 8 16 12 Z" />
        </g>
        <path className="art-body" d="M16 30 L 14 25 C 7 24 6 13 16 12 C 26 13 25 24 18 25 Z" />
      </>
    ),
  },
  pumpkin: {
    // A small round fruit between two leaves.
    sprout: (
      <>
        <SproutLeaves />
        <ellipse className="art-body" cx="16" cy="24" rx="6" ry="4.5" />
      </>
    ),
    // A wide ribbed pumpkin with a stem.
    grown: (
      <>
        <path className="art-stem" d="M15 10 C 15 7 16 5 19 4 L 19 6 C 17.5 7 17 8.5 17 10 Z" />
        <ellipse className="art-body" cx="10" cy="19" rx="7" ry="9" />
        <ellipse className="art-body" cx="22" cy="19" rx="7" ry="9" />
        <ellipse className="art-body" cx="16" cy="19" rx="6" ry="9.5" />
      </>
    ),
  },
  // Test 2's hybrid: two-tone (its colour, and a paler second tone of it). [PLACEHOLDER: until the artist's hatch spec]
  hybrid: {
    // A round seedling between two leaves, its right half in the second tone.
    sprout: (
      <>
        <SproutLeaves />
        <ellipse className="art-body" cx="16" cy="24" rx="6" ry="4.5" />
        <path className="art-tone" d="M16 19.5 A 6 4.5 0 0 1 16 28.5 Z" />
      </>
    ),
    // A radish's tuft on a pumpkin's ribs, the ribs in two tones, and a radish's tail.
    grown: (
      <>
        <g className="art-leaf">
          <path d="M16 11 C 10 10 8 3 10 1 C 15 2 16 7 16 11 Z" />
          <path d="M16 11 C 22 10 24 3 22 1 C 17 2 16 7 16 11 Z" />
        </g>
        <path className="art-body" d="M16 31 L 14.5 27 L 17.5 27 Z" />
        <ellipse className="art-tone" cx="10" cy="19" rx="7" ry="8.5" />
        <ellipse className="art-tone" cx="22" cy="19" rx="7" ry="8.5" />
        <ellipse className="art-body" cx="16" cy="19" rx="6" ry="9" />
      </>
    ),
  },
};

/** Whether this kind has tinted art (otherwise the plot shows its emoji). */
export const hasPlantArt = (plant: PlantId) => !!SPRITES[plant];

/** The tinted sprite for a plant: a sprout while growing, the plant when ready. */
export function PlantArt({ plant, colour, stage }: { plant: PlantId; colour: PlantColour; stage: 'sprout' | 'grown' }) {
  const sprite = SPRITES[plant];
  if (!sprite) return null;
  const style = { '--plant-tint': cssColour(colour) } as CSSProperties;
  return (
    <svg className="plant-art" viewBox="0 0 32 32" style={style} aria-hidden="true">
      {sprite[stage]}
    </svg>
  );
}
