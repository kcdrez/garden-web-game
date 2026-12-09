import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, MOTHERS, RESEARCH, WELL_BATCHES, WELL_LEVELS } from './content';
import { drinkingUpkeep, flowPerHour, giftClock, motherStates, plantingBatch, seatsFor, syncPauses } from './drinking';
import { collectMotherGift, graduate, letItStay, motherGiftStatus } from './friends';
import { motherStatesAt, restMother, wakeMother, wakeNeedsChoice, wellMothers } from './mothers';
import { changeMothers, newGame, settle, waterAt, wellBatch, type GameState, type Mother, type Result } from './state';

const T0 = 1_000_000;
const MIN = 60_000;
const HOUR = 60 * MIN;
const GIFT_MS = MIN; // 12 h ÷ 720
const BASE = WELL_BATCHES[0]; // +5 every 15 min = 20/hr → 5 seats at 1/hr
const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};

/** Mother `i` graduated at T0 + i (so lower i is older); her gift started at T0. */
const mother = (i: number, extra: Partial<Mother> = {}): Mother => ({
  name: `M${i}`, personality: 'eager', plant: 'radish', since: 0, graduatedAt: T0 + i,
  gift: { startedAt: T0, ms: GIFT_MS, roll: 0 }, upkeep: 1, ...extra,
});

/** A new game at T0 with `n` mothers, pauses synced at T0. Water starts at 24 of 160. */
function withMothers(n: number, extra: (i: number) => Partial<Mother> = () => ({})): GameState {
  return changeMothers(newGame(T0), T0, Array.from({ length: n }, (_, i) => mother(i, extra(i))));
}

const states = (s: GameState, at: number) => motherStatesAt(s, at).join(' ');

describe('seats and who drinks', () => {
  it('seats are a quarter of the flow ÷ upkeep: 20/24/30/40 per hour → 5/6/7/10 at 1/hr', () => {
    expect(WELL_BATCHES.map(flowPerHour)).toEqual([20, 24, 30, 40]);
    expect(WELL_BATCHES.map((b) => seatsFor(b, MOTHERS.upkeepPerHour))).toEqual([5, 6, 7, 10]);
    expect(seatsFor(BASE, 60)).toBe(0);
  });

  it('the oldest awake mothers drink; the newest nap first', () => {
    const ms = [mother(6), mother(0), mother(3), mother(1), mother(5), mother(2), mother(4)];
    expect(motherStates(ms, BASE)).toEqual(['napping', 'drinking', 'drinking', 'drinking', 'napping', 'drinking', 'drinking']);
  });

  it('resting mothers take no seat: the next napping one drinks instead', () => {
    const ms = Array.from({ length: 7 }, (_, i) => mother(i, i === 1 ? { resting: true } : {}));
    expect(motherStates(ms, BASE)).toEqual(['drinking', 'resting', 'drinking', 'drinking', 'drinking', 'drinking', 'napping']);
  });

  it('the seat line goes by `seat` when set, else graduation time', () => {
    const ms = Array.from({ length: 6 }, (_, i) => mother(i, i === 5 ? { seat: T0 - 1 } : {}));
    expect(motherStates(ms, BASE)).toEqual(['drinking', 'drinking', 'drinking', 'drinking', 'napping', 'drinking']);
  });

  it('a mother whose upkeep does not fit stops the line (no newer one skips ahead)', () => {
    const ms = [mother(0, { upkeep: 4 }), mother(1, { upkeep: 4 }), mother(2, { upkeep: 1 })];
    expect(motherStates(ms, BASE)).toEqual(['drinking', 'napping', 'napping']);
  });

  it('mothers from before step 5 (no upkeep stored) use the content upkeep', () => {
    const { upkeep: _, ...old } = mother(0);
    expect(drinkingUpkeep([old], BASE)).toBe(MOTHERS.upkeepPerHour);
  });
});

