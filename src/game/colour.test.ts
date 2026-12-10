import { describe, expect, it } from 'vitest';
import { GARDEN, PLANT_COLOURS, SOIL_CLEARANCE, type ColourRange, type PlantId } from './content';
import { rollColour, wrapHue, type Rng } from './colour';
import { colourDistance, hexToRgb, plantRgb } from './colourDistance';
import { newGame, type GameState } from './state';
import { T0, ok, withSeed } from './testing';
import { buyAndPlant, plant } from './plots';

/** Always returns the same number: 0 rolls each range's low end, 0.999… its high end. */
const fixed = (x: number): Rng => () => x;
const LOW = fixed(0);
const HIGH = fixed(0.999999);
/** A small seeded generator (mulberry32), so a run of rolls is repeatable. */
function seeded(seed: number): Rng {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('wrapHue', () => {
  it('keeps hues on the 0–359 wheel', () => {
    expect(wrapHue(0)).toBe(0);
    expect(wrapHue(359)).toBe(359);
    expect(wrapHue(360)).toBe(0);
    expect(wrapHue(370)).toBe(10);
    expect(wrapHue(-10)).toBe(350);
  });
});

describe('rollColour', () => {
  it('rolls radish around its natural hue, wrapping past 359°', () => {
    const r = PLANT_COLOURS.radish!;
    expect(rollColour('radish', LOW)).toEqual({ hue: r.hue - r.hueSpread, saturation: r.saturation[0], brightness: r.brightness[0] });
    // 345 + 15 = 360 → 0°
    expect(rollColour('radish', HIGH)).toEqual({ hue: wrapHue(r.hue + r.hueSpread), saturation: r.saturation[1], brightness: r.brightness[1] });
    expect(rollColour('radish', HIGH)!.hue).toBeLessThan(r.hue);
  });

  it('rolls pumpkin around its own hue', () => {
    const p = PLANT_COLOURS.pumpkin!;
    expect(rollColour('pumpkin', LOW)!.hue).toBe(p.hue - p.hueSpread);
    expect(rollColour('pumpkin', HIGH)!.hue).toBe(p.hue + p.hueSpread);
  });

  it('gives other kinds no colour (unchanged for now)', () => {
    expect(rollColour('lettuce', LOW)).toBeUndefined();
    expect(rollColour('sunflower', HIGH)).toBeUndefined();
  });

  it('stays inside the ranges, in whole numbers, over many rolls', () => {
    const rng = seeded(42);
    for (const id of ['radish', 'pumpkin'] as const) {
      const range = PLANT_COLOURS[id]!;
      for (let i = 0; i < 500; i++) {
        const c = rollColour(id, rng)!;
        const off = ((c.hue - range.hue + 540) % 360) - 180; // signed distance round the wheel
        expect(Math.abs(off)).toBeLessThanOrEqual(range.hueSpread);
        expect(c.hue).toBeGreaterThanOrEqual(0);
        expect(c.hue).toBeLessThan(360);
        expect(c.saturation).toBeGreaterThanOrEqual(range.saturation[0]);
        expect(c.saturation).toBeLessThanOrEqual(range.saturation[1]);
        expect(c.brightness).toBeGreaterThanOrEqual(range.brightness[0]);
        expect(c.brightness).toBeLessThanOrEqual(range.brightness[1]);
        expect([c.hue, c.saturation, c.brightness].every(Number.isInteger)).toBe(true);
      }
    }
  });

  it('is repeatable with the same seed', () => {
    const a = seeded(7), b = seeded(7);
    expect(rollColour('radish', a)).toEqual(rollColour('radish', b));
  });
});

/** The number of whole values from min to max. */
const count = ([min, max]: [number, number]) => max - min + 1;

/** Every colour rollColour can give this kind: each roll steered to the middle of one whole value. */
function everyRoll(id: PlantId) {
  const range = PLANT_COLOURS[id]!;
  const steps = [2 * range.hueSpread + 1, count(range.saturation), count(range.brightness)];
  const rolls = [];
  for (let h = 0; h < steps[0]!; h++)
    for (let s = 0; s < steps[1]!; s++)
      for (let b = 0; b < steps[2]!; b++) {
        const picks = [(h + 0.5) / steps[0]!, (s + 0.5) / steps[1]!, (b + 0.5) / steps[2]!];
        rolls.push(rollColour(id, () => picks.shift()!)!);
      }
  return rolls;
}

describe('random colours keep clear of the soil (#58)', () => {
  const soil = hexToRgb(SOIL_CLEARANCE.soil);
  const kinds = Object.entries(PLANT_COLOURS) as [PlantId, ColourRange][];

  it.each(kinds)('every %s roll is at least ΔE 15 from soil', (id, range) => {
    const rolls = everyRoll(id);
    expect(new Set(rolls.map((c) => `${c.hue} ${c.saturation} ${c.brightness}`)).size)
      .toBe((2 * range.hueSpread + 1) * count(range.saturation) * count(range.brightness));
    const nearest = rolls.reduce((min, c) => Math.min(min, colourDistance(plantRgb(c), soil)), Infinity);
    expect(nearest).toBeGreaterThanOrEqual(SOIL_CLEARANCE.minDeltaE);
  });
});

describe('planting stores the colour on the plot', () => {
  const P = GARDEN.startPlot;

  it('a planted radish keeps the colour it rolled', () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0, LOW));
    expect(s.plots[P]!.colour).toEqual(rollColour('radish', LOW));
  });

  it('buy-and-plant rolls a pumpkin colour', () => {
    const s0: GameState = { ...newGame(T0), coins: 10_000 };
    const s = ok(buyAndPlant(s0, P, 'pumpkin', T0, HIGH));
    expect(s.plots[P]!.colour).toEqual(rollColour('pumpkin', HIGH));
  });

  it('other kinds plant without a colour', () => {
    const s0: GameState = { ...newGame(T0), coins: 10_000 };
    const s = ok(buyAndPlant(s0, P, 'lettuce', T0, LOW));
    expect(s.plots[P]!.colour).toBeUndefined();
  });
});
