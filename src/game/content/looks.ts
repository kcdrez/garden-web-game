// Plant colours, colour names and patterns (the Looks slice). Part of the content tables; see ./index.ts.
import type { PlantId } from './plants';

/**
 * B+ plant colours (proposal "Colour: a tint system"; plan 2026-12-09 §4). A colour is hue
 * (0–359°), saturation and brightness (0–100). These kinds roll one when planted, near their
 * natural hue; other kinds have none yet.
 */
export interface ColourRange {
  /** Natural hue, in degrees. */
  hue: number;
  /** The rolled hue is the natural hue ± up to this many degrees. */
  hueSpread: number;
  saturation: [min: number, max: number];
  brightness: [min: number, max: number];
}

export const PLANT_COLOURS: Partial<Record<PlantId, ColourRange>> = {
  // [PLACEHOLDER: hue ~345° ± 15°, saturation 60–85, brightness 45–75 (inside the 25–90 band);
  // #58 narrowed the hue from 350 ± 20 to keep the red-brown end off the soil]
  radish: { hue: 345, hueSpread: 15, saturation: [60, 85], brightness: [45, 75] },
  // [PLACEHOLDER: hue ~28° ± 20°, saturation 60–85, brightness 74–90 (#58 raised it from 45–75:
  // darker pumpkins were soil-coloured)]
  pumpkin: { hue: 28, hueSpread: 20, saturation: [60, 85], brightness: [74, 90] },
};

/**
 * #58: every random roll (PLANT_COLOURS, not a line seed's drift) stays at least `minDeltaE`
 * (CIEDE2000) from the soil every tinted plant sits on, so it never reads as bare soil. `soil`
 * mirrors --color-soil in theme.css; change both together.
 */
export const SOIL_CLEARANCE = { soil: '#7A4E2E', minDeltaE: 15 };

// ---------- The Looks slice (D182; Arthur's spec 2026-12-10-looks-slice-spec.md) ----------

/**
 * A colour's name in words: the entry whose centre hue is nearest on the wheel; a tie goes to the one listed first. The
 * colour itself isn't snapped (D182 item 4). `ref` is the reference colour the 3:1 test checks (the game never draws it).
 * [PLACEHOLDER: names last, Arthur's 16]
 */
export const COLOUR_NAMES: { name: string; hue: number; ref: { hue: number; saturation: number; brightness: number } }[] = [
  { name: 'Poppy', hue: 0, ref: { hue: 0, saturation: 75, brightness: 80 } },
  { name: 'Persimmon', hue: 16, ref: { hue: 16, saturation: 80, brightness: 78 } },
  { name: 'Apricot', hue: 30, ref: { hue: 30, saturation: 55, brightness: 95 } },
  { name: 'Marigold', hue: 42, ref: { hue: 42, saturation: 85, brightness: 85 } },
  { name: 'Butter', hue: 54, ref: { hue: 54, saturation: 50, brightness: 98 } },
  { name: 'Pear', hue: 68, ref: { hue: 68, saturation: 70, brightness: 75 } },
  { name: 'Pea', hue: 90, ref: { hue: 90, saturation: 55, brightness: 78 } },
  { name: 'Clover', hue: 120, ref: { hue: 120, saturation: 60, brightness: 55 } },
  { name: 'Mint', hue: 150, ref: { hue: 150, saturation: 35, brightness: 88 } },
  { name: 'Teal', hue: 175, ref: { hue: 175, saturation: 75, brightness: 55 } },
  { name: 'Sky', hue: 198, ref: { hue: 198, saturation: 40, brightness: 92 } },
  { name: 'Cornflower', hue: 222, ref: { hue: 222, saturation: 70, brightness: 78 } },
  { name: 'Indigo', hue: 248, ref: { hue: 248, saturation: 65, brightness: 50 } },
  { name: 'Violet', hue: 272, ref: { hue: 272, saturation: 40, brightness: 85 } },
  { name: 'Plum', hue: 296, ref: { hue: 296, saturation: 55, brightness: 45 } },
  { name: 'Raspberry', hue: 330, ref: { hue: 330, saturation: 70, brightness: 70 } },
];

/**
 * The patterns, in the order two parents with the same one step to the next (the last steps back to the first, D182
 * item 5). [PLACEHOLDER: the ring's order, Desire; names last]
 */
export const PATTERN_RING = ['plain', 'spots', 'stripes', 'rings', 'patches', 'dipped'] as const;
export type PatternId = (typeof PATTERN_RING)[number];

/** A pattern drawn on a body with the 3:1 rule needs at least this contrast ratio against it (Arthur's spec §3). */
export const PATTERN_CONTRAST = 3;
