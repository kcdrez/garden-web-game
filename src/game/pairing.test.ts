import { describe, expect, it } from 'vitest';
import { spotAt } from './nursery';
import { canRestInstead, restMother, wakeMother, wakeNeedsChoice } from './restSwitch';
import { collectMotherGift, changeMothers, motherGiftStatus } from './mothers';
import { offersPair, pairBlock, pairCandidates, pairPartners, pairingOf, startPairing } from './pairing';
import { settle } from './settle';
import { motherStatesAt } from './wellMothers';
import { motherVoice } from './voice';
import { GIFT_MS, PACE, PAIRING_MS, T0, mother, ok, seq, states, withPairs } from './testing';
import type { GameState } from './state';

/** Pip (0, radish) pairs with Moss (1, pumpkin) at `at`. */
const paired = (s: GameState = withPairs(), at = T0 + 10) => ok(startPairing(s, 0, 1, at, PACE, seq(0.5)));
const END = T0 + 10 + PAIRING_MS;

describe('who can pair', () => {
  it('any other awake rooted radish or pumpkin, the same kind too', () => {
    const s = withPairs();
    expect(pairPartners(s, 0, T0)).toEqual([1, 2, 3, 4]);
    expect(pairBlock(s, 0, T0)).toBeNull();
  });

  it('napping and resting plants are left out, and a napping or resting plant must wake first', () => {
    const s = ok(restMother(withPairs(7), 2, T0 + 1)); // 0 1 3 4 5 awake, 6 napping
    expect(states(s, T0 + 1)).toBe('drinking drinking resting drinking drinking drinking napping');
    expect(pairPartners(s, 0, T0 + 1)).toEqual([1, 3, 4, 5]);
    expect(pairBlock(s, 6, T0 + 1)).toBe('Wake M6 first');
    expect(pairBlock(s, 2, T0 + 1)).toBe('Wake M2 first');
  });

  it('a resting partner doesn\'t block the button: the list shows them, and only an awake one can be picked (D147 item 3)', () => {
    const s = ok(restMother(withPairs(2), 1, T0 + 1));
    expect(pairBlock(s, 0, T0 + 1)).toBeNull();
    expect(pairCandidates(s, 0)).toEqual([1]);
    expect(pairPartners(s, 0, T0 + 1)).toEqual([]);
    expect(startPairing(s, 0, 1, T0 + 1, PACE).ok).toBe(false);
  });

  it('says no one is there to pair with when there is no one else at all', () => {
    expect(pairBlock(withPairs(1), 0, T0)).toBe('No partner in the Meadow yet');
  });

  it('a plant that isn\'t awake hears "Wake … first" before the clearing being busy', () => {
    const s = ok(restMother(paired(withPairs(4)), 2, T0 + 11));
    expect(pairBlock(s, 2, T0 + 11)).toBe('Wake M2 first');
    expect(pairBlock(s, 3, T0 + 11)).toBe('The clearing is busy');
  });

  it('a rooted hybrid has no Pair (and isn\'t a partner); one already pairing shows none', () => {
    const s = changeMothers(withPairs(2), T0, [...withPairs(2).mothers!, mother(2, { plant: 'hybrid' })]);
    expect(offersPair(s, 2)).toBe(false);
    expect(pairPartners(s, 0, T0)).toEqual([1]);
    expect(offersPair(paired(), 0)).toBe(false);
    expect(offersPair(paired(), 2)).toBe(true);
  });

  it('one pairing at a time: the clearing is busy while they pair and while their seedling waits', () => {
    expect(pairBlock(paired(), 2, T0 + 20)).toBe('The clearing is busy');
    expect(pairBlock(paired(), 2, END + 1)).toBe('The clearing is busy');
    expect(startPairing(paired(), 2, 3, T0 + 20, PACE).ok).toBe(false);
  });

  it('refuses a partner who can\'t pair', () => {
    expect(startPairing(withPairs(), 0, 0, T0, PACE)).toEqual({ ok: false, error: "M0 can't be pollinated with them now" });
    expect(startPairing(withPairs(), 0, 9, T0, PACE).ok).toBe(false);
  });
});

