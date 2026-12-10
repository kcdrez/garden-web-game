import { describe, expect, it } from 'vitest';
import { FRIENDS } from './content';
import { canBefriend, canBeKept, friendsUnlocked, keepingLockedFor, keepingOpenFor, friendStage, letItStay, renameFriend, showsKeepHeart, suggestName } from './friends';
import { COLOUR, GIFT_MS, P, PACE, RADISH_GROWN_MS, RADISH_READY_MS, T0, ok, seq, withFriend, withReady } from './testing';
import { harvest } from './harvest';
import { removePlant } from './plots';


describe('let it stay', () => {
  it('opens once the beehive is built (U1)', () => {
    const { s, readyAt } = withReady('radish', false);
    expect(friendsUnlocked(s)).toBe(false);
    expect(canBefriend(s, P, readyAt)).toBe(false);
    expect(letItStay(s, P, readyAt, PACE).ok).toBe(false);
  });

  it('only the kinds in FRIENDS.kinds can be kept (#137)', () => {
    expect(canBeKept('radish')).toBe(true);
    expect(canBeKept('pumpkin')).toBe(true);
    expect(canBeKept('carrot')).toBe(false);
  });

  it('marks a keepable kind only once keeping is open (D103)', () => {
    const closed = withReady('radish', false).s;
    const open = withReady('radish', true).s;
    expect(keepingOpenFor(closed, 'radish')).toBe(false);
    expect(keepingOpenFor(open, 'radish')).toBe(true);
    expect(keepingOpenFor(open, 'carrot')).toBe(false);
  });

  it('a keepable kind is locked until keeping opens, so its words can say what opens it (j1); other kinds never are', () => {
    const closed = withReady('radish', false).s;
    expect(keepingLockedFor(closed, 'radish')).toBe(true);
    expect(keepingLockedFor(closed, 'carrot')).toBe(false);
    expect(keepingLockedFor(withReady('radish', true).s, 'radish')).toBe(false);
  });

  it('a ready keepable tile wears the keep heart until the first plant is kept (D151 item 1b)', () => {
    const { s, readyAt } = withReady();
    expect(showsKeepHeart(s, P, readyAt)).toBe(true);
    expect(showsKeepHeart(withReady('radish', false).s, P, readyAt)).toBe(false);
    expect(showsKeepHeart(withReady('carrot').s, P, readyAt)).toBe(false);
    expect(showsKeepHeart(s, P, readyAt - 1)).toBe(false);
    const kept = ok(letItStay(s, P, readyAt, PACE, seq(0, 0, 0.3)));
    const another = { ...kept, plots: kept.plots.map((p, i) => (i === P + 1 ? { ...s.plots[P]! } : p)) };
    expect(canBefriend(another, P + 1, readyAt)).toBe(true);
    expect(showsKeepHeart(another, P + 1, readyAt)).toBe(false);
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

  it("won't take your last crop when you couldn't plant again", () => {
    const { s, readyAt } = withReady();
    const broke = { ...s, coins: 0, seeds: { ...s.seeds, radish: 0 } };
    expect(letItStay(broke, P, readyAt, PACE)).toEqual({ ok: false, error: 'Sell this one so you can buy seeds' });
    expect(letItStay({ ...broke, coins: 1 }, P, readyAt, PACE).ok).toBe(true);
  });

  it('takes the name the player typed (tidied), and refuses an empty one', () => {
    const { s, readyAt } = withReady();
    const after = ok(letItStay(s, P, readyAt, PACE, seq(0, 0, 0.3), '  Sir  Crunch '));
    expect(after.plots[P]!.friend!.name).toBe('Sir Crunch');
    expect(after.plots[P]!.friend!.personality).toBe('eager');
    expect(letItStay(s, P, readyAt, PACE, seq(0), '   ')).toEqual({ ok: false, error: 'They need a name' });
  });

  it('suggests a name no friend has yet', () => {
    const { s } = withFriend(); // named FRIENDS.names[0]
    expect(suggestName(s, () => 0)).toBe(FRIENDS.names[1]);
  });

  it('can be renamed any time', () => {
    const { s } = withFriend();
    expect(ok(renameFriend(s, P, 'Radi')).plots[P]!.friend!.name).toBe('Radi');
    expect(renameFriend(s, P, ' ')).toEqual({ ok: false, error: 'They need a name' });
    expect(renameFriend(s, P + 1, 'Radi')).toEqual({ ok: false, error: 'No one there' });
  });

  it('rolls the personality 50/50', () => {
    const { s, readyAt } = withReady();
    expect(ok(letItStay(s, P, readyAt, PACE, seq(0, 0.49, 0))).plots[P]!.friend!.personality).toBe('eager');
    expect(ok(letItStay(s, P, readyAt, PACE, seq(0, 0.5, 0))).plots[P]!.friend!.personality).toBe('generous');
  });

  it('Keep → Undo → Keep meets the same personality and first gift (D115)', () => {
    const { s, readyAt } = withReady();
    const first = ok(letItStay(s, P, readyAt, PACE, undefined, 'Pip')).plots[P]!.friend!;
    // Undo puts back the state before the keep; keeping again a moment later rolls nothing new.
    const again = ok(letItStay(s, P, readyAt + 5_000, PACE, undefined, 'Pip')).plots[P]!.friend!;
    expect(again.personality).toBe(first.personality);
    expect(again.gift.roll).toBe(first.gift.roll);
  });

  it('two plants planted apart can roll differently (D115)', () => {
    const { s, readyAt } = withReady();
    const friends = Array.from({ length: 12 }, (_, i) => {
      const plots = s.plots.slice();
      plots[P] = { ...plots[P]!, plantedAt: T0 + i };
      return ok(letItStay({ ...s, plots }, P, readyAt + i, PACE, undefined, 'Pip')).plots[P]!.friend!;
    });
    expect(new Set(friends.map((f) => f.personality)).size).toBe(2);
    expect(new Set(friends.map((f) => f.gift.roll)).size).toBe(12);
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
