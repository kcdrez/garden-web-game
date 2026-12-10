import { describe, expect, it } from 'vitest';
import { HIVE, PLANTS } from './content';
import { beeTile, buildHive, hiveCapacity, hiveHasRoom, hiveMsFor, hiveStatus, queuedHoney, waitsForHive } from './hive';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich, ripe, toBees, withKnob } from './testing';
import { upgradeWell } from './well';
import { harvest } from './harvest';
import { settle } from './settle';

const SUN_MS = PLANTS.sunflower.hiveMs!;
const LAV_MS = PLANTS.lavender.hiveMs!;

describe('beehive', () => {
  const withPumpkin = (s: GameState): GameState => ({ ...pastTutorial(s), hive: { ...s.hive, unlocked: true } });
  const built = (): GameState => ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
  const ready = T0 + HIVE.buildMs;

  it('opens when the first sunflower blooms (D62), not when it is planted, and stays open', () => {
    const planted = ripe(rich(pastTutorial(newGame(T0))), T0 + PLANTS.sunflower.growMs); // ready at T0 + growMs
    expect(hiveStatus(planted, T0 + PLANTS.sunflower.growMs - 1)).toMatchObject({ kind: 'locked', cost: HIVE.cost, buildMs: HIVE.buildMs });
    expect(buildHive(planted, T0 + PLANTS.sunflower.growMs - 1).ok).toBe(false);
    const bloomed = T0 + PLANTS.sunflower.growMs;
    expect(hiveStatus(planted, bloomed).kind).toBe('available');
    const sold = ok(harvest(planted, P, bloomed));
    expect(hiveStatus(sold, bloomed + 1).kind).toBe('available');
    expect(buildHive(sold, bloomed + 1).ok).toBe(true);
  });

  it('another flower in bloom does not open it', () => {
    const s = { ...ripe(rich(pastTutorial(newGame(T0))), T0, 'clover'), relatives: ['clover' as const] };
    expect(hiveStatus(s, T0).kind).toBe('locked');
  });

  it('a bee rests on the first flower in bloom, in plot order, until the hive is built (D65)', () => {
    const s = ripe(rich(pastTutorial(newGame(T0))), T0);
    const plots = s.plots.slice();
    plots[2] = { plant: 'sunflower', plantedAt: T0 - PLANTS.sunflower.growMs };
    plots[1] = { plant: 'carrot', plantedAt: T0 - PLANTS.carrot.growMs };
    const two = { ...s, plots };
    expect(beeTile(two, T0)).toBe(2);
    expect(beeTile(ok(harvest(two, 2, T0)), T0)).toBe(P); // sold: it moves on
    expect(beeTile(ripe(newGame(T0), T0 + 1), T0)).toBeNull(); // not in bloom yet
    const building = ok(buildHive({ ...two, hive: { ...two.hive, unlocked: true } }, T0));
    expect(beeTile(building, T0 + 1)).toBe(2); // building counts as not built
    expect(beeTile(building, T0 + HIVE.buildMs)).toBeNull();
  });

  it('until it is started, a flower can wait in bloom for it; veggies never do', () => {
    const s = newGame(T0);
    expect(waitsForHive(s, 'sunflower')).toBe(true);
    expect(waitsForHive(s, 'carrot')).toBe(false);
    expect(waitsForHive(built(), 'sunflower')).toBe(false); // building: the bees can take it (D174)
    expect(waitsForHive(settle(built(), ready), 'sunflower')).toBe(false);
  });

  it('takes a bloom once its build has started; its honey starts when the build is done (D174)', () => {
    expect(toBees(withPumpkin(rich(newGame(T0))), 1, T0).ok).toBe(false); // not started: it waits (D65)
    const s = ok(toBees(built(), 1, T0 + 1));
    expect(s.plots[P]).toBeNull(); // the plot is free
    expect(s.hive.since).toBe(ready);
    expect(hiveStatus(s, T0 + 2)).toMatchObject({ kind: 'building', queue: ['sunflower'], capacity: HIVE.capacity });
    expect(settle(s, ready + SUN_MS - 1).honey).toBe(0);
    expect(settle(s, ready + SUN_MS).honey).toBe(PLANTS.sunflower.honey);
    expect(hiveStatus(s, ready + 1)).toMatchObject({ kind: 'built', nextHoneyInMs: SUN_MS - 1 });
  });

  it('a second flower given while it is built queues behind the first, which keeps the build-done start', () => {
    const s = ok(toBees(ok(toBees(built(), 1, T0 + 1)), 1, T0 + 2));
    expect(s.hive.queue).toEqual(['sunflower', 'sunflower']);
    expect(settle(s, ready + 2 * SUN_MS).honey).toBe(2 * PLANTS.sunflower.honey!);
  });

  it('builds with the shared builder once open', () => {
    expect(buildHive(rich(newGame(T0)), T0).ok).toBe(false);
    const s = ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
    expect(hiveStatus(s, T0 + 1).kind).toBe('building');
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    expect(hiveStatus(s, ready).kind).toBe('built');
  });

  it("the first pumpkin's sale pays for it with a seed's worth to spare (D54: 95 would be refused)", () => {
    const sold: GameState = { ...withPumpkin(newGame(T0)), coins: PLANTS.pumpkin.sellPrice };
    const s = ok(buildHive(sold, T0));
    expect(s.coins).toBe(PLANTS.pumpkin.sellPrice - HIVE.cost);
    expect(buildHive({ ...sold, coins: HIVE.cost }, T0).ok).toBe(false); // 0 🪙 left, nothing planted: stuck
  });

  it('holds a few flowers and turns them into honey one at a time', () => {
    let s = ok(toBees(built(), HIVE.capacity, ready));
    expect(hiveHasRoom(s)).toBe(false);
    expect(toBees(s, 1, ready).ok).toBe(false); // full
    s = settle(s, ready + 2 * SUN_MS);
    expect(s.honey).toBe(2 * (PLANTS.sunflower.honey ?? 0));
    expect(s.hive.queue).toHaveLength(HIVE.capacity - 2);
    expect(hiveHasRoom(s)).toBe(true);
    // Room again for two more.
    expect(toBees(s, 2, ready + 2 * SUN_MS).ok).toBe(true);
  });

  it('keeps progress on the current flower when more are added', () => {
    let s = ok(toBees(built(), 1, ready));
    s = ok(toBees(s, 1, ready + SUN_MS / 2));
    s = settle(s, ready + SUN_MS);
    expect(s.honey).toBe(PLANTS.sunflower.honey ?? 0);
    expect(s.hive.queue).toHaveLength(1);
  });

  it('works each flower at its own speed, in order', () => {
    let s: GameState = { ...built(), relatives: ['lavender'] };
    s = ok(toBees(s, 1, ready, 'lavender'));
    s = ok(toBees(s, 1, ready, 'sunflower'));
    expect(settle(s, ready + LAV_MS - 1).honey).toBe(0);
    expect(settle(s, ready + LAV_MS).honey).toBe(PLANTS.lavender.honey);
    expect(settle(s, ready + LAV_MS + SUN_MS - 1).honey).toBe(PLANTS.lavender.honey);
    expect(settle(s, ready + LAV_MS + SUN_MS).honey).toBe(PLANTS.lavender.honey! + PLANTS.sunflower.honey!);
  });

  it("won't take your last flower if you'd be left unable to plant", () => {
    const base = built();
    const broke: GameState = { ...base, coins: 0, seeds: { ...base.seeds, radish: 0 }, plots: base.plots.map(() => null) };
    const r = toBees(broke, 1, ready);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/Sell this one/);
    expect(harvest(ripe(broke, ready), P, ready).ok).toBe(true);
  });
});

