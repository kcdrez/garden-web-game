import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, FRIENDS, GARDEN, PLANTS, type PlantId } from './content';
import type { Rng } from './colour';
import {
  canBefriend, collectGift, collectMotherGift, fillPetal, fillPetalBlock, friendsUnlocked, friendStage, giftDetails, giftLabel, giftOdds,
  giftStatus, graduate, letItStay, oddsPercent, petalFilled, pickCurrency,
} from './friends';
import { harvest, newGame, removePlant, type GameState, type Result } from './state';

const P = GARDEN.startPlot;
const T0 = 1_000_000;
const PACE = BPLUS_PACE; // gifts ÷720: a 12 h gift ripens in 1 real minute
const GIFT_MS = 60_000;
// Stages ÷720: radish Grown at 56 h → 280 s, ready at 7 d → 840 s; pumpkin 7 d → 840 s, 21 d → 2520 s.
const RADISH_GROWN_MS = 280_000;
const RADISH_READY_MS = 840_000;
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

});

describe('gift label', () => {
  const label = (coins: number, honey: number, notes: number) => giftLabel({ coins, honey, notes });

  it('reads the personalities as the design does', () => {
    expect(label(50, 40, 10)).toBe('coins and honey'); // Eager
    expect(label(34, 33, 33)).toBe('a bit of everything'); // Generous
    expect(label(70, 20, 10)).toBe('mostly coins');
    expect(label(15, 70, 15)).toBe('mostly honey');
    expect(label(10, 10, 80)).toBe('mostly notes');
    expect(label(30, 30, 40)).toBe('a bit of everything');
  });

  it('takes the first rule that fits, at the thresholds', () => {
    expect(label(60, 30, 10)).toBe('mostly coins'); // 1. A ≥ 60 beats 2.
    expect(label(59, 26, 15)).toBe('coins and honey'); // 2. C ≤ 15
    expect(label(50, 34, 16)).toBe('a bit of everything, extra coins'); // 4.
    expect(label(40, 31, 29)).toBe('a bit of everything'); // 3. A − C ≤ 15 (11)
    expect(label(41, 34, 25)).toBe('a bit of everything, extra coins'); // A − C = 16, A − B = 7
    expect(label(41, 36, 23)).toBe('a bit of everything, extra coins and honey'); // A − B = 5
    expect(label(20, 44, 36)).toBe('a bit of everything, extra honey'); // A − B = 8
  });

  it('breaks ties in the order coins, honey, notes', () => {
    expect(label(45, 45, 10)).toBe('coins and honey');
    expect(label(10, 45, 45)).toBe('honey and notes');
    expect(label(42, 16, 42)).toBe('a bit of everything, extra coins and notes');
  });
});

describe('the 💧 petal', () => {
  /** A friend whose well holds `water`, `ms` into her first gift. */
  function friendWithWater(water: number, personality = 0, roll = 0) {
    const { s, at } = withFriend('radish', personality, roll);
    return { s: { ...s, water: { amount: water, updatedAt: at } }, at };
  }

  it('costs 💧 5 from the well and fills for the gift on its way', () => {
    const { s, at } = friendWithWater(12);
    const after = ok(fillPetal(s, P, 'water', at + 1000));
    expect(after.water).toEqual({ amount: 7, updatedAt: at + 1000 });
    expect(petalFilled(after.plots[P]!.friend!, 'water', at + 1000)).toBe(true);
  });

  it("is refused when the well is short, already filled, or there's no friend", () => {
    const { s, at } = friendWithWater(4);
    expect(fillPetalBlock(s, P, 'water', at)).toBe('Need 5 💧');
    expect(fillPetal(s, P, 'water', at).ok).toBe(false);
    const full = ok(fillPetal({ ...s, water: { amount: 10, updatedAt: at } }, P, 'water', at));
    expect(fillPetalBlock(full, P, 'water', at)).toBe('Already filled');
    expect(fillPetal(full, P, 'water', at).ok).toBe(false);
    expect(fillPetal(s, P + 1, 'water', at).ok).toBe(false);
  });

  it('tilts Eager to honey: 50/60/10 of 120 → 42/50/8, label flips, +1 portion', () => {
    const { s, at } = friendWithWater(10);
    const before = s.plots[P]!.friend!;
    expect(giftLabel(oddsPercent(giftOdds(before)))).toBe('coins and honey');
    const friend = ok(fillPetal(s, P, 'water', at)).plots[P]!.friend!;
    expect(giftOdds(friend)).toEqual({ coins: 50, honey: 60, notes: 10 });
    expect(oddsPercent(giftOdds(friend))).toEqual({ coins: 42, honey: 50, notes: 8 });
    expect(giftLabel(oddsPercent(giftOdds(friend)))).toBe('honey and coins');
    expect(giftDetails(friend)).toEqual({
      personality: 'eager',
      base: { coins: 50, honey: 40, notes: 10 },
      petals: [{ petal: 'water', currency: 'honey', weight: 20, portions: 1 }],
      percent: { coins: 42, honey: 50, notes: 8 },
      portions: { base: 6, total: 7 },
    });
    expect(giftDetails(before).portions).toEqual({ base: 6, total: 6 });
    expect(giftDetails(before).percent).toEqual({ coins: 50, honey: 40, notes: 10 });
  });

  it('steers the roll already drawn and grows the bundle (radish: 7 × 2.4 = 16.8 🪙)', () => {
    // Roll 0.45: coins on Eager (< 0.5), honey once the petal moves the line to 50/120 ≈ 0.417.
    const { s, at } = friendWithWater(10, 0, 0.45);
    const plain = giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS);
    expect(plain).toEqual({ kind: 'ripe', currency: 'coins', amount: 14 });
    const filled = ok(fillPetal(s, P, 'water', at + 1000));
    expect(giftStatus(filled.plots[P]!, filled.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'honey', amount: 3 }); // 16.8 ÷ 5
    const coinsRoll = ok(fillPetal(friendWithWater(10, 0, 0.1).s, P, 'water', at));
    expect(giftStatus(coinsRoll.plots[P]!, coinsRoll.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 17 });
  });

  it('clears when the gift ripens: the ripe gift keeps it, the next one starts empty', () => {
    const { s, at } = friendWithWater(20, 0, 0.1);
    const filled = ok(fillPetal(s, P, 'water', at));
    const friend = filled.plots[P]!.friend!;
    expect(petalFilled(friend, 'water', at + GIFT_MS - 1)).toBe(true);
    expect(petalFilled(friend, 'water', at + GIFT_MS)).toBe(false);
    expect(fillPetalBlock(filled, P, 'water', at + GIFT_MS)).toBe('Collect her gift first');
    const collected = ok(collectGift(filled, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(collected.coins).toBe(filled.coins + 17);
    const next = collected.plots[P]!.friend!;
    expect(petalFilled(next, 'water', at + GIFT_MS)).toBe(false);
    expect(giftDetails(next).portions.total).toBe(6);
    expect(fillPetalBlock(collected, P, 'water', at + GIFT_MS)).toBeNull();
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
