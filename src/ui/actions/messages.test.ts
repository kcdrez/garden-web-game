import { describe, expect, it } from 'vitest';
import { petalMessage, rootsMessage, stayMessage } from './messages';

describe('kept plant toasts (D50, W1)', () => {
  it('keeping: 💛 Meet Pip', () => {
    expect(stayMessage('Pip')).toBe('💛 Meet Pip');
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
