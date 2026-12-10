import { describe, expect, it } from 'vitest';
import { researcherWords } from './researcherLabels';

describe('the researcher chip words (#67)', () => {
  it('says the researcher is free', () => {
    expect(researcherWords(null)).toEqual({
      title: 'Free to study', sub: 'Pick a chapter in the Almanac', short: 'Free', label: 'Free to study. Open the Almanac.',
    });
  });

  it('says what is being studied and the time left, spoken without the emoji', () => {
    const words = researcherWords({ id: 'soil2', remainingMs: (9 * 60 + 59) * 1000, progress: 0.3 });
    expect(words).toEqual({
      title: 'Studying', level: 'soil2', sub: '9m 59s left', short: '9m', label: 'Studying Soil 2, 9 minutes 59 seconds left.',
    });
  });

  it('names a 🐝 Bees knob level by its knob (D131)', () => {
    const words = researcherWords({ id: 'busyWings3', remainingMs: 60_000, progress: 0.5 });
    expect([words.title, words.level, words.label]).toEqual(['Studying', 'busyWings3', 'Studying Busy wings 3, 1 minute left.']);
  });
});
