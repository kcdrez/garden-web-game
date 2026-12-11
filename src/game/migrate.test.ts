import { describe, expect, it } from 'vitest';
import type { Clearing } from './pairing';
import type { Pattern } from './patterns';
import type { ResearchId } from './content';
import { migrateSave } from './migrate';
import { nextPot } from './potBuilds';
import { newGame, type GameState } from './state';
import { spotAt } from './nursery';
import { startPairing } from './pairing';
import { PACE, T0, herbal, ok, pastTutorial, seq, withPairs } from './testing';
import { hiveCapacity } from './hive';
import { seedUnlocked } from './seeds';
import { tutorialDone } from './tutorial';
import { meadowStart } from './meadowStart';

type OldBees = 'bees1' | 'bees2' | 'bees3' | 'bees4' | 'bees5';
type OldResearch = { done?: (ResearchId | OldBees)[]; current?: { id: ResearchId | OldBees; startedAt: number } | null };

/** A v24 save: today's shape with one clearing in place of the nursery's spots (D183). */
function v24(s: GameState) {
  const { nursery, bees: _b, ...rest } = s;
  return { ...rest, clearing: withoutBee(nursery[0]?.clearing ?? null), version: 24 };
}

/** A seed as saved before bees (v26 and older): no bee named. */
function withoutBee(clearing: Clearing | null) {
  if (clearing?.stage !== 'pairing') return clearing;
  const { bee: _, ...rest } = clearing;
  return rest;
}

/** A v26 save: each nursery spot with its own pairing count (its ladder), no bees. */
function v26(s: GameState) {
  const { bees, ...rest } = s;
  return { ...rest, version: 26, nursery: s.nursery.map((n, i) => ({ clearing: withoutBee(n.clearing), pairings: bees?.[i] ?? 0 })) };
}

/** The nursery a save from before spots comes out with: its one clearing as the first spot (and its bee, B4-1). */
const NO_SPOTS: never[] = [];

/** A v23 save: v24 without slice 1's fields (relatives, Boxes, madeHoney); `research` may hold the old Bees levels. */
function v23(s: GameState, research: OldResearch = {}) {
  const { relatives: _r, hive: { boxes: _b, boxesStartedAt: _bs, madeHoney: _m, ...hive }, ...rest } = v24(s);
  return { ...rest, hive, research: { ...s.research, ...research }, version: 23 };
}

/** A v22 save: v23 without test 2's clearing and seedlings, and no hybrid in the counts. */
function v22(s: GameState) {
  const { clearing: _c, seedlings: _s, seeds: { hybrid: _h, ...seeds }, harvested: { hybrid: _hh, ...harvested }, ...rest } = v23(s);
  return { ...rest, seeds, harvested, version: 22 };
}

/** A v21 save: v22 without the tutorial's fields (gift seeds, the hive's `unlocked`). */
function v21(s: GameState) {
  const { giftSeeds: _g, hive: { unlocked: _u, ...hive }, ...rest } = v22(s);
  return { ...rest, hive, version: 21 };
}

/** A v20 save: v21 without the D52 pot fields. */
function v20(s: GameState) {
  const { loosePots: _l, potBuild: _b, ...rest } = v21(s);
  return { ...rest, version: 20 };
}

describe('save migration', () => {
  it('keeps a current save and drops one older than v20', () => {
    const s = newGame(T0);
    expect(migrateSave(s)).toBe(s);
    expect(migrateSave({ version: 19 })).toBeNull();
    expect(migrateSave({})).toBeNull();
  });

  it('v20: pots on the bed count as owned; no gift on top', () => {
    const pots = herbal().pots.slice();
    pots[6] = { herb: null };
    pots[7] = { herb: { plant: 'basil', plantedAt: T0 } };
    const s = migrateSave(v20({ ...herbal(), pots }))!;
    expect(s).toMatchObject({ version: 31, loosePots: 0, potBuild: null });
    expect(nextPot(s)).toEqual({ cost: 300, buildMs: 15 * 60_000 });
  });

  it('v20 with Herbs 1 and no pot gets the gift; without Herbs 1, nothing', () => {
    expect(migrateSave(v20(herbal()))!.loosePots).toBe(1);
    expect(migrateSave(v20(newGame(T0)))!.loosePots).toBe(0);
  });
});

