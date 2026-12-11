import { describe, expect, it } from 'vitest';
import { CORES, FIRST_FRIEND, MEADOW_START, PLAY_PACE } from './content';
import { plantedIn, plantInRow } from './cradle';
import { giftCountedFor, nudgeAfterPairing, nudgedElder, waitingElders } from './elderGifts';
import { takeElderSeed } from './elderSeeds';
import { meadowStart } from './meadowStart';
import { spotAt } from './nursery';
import { startPairing, type PairingRules } from './pairing';
import { nameInRow } from './raising';
import { settle } from './settle';
import type { GameState } from './state';
import { ok, seq, T0 } from './testing';

const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const RULES: PairingRules = { ladder: CORES.slow.pairingLadderMs, bees: MEADOW_START.bees, voices: FIRST_FRIEND.voices };
const start = meadowStart(T0, pace, seq(0.5));
const HOUR = 3_600_000;

/**
 * The newest place in the row, opened by `at` (an hour on is plenty for any ladder step), planted, named and bloomed (on
 * their own, #108).
 */
function raiseNewest(s: GameState, at: number): { s: GameState; at: number; named: GameState } {
  const spot = s.nursery.length - 1;
  const opened = settle(s, at);
  const planted = plantedIn(opened, spot) ? opened : ok(plantInRow(opened, spot, at, MEADOW_START.childGrowMs));
  const sprouted = Math.max(at, plantedIn(planted, spot)!.plantedAt + plantedIn(planted, spot)!.growMs);
  const named = ok(nameInRow(planted, spot, sprouted, pace, 'Fern', seq(0.5)));
  const flowerAt = plantedIn(named, spot)!.friend!.raise!.flowerAt;
  return { s: settle(named, flowerAt), at: flowerAt, named };
}

/** Picked Old Rowan (elder 0); their child, your first friend, is in the Meadow at index 3. */
const picked = ok(takeElderSeed(start, 0, T0, pace, seq(0.5), RULES));
const first = raiseNewest(picked, T0 + HOUR);

describe('the elders\' gifts are earned when a child of theirs blooms (D243)', () => {
  it('none wait before the first pick; after it, every elder but the one you picked', () => {
    expect(waitingElders(start)).toEqual([]);
    expect(waitingElders(picked)).toEqual([1, 2]);
  });

  it('the picked elder gives no gift: their child blooming adds nothing to the row', () => {
    expect(first.s.nursery).toEqual([]);
    expect(first.s.gardener!.given).toEqual([0]);
  });

  it('a bloom of a child earns it: their seed opens on its own at the end of the row, planted at the bloom (#108)', () => {
    const paired = ok(startPairing(first.s, 3, 1, first.at, pace, seq(0.5), RULES));
    const child = raiseNewest(paired, first.at + HOUR);
    expect(child.s.gardener!.given).toEqual([0, 1]);
    const gift = spotAt(child.s, child.s.nursery.length - 1).clearing!;
    expect(gift).toMatchObject({ stage: 'planted', plantedAt: child.at, seedling: { parents: [1, 1] } });
  });

  it('the gift\'s seed is the same however late the bloom is read (rolled from its time and the elder)', () => {
    const paired = ok(startPairing(first.s, 3, 1, first.at, pace, seq(0.5), RULES));
    const child = raiseNewest(paired, first.at + HOUR);
    const late = settle(child.named, child.at + 3 * HOUR);
    const giftOf = (s: GameState) => spotAt(s, s.nursery.length - 1).clearing!.seedling;
    expect(giftOf(late)).toEqual(giftOf(child.s));
  });

  it('each elder is independent: Linden\'s gift leaves Yew\'s waiting, and only the first child earns it', () => {
    const paired = ok(startPairing(first.s, 3, 1, first.at, pace, seq(0.5), RULES));
    const child = raiseNewest(paired, first.at + HOUR);
    expect(waitingElders(child.s)).toEqual([2]);
    const again = raiseNewest(ok(startPairing(child.s, 3, 1, child.at, pace, seq(0.5), RULES)), child.at + HOUR);
    expect(again.s.nursery.length).toBe(child.s.nursery.length); // no second gift
  });

  it('a bloom earns it whatever the timers: no clock, no return', () => {
    expect(settle(first.s, first.at + 100 * HOUR).gardener).toEqual(first.s.gardener);
  });

  it('the picker can tell a pairing counts: with a waiting elder, not with your picked one', () => {
    expect(giftCountedFor(first.s, 3, 1)).toBe(1);
    expect(giftCountedFor(first.s, 2, 3)).toBe(2);
    expect(giftCountedFor(first.s, 3, 0)).toBeNull();
  });
});

describe('the gardener\'s nudge for a loyal player (D243)', () => {
  /** Pair your first friend with Rowan (the picked elder) `n` times, each seed let be (only the count matters). */
  function loyal(n: number): GameState {
    let s = first.s;
    for (let i = 0; i < n; i++) s = ok(startPairing(s, 3, 0, first.at + i * HOUR, pace, seq(0.5), RULES));
    return s;
  }

  it('says nothing before the 3rd pairing of yours (the first pick not counted)', () => {
    expect(nudgedElder(loyal(2))).toBeNull();
  });

  it('after the 3rd it points at one waiting elder, then the next on the next pairing; each once', () => {
    const third = loyal(3);
    expect(nudgedElder(third)).toBe(1);
    const fourth = loyal(4);
    expect(nudgedElder(fourth)).toBe(2);
    expect(fourth.gardener!.nudge!.said).toEqual([1, 2]);
    const fifth = loyal(5);
    expect(nudgedElder(fifth)).toBeNull();
    expect(fifth.gardener!.nudge!.said).toEqual([1, 2]);
  });

  it('stops pointing once that gift is earned, and never points at an earned one', () => {
    const third = loyal(3);
    const earned = { ...third, gardener: { ...third.gardener!, given: [0, 1] } };
    expect(nudgedElder(earned)).toBeNull();
    expect(nudgeAfterPairing({ ...earned, pairings: 5 }).gardener!.nudge!.said).toEqual([1, 2]);
  });

  it('nothing outside the first-friend start', () => {
    const normal = { ...first.s, gardener: undefined, pairings: 9 };
    expect(nudgeAfterPairing(normal)).toBe(normal);
  });
});
