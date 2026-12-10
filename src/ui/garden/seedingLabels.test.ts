import { describe, expect, it } from 'vitest';
import {
  goneToSeedMessage, learnedRelativeMessage, seedButtonLabel, seedButtonText, seedingDetailsText, seedingPlotLabel, seedNewLine,
  SEED_SUBLINE,
} from './seedingLabels';

describe('going to seed words: birds bring the seed (D159, D162)', () => {
  it('the button, result first, for both parents', () => {
    expect(seedButtonText('sunflower', 'lavender')).toBe('Lavender · 4m');
    expect(seedButtonText('peas', 'clover')).toBe('Clover · 2m');
    expect(SEED_SUBLINE).toBe('Goes to seed · Birds bring it · No harvest');
    expect(seedButtonLabel('sunflower', 'lavender')).toBe('Let it go to seed. Birds bring lavender in 4 minutes. Gives up this harvest.');
    expect(seedNewLine('lavender')).toBe("Your garden's grown, and the birds have noticed. Let this one go to seed, and they'll bring 🪻 lavender.");
  });

  it('the seeding tile, its details and the toasts', () => {
    expect(seedingPlotLabel('sunflower', 'lavender', 120_000)).toBe('Sunflower, going to seed. Birds bring lavender in 2 minutes');
    expect(seedingDetailsText('lavender', 120_000)).toBe('Birds bring 🪻 lavender in 2m');
    expect(goneToSeedMessage('sunflower', 'lavender')).toBe('🌻 Sunflower is going to seed · Birds will bring 🪻 lavender');
    expect(learnedRelativeMessage('lavender')).toBe('🐦 The birds left 🪻 lavender · In your seeds for good');
  });

  it('never says the plant turns into the new kind', () => {
    const all = [SEED_SUBLINE, seedButtonLabel('sunflower', 'lavender'), seedNewLine('lavender'), seedingPlotLabel('sunflower', 'lavender', 1),
      seedingDetailsText('lavender', 1), goneToSeedMessage('sunflower', 'lavender'), learnedRelativeMessage('lavender')];
    for (const line of all) expect(line).not.toMatch(/seed for|turns into/);
  });
});