describe('🐝 Bees knobs (D130, D131): Busy wings, Rich comb, and the hive holds 5 + Boxes', () => {
  const withHive = (s: GameState): GameState => ({ ...s, hive: { ...s.hive, unlocked: true, built: true } });
  const fresh = () => withHive(pastTutorial(newGame(T0)));

  it('Busy wings shortens every flower: 60 s → 48 s at L1 → 24 s at L15 (the −60% cap holds)', () => {
    expect(hiveMsFor(fresh(), 'sunflower')).toBe(60_000);
    expect(hiveMsFor(withKnob(fresh(), 'busyWings', 1), 'sunflower')).toBe(48_000);
    expect(hiveMsFor(withKnob(fresh(), 'busyWings', 2), 'sunflower')).toBe(46_200); // rounded in ms; the table's 46 s is how it shows
    expect(hiveMsFor(withKnob(fresh(), 'busyWings', 14), 'sunflower')).toBe(24_600);
    expect(hiveMsFor(withKnob(fresh(), 'busyWings', 15), 'sunflower')).toBe(24_000);
    expect(hiveMsFor(withKnob(fresh(), 'busyWings', 15), 'lavender')).toBe(96_000);
  });

  it('Rich comb: a sunflower makes 2 → 3 at L1 → 3.5 at L14; a lavender banks 4.5 (B2, kept whole)', () => {
    const made = (s: GameState, id: 'sunflower' | 'lavender') => settle(ok(toBees(s, 1, T0, id)), T0 + hiveMsFor(s, id)).honey;
    expect(made(fresh(), 'sunflower')).toBe(2);
    expect(made(withKnob(fresh(), 'richComb', 1), 'sunflower')).toBe(3);
    expect(made(withKnob(fresh(), 'richComb', 2), 'sunflower')).toBeCloseTo(3.04, 10);
    expect(made(withKnob(fresh(), 'richComb', 14), 'sunflower')).toBe(3.5);
    expect(made({ ...withKnob(fresh(), 'richComb', 1), relatives: ['lavender'] }, 'lavender')).toBe(4.5);
  });

  it("Rich comb multiplies mint's extra too: (2 + 1) × 1.5 for a sunflower by full mint", () => {
    const s = { ...withKnob(fresh(), 'richComb', 1), hive: { ...fresh().hive, queue: ['sunflower' as const], extra: [1], since: T0 } };
    expect(queuedHoney(s, 0)).toBe(4.5);
    expect(settle(s, T0 + SUN_MS).honey).toBe(4.5);
  });

  it('the first honey flips madeHoney, once', () => {
    const s = ok(toBees(fresh(), 2, T0));
    expect(settle(s, T0 + SUN_MS - 1).hive.madeHoney).toBe(false);
    const first = settle(s, T0 + SUN_MS);
    expect(first.hive.madeHoney).toBe(true);
    expect(settle(first, T0 + 2 * SUN_MS).hive.madeHoney).toBe(true);
    expect(settle(settle(first, T0 + 2 * SUN_MS), T0 + 10 * SUN_MS).hive.madeHoney).toBe(true); // empty hive: stays
  });

  it('holds 5, and one more a Boxes level', () => {
    expect(hiveCapacity(fresh())).toBe(5);
    const boxed = { ...fresh(), hive: { ...fresh().hive, boxes: 3 } };
    expect(hiveCapacity(boxed)).toBe(8);
    const full = ok(toBees(boxed, 8, T0));
    expect(toBees(full, 1, T0).ok).toBe(false);
  });
});
