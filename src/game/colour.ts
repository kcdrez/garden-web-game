// B+ plant colours: rolled once when a plant is planted, stored on the plot (no re-rolling on
// read). Randomness comes in as an argument, so tests and a later server control it.

import { LINE_SEEDS, PAIRING, PLANT_COLOURS, SOIL_CLEARANCE, type PlantId } from './content';
import { colourDistance, hexToRgb, plantRgb } from './colourDistance';

/** Hue 0–359°, saturation and brightness 0–100, all whole numbers. */
export interface PlantColour {
  hue: number;
  saturation: number;
  brightness: number;
}

/** A source of random numbers in [0, 1), like Math.random. */
export type Rng = () => number;

/** Keep a hue on the wheel: 360 → 0, -10 → 350. */
export const wrapHue = (hue: number) => ((Math.round(hue) % 360) + 360) % 360;

/** A whole number from min to max, both included. */
const between = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

/** This kind's colour for a new planting, or undefined if the kind has no colour yet. */
export function rollColour(plantId: PlantId, rng: Rng): PlantColour | undefined {
  const range = PLANT_COLOURS[plantId];
  if (!range) return undefined;
  return {
    hue: wrapHue(range.hue + between(rng, -range.hueSpread, range.hueSpread)),
    saturation: between(rng, ...range.saturation),
    brightness: between(rng, ...range.brightness),
  };
}

/** The far end of this kind's colour range: `side` −1 the low hue end, +1 the high one (mid saturation and brightness). */
export function colourEnd(plant: PlantId, side: -1 | 1): PlantColour {
  const range = PLANT_COLOURS[plant]!;
  const mid = (pair: [number, number]) => Math.round((pair[0] + pair[1]) / 2);
  return { hue: wrapHue(range.hue + side * range.hueSpread), saturation: mid(range.saturation), brightness: mid(range.brightness) };
}

/** Keep a number between min and max. */
const clamp = (n: number, [min, max]: [number, number]) => Math.min(max, Math.max(min, n));

/**
 * A line seed's colour (step 6): her colour shifted a little (LINE_SEEDS.shift), each part
 * rolled on its own, inside LINE_SEEDS.bounds.
 */
export function shiftColour(colour: PlantColour, rng: Rng): PlantColour {
  const { shift, bounds } = LINE_SEEDS;
  return {
    hue: wrapHue(colour.hue + between(rng, -shift.hue, shift.hue)),
    saturation: clamp(colour.saturation + between(rng, -shift.saturation, shift.saturation), bounds.saturation),
    brightness: clamp(colour.brightness + between(rng, -shift.brightness, shift.brightness), bounds.brightness),
  };
}

/** The hue halfway from `a` to `b` the short way round; opposite hues (180° apart) go either way, 50/50. */
export function midHue(a: number, b: number, rng: Rng): number {
  const step = ((b - a + 540) % 360) - 180;
  if (Math.abs(step) !== 180) return a + step / 2;
  return a + (rng() < 0.5 ? 90 : -90);
}

/** Raise the brightness (up to LINE_SEEDS.bounds) until the colour is SOIL_CLEARANCE.minDeltaE from the soil (#58). */
export function clearOfSoil(colour: PlantColour): PlantColour {
  const soil = hexToRgb(SOIL_CLEARANCE.soil);
  const max = LINE_SEEDS.bounds.brightness[1];
  let c = colour;
  while (c.brightness < max && colourDistance(plantRgb(c), soil) < SOIL_CLEARANCE.minDeltaE) c = { ...c, brightness: c.brightness + 1 };
  return c;
}

/**
 * A pair's seedling colour (test 2, plan Step 8 §3): hue the parents' midpoint ± PAIRING.blend.hue, saturation and
 * brightness their average ± PAIRING.blend's, inside LINE_SEEDS.bounds, then kept clear of the soil.
 */
export function blendColour(a: PlantColour, b: PlantColour, rng: Rng): PlantColour {
  const { blend } = PAIRING;
  const { bounds } = LINE_SEEDS;
  const hue = wrapHue(midHue(a.hue, b.hue, rng) + between(rng, -blend.hue, blend.hue));
  const average = (x: number, y: number, spread: number) => Math.round((x + y) / 2) + between(rng, -spread, spread);
  return clearOfSoil({
    hue,
    saturation: clamp(average(a.saturation, b.saturation, blend.saturation), bounds.saturation),
    brightness: clamp(average(a.brightness, b.brightness, blend.brightness), bounds.brightness),
  });
}