describe('save migration v21 → v22 (the tutorial, D61–D65)', () => {
  it('a save past the first pumpkin is past the tutorial, with no gift, and its hive stays open', () => {
    const old = { ...pastTutorial(newGame(T0)), seedsSeen: ['radish', 'lettuce', 'sunflower', 'peas'] } as GameState;
    const s = migrateSave(v21(old))!;
    expect(s).toMatchObject({ version: 31, giftSeeds: [], hive: { unlocked: true } });
    expect(tutorialDone(s)).toBe(true);
    expect(s.seedsSeen).toEqual(['radish', 'sunflower', 'peas']); // lettuce left the starting seeds
  });

  it('a save that owns the Hive is past it too', () => {
    const built = { ...newGame(T0), hive: { ...newGame(T0).hive, built: true } };
    expect(tutorialDone(migrateSave(v21(built))!)).toBe(true);
  });

  it('a save mid-tutorial keeps only its seeds in the tray (and any seed in hand); the hive waits for a bloom', () => {
    const base = newGame(T0);
    const old = { ...base, seedsSeen: ['radish', 'lettuce', 'sunflower', 'carrot', 'peas'], seeds: { ...base.seeds, peas: 1 } } as GameState;
    const s = migrateSave(v21(old))!;
    expect(s.seedsSeen).toEqual(['radish', 'carrot', 'peas']);
    expect(s.hive.unlocked).toBe(false);
  });
});

describe('save migration v22 → v23 (test 2, D105: the Meadow carries over)', () => {
  it('keeps the Meadow and the garden, with an empty clearing, no seedlings and the hybrid counted at 0', () => {
    const meadow = withPairs(7);
    const s = migrateSave(v22(meadow))!;
    expect(s).toEqual({ ...meadow, nursery: NO_SPOTS, bees: [0] });
    expect(s).toMatchObject({ version: 31, seedlings: [] });
    expect([s.seeds.hybrid, s.harvested.hybrid]).toEqual([0, 0]);
  });

  it('older saves come through v22 → v23 → v24 → v25 too', () => {
    expect(migrateSave(v21(newGame(T0)))).toMatchObject({ version: 31, nursery: NO_SPOTS, seedlings: [], relatives: [] });
    expect(migrateSave(v20(newGame(T0)))).toMatchObject({ version: 31, hive: { boxes: 0, boxesStartedAt: null, madeHoney: false } });
  });
});

describe('save migration v23 → v24 (D29 slice 1, D131: nobody loses anything)', () => {
  const builtHive = (): GameState => {
    const s = pastTutorial(newGame(T0));
    return { ...s, honey: 7, hive: { ...s.hive, unlocked: true, built: true } };
  };
  const bees = (n: number): OldBees[] => Array.from({ length: n }, (_, i) => `bees${i + 1}` as OldBees);

  it('a save with no Bees levels: nothing learned, no Boxes; a built Hive has made honey', () => {
    const s = migrateSave(v23(builtHive()))!;
    expect(s).toMatchObject({ version: 31, relatives: [], honey: 7, hive: { boxes: 0, boxesStartedAt: null, madeHoney: true } });
    expect(migrateSave(v23(newGame(T0)))!.hive.madeHoney).toBe(false);
  });

  it('Bees 1 → lavender and clover learned (their seeds stay buyable)', () => {
    const s = migrateSave(v23(builtHive(), { done: bees(1) }))!;
    expect(s.relatives).toEqual(['lavender', 'clover']);
    expect(s.research.done).toEqual([]);
    expect(seedUnlocked(s, 'lavender') && seedUnlocked(s, 'clover')).toBe(true);
  });

  it('Bees 2 → Boxes 5 (holds 10, as Roomy hive did)', () => {
    const s = migrateSave(v23(builtHive(), { done: bees(2) }))!;
    expect([s.hive.boxes, hiveCapacity(s)]).toEqual([5, 10]);
  });

  it('Bees 3 → Busy wings 3; Bees 4 → rose and tulip; Bees 5 → Boxes 6 (holds 11); other chapters kept', () => {
    const s = migrateSave(v23(builtHive(), { done: [...bees(5), 'soil1'] }))!;
    expect(s.research.done).toEqual(['soil1', 'busyWings1', 'busyWings2', 'busyWings3']);
    expect(s.relatives).toEqual(['lavender', 'clover', 'rose', 'tulip']);
    expect(seedUnlocked(s, 'rose') && seedUnlocked(s, 'tulip')).toBe(true);
    expect([s.hive.boxes, hiveCapacity(s)]).toEqual([6, 11]);
  });

  it('a Bees level in study is stopped and its honey refunded; another chapter in study carries on', () => {
    const studying = migrateSave(v23(builtHive(), { done: bees(2), current: { id: 'bees3', startedAt: T0 } }))!;
    expect(studying.research.current).toBeNull();
    expect(studying.honey).toBe(7 + 80);
    const soil = migrateSave(v23(builtHive(), { done: bees(1), current: { id: 'soil1', startedAt: T0 } }))!;
    expect(soil.research.current).toEqual({ id: 'soil1', startedAt: T0 });
    expect(soil.honey).toBe(7);
  });

  it('a Bees 1 in study is refunded 5 🍯 and learns nothing', () => {
    const s = migrateSave(v23(builtHive(), { current: { id: 'bees1', startedAt: T0 } }))!;
    expect([s.honey, s.relatives, s.research.current]).toEqual([12, [], null]);
  });
});

