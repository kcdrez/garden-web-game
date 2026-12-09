import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, FRIENDS, GARDEN, PLANTS, type PlantId } from './content';
import type { Rng } from './colour';
import { canBefriend, collectGift, friendsUnlocked, giftLabel, giftStatus, letItStay, pickCurrency } from './friends';
import { harvest, newGame, removePlant, type GameState, type Result } from './state';

const P = GARDEN.startPlot;
const T0 = 1_000_000;
const PACE = BPLUS_PACE; // gifts ÷720: a 12 h gift ripens in 1 real minute
const GIFT_MS = 60_000;
const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};
/** Returns these numbers in turn (letItStay draws: name, personality, gift roll). */
const seq = (...xs: number[]): Rng => {
  let i = 0;
  return () => xs[i++ % xs.length];
};
const COLOUR = { hue: 350, saturation: 70, brightness: 60 };

/** A game with a pumpkin already harvested and a `plant` on the start plot, ready at `readyAt`. */
function withReady(plant: PlantId = 'radish', unlocked = true): { s: GameState; readyAt: number } {
  const s = newGame(T0);
  const plots = s.plots.slice();
  plots[P] = { plant, plantedAt: T0, colour: COLOUR };
  return { s: { ...s, plots, harvested: { ...s.harvested, pumpkin: unlocked ? 1 : 0 } }, readyAt: T0 + PLANTS[plant].growMs };
}

/** A friend on the start plot: `personality` 0 → Eager, 0.5+ → Generous; `roll` is her first gift's. */
function withFriend(plant: PlantId = 'radish', personality = 0, roll = 0) {
  const { s, readyAt } = withReady(plant);
  return { s: ok(letItStay(s, P, readyAt, PACE, seq(0, personality, roll))), at: readyAt };
}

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

describe('gifts', () => {
  it('ripen after the paced gift time, then wait', () => {
    const { s, at } = withFriend();
    const friend = s.plots[P]!.friend!;
    expect(giftStatus(s.plots[P]!, friend, at + GIFT_MS / 4)).toEqual({ kind: 'ripening', remainingMs: GIFT_MS * 0.75, progress: 0.25 });
    expect(giftStatus(s.plots[P]!, friend, at + GIFT_MS).kind).toBe('ripe');
    expect(giftStatus(s.plots[P]!, friend, at + 100 * GIFT_MS)).toEqual(giftStatus(s.plots[P]!, friend, at + GIFT_MS));
  });

  it('one roll on her odds picks the currency for the whole bundle', () => {
    const eager = { coins: 50, honey: 40, notes: 10 };
    expect(pickCurrency(eager, 0)).toBe('coins');
    expect(pickCurrency(eager, 0.49)).toBe('coins');
    expect(pickCurrency(eager, 0.5)).toBe('honey');
    expect(pickCurrency(eager, 0.89)).toBe('honey');
    expect(pickCurrency(eager, 0.9)).toBe('notes');
    expect(pickCurrency(eager, 0.999999)).toBe('notes');
    const generous = { coins: 34, honey: 33, notes: 33 };
    expect(pickCurrency(generous, 0.33)).toBe('coins');
    expect(pickCurrency(generous, 0.34)).toBe('honey');
    expect(pickCurrency(generous, 0.67)).toBe('notes');
  });

  it('are 6 portions of 0.1× her plot\'s crop earnings, converted at D27 rates (radish)', () => {
    // 1 min gift ÷ 10 s radish × 4 🪙 × 0.1 = 2.4 🪙 a portion; × 6 = 14.4.
    const contents = (personality: number, roll: number) => {
      const { s, at } = withFriend('radish', personality, roll);
      return giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS);
    };
    expect(contents(0, 0.1)).toEqual({ kind: 'ripe', currency: 'coins', amount: 14 });
    expect(contents(0, 0.6)).toEqual({ kind: 'ripe', currency: 'honey', amount: 3 }); // 14.4 ÷ 5
    expect(contents(0, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 4 }); // 14.4 ÷ 4
    expect(contents(0.5, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 4 });
  });

  it('size by her own kind (pumpkin: 1 min ÷ 5 min × 95 🪙 × 0.1 × 6 = 11.4)', () => {
    const { s, at } = withFriend('pumpkin', 0, 0.1);
    expect(giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 11 });
  });

  it('are at least 1', () => {
    const { s, readyAt } = withReady();
    const fast = { ...PACE, gifts: 72_000 }; // a 600 ms gift: 0.144 🪙 of radish
    const after = ok(letItStay(s, P, readyAt, fast, seq(0, 0, 0.6)));
    expect(giftStatus(after.plots[P]!, after.plots[P]!.friend!, readyAt + 600)).toEqual({ kind: 'ripe', currency: 'honey', amount: 1 });
  });

  it('collect into your currencies and start the next gift', () => {
    const { s, at } = withFriend('radish', 0, 0.6); // honey
    const t = at + 5 * GIFT_MS; // she waited
    const after = ok(collectGift(s, P, t, PACE, seq(0.95)));
    expect(after.honey).toBe(s.honey + 3);
    expect(after.coins).toBe(s.coins);
    expect(after.plots[P]!.friend!.gift).toEqual({ startedAt: t, ms: GIFT_MS, roll: 0.95 });
    expect(after.plots[P]!.friend!.name).toBe(s.plots[P]!.friend!.name);
    // The next one is notes.
    const next = ok(collectGift(after, P, t + GIFT_MS, PACE));
    expect(next.notes).toBe(after.notes + 4);
  });

  it("can't be collected while ripening, or where there's no friend", () => {
    const { s, at } = withFriend();
    expect(collectGift(s, P, at + GIFT_MS - 1, PACE).ok).toBe(false);
    expect(collectGift(s, P + 1, at + GIFT_MS, PACE).ok).toBe(false);
  });

  it('show a glance label while ripening', () => {
    expect(giftLabel({ coins: 50, honey: 40, notes: 10 })).toBe('coins and honey');
    expect(giftLabel({ coins: 34, honey: 33, notes: 33 })).toBe('a bit of everything');
    expect(giftLabel({ coins: 10, honey: 60, notes: 30 })).toBe('honey and notes');
  });
});
