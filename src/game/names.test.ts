import { describe, expect, it } from 'vitest';
import { NAMES } from './content';
import { cleanName, renameGarden } from './names';
import { newGame } from './state';
import { T0, ok } from './testing';

describe('names', () => {
  it('tidies a typed name: trimmed, single spaces, not too long', () => {
    expect(cleanName('  Juniper   Hollow ')).toBe('Juniper Hollow');
    expect(cleanName('x'.repeat(40))).toHaveLength(NAMES.maxLength);
    expect(cleanName('   ')).toBeNull();
  });

  it('a new garden is "My Garden" until you name it', () => {
    const s = newGame(T0);
    expect(s.gardenName).toBe('My Garden');
    expect(ok(renameGarden(s, ' Juniper Hollow ')).gardenName).toBe('Juniper Hollow');
    expect(renameGarden(s, '  ')).toEqual({ ok: false, error: 'Your garden needs a name.' });
  });
});