describe('save migration v24 → v25 (the Looks slice, D183: nursery spots)', () => {
  it('the one clearing becomes the first spot, and every pairing so far counts as its own (its ladder carries on)', () => {
    const paired = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    const s = migrateSave({ ...v24(paired), pairings: 4 } as { version: number })!;
    expect(s.version).toBe(31);
    expect(s.nursery).toEqual([{ clearing: spotAt(paired, 0).clearing }]);
    expect(s.bees).toEqual([4]);
    expect(s).not.toHaveProperty('clearing');
  });

  it('an empty clearing closes up: no places (v29, arrival order)', () => {
    expect(migrateSave(v24(withPairs()))!.nursery).toEqual(NO_SPOTS);
  });
});

describe('save migration v26 → v27 (B4-1, D220: bees)', () => {
  it('each spot becomes a bee with its pairing count; a pollinating seed stays where it lies, carried by that bee', () => {
    const rules = { bees: { start: 2, after: [] } };
    const one = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), rules));
    const two = ok(startPairing({ ...one, bees: [3, 1] }, 2, 3, T0, PACE, seq(0.5), rules));
    const s = migrateSave(v26(two) as { version: number })!;
    expect(s.version).toBe(31);
    expect(s.bees).toEqual([3, 2]); // bee 0's 3 as set, bee 1's 1 + this pairing
    expect(s.nursery.map((n) => (n.clearing?.stage === 'pairing' ? n.clearing.bee : null))).toEqual([0, 1]);
    expect(s.nursery[0]).not.toHaveProperty('pairings');
  });
});

describe('save migration v27 → v28 (two pattern copies, D221)', () => {
  const SPOTS = { kind: 'spots' as const, colour: { hue: 296, saturation: 55, brightness: 45 } };
  const PLAIN = { kind: 'plain' as const };

  it('a spotted plant becomes two spots copies, a plain one two plain copies, wherever they are; no pattern stays none', () => {
    const paired = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    const clearing = spotAt(paired, 0).clearing!;
    const pattern = (i: number) => (i === 0 ? { pattern: SPOTS } : i === 1 ? { pattern: PLAIN } : {});
    const old = {
      ...paired, version: 27,
      mothers: paired.mothers!.map((m, i) => ({ ...m, ...pattern(i) })),
      seedlings: [{ ...clearing.seedling, pattern: SPOTS }],
      nursery: [{ clearing: { ...clearing, seedling: { ...clearing.seedling, pattern: PLAIN }, extras: [{ ...clearing.seedling, pattern: SPOTS }] } }],
    };
    const s = migrateSave(old)!;
    expect(s.version).toBe(31);
    expect(s.mothers![0].copies).toEqual([SPOTS, SPOTS]);
    expect(s.mothers![1].copies).toEqual([PLAIN, PLAIN]);
    expect(s.mothers![2]).not.toHaveProperty('copies');
    expect(s.seedlings[0].copies).toEqual([SPOTS, SPOTS]);
    const seed = spotAt(s, 0).clearing!;
    expect(seed.seedling.copies).toEqual([PLAIN, PLAIN]);
    expect(seed.extras![0].copies).toEqual([SPOTS, SPOTS]);
  });
});

