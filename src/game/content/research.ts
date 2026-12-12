// Research: bee knobs, research levels and their costs, RESEARCH. Part of the content tables; see ./index.ts.
import { CHAPTERS } from './chapters';
import type { ChapterId } from './chapters';
import { HOUR, MINUTE } from './time';

/**
 * 🐝 Bees is two knobs, honey only (D130, D131): Busy wings (the bees' time on each flower) and Rich comb (honey
 * per flower). A knob's levels are ordinary research levels (`busyWings3`), each after the one before.
 */
export type KnobId = 'busyWings' | 'richComb';
type UpTo15 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
export type KnobLevelId = `busyWings${UpTo15}` | `richComb${Exclude<UpTo15, 15>}`;
export const KNOBS: Record<KnobId, { name: string; emoji: string; chapter: ChapterId }> = {
  busyWings: { name: 'Busy wings', emoji: '🐝', chapter: 'bees' },
  richComb: { name: 'Rich comb', emoji: '🐝', chapter: 'bees' },
};
export const KNOB_IDS = Object.keys(KNOBS) as KnobId[];

export type ResearchId =
  | KnobLevelId
  | 'soil1' | 'soil2' | 'soil3' | 'soil4' | 'soil5'
  | 'water1' | 'water2' | 'water3' | 'water4' | 'water5'
  | 'herbs1' | 'herbs2' | 'herbs3';

export interface ResearchDef {
  id: ResearchId;
  chapter: ChapterId;
  level: number;
  /** What this level unlocks, in a few words (the goal you see before you start it). */
  unlocks: string;
  /** Honey to start it. */
  cost: number;
  /** 📖 Notes to start it. */
  notes: number;
  durationMs: number;
  /** Needs ALL of these first (the previous level, sometimes a level in another chapter). */
  after: ResearchId[];
  /** A knob's level (🐝 Bees), not a chapter's own. */
  knob?: KnobId;
}

const TIMES = [5 * MINUTE, 30 * MINUTE, 2 * HOUR, 6 * HOUR, 12 * HOUR];
const HONEY = [5, 15, 40, 90, 200];
const NOTES = [0, 20, 60, 150, 400];
/** One chapter level. Costs follow the level unless given (`at` shifts a chapter that starts late). */
function level(chapter: ChapterId, n: number, unlocks: string, opts: { also?: ResearchId[]; honey?: number[]; notes?: number[]; at?: number; durationMs?: number } = {}): ResearchDef {
  const k = n - 1 + (opts.at ?? 0);
  const prev = n > 1 ? [`${chapter}${n - 1}` as ResearchId] : [];
  return {
    id: `${chapter}${n}` as ResearchId, chapter, level: n, unlocks,
    cost: (opts.honey ?? HONEY)[k], notes: (opts.notes ?? NOTES)[k], durationMs: opts.durationMs ?? TIMES[k],
    after: [...prev, ...(opts.also ?? [])],
  };
}
/**
 * Bees' two knobs by level (D130's steps; D131): honey cost (L1 10, × 1.4 a level, rounded), study minutes (L1 15,
 * × 1.45 a level, rounded, capped at 36 h), Busy wings' % off each flower's hive time (20 at L1, +3 a level, at most
 * 60), Rich comb's % more honey a flower (50 at L1, +2 a level, at most 75; it stops at level 14). No notes.
 * [PLACEHOLDER: per-level numbers, until the simulator's Run 1 rerun with these steps (D130)]
 */
export const BEE_KNOB_LEVELS: { cost: number; minutes: number; busyWings: number; richComb: number | null }[] = [
  { cost: 10, minutes: 15, busyWings: 20, richComb: 50 },
  { cost: 14, minutes: 22, busyWings: 23, richComb: 52 },
  { cost: 20, minutes: 32, busyWings: 26, richComb: 54 },
  { cost: 27, minutes: 46, busyWings: 29, richComb: 56 },
  { cost: 38, minutes: 66, busyWings: 32, richComb: 58 },
  { cost: 54, minutes: 96, busyWings: 35, richComb: 60 },
  { cost: 75, minutes: 139, busyWings: 38, richComb: 62 },
  { cost: 105, minutes: 202, busyWings: 41, richComb: 64 },
  { cost: 148, minutes: 293, busyWings: 44, richComb: 66 },
  { cost: 207, minutes: 425, busyWings: 47, richComb: 68 },
  { cost: 289, minutes: 616, busyWings: 50, richComb: 70 },
  { cost: 405, minutes: 894, busyWings: 53, richComb: 72 },
  { cost: 567, minutes: 1296, busyWings: 56, richComb: 74 },
  { cost: 794, minutes: 1879, busyWings: 59, richComb: 75 },
  { cost: 1111, minutes: 2160, busyWings: 60, richComb: null },
];

