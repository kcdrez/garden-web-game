import { beforeEach, describe, expect, it } from 'vitest';
import { PLANTS, RESEARCH } from './content';
import { pickUpPot, setDownPot } from './loosePots';
import { plantHerb } from './pots';
import { startResearch } from './research';
import { settle } from './settle';
import { T0, herbal, ok, withHerbs } from './testing';

// Herbs are off for B (D167); these tests cover them, so turn them on.
beforeEach(withHerbs);

const C = 6;

describe('loose pots (D52)', () => {
  it('finishing Herbs 1 gives one pot, already built, waiting by the bed', () => {
    const h = herbal();
    const before = { ...h, loosePots: 0, honey: 1000, notes: 1000, hive: { ...h.hive, built: true },
      research: { done: h.research.done.filter((id) => id !== 'herbs1'), current: null } };
    const s = ok(startResearch(before, 'herbs1', T0));
    expect(settle(s, T0 + RESEARCH.herbs1.durationMs - 1).loosePots).toBe(0);
    expect(settle(s, T0 + RESEARCH.herbs1.durationMs).loosePots).toBe(1);
  });

  it('set down: instant and free, on a free corner with an open plot; needs a loose pot', () => {
    const s = ok(setDownPot(herbal(), C, T0));
    expect(s.pots[C]).toEqual({ herb: null });
    expect(s.loosePots).toBe(0);
    expect(s.coins).toBe(herbal().coins);
    expect(setDownPot(s, 7, T0)).toEqual({ ok: false, error: 'No pot waiting by the bed' });
    expect(setDownPot({ ...s, loosePots: 1 }, C, T0).ok).toBe(false);
  });

  it('pick up: the pot waits by the bed again, empty', () => {
    const s = ok(pickUpPot(ok(setDownPot(herbal(), C, T0)), C, T0));
    expect(s.pots[C]).toBeNull();
    expect(s.loosePots).toBe(1);
    expect(pickUpPot(s, C, T0).ok).toBe(false);
  });

  it('picking up digs the herb up first: seed back only if it has not given anything yet', () => {
    const planted = ok(plantHerb(ok(setDownPot(herbal(), C, T0)), C, 'basil', T0));
    const early = ok(pickUpPot(planted, C, T0 + 1));
    expect(early.seeds.basil).toBe(planted.seeds.basil + 1);
    expect(early.loosePots).toBe(1);
    const late = ok(pickUpPot(planted, C, T0 + PLANTS.basil.growMs));
    expect(late.seeds.basil).toBe(planted.seeds.basil);
    expect(late.pots[C]).toBeNull();
  });
});
