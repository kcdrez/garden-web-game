import { describe, expect, it } from 'vitest';
import { startPairing } from '../../game/pairing';
import { settle } from '../../game/settle';
import { ok, PACE, PAIRING_MS, seq, T0, withPairs } from '../../game/testing';
import { clearingSides, clearingView } from './clearingView';
import { partnerOrder } from './partnerOrder';

// withPairs: 0, 2, 4 radishes; 1, 3 pumpkins; all awake.
describe('the busy clearing as the field draws it (hatch spec §2–3)', () => {
  it('two kinds stand on the side nearer their spot; one kind keeps the first-picked on the left', () => {
    const s = withPairs();
    expect(clearingSides(s, [3, 0])).toEqual([0, 3]);
    expect(clearingSides(s, [0, 3])).toEqual([0, 3]);
    expect(clearingSides(s, [4, 2])).toEqual([4, 2]);
  });

  it('closed: the time left and how far along; open: fresh until met', () => {
    const s = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    const closed = clearingView(s, s.clearing!, T0 + PAIRING_MS / 4);
    expect(closed).toMatchObject({ stage: 'pairing', names: ['M0', 'M1'], remainingMs: PAIRING_MS * 0.75, progress: 0.25, fresh: false });
    const opened = settle(s, T0 + PAIRING_MS + 1);
    expect(clearingView(opened, opened.clearing!, T0 + PAIRING_MS + 1)).toMatchObject({ stage: 'hatched', progress: 1, fresh: true });
    const met = { ...opened, clearing: { ...opened.clearing!, seen: true as const } };
    expect(clearingView(met, met.clearing, T0 + PAIRING_MS + 1).fresh).toBe(false);
  });

  it('the picker lists the other kind first, then the same kind, field order in each', () => {
    expect(partnerOrder(withPairs(), 0, T0)).toEqual([1, 3, 2, 4]);
    expect(partnerOrder(withPairs(), 1, T0)).toEqual([0, 2, 4, 3]);
  });
});
