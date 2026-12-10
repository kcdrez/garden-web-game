import { describe, expect, it } from 'vitest';
import { giftMessage, guideMessage, lineSeedsMessage, petalMessage, rootsMessage, stayMessage, wakeMessage } from './messages';

describe('Meadow toasts (D78, D79)', () => {
  it('waking says awake, never drink', () => {
    expect(wakeMessage('Pip', 'Bean')).toBe('☀️ Pip is awake · 🌙 Bean is resting');
    expect(wakeMessage('Pip', null)).toBe('☀️ Pip is awake');
  });

  it('a seed take, and the rest of the gift when they don’t all fit', () => {
    expect(lineSeedsMessage('🎃', { seeds: 3, kept: null }, 'Pip')).toBe("+3 🎃 Pip's seeds · tap an empty plot to plant");
    const split = { seeds: 1, kept: { currency: 'coins' as const, amount: 128 } };
    expect(lineSeedsMessage('🎃', split, 'Pip')).toBe("+1 🎃 Pip's seed + 128 🪙 · tap an empty plot to plant");
  });
});

describe('kept plant toasts (D50, W1)', () => {
  it('keeping: 💛 Meet Pip', () => {
    expect(stayMessage('Pip')).toBe('💛 Meet Pip');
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
      text: '🌳 Pip put down roots in the Meadow',
      voice: {
        face: '🫜',
        line: '“So much room. Thank you for all of it.”',
        said: 'Pip says: So much room. Thank you for all of it. Pip put down roots in the Meadow.',
      },
    });
  });

  it('an Eager one says their own line', () => {
    const m = rootsMessage('Bean', 'eager', 'pumpkin');
    expect(typeof m !== 'string' && m.voice.line).toBe('“Look at all this space! Roots, go!”');
  });
});

describe("the master gardener's word (tutorial, D62)", () => {
  it('their line over the gift, at the plot the pumpkin left, read as one sentence', () => {
    expect(guideMessage(5)).toEqual({
      text: '🎁 🌻 Sunflower seed · 💧 1',
      voice: {
        face: '🧑‍🌾',
        line: "“Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive.”",
        said: "The master gardener says: Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive. Gift: a sunflower seed and 1 water.",
      },
      guide: true,
      anchor: { at: 'plot', index: 5 },
    });
  });
});
