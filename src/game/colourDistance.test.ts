import { describe, expect, it } from 'vitest';
import { colourDistance, deltaE2000, hexToRgb, plantRgb, type Lab } from './colourDistance';

const lab = ([l, a, b]: [number, number, number]): Lab => ({ l, a, b });

describe('deltaE2000', () => {
  // Reference pairs from Sharma, Wu & Dalal (2005), the CIEDE2000 test data.
  const pairs: [[number, number, number], [number, number, number], number][] = [
    [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
    [[50, -1.3802, -84.2814], [50, 0, -82.7485], 1.0],
    [[50, 2.49, -0.001], [50, -2.49, 0.0009], 7.1792],
    [[50, 2.5, 0], [73, 25, -18], 27.1492],
    [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
    [[22.7233, 20.0904, -46.694], [23.0331, 14.973, -42.5619], 2.0373],
  ];
  it.each(pairs)('matches the published value for %j vs %j', (a, b, expected) => {
    expect(deltaE2000(lab(a), lab(b))).toBeCloseTo(expected, 3);
    expect(deltaE2000(lab(b), lab(a))).toBeCloseTo(expected, 3);
  });

  it('is 0 for the same colour', () => {
    expect(colourDistance(hexToRgb('#7A4E2E'), hexToRgb('#7A4E2E'))).toBe(0);
  });

  it("agrees with the UI designer's soil swatches (#58), within rounding", () => {
    const soil = hexToRgb('#7A4E2E');
    const near = (hex: string) => colourDistance(hexToRgb(hex), soil);
    expect(near('#805030')).toBeCloseTo(1.5, 0);
    expect(near('#9E632F')).toBeCloseTo(10.5, 0);
    expect(near('#BD501E')).toBeCloseTo(15.3, 0);
    expect(near('#853535')).toBeCloseTo(15.3, 0);
    expect(near('#E0AC43')).toBeCloseTo(37, 0);
  });
});

describe('plantRgb', () => {
  it('turns hue, saturation and brightness into screen colour', () => {
    expect(plantRgb({ hue: 0, saturation: 100, brightness: 100 })).toEqual([255, 0, 0]);
    expect(plantRgb({ hue: 120, saturation: 100, brightness: 50 })).toEqual([0, 128, 0]);
    expect(plantRgb({ hue: 0, saturation: 0, brightness: 100 })).toEqual([255, 255, 255]);
    // The doc's soil-coloured pumpkin: hue 24, sat 62, bri 50 → #805030.
    expect(plantRgb({ hue: 24, saturation: 62, brightness: 50 })).toEqual(hexToRgb('#805030'));
  });
});
