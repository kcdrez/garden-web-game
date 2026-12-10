import { describe, expect, it } from 'vitest';
import { restMother } from '../../game/restSwitch';
import { ok, T0, withPairs } from '../../game/testing';
import { partnerOrder } from './partnerOrder';

// withPairs: 0, 2, 4 radishes; 1, 3 pumpkins; all awake.
const indexes = (spots: { index: number }[]) => spots.map((p) => p.index);

describe('the partner list (hatch spec §1, D147 item 3)', () => {
  it('lists the other kind first, then the same kind, field order in each', () => {
    expect(indexes(partnerOrder(withPairs(), 0, T0))).toEqual([1, 3, 2, 4]);
    expect(indexes(partnerOrder(withPairs(), 1, T0))).toEqual([0, 2, 4, 3]);
  });

  it('puts resting partners last, marked not awake', () => {
    const s = ok(restMother(withPairs(), 1, T0 + 1));
    expect(partnerOrder(s, 0, T0 + 1)).toEqual([
      { index: 3, awake: true }, { index: 2, awake: true }, { index: 4, awake: true }, { index: 1, awake: false },
    ]);
  });
});
