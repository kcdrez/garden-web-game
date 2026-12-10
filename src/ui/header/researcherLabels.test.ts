import { describe, expect, it } from 'vitest';
import { researcherWords } from './researcherLabels';

describe('the researcher chip words (#67)', () => {
  it('says the researcher is free', () => {
    expect(researcherWords(null)).toEqual({
      title: 'Free to study', sub: 'Tap to pick a chapter', short: 'Free', label: 'Free to study. Open the Almanac.',
    });
  });

  it('says what is being studied and the time left, spoken without the emoji', () => {
    const words = researcherWords({ id: 'soil2', remainingMs: (9 * 60 + 59) * 1000, progress: 0.3 });
    expect(words).toEqual({
      title: 'Studying 🌱 Soil 2', sub: '9m 59s left', short: '9m', label: 'Studying Soil 2, 9 minutes 59 seconds left.',
    });
  });
});