describe('water: upkeep comes off each batch, planting keeps at least ¾', () => {
  it('each batch arrives less the drinking mothers\' upkeep for its interval', () => {
    expect(plantingBatch(BASE, [])).toBe(BASE);
    expect(plantingBatch(BASE, Array.from({ length: 3 }, (_, i) => mother(i)))).toEqual({ everyMs: BASE.everyMs, amount: 5 - 0.75 });
    // 7 mothers, 5 drink: 5 × ¼ h = 1.25 off each batch.
    expect(plantingBatch(BASE, Array.from({ length: 7 }, (_, i) => mother(i))).amount).toBe(3.75);
  });

  it('planting never gets less than ¾ of any batch, for any number of mothers or upkeep', () => {
    for (const batch of WELL_BATCHES) {
      for (const upkeep of [0.5, 1, 2, 3, 4, 7]) {
        for (let n = 0; n <= 30; n++) {
          const ms = Array.from({ length: n }, (_, i) => mother(i, { upkeep }));
          expect(plantingBatch(batch, ms).amount).toBeGreaterThanOrEqual(batch.amount * MOTHERS.plantingShare - 1e-9);
        }
      }
    }
  });

  it('napping and resting mothers cost nothing', () => {
    const resting = Array.from({ length: 4 }, (_, i) => mother(i, { resting: true }));
    expect(plantingBatch(BASE, resting).amount).toBe(5);
    const crowd = Array.from({ length: 50 }, (_, i) => mother(i));
    expect(drinkingUpkeep(crowd, BASE)).toBe(5);
  });

  it('the tank fills with the reduced batches over time (fractional inside)', () => {
    expect(waterAt(withMothers(0), T0 + HOUR).amount).toBe(24 + 4 * 5);
    expect(waterAt(withMothers(2), T0 + 15 * MIN).amount).toBe(24 + 4.5);
    expect(waterAt(withMothers(7), T0 + HOUR).amount).toBe(24 + 4 * 3.75);
  });

  it('nothing declines: a full well stays full, and no batch means no change', () => {
    const s = withMothers(7);
    const cap = WELL_LEVELS[0].capacity;
    const full = { ...s, water: { amount: cap, updatedAt: T0 } };
    expect(waterAt(full, T0 + 10 * HOUR).amount).toBe(cap);
    expect(waterAt(s, T0 + 15 * MIN - 1).amount).toBe(24);
  });

  it('a change of drinkers counts earlier batches with the old ones (water is recorded first)', () => {
    // 5 drink for 2 batches (3.75 each); then all rest: later batches are whole again.
    let s = withMothers(5);
    for (let i = 0; i < 5; i++) s = ok(restMother(s, i, T0 + 30 * MIN + i));
    expect(waterAt(s, T0 + 30 * MIN + 10).amount).toBe(24 + 2 * 3.75);
    expect(waterAt(s, T0 + HOUR).amount).toBe(24 + 2 * 3.75 + 2 * 5);
  });
});

