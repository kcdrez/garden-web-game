import { describe, expect, it } from 'vitest';
import { FRIENDS, PLANTS } from './content';
import { canBefriend, collectMotherGift, friendsUnlocked, friendStage, graduate, letItStay } from './friends';
import { COLOUR, GIFT_MS, P, PACE, T0, ok, seq, withFriend, withReady } from './testing';
import { harvest } from './harvest';
import { removePlant } from './plots';
import { giftStatus } from './gifts';

// Stages ÷720: radish Grown at 56 h → 280 s, ready at 7 d → 840 s; pumpkin 7 d → 840 s, 21 d → 2520 s.
const RADISH_GROWN_MS = 280_000;
const RADISH_READY_MS = 840_000;

describe('let it stay', () => {
  it('opens after the first pumpkin harvest', () => {
    const { s, readyAt } = withReady('radish', false);
    expect(friendsUnlocked(s)).toBe(false);
    expect(canBefriend(s, P, readyAt)).toBe(false);
    expect(letItStay(s, P, readyAt, PACE).ok).toBe(false);
  });

  it('keeps a ready radish as a named friend with a personality, her colour, and a gift on the way', () => {
    const { s, readyAt } = withReady();
    expect(canBefriend(s, P, readyAt)).toBe(true);
    const after = ok(letItStay(s, P, readyAt, PACE, seq(0, 0, 0.3)));
    const plot = after.plots[P]!;
    expect(plot.plant).toBe('radish');
    expect(plot.colour).toEqual(COLOUR);
    expect(plot.friend).toEqual({
      name: FRIENDS.names[0], personality: 'eager', since: readyAt,
      gift: { startedAt: readyAt, ms: GIFT_MS, roll: 0.3 },
      stages: { grownMs: RADISH_GROWN_MS, readyMs: RADISH_READY_MS },
    });
  });

  it('rolls the personality 50/50', () => {
    const { s, readyAt } = withReady();
    expect(ok(letItStay(s, P, readyAt, PACE, seq(0, 0.49, 0))).plots[P]!.friend!.personality).toBe('eager');
    expect(ok(letItStay(s, P, readyAt, PACE, seq(0, 0.5, 0))).plots[P]!.friend!.personality).toBe('generous');
  });

  it('works for pumpkins, not for other kinds', () => {
    const pumpkin = withReady('pumpkin');
    expect(letItStay(pumpkin.s, P, pumpkin.readyAt, PACE).ok).toBe(true);
    const carrot = withReady('lettuce');
    expect(canBefriend(carrot.s, P, carrot.readyAt)).toBe(false);
    expect(letItStay(carrot.s, P, carrot.readyAt, PACE).ok).toBe(false);
  });

  it('needs a ready plant', () => {
    const { s, readyAt } = withReady();
    expect(letItStay(s, P, readyAt - 1, PACE).ok).toBe(false);
  });

  it('gives each friend a name no other friend has, while names last', () => {
    const { s, readyAt } = withReady();
    const plots = s.plots.slice();
    plots[P + 1] = { plant: 'radish', plantedAt: T0 };
    const first = ok(letItStay({ ...s, plots, owned: s.owned.map((o, i) => o || i === P + 1) }, P, readyAt, PACE, seq(0)));
    const second = ok(letItStay(first, P + 1, readyAt, PACE, seq(0)));
    expect(second.plots[P + 1]!.friend!.name).toBe(FRIENDS.names[1]);
  });

  it('stores the gift time paced when it starts', () => {
    const { s, readyAt } = withReady();
    const after = ok(letItStay(s, P, readyAt, { ...PACE, gifts: 60 }, seq(0)));
    expect(after.plots[P]!.friend!.gift.ms).toBe(12 * 60_000);
  });

  it("can't be harvested out or dug up once named", () => {
    const { s, at } = withFriend();
    expect(harvest(s, P, at).ok).toBe(false);
    expect(removePlant(s, P, at).ok).toBe(false);
    expect(letItStay(s, P, at, PACE).ok).toBe(false);
  });
});

