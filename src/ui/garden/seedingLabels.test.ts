import { describe, expect, it } from 'vitest';
import {
  learnedRelativeMessage, seedButtonLabel, seedButtonText, seedingDetailsText, seedingPlotLabel, seedNewLine, SEED_SUBLINE,
} from './seedingLabels';

describe('going to seed words', () => {
  it('the button, result first, for both parents', () => {
    expect(seedButtonText('sunflower', 'lavender')).toBe('Lavender · 4m');
    expect(seedButtonText('peas', 'clover')).toBe('Clover · 2m');
    expect(SEED_SUBLINE).toBe('goes to seed · gives up this harvest');
    expect(seedButtonLabel('sunflower', 'lavender')).toBe('Let it go to seed for lavender, 4 minutes. Gives up this harvest.');
    expect(seedButtonLabel('peas', 'clover')).toBe('Let it go to seed for clover, 2 minutes. Gives up this harvest.');
    expect(seedNewLine('lavender')).toBe('The bees have been busy. Let it go to seed for 🪻 lavender.');
  });

  it('the seeding tile, its details and the toast', () => {
    expect(seedingPlotLabel('sunflower', 'lavender', 120_000)).toBe('Sunflower, going to seed for lavender, 2 minutes left');
    expect(seedingDetailsText('lavender', 120_000)).toBe('🪻 Lavender in 2m');
    expect(learnedRelativeMessage('lavender')).toBe('🪻 Lavender is in your seeds · tap an empty plot to plant');
  });
});
