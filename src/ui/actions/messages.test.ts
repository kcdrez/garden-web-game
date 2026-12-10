import { describe, expect, it } from 'vitest';
import {
  boughtSeedText, giftMessage, guideMessage, keepHintMessage, lineSeedsMessage, ownSeedText, petalMessage, plantMessage, rootsMessage, stayMessage,
  wakeMessage,
} from './messages';

describe('planting (j3) and the keep hint (j1)', () => {
  it('planting says what it used, minus first: the seed (or its price), then the water', () => {
    expect(plantMessage(boughtSeedText(24), 8)).toBe('−24 🪙 −8 💧');
    expect(plantMessage(ownSeedText('🌻 seed'), 1)).toBe('−1 🌻 seed −1 💧');
    expect(plantMessage(ownSeedText("🎃 Pip's seed"), 8)).toBe("−1 🎃 Pip's seed −8 💧");
    expect(plantMessage(ownSeedText('seedling'), 8)).toBe('−1 seedling −8 💧');
  });

  it('a sale while keeping is locked names both levels that open it, drawn with their chapter marks', () => {
    expect(keepHintMessage('+4 🪙')).toEqual({ text: '+4 🪙 · To keep one, learn', level: ['soil1', 'water1'] });
  });
});

describe('Meadow toasts (D78, D79)', () => {
  it('waking says awake, never drink', () => {
    expect(wakeMessage('Pip', 'Bean')).toBe('☀️ Pip is awake · 🌙 Bean is resting');
    expect(wakeMessage('Pip', null)).toBe('☀️ Pip is awake');
  });

  it('a seed take, and the rest of the gift when they don’t all fit', () => {
    expect(lineSeedsMessage('🎃', { seeds: 3, kept: null }, 'Pip')).toBe("+3 🎃 Pip's seeds · Tap an empty plot to plant");
    const split = { seeds: 1, kept: { currency: 'coins' as const, amount: 128 } };
    expect(lineSeedsMessage('🎃', split, 'Pip')).toBe("+1 🎃 Pip's seed + 128 🪙 · Tap an empty plot to plant");
  });
});

describe('kept plant toasts (D50, W1)', () => {
  it('keeping: ♥ Meet Pip, the drawn heart, never 💛 (D151 item 1a)', () => {
    expect(stayMessage('Pip')).toEqual({ text: 'Meet Pip', keep: true });
  });

  it('a gift: 🎁 +16 🍯 from Pip (nothing while it ripens)', () => {
    expect(giftMessage({ kind: 'ripe', currency: 'honey', amount: 16 }, 'Pip')).toBe('🎁 +16 🍯 from Pip');
    expect(giftMessage({ kind: 'ripening', remainingMs: 5, progress: 0.5 }, 'Pip')).toBe('');
  });

  it('watering: 💧 Pip is watered', () => {
    expect(petalMessage('water', 'Pip')).toBe('💧 Pip is watered');
  });

  it('putting down roots speaks in their voice, read as one sentence', () => {
    expect(rootsMessage('Pip', 'generous', 'radish')).toEqual({
      text: '🌳 Pip moved to the Meadow',
      voice: {
        face: '🫜',
        line: '“So much room. Thank you for all of it.”',
        said: 'Pip says: So much room. Thank you for all of it. Pip moved to the Meadow.',
      },
    });
  });

  it('an Eager one says their own line', () => {
    const m = rootsMessage('Bean', 'eager', 'pumpkin');
    expect(typeof m !== 'string' && m.voice?.line).toBe('“Look at all this space! Roots, go!”');
  });
});

describe("the master gardener's word (tutorial, D62)", () => {
  it('their line over the gift, at the plot the pumpkin left, read as one sentence', () => {
    expect(guideMessage(5)).toEqual({
      text: '🎁 🌻 Sunflower seed · 💧 16',
      voice: {
        face: '🧑‍🌾',
        line: "“Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive.”",
        said: "The master gardener says: Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive. Gift: a sunflower seed and 16 Water.",
      },
      guide: true,
      anchor: { at: 'plot', index: 5 },
    });
  });
});
