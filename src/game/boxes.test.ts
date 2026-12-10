import { describe, expect, it } from 'vitest';
import { BOXES_MAX, boxesStatus, startBoxes } from './boxes';
import { BEES_OPENS_AFTER, BOXES_LEVELS, PLANT_IDS, RESEARCH } from './content';
import { hiveCapacity } from './hive';
import { settle } from './settle';
import { newGame, type GameState } from './state';
import { T0, boxesGateMet, ok, pastTutorial, rich, toBees } from './testing';
import { upgradeWell } from './well';

const MIN = 60_000;
const builtHive = (s: GameState): GameState => ({ ...s, hive: { ...s.hive, unlocked: true, built: true } });
const fresh = () => boxesGateMet(rich(builtHive(pastTutorial(newGame(T0)))));
const atLevel = (boxes: number) => ({ ...fresh(), hive: { ...fresh().hive, boxes } });

describe('📦 Boxes', () => {
  it("follows the plan's table: L1 60 🪙 · 10m, L2 81 🪙 · 14m, L15 4007 🪙 · 18h 31m, 15 levels", () => {
    expect(BOXES_MAX).toBe(15);
    expect(BOXES_LEVELS[0]).toEqual({ cost: 60, buildMs: 10 * MIN });
    expect(BOXES_LEVELS[1]).toEqual({ cost: 81, buildMs: 14 * MIN });
    expect(BOXES_LEVELS[14]).toEqual({ cost: 4007, buildMs: (18 * 60 + 31) * MIN });
  });

  it('shows the next level: holds 5 → 6 for 60 🪙 · 10m; at max, no next (holds 20)', () => {
    expect(boxesStatus(fresh(), T0)).toEqual({ kind: 'idle', holds: 5, next: { holds: 6, cost: 60, buildMs: 10 * MIN } });
    expect(boxesStatus(atLevel(15), T0)).toEqual({ kind: 'idle', holds: 20, next: null });
  });

  it('is closed until the Hive is built', () => {
    const unbuilt = rich(pastTutorial(newGame(T0)));
    expect(boxesStatus(unbuilt, T0).kind).toBe('closed');
    expect(startBoxes(unbuilt, T0).ok).toBe(false);
  });

  it("D171's gates: Busy wings with the Hive, Boxes after Soil 3 and Water 2, Rich comb after Soil 4", () => {
    expect(BEES_OPENS_AFTER).toEqual({ busyWings: [], boxes: ['soil3', 'water2'], richComb: ['soil4'] });
    expect([RESEARCH.busyWings1.after, RESEARCH.richComb1.after]).toEqual([[], ['soil4']]);
  });

  it('is locked on a built Hive until both gate levels are learned, naming the ones still to learn', () => {
    const hive = rich(builtHive(pastTutorial(newGame(T0))));
    expect(boxesStatus(hive, T0)).toEqual({ kind: 'locked', needs: ['soil3', 'water2'] });
    expect(startBoxes(hive, T0)).toEqual({ ok: false, error: 'Study 🌱 Soil 3 and 💧 Water 2 first' });
    const soil3 = { ...hive, research: { done: ['soil3' as const], current: null } };
    expect(boxesStatus(soil3, T0)).toEqual({ kind: 'locked', needs: ['water2'] });
    expect(boxesStatus(fresh(), T0).kind).toBe('idle');
    const oldSave = { ...hive, hive: { ...hive.hive, boxes: 1 } };
    expect(boxesStatus(oldSave, T0).kind).toBe('idle'); // an old save's boxes stay open
  });

  it('costs coins and books the builder; capacity rises only when the build finishes', () => {
    const s = ok(startBoxes(fresh(), T0));
    expect(s.coins).toBe(1000 - 60);
    expect(boxesStatus(s, T0 + 10 * MIN - 1)).toMatchObject({ kind: 'building', holds: 5 });
    expect(hiveCapacity(settle(s, T0 + 10 * MIN - 1))).toBe(5);
    expect(hiveCapacity(settle(s, T0 + 10 * MIN))).toBe(6);
    expect(boxesStatus(s, T0 + 10 * MIN)).toMatchObject({ kind: 'idle', holds: 6, next: { holds: 7, cost: 81 } });
  });

  it('builds L2 for 81 🪙 over 14m', () => {
    const s = ok(startBoxes(atLevel(1), T0));
    expect(s.coins).toBe(1000 - 81);
    expect(settle(s, T0 + 14 * MIN - 1).hive.boxes).toBe(1);
    expect(settle(s, T0 + 14 * MIN).hive.boxes).toBe(2);
  });

  it('refuses at max', () => {
    expect(startBoxes(atLevel(15), T0).ok).toBe(false);
  });

  it('refuses when short of coins', () => {
    const r = startBoxes({ ...fresh(), coins: 59 }, T0);
    expect(!r.ok && r.error).toBe('Not enough Coins');
  });

  it('shares the one builder with the Well, both ways', () => {
    const well = ok(upgradeWell(fresh(), T0));
    expect(startBoxes(well, T0 + 1).ok).toBe(false);
    const boxes = ok(startBoxes(fresh(), T0));
    expect(upgradeWell(boxes, T0 + 1).ok).toBe(false);
    expect(upgradeWell(boxes, T0 + 10 * MIN).ok).toBe(true); // free again once it's done
  });

  it('refuses a build that would leave you stuck (nothing growing, no seed, no coins for one)', () => {
    const noSeeds = Object.fromEntries(PLANT_IDS.map((id) => [id, 0])) as GameState['seeds'];
    const r = startBoxes({ ...fresh(), seeds: noSeeds, coins: 60 }, T0);
    expect(!r.ok && r.error).toMatch(/Save enough Coins/);
  });

  it('a full Hive takes one more flower after a Boxes level, not before', () => {
    const building = ok(startBoxes(fresh(), T0));
    const before = T0 + 10 * MIN - 1;
    const fullBefore = ok(toBees(building, 5, before));
    expect(toBees(fullBefore, 1, before).ok).toBe(false);
    const doneAt = T0 + 10 * MIN;
    const fullAfter = ok(toBees(building, 6, doneAt));
    expect(fullAfter.hive.queue).toHaveLength(6);
    expect(toBees(fullAfter, 1, doneAt).ok).toBe(false);
  });
});
