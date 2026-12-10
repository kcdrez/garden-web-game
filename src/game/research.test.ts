import { describe, expect, it, onTestFinished } from 'vitest';
import { PLANTS, RESEARCH, RESEARCH_IDS, WELL_BATCHES, researchName } from './content';
import { researchStatus, startResearch } from './research';
import { newGame, type GameState } from './state';
import { T0, ok, withHerbs } from './testing';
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
    onTestFinished(withHerbs());
    const s0 = honeyed(newGame(T0));
    expect(startResearch({ ...s0, hive: newGame(T0).hive }, 'busyWings1', T0).ok).toBe(false); // no beehive: Almanac closed
    expect(startResearch(s0, 'busyWings2', T0).ok).toBe(false); // needs Busy wings 1
    const s1 = ok(startResearch(s0, 'busyWings1', T0));
    expect(s1.honey).toBe(1000 - RESEARCH.busyWings1.cost);
    expect(startResearch(s1, 'richComb1', T0 + 1).ok).toBe(false); // one at a time
    const done = T0 + RESEARCH.busyWings1.durationMs;
    const st = researchStatus(s1, done).items;
    expect(st.find((i) => i.id === 'busyWings1')!.status).toBe('done');
    expect(st.find((i) => i.id === 'busyWings2')!.status).toBe('available');
    expect(st.find((i) => i.id === 'busyWings3')!.status).toBe('locked');
    expect(st.find((i) => i.id === 'richComb1')!.status).toBe('locked'); // Rich comb waits on Soil 4 (D171)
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

  it('Busy wings speeds up the hive from the moment it finishes', () => {
    const queue = Array(Math.ceil(RESEARCH.busyWings1.durationMs / SUN_MS) + 10).fill('sunflower'); // more than the research takes to finish
    const withHive: GameState = { ...honeyed(newGame(T0)), hive: { ...newGame(T0).hive, unlocked: true, built: true, queue, since: T0 } };
    const s = ok(startResearch(withHive, 'busyWings1', T0));
    const done = T0 + RESEARCH.busyWings1.durationMs;
    const oldRate = Math.floor(RESEARCH.busyWings1.durationMs / SUN_MS) * SUN_HONEY; // made before it finishes
    const honeyAt = (t: number) => settle(s, t).honey;
    const base = 1000 - RESEARCH.busyWings1.cost;
    expect(honeyAt(done)).toBe(base + oldRate);
    // The next flower uses the new, faster rate (partial progress from before carries over).
    const carried = RESEARCH.busyWings1.durationMs % SUN_MS;
    const busyMs = 48_000; // 60 s × 0.80
    expect(honeyAt(done + busyMs - carried)).toBe(base + oldRate + SUN_HONEY);
    expect(honeyAt(done + busyMs - carried - 1)).toBe(base + oldRate);
  });

  it('Rich comb counts for a flower the bees finish after it lands, not before (mid-queue)', () => {
    const queue = Array(Math.ceil(RESEARCH.richComb1.durationMs / SUN_MS) + 10).fill('sunflower');
    const withHive: GameState = {
      ...honeyed(newGame(T0)), hive: { ...newGame(T0).hive, unlocked: true, built: true, queue, since: T0 },
      research: { done: ['soil4'], current: null }, // its gate (D171)
    };
    const s = ok(startResearch(withHive, 'richComb1', T0));
    const done = T0 + RESEARCH.richComb1.durationMs;
    const before = Math.floor(RESEARCH.richComb1.durationMs / SUN_MS) * SUN_HONEY;
    const base = 1000 - RESEARCH.richComb1.cost;
    expect(settle(s, done).honey).toBe(base + before);
    const next = done + SUN_MS - (RESEARCH.richComb1.durationMs % SUN_MS);
    expect(settle(s, next).honey).toBe(base + before + SUN_HONEY * 1.5);
  });

  it("Bees' knob levels follow the plan's table: 15 Busy wings, 14 Rich comb, each after the last, honey only", () => {
    expect([RESEARCH.busyWings1.cost, RESEARCH.busyWings1.durationMs, RESEARCH.busyWings1.notes]).toEqual([10, 15 * 60_000, 0]);
    expect([RESEARCH.richComb2.cost, RESEARCH.richComb2.durationMs, RESEARCH.richComb2.after]).toEqual([14, 22 * 60_000, ['richComb1']]);
    expect([RESEARCH.busyWings15.cost, RESEARCH.busyWings15.durationMs]).toEqual([1111, 36 * 3_600_000]);
    expect(RESEARCH_IDS.filter((id) => RESEARCH[id].knob === 'richComb')).toHaveLength(14);
    expect([researchName('busyWings3'), researchName('soil2')]).toEqual(['🐝 Busy wings 3', '🌱 Soil 2']);
  });
});
