import { describe, expect, it } from 'vitest';
import type { Pattern } from '../../game/patterns';
import { sharedPattern } from './sharedPattern';

const RED = { hue: 2, saturation: 75, brightness: 80 };
const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: RED };
const DIPPED: Pattern = { kind: 'dipped', colour: RED };

describe('a pattern a pair\'s pod steps from (B2-1, D223)', () => {
  it('is the pattern all four seeds would wear, never plain', () => {
    expect(sharedPattern({ copies: [SPOTS, SPOTS] }, { copies: [SPOTS, SPOTS] })).toBe('spots');
    expect(sharedPattern({ copies: [PLAIN, PLAIN] }, { copies: [PLAIN, PLAIN] })).toBeNull();
    expect(sharedPattern({}, { copies: [SPOTS, SPOTS] })).toBeNull();
  });

  it('none for two carriers (their pod is mixed) or the ring\'s last (it stops)', () => {
    expect(sharedPattern({ copies: [PLAIN, SPOTS] }, { copies: [PLAIN, SPOTS] })).toBeNull();
    expect(sharedPattern({ copies: [DIPPED, DIPPED] }, { copies: [DIPPED, DIPPED] })).toBeNull();
  });
});
