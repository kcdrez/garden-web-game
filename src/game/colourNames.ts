// A colour's name in words (the Looks slice, D182 item 4): the nearest of the 16 named hues on the wheel, a tie to the
// one listed first. The colour itself isn't snapped; saturation and brightness don't change its name. Pure.

import { COLOUR_NAMES } from './content';
import type { PlantColour } from './colour';

/** How far apart two hues are on the wheel, the short way round (0–180). */
const hueGap = (a: number, b: number): number => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};

/** The name of this colour's nearest named hue: `Plum`. */
export function colourName({ hue }: PlantColour): string {
  let best = COLOUR_NAMES[0];
  for (const entry of COLOUR_NAMES) if (hueGap(hue, entry.hue) < hueGap(hue, best.hue)) best = entry;
  return best.name;
}
