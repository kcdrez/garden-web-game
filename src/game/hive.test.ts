import { describe, expect, it } from 'vitest';
import { HIVE, PLANTS } from './content';
import { buildHive, hiveHasRoom, hiveStatus } from './hive';
import { newGame, type GameState } from './state';
import { P, T0, ok, rich, ripe, toBees } from './testing';
import { upgradeWell } from './well';
import { harvest } from './harvest';
import { settle } from './settle';

const SUN_MS = PLANTS.sunflower.hiveMs!;
const LAV_MS = PLANTS.lavender.hiveMs!;

describe('beehive', () => {
  const withPumpkin = (s: GameState): GameState => ({ ...s, harvested: { ...s.harvested, pumpkin: 1 } });
  const built = (): GameState => ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
  const ready = T0 + HIVE.buildMs;

  it('unlocks after the first pumpkin, then builds with the shared builder', () => {
    expect(hiveStatus(rich(newGame(T0)), T0).kind).toBe('locked');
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
    let s: GameState = { ...built(), research: { done: ['bees1'], current: null } };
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
