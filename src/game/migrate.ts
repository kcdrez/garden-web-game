// Save upgrades: an older save shape in, today's GameState out (or null to start fresh). Pure.

import { POT, TUTORIAL, type PlantId, type ResearchId } from './content';
import type { HiveState } from './hive';
import type { Clearing } from './pairing';
import { twoCopiesOf, type Pattern, type PatternCopies } from './patterns';
import type { GameState } from './state';
import { tutorialDone } from './tutorial';
import { syncUnlocks } from './unlocks';

/** v23's Bees chapter, five levels (D131 replaced them with two knobs). */
type OldBeesId = 'bees1' | 'bees2' | 'bees3' | 'bees4' | 'bees5';
type ResearchV23 = { done: (ResearchId | OldBeesId)[]; current: { id: ResearchId | OldBeesId; startedAt: number } | null };
/** A v26 nursery spot: its seed (no bee named) and its own pairing count, its ladder. */
type ClearingV26 = Exclude<Clearing, { stage: 'pairing' }> | Omit<Extract<Clearing, { stage: 'pairing' }>, 'bee'>;
type SpotV26 = { clearing: ClearingV26 | null; pairings: number };
type SaveV41 = Omit<GameState, 'version' | 'errands'> & { version: 41 };
type SaveV40 = Omit<SaveV41, 'version'> & { version: 40 };
type SaveV39 = Omit<SaveV41, 'version'> & { version: 39 };
type SaveV38 = Omit<SaveV41, 'version'> & { version: 38 };
type SaveV37 = Omit<SaveV41, 'version' | 'guests'> & { version: 37 };
type SaveV36 = Omit<SaveV37, 'version'> & { version: 36 };
type SaveV35 = Omit<SaveV36, 'version' | 'jars'> & { version: 35 };
type SaveV34 = Omit<SaveV35, 'version'> & { version: 34 };
type SaveV33 = Omit<SaveV34, 'version' | 'helper'> & { version: 33 };
type SaveV32 = Omit<SaveV33, 'version'> & { version: 32 };
type SaveV31 = Omit<SaveV32, 'version'> & { version: 31 };
type SaveV30 = Omit<SaveV31, 'version' | 'beeRests'> & { version: 30 };
type SaveV29 = Omit<SaveV30, 'version'> & { version: 29 };
type SaveV28 = Omit<SaveV29, 'version'> & { version: 28 };
type SaveV27 = Omit<SaveV28, 'version'> & { version: 27 };
type SaveV26 = Omit<SaveV27, 'version' | 'nursery' | 'bees'> & { version: 26; nursery: SpotV26[] };
type SaveV25 = Omit<SaveV26, 'version'> & { version: 25 };
type SaveV24 = Omit<SaveV25, 'version' | 'nursery'> & { version: 24; clearing: Clearing | null };
type SaveV23 = Omit<SaveV24, 'version' | 'relatives' | 'hive' | 'research'> & {
  version: 23; hive: Omit<HiveState, 'boxes' | 'boxesStartedAt' | 'madeHoney'>; research: ResearchV23;
};
type SaveV22 = Omit<SaveV23, 'version' | 'clearing' | 'seedlings'> & { version: 22 };
type SaveV21 = Omit<SaveV22, 'version' | 'giftSeeds' | 'hive'> & { version: 21; hive: Omit<HiveState, 'unlocked'> };
type SaveV20 = Omit<SaveV21, 'version' | 'loosePots' | 'potBuild'> & { version: 20 };

/**
 * v20 → v21 (D52 pots): pots already on the bed count as owned. A save that learned 🌿 Herbs 1
 * before the gift existed and has no pot gets it now. [PLACEHOLDER: gift on migration, so no
 * player with Herbs 1 is left with no pot and a 150 🪙 first build]
 */
function fromV20(s: SaveV20): SaveV21 {
  const gift = s.research.done.includes(POT.giftWith) && !s.pots.some(Boolean) ? 1 : 0;
  return { ...s, version: 21, loosePots: gift, potBuild: null };
}