/**
 * The gate hook for 🐝 Bees (D166, brief part 1 item 3): the levels each knob's first level and 📦 Boxes wait for, on
 * top of the built Hive. D171 (option A′): Busy wings comes with the Hive; Boxes once 🫐 Soil 3 and 💧 Water 2 are both
 * learned; Rich comb with 🍇 Soil 4.
 */
export const BEES_OPENS_AFTER: Record<KnobId | 'boxes', ResearchId[]> = {
  busyWings: [],
  boxes: ['soil3', 'water2'],
  richComb: ['soil4'],
};

/** What a knob level does, in a few words (its `unlocks`). */
const KNOB_EFFECT: Record<KnobId, (pct: number) => string> = {
  busyWings: (pct) => `Bees ${pct}% quicker on each flower`,
  richComb: (pct) => `${pct}% more 🍯 from each flower`,
};

/** A knob's levels, as research levels: `busyWings1` … each after the one before. */
function knobLevels(knob: KnobId): [ResearchId, ResearchDef][] {
  const rows = BEE_KNOB_LEVELS.filter((row) => row[knob] !== null);
  return rows.map((row, i) => {
    const id = `${knob}${i + 1}` as ResearchId;
    const after = i > 0 ? [`${knob}${i}` as ResearchId] : BEES_OPENS_AFTER[knob];
    const unlocks = KNOB_EFFECT[knob](row[knob]!);
    return [id, { id, chapter: KNOBS[knob].chapter, level: i + 1, unlocks, cost: row.cost, notes: 0, durationMs: row.minutes * MINUTE, after, knob }];
  });
}

export const RESEARCH: Record<ResearchId, ResearchDef> = {
  ...(Object.fromEntries(KNOB_IDS.flatMap(knobLevels)) as Record<KnobLevelId, ResearchDef>),
  // Soil 1 and Water 1 take an hour, so notes and friends (which open with them) land a check-in
  // after the hive, not in the same sitting (R16 TA2-L1, KC 2026-12-10) [PLACEHOLDER: test 1].
  soil1: level('soil', 1, '🌽 Corn', { durationMs: HOUR }),
  // Soil 2 costs less than the first bee levels (KC, 2026-12-10: was 15 🍯 + 20 📖); its time is the table's.
  // It also opens going to seed (D160; the artist's words).
  soil2: { ...level('soil', 2, `🌱 Bigger garden: plots 7–12 · Going to seed`), cost: 5, notes: 4 },
  soil3: level('soil', 3, '🫐 Blueberry bushes'),
  soil4: level('soil', 4, '🍇 Grapevines', { also: ['water2'] }),
  soil5: level('soil', 5, '🍒 Cherry and 🍎 apple trees'),
  water1: level('water', 1, '💧 Bigger batches: +12 every 30m', { durationMs: HOUR }),
  water2: level('water', 2, '🪷 Water lily'),
  water3: level('water', 3, '💧 Bigger batches: +30 every 1h'),
  water4: level('water', 4, '🍋 Lemon trees', { also: ['soil4'] }),
  water5: level('water', 5, '💧 Bigger batches: +80 every 2h'),
  // [PLACEHOLDER: meant to land around the end of the first week of play]
  herbs1: level('herbs', 1, '🪴 Your first herb pot and 🌿 basil', { also: ['soil2'], at: 2 }),
  herbs2: level('herbs', 2, '🌾 Chives', { at: 2 }),
  herbs3: level('herbs', 3, '🍃 Mint', { at: 2 }),
};

export const RESEARCH_IDS = Object.keys(RESEARCH) as ResearchId[];
/** What a level belongs to (its knob, else its chapter): its name and emoji. */
const levelOwner = (id: ResearchId) => { const def = RESEARCH[id]; return def.knob ? KNOBS[def.knob] : CHAPTERS[def.chapter]; };
/** "Soil 2", "Busy wings 3": a level's name without its emoji (what a screen reader hears). */
export const researchTitle = (id: ResearchId) => `${levelOwner(id).name} ${RESEARCH[id].level}`;
/** "🌱 Soil 2", "🐝 Busy wings 3": how a level is named everywhere. */
export const researchName = (id: ResearchId) => `${levelOwner(id).emoji} ${researchTitle(id)}`;
/** The Water levels that make batches bigger, in order. */
export const BATCH_LEVELS: ResearchId[] = ['water1', 'water3', 'water5'];
