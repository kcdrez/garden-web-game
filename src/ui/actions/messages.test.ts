import { describe, expect, it } from 'vitest';
import { giftMessage, petalMessage, rootsMessage, stayMessage } from './messages';

describe('kept plant toasts (D50, W1)', () => {
  it('keeping: 💛 Meet Pip', () => {
    expect(stayMessage('Pip')).toBe('💛 Meet Pip');
  });

  it('a gift: 🎁 +16 🍯 from Pip (nothing while it ripens)', () => {
    expect(giftMessage({ kind: 'ripe', currency: 'honey', amount: 16 }, 'Pip')).toBe('🎁 +16 🍯 from Pip');
    expect(giftMessage({ kind: 'ripening', remainingMs: 5, progress: 0.5 }, 'Pip')).toBe('');
  });

  it('watering: 💧 Pip is watered.', () => {
    expect(petalMessage('water', 'Pip')).toBe('💧 Pip is watered.');
  });

  it('putting down roots speaks in their voice, read as one sentence', () => {
    expect(rootsMessage('Pip', 'generous', 'radish')).toEqual({
      text: '🌳 Pip put down roots in the meadow',
      voice: {
        face: '🫜',
        line: '“So much room. Thank you for all of it.”',
        said: 'Pip says: So much room. Thank you for all of it. Pip put down roots in the meadow.',
      },
    });
  });

  it('an Eager one says their own line', () => {
    const m = rootsMessage('Bean', 'eager', 'pumpkin');
    expect(typeof m !== 'string' && m.voice.line).toBe('“Look at all this space! Roots, go!”');
  });
});