/** The seeds a save keeps showing: lettuce left the starting seeds (D61); mid-tutorial, only its seeds (D62). Seeds in hand stay. */
function keptSeeds(s: SaveV22): GameState['seedsSeen'] {
  const done = tutorialDone(s);
  return s.seedsSeen.filter((id) => s.seeds[id] > 0 || (id !== 'lettuce' && (done || TUTORIAL.seeds.includes(id))));
}

/**
 * v21 → v22 (the three-crop tutorial, D61–D65): no gift seeds yet. A save past the first pumpkin had
 * the hive open under the old rule, so it stays open; the rest wait for a sunflower's bloom.
 */
function fromV21(old: SaveV21): SaveV22 {
  const s: SaveV22 = {
    ...old, version: 22, giftSeeds: [], hive: { ...old.hive, unlocked: old.harvested[TUTORIAL.endsWith] > 0 },
  };
  return { ...s, seedsSeen: keptSeeds(s) };
}

/**
 * v22 → v23 (test 2, pairing and the hatch; D105: the Meadow carries over, no wipe): an empty clearing, no
 * seedlings, and the hybrid in the seed and harvest counts.
 */
function fromV22(old: SaveV22): SaveV23 {
  return {
    ...old, version: 23, clearing: null, seedlings: [],
    seeds: { ...old.seeds, hybrid: 0 }, harvested: { ...old.harvested, hybrid: 0 },
  };
}

/** What each old Bees level cost (its honey comes back if it was being studied; `content/` no longer has them). */
const OLD_BEES_HONEY: Record<OldBeesId, number> = { bees1: 5, bees2: 30, bees3: 80, bees4: 180, bees5: 400 };
const isOldBees = (id: string): id is OldBeesId => id in OLD_BEES_HONEY;

/** What the old Bees levels learned become: their plants learned as Relatives (Bees 1, Bees 4). */
const relativesFrom = (had: (id: OldBeesId) => boolean): PlantId[] =>
  [...(had('bees1') ? (['lavender', 'clover'] as const) : []), ...(had('bees4') ? (['rose', 'tulip'] as const) : [])];

/** Bees 3 (a quarter faster) becomes Busy wings 3 (26% faster); the other old Bees levels leave the list. */
const doneFrom = (old: ResearchV23, had: (id: OldBeesId) => boolean): ResearchId[] => [
  ...old.done.filter((id): id is ResearchId => !isOldBees(id)),
  ...(had('bees3') ? (['busyWings1', 'busyWings2', 'busyWings3'] as const) : []),
];

/**
 * v23 → v24 (D29 slice 1, D131: nobody loses anything). Bees 1 → lavender and clover learned; Bees 4 → rose and
 * tulip; Bees 2 / 5 → 📦 Boxes 5 / 6 (holds 10 / 11, as before); Bees 3 → Busy wings 3; a Bees level being studied
 * stops and its honey comes back. A built Hive has made honey, so going to seed is open.
 */
function fromV23(old: SaveV23): SaveV24 {
  const had = (id: OldBeesId) => old.research.done.includes(id);
  const studying = old.research.current;
  const refund = studying && isOldBees(studying.id) ? OLD_BEES_HONEY[studying.id] : 0;
  const research = { done: doneFrom(old.research, had), current: refund ? null : (studying as GameState['research']['current']) };
  const hive = { ...old.hive, boxes: (had('bees2') ? 5 : 0) + (had('bees5') ? 1 : 0), boxesStartedAt: null, madeHoney: old.hive.built };
  return { ...old, version: 24, honey: old.honey + refund, relatives: relativesFrom(had), hive, research };
}

/**
 * v24 → v25 (the Looks slice, D183: nursery spots): the one clearing becomes the first nursery spot, with every pairing
 * so far counted as its own (its ladder carries on where it was).
 */
function fromV24({ clearing, ...old }: SaveV24): SaveV25 {
  return { ...old, version: 25, nursery: [{ clearing, pairings: old.pairings ?? 0 }] };
}

/** v25 → v26 (the first-friend slice): its fields are optional and missing in older saves, so nothing changes. */
const fromV25 = (old: SaveV25): SaveV26 => ({ ...old, version: 26 });

