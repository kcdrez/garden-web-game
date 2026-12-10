import { describe, expect, it } from 'vitest';
import { quoted, saysText } from './labels';

describe('the voice’s words around a line (D50)', () => {
  it('shows a line in curly quotes', () => {
    expect(quoted('I think I’m ready.')).toBe('“I think I’m ready.”');
  });

  it('is read as "Pip says: …"', () => {
    expect(saysText('Pip', 'I like that. Thank you.')).toBe('Pip says: I like that. Thank you.');
  });
});
