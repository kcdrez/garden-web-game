// The derived words and checks the place panels show (Almanac chapters, the Hive).

import {
  BEE_KNOB_LEVELS, CHAPTER_IDS, CHAPTERS, CHAPTERS_WITH_MORE_LATER, HIVE, KNOB_IDS, KNOBS, PLANTS, RESEARCH, RESEARCH_IDS,
  type ChapterId, type KnobId, type PlantId, type ResearchDef, type ResearchId,
} from '../../game/content';
import { hiveMsAt, richCombHoney } from '../../game/hive';
import { hasResearched, knobLevel, type ResearchItemStatus, type ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import { linkIfThere, withPlaceLink, type LinkedText } from '../common/links';
import { formatDuration } from '../format';

/** A chapter's levels: how many are learned, what they unlocked, and the next one (if any). */
export function chapterProgress(s: GameState, chapter: ChapterId) {
  const levels = RESEARCH_IDS.filter((id) => RESEARCH[id].chapter === chapter);
  const done = levels.filter((id) => hasResearched(s, id));
  const learned = done.map((id) => RESEARCH[id].unlocks).join(' · ');
  return { level: done.length, learned, next: levels.find((id) => !hasResearched(s, id)) };
}

/** One Almanac row: a chapter, or one knob of a chapter that has knobs (🐝 Bees: Busy wings, Rich comb; D131). */
export type AlmanacLine = { kind: 'chapter'; chapter: ChapterId } | { kind: 'knob'; knob: KnobId };

/** The Almanac's rows in chapter order; a chapter with knobs is one row per knob (Busy wings, Rich comb, Soil, …). */
export const almanacLines = (): AlmanacLine[] => CHAPTER_IDS.flatMap((chapter): AlmanacLine[] => {
  const knobs = KNOB_IDS.filter((knob) => KNOBS[knob].chapter === chapter);
  return knobs.length ? knobs.map((knob) => ({ kind: 'knob', knob })) : [{ kind: 'chapter', chapter }];
});

/** What a row shows: its name and level, what it has taught (tooltip), the next level and its line, or its done note. */
export interface LineView {
  key: string; chapter: ChapterId; knob: boolean; name: string; emoji: string; level: number;
  learned: string; next: ResearchId | undefined; nextText: string; doneText: string;
}

/** A chapter's row: `Next: 🌽 Corn · 1h` (#109). */
function chapterView(s: GameState, chapter: ChapterId): LineView {
  const { level, learned, next } = chapterProgress(s, chapter);
  const nextText = next ? nextLevelText(RESEARCH[next]) : '';
  return { key: chapter, chapter, knob: false, ...CHAPTERS[chapter], level, learned, next, nextText, doneText: chapterDoneText(chapter) };
}

/** A knob's row: its level and the next level's result line (D131); `All learned` at its max. */
function knobView(s: GameState, knob: KnobId): LineView {
  const level = knobLevel(s, knob);
  const next = RESEARCH_IDS.find((id) => RESEARCH[id].knob === knob && !hasResearched(s, id));
  const nextText = next ? knobResultText(knob, level, RESEARCH[next]) : '';
  const { chapter, name, emoji } = KNOBS[knob];
  return { key: knob, chapter, knob: true, name, emoji, level, learned: '', next, nextText, doneText: 'All learned' };
}

/** The chapter whose group heading goes above line `i` (M3: `🐝 Bees` over its knob rows), or null. */
export function groupHeadingAt(lines: AlmanacLine[], i: number): ChapterId | null {
  const line = lines[i];
  if (line.kind !== 'knob') return null;
  const prev = lines[i - 1];
  const chapter = KNOBS[line.knob].chapter;
  return prev?.kind === 'knob' && KNOBS[prev.knob].chapter === chapter ? null : chapter;
}

export const lineView = (s: GameState, line: AlmanacLine): LineView =>
  line.kind === 'knob' ? knobView(s, line.knob) : chapterView(s, line.chapter);

/** The flower a knob's result line names (O2: always 🌻 sunflower, every player's first flower and the Hive's own). */
const KNOB_FLOWER: PlantId = 'sunflower';

/** A hive time as the table shows it, to the nearest second (`48s`, `1m`). */
const hiveTimeText = (ms: number): string => formatDuration(Math.round(ms / 1000) * 1000);

/** A Rich comb level's honey bonus, whole percent (`BEE_KNOB_LEVELS`): 0, 50, 52 … 75. */
const richCombPct = (level: number): number => (level ? BEE_KNOB_LEVELS[level - 1].richComb ?? 0 : 0);

/**
 * A knob's next level as its result (D131): `🌻 Sunflower in the Hive: 48s → 46s · 22m`; Rich comb's first level
 * `🌻 Sunflower makes 2 → 3 🍯 · 15m`, then the knob's own percents, `🍯 Honey from every flower: +50% → +52% · 22m`
 * (spot-check M2: never a decimal; B2 keeps the fraction in the bank).
 */
export function knobResultText(knob: KnobId, level: number, def: ResearchDef): string {
  const { emoji, name, honey = 0 } = PLANTS[KNOB_FLOWER];
  const time = formatDuration(def.durationMs);
  if (knob === 'busyWings') {
    return `${emoji} ${name} in the Hive: ${hiveTimeText(hiveMsAt(KNOB_FLOWER, level))} → ${hiveTimeText(hiveMsAt(KNOB_FLOWER, level + 1))} · ${time}`;
  }
  if (level === 0) return `${emoji} ${name} makes ${honey} → ${richCombHoney(honey, 1)} 🍯 · ${time}`;
  return `🍯 Honey from every flower: +${richCombPct(level)}% → +${richCombPct(level + 1)}% · ${time}`;
}

/** A finished chapter's note. */
export const chapterDoneText = (chapter: ChapterId): string =>
  CHAPTERS_WITH_MORE_LATER.includes(chapter) ? 'More coming later' : 'All learned';

/** The earlier levels this one still waits for (shown as links while it's locked). */
export const missingLevels = (s: GameState, def: ResearchDef): ResearchId[] => def.after.filter((a) => !hasResearched(s, a));

/** The next level (#109): `Next: 🪻 Lavender and 🍀 clover · 5m`. */
export const nextLevelText = (def: ResearchDef): string => `Next: ${def.unlocks} · ${formatDuration(def.durationMs)}`;

/** `20 🍯 5 📖`. */
export const researchCost = (def: ResearchDef): string => `${def.cost} 🍯${def.notes ? ` ${def.notes} 📖` : ''}`;

/** You have the honey and notes this level costs. */
const canAfford = (s: GameState, def: ResearchDef): boolean => s.honey >= def.cost && s.notes >= def.notes;

/** You can start this level: it's open, nothing is `studying`, and you have the honey and notes. */
export function canStudy(s: GameState, def: ResearchDef, status: ResearchItemStatus, studying: boolean): boolean {
  return status === 'available' && !studying && canAfford(s, def);
}

/**
 * Why an open level's button can't start for lack of honey or notes (D58), honey first:
 * `Need 12 more 🍯` and what a screen reader hears (`need 12 more Honey`); null when you have both.
 */
export function studyShortWords(s: GameState, def: ResearchDef): { sub: string; spoken: string } | null {
  if (s.honey < def.cost) {
    const n = Math.ceil(def.cost - s.honey); // honey keeps its fraction (B2): 9.04 of 10 still needs 1
    return { sub: `Need ${n} more 🍯`, spoken: `need ${n} more Honey` };
  }
  if (s.notes < def.notes) {
    const n = def.notes - s.notes;
    return { sub: `Need ${n} more 📖`, spoken: `need ${n} more Note${n === 1 ? '' : 's'}` };
  }
  return null;
}

/** The Almanac's top line (D58): shown while some level is open and you can't afford any of them. */
export function honeyHint(s: GameState, research: ResearchView): LinkedText | null {
  const open = research.items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
  if (!open.length || open.some((def) => canAfford(s, def))) return null;
  return withPlaceLink('Chapters cost 🍯 Honey from the ', 'bees', '.');
}

/** The Hive before it's built: `Bees turn [flowers] into 🍯 Honey · 10m`, "flowers" linking the Flowers seeds once there are some (D40, #64). */
export const hiveNoteText = (s: GameState, buildMs: number): LinkedText =>
  linkIfThere(s, 'Bees turn ', { to: 'kind', kind: 'flower' }, ` into 🍯 Honey · ${formatDuration(buildMs)}`);

/** The built Hive's line under its slots (#107): `Bees turn [flowers] into 🍯 Honey: when you harvest one, choose Hive.` */
export const hiveBuiltText = (s: GameState): LinkedText =>
  linkIfThere(s, 'Bees turn ', { to: 'kind', kind: 'flower' }, ' into 🍯 Honey: when you harvest one, choose Hive.');

/** What screen readers hear when the first bloom opens the Hive (D65): `A bee found your sunflower. The Hive can be built now.` */
export const HIVE_OPEN_NEWS = `A bee found your ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()}. The Hive can be built now.`;