describe('gifts ripen on drinking time only', () => {
  it('syncPauses pauses non-drinkers at `at` and resumes drinkers, moving the gift on by the pause', () => {
    const ms = Array.from({ length: 6 }, (_, i) => mother(i));
    const paused = syncPauses(ms, BASE, T0 + 10);
    expect(paused[5].pausedAt).toBe(T0 + 10);
    expect(paused.slice(0, 5).every((m) => m.pausedAt === undefined)).toBe(true);
    expect(syncPauses(paused, BASE, T0 + 20)).toBe(paused); // nothing changed: same array
    const freed = [{ ...paused[0], resting: true }, ...paused.slice(1)];
    const resumed = syncPauses(freed, BASE, T0 + 40);
    expect(resumed[5].pausedAt).toBeUndefined();
    expect(resumed[5].gift.startedAt).toBe(T0 + 30);
    expect(resumed[0].pausedAt).toBe(T0 + 40);
  });

  it('a napping mother\'s gift is frozen; it ripens after a full gift of drinking time', () => {
    const s = withMothers(6); // M5 naps from T0
    expect(motherGiftStatus(s.mothers![5], T0 + 10 * GIFT_MS)).toMatchObject({ kind: 'ripening', remainingMs: GIFT_MS, progress: 0 });
    expect(motherGiftStatus(s.mothers![0], T0 + GIFT_MS).kind).toBe('ripe');
    // A seat frees after 5 minutes: she drinks and her gift starts counting.
    const freed = ok(restMother(s, 0, T0 + 5 * MIN));
    const m5 = freed.mothers![5];
    expect(motherGiftStatus(m5, T0 + 5 * MIN + GIFT_MS - 1).kind).toBe('ripening');
    expect(motherGiftStatus(m5, T0 + 5 * MIN + GIFT_MS).kind).toBe('ripe');
    // And the one who rested pauses part way.
    const m0 = freed.mothers![0];
    expect(giftClock(m0, T0 + HOUR)).toBe(T0 + 5 * MIN);
  });

  it('drinking time banks across naps: rest 20 s in, wake later, ripen after the remaining 40 s', () => {
    let s = withMothers(1);
    s = ok(restMother(s, 0, T0 + 20_000));
    expect(motherGiftStatus(s.mothers![0], T0 + 10 * MIN)).toMatchObject({ kind: 'ripening', remainingMs: 40_000 });
    s = ok(wakeMother(s, 0, T0 + 10 * MIN));
    expect(motherGiftStatus(s.mothers![0], T0 + 10 * MIN + 40_000 - 1).kind).toBe('ripening');
    expect(motherGiftStatus(s.mothers![0], T0 + 10 * MIN + 40_000).kind).toBe('ripe');
  });

  it('the pause survives a save and reload', () => {
    const s = ok(restMother(withMothers(1), 0, T0 + 20_000));
    const loaded = JSON.parse(JSON.stringify(s)) as GameState;
    expect(motherGiftStatus(loaded.mothers![0], T0 + HOUR)).toEqual(motherGiftStatus(s.mothers![0], T0 + HOUR));
    expect(settle(loaded, T0 + HOUR)).toBe(loaded); // reading changes nothing
  });

  it('rest-then-wake gains nothing: total drinking time is what ripens a gift', () => {
    let s = withMothers(1);
    for (let k = 0; k < 6; k++) {
      s = ok(restMother(s, 0, T0 + k * 20_000 + 5_000)); // drinks 5 s each round
      s = ok(wakeMother(s, 0, T0 + (k + 1) * 20_000));
    }
    // 6 × 5 s drunk by T0 + 120 s (+ the first 0 s): 30 s left of 60 s.
    expect(motherGiftStatus(s.mothers![0], T0 + 120_000)).toMatchObject({ kind: 'ripening', remainingMs: 30_000 });
  });

  it('a ripe gift can be collected while she naps; the next one starts paused', () => {
    let s = withMothers(1);
    s = ok(restMother(s, 0, T0 + GIFT_MS + 5)); // ripe, then rests
    const g = ok(collectMotherGift(s, 0, T0 + 2 * HOUR, BPLUS_PACE, () => 0.5));
    expect(g.coins).toBeGreaterThan(s.coins);
    const m = g.mothers![0];
    expect(m.pausedAt).toBe(T0 + 2 * HOUR);
    expect(m.gift.startedAt).toBe(T0 + 2 * HOUR);
    expect(motherGiftStatus(m, T0 + 5 * HOUR)).toMatchObject({ kind: 'ripening', remainingMs: GIFT_MS });
    expect(collectMotherGift(g, 0, T0 + 5 * HOUR, BPLUS_PACE).ok).toBe(false);
  });

  it('collecting a drinking mother\'s gift starts the next one running now', () => {
    const s = withMothers(1);
    const g = ok(collectMotherGift(s, 0, T0 + GIFT_MS + 10, BPLUS_PACE, () => 0.5));
    expect(g.mothers![0].pausedAt).toBeUndefined();
    expect(motherGiftStatus(g.mothers![0], T0 + 2 * GIFT_MS + 10).kind).toBe('ripe');
  });

  it('mothers from before step 5 count as drinking until read; extras pause from then', () => {
    const s0 = newGame(T0);
    const legacy = { ...s0, mothers: Array.from({ length: 6 }, (_, i) => mother(i)) };
    const s = settle(legacy, T0 + 30_000);
    expect(s.mothers![5].pausedAt).toBe(T0 + 30_000);
    expect(s.mothers![0].pausedAt).toBeUndefined();
  });
});