describe('save migration v28 → v29 (one place, D225)', () => {
  const corn = { plant: 'corn' as const, colour: { hue: 2, saturation: 75, brightness: 80 }, pattern: { kind: 'plain' as const } };
  const hatch = { parents: [0, 0] as [number, number], personality: 'spicy' as const };
  const raise = { leavesAt: T0 + 60_000, flowerAt: T0 + 180_000 };
  const friend = { name: 'Fern', personality: 'spicy' as const, since: T0, gift: { startedAt: T0, ms: 60_000, roll: 0 }, raise };
  const seedling = { ...corn, copies: [corn.pattern, corn.pattern] as [Pattern, Pattern], ...hatch };
  const flying: Clearing = { stage: 'pairing', startedAt: T0, ms: 10_000, bee: 0, seedling };

  /** A Meadow v28 save: a friend raised on bed 5 (leaves never tapped), a sprout on bed 4, a seedling in the tray, a hole. */
  function meadowV28() {
    const s = newGame(T0);
    const plots = s.plots.slice();
    plots[5] = { ...corn, plantedAt: T0, baseGrowMs: 10_000, hatch, friend };
    plots[4] = { ...corn, plantedAt: T0 + 5_000, baseGrowMs: 10_000, hatch };
    plots[3] = { plant: 'radish', plantedAt: T0 };
    return { ...s, version: 28, gardener: { given: [0] }, plots, seedlings: [seedling], nursery: [{ clearing: null }, { clearing: flying }] };
  }

  it('beds\' friends and sprouts move into the row keeping their times, oldest first, then the tray\'s, then the seeds', () => {
    const s = migrateSave(meadowV28())!;
    expect(s.nursery.map((n) => n.clearing!.stage)).toEqual(['planted', 'planted', 'hatched', 'pairing']);
    expect(s.nursery[0].clearing).toMatchObject({ plantedAt: T0, growMs: 10_000, friend: { name: 'Fern', raise } });
    expect(s.nursery[1].clearing).toMatchObject({ plantedAt: T0 + 5_000, seedling: { personality: 'spicy', parents: [0, 0] } });
    expect(s.nursery[2].clearing).toMatchObject({ seen: true, seedling: { plant: 'corn' } });
    expect([s.plots[5], s.plots[4], s.plots[3]?.plant, s.seedlings]).toEqual([null, null, 'radish', []]);
  });

  it('a normal save only closes its empty places', () => {
    const { gardener: _, ...normal } = meadowV28();
    const s = migrateSave(normal)!;
    expect(s.nursery).toEqual([{ clearing: flying }]);
    expect(s.plots[5]?.friend?.name).toBe('Fern');
  });
});

describe('save migration v29 → v30 (the earned gifts, D243)', () => {
  /** A Meadow v29 save past the first pick (Old Rowan), with G1's offer from `offer` waiting, if any. */
  function meadowV29(offer?: number) {
    const s = meadowStart(T0, PACE, seq(0.5));
    return { ...s, version: 29, lastSeen: T0 + 5_000, gardener: { given: [0], ...(offer === undefined ? {} : { offer }) } };
  }

  it('a waiting offer is kept as an earned gift: wrapped at the end of the row, given, the same seed on each load', () => {
    const s = migrateSave(meadowV29(2))!;
    expect(s.version).toBe(31);
    expect(s.gardener).toEqual({ given: [0, 2] });
    expect(s.nursery.at(-1)!.clearing).toMatchObject({ stage: 'hatched', hatchedAt: T0 + 5_000, seedling: { parents: [2, 2] } });
    expect(migrateSave(meadowV29(2))).toEqual(s);
  });

  it('with no offer waiting, only the version changes', () => {
    expect(migrateSave(meadowV29())).toEqual({ ...meadowV29(), version: 31 });
  });
});

describe('save migration v30 → v31 (a bee rests after a flight, D247)', () => {
  it('no bee is resting yet: only the version changes', () => {
    const v30 = { ...newGame(T0), version: 30 };
    expect(migrateSave(v30)).toEqual({ ...v30, version: 31 });
  });
});
