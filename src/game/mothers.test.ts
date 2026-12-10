import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, FRIENDS, HOUR, PLANTS } from './content';
import { letItStay } from './friends';
import { giftStatus } from './gifts';
import { collectMotherGift, graduate, renameMother } from './mothers';
import { type GameState } from './state';
import { COLOUR, GIFT_MS, P, PACE, RADISH_READY_MS, T0, ok, seq, states, withFriend, withMothers } from './testing';
import { waterAt } from './well';
import { motherStatesAt } from './wellMothers';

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
    const expected = giftStatus(s, plot.friend!, at);
    expect(expected).toEqual({ kind: 'ripe', currency: 'coins', amount: 192 });
    const g = ok(graduate(s, P, at));
    const mother = g.mothers![0];
    expect(giftStatus(g, mother, at)).toEqual(expected);
    const collected = ok(collectMotherGift(g, 0, at, PACE, seq(0.2)));
    expect(collected.coins).toBe(g.coins + 192);
    expect(collected.mothers![0].gift).toEqual({ startedAt: at, ms: GIFT_MS, roll: 0.2 });
    expect(collectMotherGift(collected, 0, at + GIFT_MS - 1, PACE).ok).toBe(false);
    expect(giftStatus(collected, collected.mothers![0], at + GIFT_MS).kind).toBe('ripe');
    expect(collectMotherGift(collected, 1, at + GIFT_MS, PACE)).toEqual({ ok: false, error: 'No one there.' });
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

describe('graduating into the well', () => {
  /** A ready radish friend on the start plot. */
  function readyFriend(s: GameState, at: number) {
    const plots = s.plots.slice();
    const tile = s.owned.indexOf(true);
    plots[tile] = { plant: 'radish', plantedAt: at - 30_000 };
    const withFriend = ok(letItStay({ ...s, plots, hive: { ...s.hive, built: true }, research: { done: ['soil1'], current: null } }, tile, at, BPLUS_PACE, () => 0.9));
    return { s: withFriend, tile, readyAt: at + 840_000 };
  }

  it('she drinks if a seat is free, else naps with her gift paused from graduation', () => {
    const { s, tile, readyAt } = readyFriend(withMothers(4), T0 + 1000);
    const g = ok(graduate(s, tile, readyAt));
    expect(states(g, readyAt)).toBe('drinking drinking drinking drinking drinking');
    const { s: s2, tile: t2, readyAt: r2 } = readyFriend(g, readyAt + 1);
    const g2 = ok(graduate(s2, t2, r2));
    expect(motherStatesAt(g2, r2)[5]).toBe('napping');
    expect(g2.mothers![5].pausedAt).toBe(r2);
  });

  it('stores her upkeep at the upkeep pace (÷60 → 60/hr: no seat on a 20/hr well)', () => {
    const { s, tile, readyAt } = readyFriend(withMothers(0), T0 + 1000);
    const g = ok(graduate(s, tile, readyAt, { ...BPLUS_PACE, motherUpkeep: 60 }));
    expect(g.mothers![0].upkeep).toBe(60);
    expect(states(g, readyAt)).toBe('napping');
    expect(waterAt(g, readyAt + HOUR).amount).toBe(waterAt(s, readyAt + HOUR).amount);
  });
});

describe('renaming a Rooted friend (KC #27)', () => {
  it('can be renamed any time; an empty name or no one there is refused', () => {
    const s = withMothers(2);
    const renamed = ok(renameMother(s, 1, ' Juniper '));
    expect(renamed.mothers!.map((m) => m.name)).toEqual(['M0', 'Juniper']);
    expect(renameMother(s, 1, ' ')).toEqual({ ok: false, error: 'Your friend needs a name.' });
    expect(renameMother(s, 2, 'Juniper')).toEqual({ ok: false, error: 'No one there.' });
  });
});