/** A v26 spot's seed under bees: a pollinating one is carried by the spot's own bee. */
const withBee = (clearing: ClearingV26 | null, bee: number): Clearing | null =>
  (clearing?.stage === 'pairing' ? { ...clearing, bee } : (clearing as Clearing | null));

/**
 * v26 → v27 (B4-1, D220: bees): each nursery spot becomes a bee with the spot's pairing count (its ladder carries on),
 * and the spot's seed stays where it lies, carried by that bee while it's pollinating.
 */
function fromV26({ nursery, ...old }: SaveV26): SaveV27 {
  return {
    ...old, version: 27, bees: nursery.map((n) => n.pairings), nursery: nursery.map((n, i) => ({ clearing: withBee(n.clearing, i) })),
  };
}

/** Anything wearing a pattern (a plant, a plot, a seedling) as of v28: two copies of what it wears (D221). */
const withCopies = <T extends { pattern?: Pattern; copies?: PatternCopies }>(x: T): T =>
  (x.pattern && !x.copies ? { ...x, copies: twoCopiesOf(x.pattern) } : x);

/** A nursery seed as of v28: its seedling and any stowaways with two copies. */
function clearingWithCopies(c: Clearing | null): Clearing | null {
  if (!c) return c;
  return { ...c, seedling: withCopies(c.seedling), ...(c.extras ? { extras: c.extras.map(withCopies) } : {}) };
}

/**
 * v27 → v28 (two pattern copies, D221): a spotted plant becomes two spots copies, a plain one two plain copies, wherever
 * they are (rooted, on a bed, in the tray, in the nursery). Plants without a pattern stay without.
 */
function fromV27(old: SaveV27): SaveV28 {
  return {
    ...old, version: 28,
    mothers: old.mothers?.map(withCopies),
    plots: old.plots.map((p) => (p ? withCopies(p) : p)),
    seedlings: old.seedlings.map(withCopies),
    nursery: old.nursery.map((n) => ({ clearing: clearingWithCopies(n.clearing) })),
  };
}

/** v28 → v29 (one place, D225): the nursery's empty places close up (arrival order). */
const fromV28 = (old: SaveV28): SaveV29 => ({ ...old, version: 29, nursery: old.nursery.filter((n) => n.clearing) });

/** v29 → v30 (D243: the elders' gifts are earned): only Meadow saves had offers, and those start fresh (v32). */
const fromV29 = (old: SaveV29): SaveV30 => ({ ...old, version: 30 });

/** v30 → v31 (D247: a bee can rest after a flight): no bee is resting yet. */
const fromV30 = (old: SaveV30): SaveV31 => ({ ...old, version: 31 });

/** v31 → v32 (the stage ladder, D263): a save outside the Meadow has no cradle row, so nothing changes. */
const fromV31 = (old: SaveV31): SaveV32 => ({ ...old, version: 32 });

/** v32 → v33 (the stage moments, batch 2): a raised friend may now carry a lean and a love; none yet, so nothing changes. */
const fromV32 = (old: SaveV32): SaveV33 => ({ ...old, version: 33 });

/** v33 → v34 (pests and the helper, batch 3): a raise may now carry pests, a plant marks and the helper is free; none yet. */
const fromV33 = (old: SaveV33): SaveV34 => ({ ...old, version: 34 });

/** v34 → v35 (thirst, batch 4): a raise's pests may carry how they drink, a plant too; none yet, so nothing changes. */
const fromV34 = (old: SaveV34): SaveV35 => ({ ...old, version: 35 });

/** v35 → v36 (the dew jar, D268): no jar has anything in it yet. */
const fromV35 = (old: SaveV35): SaveV39 => fromV36({ ...old, version: 36 });

/** v36 → v37 (the dew bite, D268): no raise has had a bite yet, so nothing changes. */
const fromV36 = (old: SaveV36): SaveV39 => fromV37({ ...old, version: 37 });

/** v37 → v38 (the nectar table, D271): no dish is out and the guest book is empty, so nothing changes. */
const fromV37 = (old: SaveV37): SaveV39 => ({ ...old, version: 39 });

