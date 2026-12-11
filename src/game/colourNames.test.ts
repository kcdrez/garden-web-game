import { describe, expect, it } from 'vitest';
import { COLOUR_NAMES } from './content';
import { colourName } from './colourNames';
import { contrastRatio, patternInk } from './colourDistance';

const at = (hue: number) => colourName({ hue, saturation: 50, brightness: 50 });

describe('colour names (Arthur\'s spec §1)', () => {
  it('the nearest named hue on the wheel; saturation and brightness don\'t change it', () => {
    expect([at(296), at(140), at(28), at(225)]).toEqual(['Plum', 'Mint', 'Apricot', 'Cornflower']);
    expect(colourName({ hue: 296, saturation: 5, brightness: 99 })).toBe('Plum');
  });

  it('a tie goes to the one listed first, across 0° too', () => {
    expect([at(8), at(345), at(352)]).toEqual(['Poppy', 'Poppy', 'Poppy']);
    expect(at(23)).toBe('Persimmon');
  });

  it('today\'s starters: Old Rowan Poppy, Old Linden Butter, Old Yew Cornflower, Pip\'s 330° Raspberry', () => {
    expect([at(2), at(55), at(225), at(330)]).toEqual(['Poppy', 'Butter', 'Cornflower', 'Raspberry']);
  });
});

describe('pattern colour reads at 3:1 on its body (Arthur\'s spec §3)', () => {
  it('for every pair of the 16 named reference colours', () => {
    const refs = COLOUR_NAMES.map((c) => c.ref);
    const worst = Math.min(...refs.flatMap((body) => refs.map((p) => contrastRatio(patternInk(body, p), body))));
    expect(worst).toBeGreaterThanOrEqual(3);
  });

  it('keeps a colour that already reads, and never changes the hue (so the name stays)', () => {
    const butter = { hue: 54, saturation: 50, brightness: 98 };
    const plum = { hue: 296, saturation: 55, brightness: 45 };
    expect(patternInk(butter, plum)).toEqual(plum);
    const poppy = { hue: 0, saturation: 75, brightness: 80 };
    const persimmon = { hue: 16, saturation: 80, brightness: 78 };
    expect(patternInk(poppy, persimmon)).toEqual({ hue: 16, saturation: 38, brightness: 100 }); // paled
    const mint = { hue: 150, saturation: 35, brightness: 88 };
    expect(patternInk(mint, { hue: 198, saturation: 40, brightness: 92 })).toEqual({ hue: 198, saturation: 40, brightness: 54 }); // deepened
  });
});