describe('pairing', () => {
  it('the clearing holds their seed for one gift\'s time; both say so', () => {
    const s = paired();
    expect(spotAt(s, 0).clearing).toMatchObject({ stage: 'pairing', startedAt: T0 + 10, ms: PAIRING_MS, seedling: { plant: 'hybrid', parents: [0, 1] } });
    expect(s.mothers![0]).toMatchObject({ pairing: true, said: { line: 'paired', at: T0 + 10 } });
    expect(pairingOf(s, 1, T0 + 40)).toEqual({ partner: 0, remainingMs: PAIRING_MS - 30, ms: PAIRING_MS });
    expect(pairingOf(s, 2, T0 + 40)).toBeNull();
    expect(motherVoice(s.mothers![0], 'drinking').moment).toBe('paired');
  });

  it('both skip a gift: their gift clocks stop while they pair, others\' run on', () => {
    const s = paired();
    const left = (st: GameState, i: number, at: number) => {
      const g = motherGiftStatus(st, st.mothers![i], at);
      return g.kind === 'ripening' ? g.remainingMs : 0;
    };
    expect(left(s, 0, T0 + 40)).toBe(GIFT_MS - 10);
    expect(left(s, 2, T0 + 40)).toBe(GIFT_MS - 40);
  });

  it('a ripe gift stays ripe and can be taken; the next one\'s clock starts when the pairing ends', () => {
    const ripeAt = T0 + GIFT_MS;
    let s = paired(withPairs(), ripeAt + 5);
    expect(motherGiftStatus(s, s.mothers![0], ripeAt + 30).kind).toBe('ripe');
    s = ok(collectMotherGift(s, 0, ripeAt + 30, PACE, () => 0));
    const end = ripeAt + 5 + PAIRING_MS;
    const after = settle(s, end + 100);
    expect(after.mothers![0].gift.startedAt).toBe(end);
    expect(after.mothers![0].pausedAt).toBeUndefined();
  });

  it('pairing plants keep their cups, go first in the seat line and never auto-nap', () => {
    // 5 seats: pair M3 and M4, then a plant with an earlier seat arrives: M2 naps, not a parent.
    let s = ok(startPairing(withPairs(), 3, 4, T0 + 10, PACE, seq(0.5)));
    s = changeMothers(s, T0 + 20, [...s.mothers!, mother(5, { seat: 0 })]);
    expect(states(s, T0 + 20)).toBe('drinking drinking napping drinking drinking drinking');
    expect(states(settle(s, T0 + 10 + PAIRING_MS), T0 + 10 + PAIRING_MS)).toBe('drinking drinking drinking drinking napping drinking');
  });

  it('can\'t be set to resting, and isn\'t offered in Who rests instead?', () => {
    const s = settle(paired(withPairs(7)), T0 + 20);
    expect(restMother(s, 0, T0 + 20)).toEqual({ ok: false, error: 'A bee is pollinating M0' });
    const sts = motherStatesAt(s, T0 + 20);
    expect(canRestInstead(s, sts, 0)).toBe(false);
    expect(canRestInstead(s, sts, 2)).toBe(true);
    expect(wakeNeedsChoice(s, 6, T0 + 20)).toBe(true);
    expect(wakeMother(s, 6, T0 + 20, 1)).toEqual({ ok: false, error: 'A bee is pollinating M1' });
    expect(ok(wakeMother(s, 6, T0 + 20, 2)).mothers![2].resting).toBe(true);
  });
});

describe('the hatch: settle closes the pairing at its stored end time', () => {
  it('until then the seed is closed', () => {
    expect(spotAt(settle(paired(), END - 1), 0).clearing!.stage).toBe('pairing');
  });

  it('then the seedling stands in the clearing, new, and both parents say so', () => {
    const s = settle(paired(), END + 5_000);
    expect(spotAt(s, 0).clearing).toEqual({ stage: 'hatched', hatchedAt: END, seedling: spotAt(paired(), 0).clearing!.seedling });
    expect(s.mothers![0].pairing).toBeUndefined();
    expect(s.mothers![1].said).toEqual({ line: 'hatched', at: END });
    expect(motherVoice(s.mothers![1], 'drinking')).toEqual({ moment: 'hatched', at: END });
    // Their gifts resumed at the end: they lost exactly the pairing's time.
    expect(s.mothers![0].gift.startedAt).toBe(T0 + PAIRING_MS);
    expect(s.mothers![0].pausedAt).toBeUndefined();
  });

  it('a seedling\'s colour sits between its parents\'', () => {
    const { colour } = spotAt(paired(), 0).clearing!.seedling;
    expect(colour.hue).toBe(9); // 330° → 48°, the short way round
  });
});

describe('a plant is in one pollination at a time (D212, #203)', () => {
  const RULES = { spots: { start: 2, after: [] } };

  it('a plant a bee is with is no one\'s partner, from any sheet, until the bee leaves', () => {
    const one = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), RULES));
    expect(pairPartners(one, 2, T0 + 1)).toEqual([3, 4]);
    expect(startPairing(one, 2, 0, T0 + 1, PACE, seq(0.5), RULES).ok).toBe(false);
    expect(pairPartners(settle(one, T0 + PAIRING_MS), 2, T0 + PAIRING_MS)).toEqual([0, 1, 3, 4]);
  });
});