describe('graduating into the well', () => {
  /** A ready radish friend on the start plot. */
  function readyFriend(s: GameState, at: number) {
    const plots = s.plots.slice();
    const tile = s.owned.indexOf(true);
    plots[tile] = { plant: 'radish', plantedAt: at - 30_000 };
    const withFriend = ok(letItStay({ ...s, plots, harvested: { ...s.harvested, pumpkin: 1 } }, tile, at, BPLUS_PACE, () => 0.9));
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

describe('rest switch and "Who rests instead?"', () => {
  it('resting a drinker lets the oldest napping mother drink', () => {
    const s = withMothers(7);
    expect(states(s, T0)).toBe('drinking drinking drinking drinking drinking napping napping');
    const r = ok(restMother(s, 2, T0 + 5));
    expect(states(r, T0 + 5)).toBe('drinking drinking resting drinking drinking drinking napping');
    expect(restMother(r, 2, T0 + 6)).toEqual({ ok: false, error: 'M2 is already resting.' });
    expect(restMother(r, 9, T0 + 6).ok).toBe(false);
  });

  it('waking with a free seat needs no choice', () => {
    const s = ok(restMother(withMothers(3), 1, T0 + 5));
    expect(wakeNeedsChoice(s, 1, T0 + 6)).toBe(false);
    const w = ok(wakeMother(s, 1, T0 + 6));
    expect(states(w, T0 + 6)).toBe('drinking drinking drinking');
    expect(wakeMother(w, 1, T0 + 7)).toEqual({ ok: false, error: 'M1 is already awake.' });
  });

  it('waking with every seat taken needs a drinking mother to rest instead', () => {
    const s = ok(restMother(withMothers(7), 1, T0 + 5)); // M5 takes the seat; M6 naps
    expect(wakeNeedsChoice(s, 1, T0 + 6)).toBe(true);
    expect(wakeNeedsChoice(s, 0, T0 + 6)).toBe(false); // not resting
    expect(wakeMother(s, 1, T0 + 6)).toEqual({ ok: false, error: 'Choose who rests instead.' });
    expect(wakeMother(s, 1, T0 + 6, 6)).toEqual({ ok: false, error: 'Only a drinking mother can rest instead.' });
    expect(wakeMother(s, 1, T0 + 6, 1).ok).toBe(false);
    const w = ok(wakeMother(s, 1, T0 + 6, 3));
    expect(states(w, T0 + 6)).toBe('drinking drinking drinking resting drinking drinking napping');
  });

  it('the choice sticks: she keeps the seat through time, collecting and new graduates', () => {
    // Wake the newest (M6, resting) in place of the oldest (M0).
    let s = ok(restMother(withMothers(7), 6, T0 + 5));
    s = ok(wakeMother(s, 6, T0 + 6, 0));
    expect(states(s, T0 + 6)).toBe('resting drinking drinking drinking drinking napping drinking');
    s = ok(collectMotherGift(s, 1, T0 + GIFT_MS, BPLUS_PACE, () => 0));
    s = changeMothers(s, T0 + GIFT_MS, [...s.mothers!, mother(7, { graduatedAt: T0 + GIFT_MS })]);
    expect(states(s, T0 + 10 * HOUR)).toBe('resting drinking drinking drinking drinking napping drinking napping');
  });

  it('with no seats at all, waking just makes her wait awake (napping)', () => {
    const s = ok(restMother(changeMothers(newGame(T0), T0, [mother(0, { upkeep: 60 })]), 0, T0 + 1));
    expect(wakeNeedsChoice(s, 0, T0 + 2)).toBe(false);
    expect(states(ok(wakeMother(s, 0, T0 + 2)), T0 + 2)).toBe('napping');
  });
});

describe('Water lore changes the seats', () => {
  /** `n` mothers with 💧 Water 1 finishing at `doneAt`. */
  function researching(n: number) {
    const s = withMothers(n);
    const startedAt = T0 + HOUR - RESEARCH.water1.durationMs; // finishes at T0 + 1 h, after 4 old batches
    return { s: { ...s, research: { done: [], current: { id: 'water1' as const, startedAt } } }, doneAt: T0 + HOUR };
  }

  it('a bigger flow wakes the next napping mother at the moment it finishes; her gift runs from then', () => {
    const { s, doneAt } = researching(7);
    expect(states(s, doneAt - 1)).toBe('drinking drinking drinking drinking drinking napping napping');
    const after = settle(s, doneAt + HOUR);
    expect(wellBatch(after)).toEqual(WELL_BATCHES[1]);
    expect(states(after, doneAt + HOUR)).toBe('drinking drinking drinking drinking drinking drinking napping');
    const m5 = after.mothers![5];
    expect(m5.pausedAt).toBeUndefined();
    expect(m5.gift.startedAt).toBe(doneAt);
    expect(motherGiftStatus(m5, doneAt + GIFT_MS).kind).toBe('ripe');
  });

  it('water before it finishes counts at the old rate, after at the new one', () => {
    const { s, doneAt } = researching(7);
    expect(waterAt(s, doneAt).amount).toBe(24 + 4 * 3.75);
    // New: +12 every 30 min counted from then; 6 drink at 1/hr → 12 − 3 = 9 a batch.
    expect(waterAt(s, doneAt + 30 * MIN - 1).amount).toBe(39);
    expect(waterAt(s, doneAt + 30 * MIN).amount).toBe(39 + 9);
  });
});

describe('the well line', () => {
  it('shows N of M drinking, seats, upkeep, the planting share and who drinks next', () => {
    const s = ok(restMother(withMothers(7), 0, T0 + 1));
    expect(wellMothers(s, T0 + 1)).toEqual({
      drinking: 5, total: 7, seats: 5, upkeepEach: 1, upkeepAll: 5, flow: 20, plantingShare: 0.75, nextToDrink: 'M6', freeSeats: 0,
    });
    expect(wellMothers(withMothers(2), T0)).toMatchObject({ drinking: 2, total: 2, freeSeats: 3, nextToDrink: null });
    expect(wellMothers(newGame(T0), T0)).toMatchObject({ drinking: 0, total: 0, seats: 5 });
  });
});
