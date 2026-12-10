import { describe, expect, it } from 'vitest';
import { startPairing } from '../../game/pairing';
import { settle } from '../../game/settle';
import { ok, PACE, PAIRING_MS, seq, T0, withPairs } from '../../game/testing';
import { clearingStop, clearingView } from './clearingView';
import { partnerOrder } from './partnerOrder';

// withPairs: 0, 2, 4 radishes; 1, 3 pumpkins; all awake.
describe('the busy clearing as the field draws it (hatch spec §2–3)', () => {
  it('the bee\'s stops: the first-picked is 1, their partner 2, anyone else none; none while the clearing is empty', () => {
    expect(clearingStop(withPairs(), 3)).toBeNull();
    const s = ok(startPairing(withPairs(), 3, 0, T0, PACE, seq(0.5)));
    expect([clearingStop(s, 3), clearingStop(s, 0), clearingStop(s, 1)]).toEqual([1, 2, null]);
    const opened = settle(s, T0 + PAIRING_MS + 1);
    expect(clearingStop(opened, 0)).toBe(2);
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
