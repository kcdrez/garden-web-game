import { describe, expect, it } from 'vitest';
import { spotAt } from '../../game/nursery';
import { startPairing } from '../../game/pairing';
import { settle } from '../../game/settle';
import { ok, PACE, PAIRING_MS, seq, T0, withPairs } from '../../game/testing';
import { justHatched } from './useHatchToast';

describe('the hatch toast (D149)', () => {
  it('fires only as the seed opens, not while it waits or once it has', () => {
    const pairing = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    const hatched = settle(pairing, T0 + PAIRING_MS + 1);
    expect(justHatched(spotAt(pairing, 0).clearing, spotAt(hatched, 0).clearing)).toBe(true);
    expect(justHatched(null, spotAt(pairing, 0).clearing)).toBe(false);
    expect(justHatched(spotAt(hatched, 0).clearing, spotAt(hatched, 0).clearing)).toBe(false);
    expect(justHatched(spotAt(hatched, 0).clearing, null)).toBe(false);
  });
});