describe('stages', () => {
  it('a radish is a Friend, then Grown at ~2⅓ design days, then ready at 7 (paced ÷720)', () => {
    const { s, at } = withFriend();
    const plot = s.plots[P]!;
    expect(friendStage(plot, plot.friend!, at)).toEqual({ kind: 'friend', grownInMs: RADISH_GROWN_MS });
    expect(friendStage(plot, plot.friend!, at + RADISH_GROWN_MS - 1)).toEqual({ kind: 'friend', grownInMs: 1 });
    expect(friendStage(plot, plot.friend!, at + RADISH_GROWN_MS)).toEqual({ kind: 'grown', readyInMs: RADISH_READY_MS - RADISH_GROWN_MS });
    expect(friendStage(plot, plot.friend!, at + RADISH_READY_MS)).toEqual({ kind: 'ready' });
    expect(friendStage(plot, plot.friend!, at + 100 * RADISH_READY_MS)).toEqual({ kind: 'ready' });
  });

  it('a pumpkin takes 7 and 21 design days', () => {
    const { s, at } = withFriend('pumpkin');
    expect(s.plots[P]!.friend!.stages).toEqual({ grownMs: 840_000, readyMs: 2_520_000 });
    expect(friendStage(s.plots[P]!, s.plots[P]!.friend!, at + 840_000).kind).toBe('grown');
  });

  it('stores the stage times paced when she stays, so a pace change later moves nothing', () => {
    const { s, readyAt } = withReady();
    const slow = ok(letItStay(s, P, readyAt, { ...PACE, friendStages: 60 }, seq(0)));
    expect(slow.plots[P]!.friend!.stages).toEqual({ grownMs: RADISH_GROWN_MS * 12, readyMs: RADISH_READY_MS * 12 });
  });

  it('a friend saved before stages existed reads at the default pace', () => {
    const { s, at } = withFriend();
    const { stages: _, ...old } = s.plots[P]!.friend!;
    expect(friendStage(s.plots[P]!, old, at + RADISH_GROWN_MS).kind).toBe('grown');
  });
});

describe('graduation and mothers', () => {
  /** A radish friend (Eager, gift roll 0) who is ready to graduate at `at`. */
  function ready() {
    const f = withFriend('radish', 0, 0);
    return { s: f.s, at: f.at + RADISH_READY_MS, since: f.at };
  }

  it('only a ready friend can graduate', () => {
    const { s, since } = ready();
    expect(graduate(s, P, since + RADISH_READY_MS - 1)).toEqual({ ok: false, error: `${FRIENDS.names[0]} isn't ready yet.` });
    expect(graduate(s, P + 1, since + RADISH_READY_MS).ok).toBe(false);
  });

  it('frees her plot and moves her to the mothers with her name, personality, kind and colour', () => {
    const { s, at, since } = ready();
    const friend = s.plots[P]!.friend!;
    const after = ok(graduate(s, P, at));
    expect(after.plots[P]).toBeNull();
    expect(after.mothers).toEqual([
      { name: friend.name, personality: 'eager', plant: 'radish', colour: COLOUR, since, graduatedAt: at, gift: friend.gift, upkeep: 1 },
    ]);
  });

  it('keeps her ripe gift through graduation; collecting it pays like a friend and starts the next', () => {
    const { s, at } = ready();
    const plot = s.plots[P]!;
    const expected = giftStatus(plot, plot.friend!, at);
    expect(expected).toEqual({ kind: 'ripe', currency: 'coins', amount: 14 });
    const g = ok(graduate(s, P, at));
    const mother = g.mothers![0];
    expect(giftStatus(mother, mother, at)).toEqual(expected);
    const collected = ok(collectMotherGift(g, 0, at, PACE, seq(0.2)));
    expect(collected.coins).toBe(g.coins + 14);
    expect(collected.mothers![0].gift).toEqual({ startedAt: at, ms: GIFT_MS, roll: 0.2 });
    expect(collectMotherGift(collected, 0, at + GIFT_MS - 1, PACE).ok).toBe(false);
    expect(giftStatus(collected.mothers![0], collected.mothers![0], at + GIFT_MS).kind).toBe('ripe');
    expect(collectMotherGift(collected, 1, at + GIFT_MS, PACE)).toEqual({ ok: false, error: 'No mother there.' });
  });

  it('adds later mothers after earlier ones, and new friends avoid mothers\' names', () => {
    const { s, at } = ready();
    const g = ok(graduate(s, P, at));
    const plots = g.plots.slice();
    plots[P] = { plant: 'radish', plantedAt: at - PLANTS.radish.growMs, colour: COLOUR };
    const friend2 = ok(letItStay({ ...g, plots }, P, at, PACE, seq(0)));
    expect(friend2.plots[P]!.friend!.name).toBe(FRIENDS.names[1]);
    const g2 = ok(graduate(friend2, P, at + RADISH_READY_MS));
    expect(g2.mothers!.map((m) => m.name)).toEqual([FRIENDS.names[0], FRIENDS.names[1]]);
  });
});
