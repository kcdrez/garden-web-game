import { describe, expect, it } from 'vitest';
import type { Pattern, PatternCopies } from '../../game/patterns';
import { mother } from '../../game/testing';
import { looksLikeText, pairOutcomeText, podLineText, podLineWithLookalike, seedWords } from './podLabels';

const PLUM = { hue: 296, saturation: 55, brightness: 45 };
const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: PLUM };
const STRIPES: Pattern = { kind: 'stripes', colour: PLUM };
const DIPPED: Pattern = { kind: 'dipped', colour: PLUM };
const corn = (copies: PatternCopies) => mother(0, { plant: 'corn', colour: PLUM, pattern: copies[0], copies });

describe('the pod in words, before the bee flies (D221)', () => {
  it('carrier × carrier: the four seeds, newest first', () => {
    expect(pairOutcomeText(corn([PLAIN, SPOTS]), corn([SPOTS, PLAIN]))).toBe('Spotted · Carries spots · Carries spots · Plain');
  });

  it('spotted × spotted: three spotted and something new, not saying what', () => {
    expect(pairOutcomeText(corn([SPOTS, SPOTS]), corn([SPOTS, SPOTS]))).toBe('Something new · Spotted · Spotted · Spotted');
  });

  it('all four alike: one word (it opens straight to that seed); dipped × dipped stays dipped (D223)', () => {
    expect(pairOutcomeText(corn([PLAIN, PLAIN]), corn([PLAIN, PLAIN]))).toBe('Plain');
    expect(pairOutcomeText(corn([SPOTS, SPOTS]), corn([PLAIN, PLAIN]))).toBe('Carries spots');
    expect(pairOutcomeText(corn([DIPPED, DIPPED]), corn([DIPPED, DIPPED]))).toBe('Dipped');
  });

  it('nothing for plants without copies (the normal game) or a hybrid', () => {
    expect(pairOutcomeText(mother(0), mother(1))).toBeNull();
    expect(pairOutcomeText({ ...corn([PLAIN, PLAIN]), plant: 'radish' }, { ...corn([PLAIN, PLAIN]), plant: 'pumpkin' })).toBeNull();
  });

  it('a striped carrier of spots reads both', () => {
    expect(podLineText([[STRIPES, SPOTS]])).toBe('Striped, carries spots');
  });
});

describe('a pod seed\'s words on the open card', () => {
  it('says what shows, then what it carries', () => {
    expect(seedWords([SPOTS, SPOTS])).toBe('Spotted');
    expect(seedWords([SPOTS, PLAIN])).toBe('Carries spots');
    expect(seedWords([PLAIN, PLAIN])).toBe('Plain');
  });
});

describe('repeats are marked, never refused (D231)', () => {
  it('a seed and a picker line name the friend', () => {
    expect(looksLikeText('Thimble')).toBe('Looks like Thimble');
    expect(podLineWithLookalike('Plain', 'Thimble')).toBe('Plain, looks like Thimble');
    expect(podLineWithLookalike('Plain', null)).toBe('Plain');
  });
});
