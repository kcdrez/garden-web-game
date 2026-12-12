import { describe, expect, it } from 'vitest';
import type { Friend } from './friends';
import type { Seedling } from './hatch';
import { lookalikeOf, lookKey, pairLookalike } from './lookalike';
import { addSpot } from './nursery';
import type { Pattern, PatternCopies } from './patterns';
import { mother, withMothers } from './testing';

const RED = { hue: 2, saturation: 75, brightness: 80 };
const RED_TOO = { hue: 8, saturation: 50, brightness: 60 }; // another shade, the same name (Poppy)
const BLUE = { hue: 225, saturation: 70, brightness: 78 };
const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: BLUE };
const corn = (colour = RED, copies: PatternCopies = [PLAIN, PLAIN]) => ({ plant: 'corn' as const, colour, pattern: copies[0], copies });

/** Thimble, plain red corn, in the Meadow. */
const withThimble = () => withMothers(1, () => ({ name: 'Thimble', ...corn() }));

describe('looks alike (D231): kind, colour name, the pattern shown and carried', () => {
  it('another shade with the same colour name is alike; another colour name is not', () => {
    expect(lookKey(corn(RED_TOO))).toBe(lookKey(corn()));
    expect(lookKey(corn(BLUE))).not.toBe(lookKey(corn()));
  });

  it('a seed that differs only in what it carries is not a repeat', () => {
    expect(lookKey(corn(RED, [PLAIN, SPOTS]))).not.toBe(lookKey(corn()));
    expect(lookKey(corn(RED, [SPOTS, PLAIN]))).toBe(lookKey(corn(RED, [PLAIN, SPOTS])));
  });

  it('another kind is not alike', () => {
    expect(lookKey({ ...corn(), plant: 'radish' })).not.toBe(lookKey(corn()));
  });
});

describe('whom a seed looks like', () => {
  it('names the friend in the Meadow it matches, else null', () => {
    const s = withThimble();
    expect(lookalikeOf(s, corn(RED_TOO))).toBe('Thimble');
    expect(lookalikeOf(s, corn(RED, [PLAIN, SPOTS]))).toBeNull();
    expect(lookalikeOf(s, corn(BLUE))).toBeNull();
  });

  it('never an elder (#207): Old Rowan\'s plain red seed is no repeat of Old Rowan', () => {
    const s = withMothers(1, () => ({ name: 'Old Rowan', elder: true as const, ...corn() }));
    expect(lookalikeOf(s, corn())).toBeNull();
    expect(pairLookalike(s, mother(0, corn()), mother(1, corn()))).toBeNull();
  });

  it('counts a friend named in the row, still growing', () => {
    const seedling: Seedling = { ...corn(BLUE), personality: 'eager', parents: [0, 0] };
    const friend = { name: 'Pip' } as Friend;
    const stages = { stagesMs: [], afterNameMs: 0 };
    const s = addSpot(withThimble(), { stage: 'planted', seedling, plantedAt: 0, growMs: 0, stages, friend });
    expect(lookalikeOf(s, corn(BLUE))).toBe('Pip');
  });
});

describe('before the bee flies: a pod whose four seeds would all match', () => {
  it('plain red × plain red looks like Thimble', () => {
    const s = withThimble();
    expect(pairLookalike(s, mother(0, corn()), mother(1, corn(RED_TOO)))).toBe('Thimble');
  });

  it('not when the pod mixes looks, makes something new, or is a hybrid', () => {
    const s = withThimble();
    expect(pairLookalike(s, mother(0, corn()), mother(1, corn(RED, [PLAIN, SPOTS])))).toBeNull();
    expect(pairLookalike(s, mother(0, corn(RED, [SPOTS, SPOTS])), mother(1, corn(RED, [SPOTS, SPOTS])))).toBeNull();
    expect(pairLookalike(s, mother(0, { ...corn(), plant: 'radish' }), mother(1, { ...corn(), plant: 'pumpkin' }))).toBeNull();
  });
});