/** v38 → v39 (Ignore it on a pest): a pest may carry `ignored`; none yet, so nothing changes. */
const fromV38 = (old: SaveV38): SaveV39 => ({ ...old, version: 39 });

/** v39 → v40 (build unlock gating): a save already past the unlocks keeps its features, so nobody loses one. */
const fromV39 = (old: SaveV39): GameState => syncUnlocks({ ...old, version: 42 }, Date.now());

/** v40 → v41 (lens lines, D298): a friend may carry `waterings` and `told`; none yet, so nothing changes. */
const fromV40 = (old: SaveV40): SaveV41 => ({ ...old, version: 41 });

/** v41 → v42 (bee task 2, D296): a bee may be out on a treat errand; none yet, so nothing changes. */
const fromV41 = (old: SaveV41): GameState => ({ ...old, version: 42 });

/** Is this a Meadow save (the first-friend slice's gardener)? */
const isMeadowSave = (raw: object): boolean => 'gardener' in raw && !!raw.gardener;

/**
 * Today's save from a parsed one, or null when it's too old (KC, 2026-12-09 and 12-10: no migration before v20), or a
 * Meadow save from before the stage ladder (D263: it starts fresh; the brief's build note for KC).
 */
export function migrateSave(raw: { version?: number }): GameState | null {
  if (raw.version === 42) return raw as GameState;
  if (raw.version === 41) return fromV41(raw as SaveV41);
  if (raw.version === 40) return fromV41(fromV40(raw as SaveV40));
  const v39 = toV39(raw);
  return v39 && fromV39(v39);
}

/** A v39 save from a parsed one, or null when it's too old. */
function toV39(raw: { version?: number }): SaveV39 | null {
  if (raw.version === 39) return raw as SaveV39;
  if (raw.version === 38) return fromV38(raw as SaveV38);
  if (raw.version === 37) return fromV37(raw as SaveV37);
  if (raw.version === 36) return fromV36(raw as SaveV36);
  if (raw.version === 35) return fromV35(raw as SaveV35);
  if (raw.version === 34) return fromV35(fromV34(raw as SaveV34));
  if (raw.version === 33) return fromV35(fromV34(fromV33(raw as SaveV33)));
  if (raw.version === 32) return fromV35(fromV34(fromV33(fromV32(raw as SaveV32))));
  if (isMeadowSave(raw)) return null;
  if (raw.version === 31) return fromV35(fromV34(fromV33(fromV32(fromV31(raw as SaveV31)))));
  if (raw.version === 30) return fromV35(fromV34(fromV33(fromV32(fromV31(fromV30(raw as SaveV30))))));
  const v29 = toV29(raw);
  return v29 && fromV35(fromV34(fromV33(fromV32(fromV31(fromV30(fromV29(v29)))))));
}

/** A v29 save from a parsed one, or null when it's too old. */
function toV29(raw: { version?: number }): SaveV29 | null {
  if (raw.version === 29) return raw as SaveV29;
  if (raw.version === 28) return fromV28(raw as SaveV28);
  if (raw.version === 27) return fromV28(fromV27(raw as SaveV27));
  if (raw.version === 26) return fromV28(fromV27(fromV26(raw as SaveV26)));
  if (raw.version === 25) return fromV28(fromV27(fromV26(fromV25(raw as SaveV25))));
  if (raw.version === 24) return fromV28(fromV27(fromV26(fromV25(fromV24(raw as SaveV24)))));
  if (raw.version === 23) return fromV28(fromV27(fromV26(fromV25(fromV24(fromV23(raw as SaveV23))))));
  if (raw.version === 22) return fromV28(fromV27(fromV26(fromV25(fromV24(fromV23(fromV22(raw as SaveV22)))))));
  if (raw.version === 21) return fromV28(fromV27(fromV26(fromV25(fromV24(fromV23(fromV22(fromV21(raw as SaveV21))))))));
  if (raw.version === 20) return fromV28(fromV27(fromV26(fromV25(fromV24(fromV23(fromV22(fromV21(fromV20(raw as SaveV20)))))))));
  return null;
}
