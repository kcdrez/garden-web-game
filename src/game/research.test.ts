import { describe, expect, it } from 'vitest';
import { HIVE, PLANTS, RESEARCH, WELL_BATCHES } from './content';
import { researchStatus, startResearch } from './research';
import { buySeed } from './seeds';
import { newGame, type GameState } from './state';
import { T0, ok, rich, toBees } from './testing';
import { waterAt } from './well';
import { settle } from './settle';

const SUN_MS = PLANTS.sunflower.hiveMs!;
const SUN_HONEY = PLANTS.sunflower.honey!;

describe('research', () => {
  const honeyed = (s: GameState): GameState => ({ ...s, honey: 1000, hive: { ...s.hive, built: true } });
  const after = (s: GameState, id: keyof typeof RESEARCH, at: number) => {
    const r = ok(startResearch(honeyed(s), id, at));
    return { s: r, at: at + RESEARCH[id].durationMs };
  };

  it('costs honey (and notes), takes time, one at a time, and goes level by level', () => {
    const s0 = honeyed(newGame(T0));
    expect(startResearch({ ...s0, hive: newGame(T0).hive }, 'bees1', T0).ok).toBe(false); // no beehive: Almanac closed
    expect(startResearch(s0, 'bees2', T0).ok).toBe(false); // needs Bees 1
    const s1 = ok(startResearch(s0, 'bees1', T0));
    expect(s1.honey).toBe(1000 - RESEARCH.bees1.cost);
    expect(startResearch(s1, 'bees1', T0 + 1).ok).toBe(false);
    const done = T0 + RESEARCH.bees1.durationMs;
    const st = researchStatus(s1, done).items;
    expect(st.find((i) => i.id === 'bees1')!.status).toBe('done');
    expect(st.find((i) => i.id === 'bees2')!.status).toBe('available');
    expect(st.find((i) => i.id === 'bees3')!.status).toBe('locked');
    expect(st.find((i) => i.id === 'soil1')!.status).toBe('available'); // every chapter starts open
    // Soil 2 costs notes too; Herbs 1 also needs Soil 2.
    const soil1: GameState = { ...honeyed(newGame(T0)), research: { done: ['soil1'], current: null } };
    expect(startResearch(soil1, 'soil2', T0).ok).toBe(false); // no notes
    const r = ok(startResearch({ ...soil1, notes: RESEARCH.soil2.notes }, 'soil2', T0));
    expect(r.notes).toBe(0);
    expect(researchStatus(soil1, T0).items.find((i) => i.id === 'herbs1')!.status).toBe('locked');
  });

  it('Water levels make batches bigger and less frequent, from when they finish', () => {
    const s0: GameState = { ...honeyed(newGame(T0)), water: { amount: 0, updatedAt: T0 } };
    const { s, at } = after(s0, 'water1', T0);
    const [b0, b1] = [WELL_BATCHES[0], WELL_BATCHES[1]];
    const before = waterAt(s, at).amount; // old batches up to the finish
    expect(before).toBe(Math.floor(RESEARCH.water1.durationMs / b0.everyMs) * b0.amount);
    expect(waterAt(s, at + b1.everyMs - 1).amount).toBe(before);
    expect(waterAt(s, at + b1.everyMs).amount).toBe(before + b1.amount);
  });

  it('gates seeds: lavender seeds only after Bees 1', () => {
    const s0 = rich(newGame(T0));
    expect(buySeed(s0, 'lavender', T0).ok).toBe(false);
    const { s, at } = after(s0, 'bees1', T0);
    expect(buySeed(s, 'lavender', at).ok).toBe(true);
  });

  it('Busy bees speeds up the hive from the moment it finishes', () => {
    const queue = Array(Math.ceil(RESEARCH.bees3.durationMs / SUN_MS) + 10).fill('sunflower'); // more than the research takes to finish
    const withHive: GameState = {
      ...honeyed(newGame(T0)),
      hive: { unlocked: true, built: true, buildStartedAt: null, queue, since: T0 },
      research: { done: ['bees1', 'bees2'], current: null },
    };
    const s = ok(startResearch(withHive, 'bees3', T0));
    const done = T0 + RESEARCH.bees3.durationMs;
    const oldRate = Math.floor(RESEARCH.bees3.durationMs / SUN_MS) * SUN_HONEY; // made before it finishes
    const honeyAt = (t: number) => settle(s, t).honey;
    const base = 1000 - RESEARCH.bees3.cost;
    expect(honeyAt(done)).toBe(base + oldRate);
    // The next flower uses the new, faster rate (partial progress from before carries over).
    const carried = RESEARCH.bees3.durationMs % SUN_MS;
    const busyMs = Math.round(SUN_MS * HIVE.busyFactor);
    expect(honeyAt(done + busyMs - carried)).toBe(base + oldRate + SUN_HONEY);
    expect(honeyAt(done + busyMs - carried - 1)).toBe(base + oldRate);
  });

  it('Roomy hive raises how many flowers the hive holds', () => {
    const base: GameState = {
      ...newGame(T0),
      hive: { unlocked: true, built: true, buildStartedAt: null, queue: [], since: T0 },
      research: { done: ['bees1', 'bees2'], current: null },
    };
    const full = ok(toBees(base, HIVE.roomyCapacity, T0));
    expect(toBees(full, 1, T0).ok).toBe(false);
  });
});
