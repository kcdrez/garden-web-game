import { describe, expect, it } from 'vitest';
import { isHybrid, rollPersonality, rollSeedling, seedlingKind, takesAfter } from './hatch';
import { PINK_RADISH, YELLOW_PUMPKIN, mother, seq } from './testing';

describe('what a pair makes', () => {
  it('a same-kind pair makes its own kind; a radish × pumpkin the hybrid', () => {
    expect(seedlingKind('radish', 'radish')).toBe('radish');
    expect(seedlingKind('pumpkin', 'pumpkin')).toBe('pumpkin');
    expect(seedlingKind('radish', 'pumpkin')).toBe('hybrid');
    expect(seedlingKind('pumpkin', 'radish')).toBe('hybrid');
    expect(isHybrid('hybrid')).toBe(true);
    expect(isHybrid('radish')).toBe(false);
  });

  it('personality: a parent\'s, 50/50; 1 in 5, any', () => {
    expect(rollPersonality('eager', 'generous', seq(0.5, 0.2))).toBe('eager');
    expect(rollPersonality('eager', 'generous', seq(0.5, 0.7))).toBe('generous');
    expect(rollPersonality('eager', 'eager', seq(0.1, 0.9))).toBe('generous'); // the 1 in 5: any
    expect(rollPersonality('generous', 'generous', seq(0.1, 0.1))).toBe('eager');
  });

  it('rolls the kind, the blended colour and a personality, and remembers the parents', () => {
    const mothers = [mother(0, { colour: PINK_RADISH }), mother(1, { plant: 'pumpkin', colour: YELLOW_PUMPKIN, personality: 'generous' })];
    const seedling = rollSeedling(mothers, [0, 1], seq(0.5));
    // Hue 330 → 48 the short way: 9°; saturation (70 + 80) / 2 = 75; brightness (60 + 85) / 2 = 72.5 → 73.
    expect(seedling).toEqual({ plant: 'hybrid', colour: { hue: 9, saturation: 75, brightness: 73 }, personality: 'generous', parents: [0, 1] });
  });
});

describe('who it takes after', () => {
  const mothers = [mother(0, { name: 'Pip', colour: PINK_RADISH }), mother(1, { name: 'Moss', plant: 'pumpkin', colour: YELLOW_PUMPKIN })];
  const seedling = { plant: 'hybrid' as const, personality: 'eager' as const, parents: [0, 1] as [number, number] };

  it('the parent its colour is nearer', () => {
    expect(takesAfter({ ...seedling, colour: { hue: 340, saturation: 70, brightness: 62 } }, mothers)).toEqual({ kind: 'parent', index: 0 });
    expect(takesAfter({ ...seedling, colour: { hue: 40, saturation: 80, brightness: 82 } }, mothers)).toEqual({ kind: 'parent', index: 1 });
  });

  it('"a bit of both" when the two distances are within 3 ΔE, or a parent has no colour', () => {
    const same = { hue: 0, saturation: 50, brightness: 70 };
    expect(takesAfter({ ...seedling, colour: same }, [mother(0, { colour: same }), mother(1, { colour: same })])).toEqual({ kind: 'both' });
    expect(takesAfter({ ...seedling, colour: PINK_RADISH }, [mother(0), mother(1)])).toEqual({ kind: 'both' });
  });
});
