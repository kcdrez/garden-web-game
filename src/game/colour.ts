// B+ plant colours: rolled once when a plant is planted, stored on the plot (no re-rolling on
// read). Randomness comes in as an argument, so tests and a later server control it.

import { LINE_SEEDS, PLANT_COLOURS, type PlantId } from './content';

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
