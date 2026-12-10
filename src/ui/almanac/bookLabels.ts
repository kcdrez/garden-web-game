// What an Almanac book shows (spec §2, §4): its level, its goal line, the rows inside it and the learned list.

import {
  CHAPTERS_WITH_MORE_LATER, KNOB_IDS, KNOBS, RESEARCH, RESEARCH_IDS, researchTitle, type ChapterId, type KnobId, type ResearchId,
} from '../../game/content';
import { hasResearched, knobLevel, notesOpen, NOTES_LEVELS, type ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import { formatShortDuration } from '../format';
import { knobDoneLine, knobNextLine, type ResultLine } from './resultLines';
import { levelSeedLines, type SeedLines } from './seedLines';

/** A chapter's levels: how many are learned (🐝 Bees: both knobs added up), what they unlocked, and the next one. */
export function chapterProgress(s: GameState, chapter: ChapterId) {
  const levels = RESEARCH_IDS.filter((id) => RESEARCH[id].chapter === chapter);
  const done = levels.filter((id) => hasResearched(s, id));
  const learned = done.map((id) => RESEARCH[id].unlocks).join(' · ');
  return { level: done.length, learned, next: levels.find((id) => !hasResearched(s, id)) };
}

/** A chapter's knobs (🐝 Bees: Busy wings, Rich comb; D131); none for a chapter of levels. */
const chapterKnobs = (chapter: ChapterId): KnobId[] => KNOB_IDS.filter((knob) => KNOBS[knob].chapter === chapter);

/** A knob's next level, or undefined at its max. */
const nextKnobLevel = (s: GameState, knob: KnobId): ResearchId | undefined =>
  RESEARCH_IDS.find((id) => RESEARCH[id].knob === knob && !hasResearched(s, id));

/** A finished chapter's note. */
export const chapterDoneText = (chapter: ChapterId): string =>
  CHAPTERS_WITH_MORE_LATER.includes(chapter) ? 'More coming later' : 'All learned';

/** The earlier levels this one still waits for (shown as links while it's locked). */
export const missingLevels = (s: GameState, id: ResearchId): ResearchId[] => RESEARCH[id].after.filter((a) => !hasResearched(s, a));

/**
 * A closed book's one goal line (D144 item 4: never wraps): words (`live` while studying; `spoken` in full, where the
 * line may cut off), or the lock (D140).
 */
export type Goal = { kind: 'words'; text: string; spoken: string; live: boolean } | { kind: 'lock'; missing: ResearchId[] };

const words = (text: string, live = false, spoken = text): Goal => ({ kind: 'words', text, spoken, live });

/** `Next: 🌱 Bigger garden`: the next level's unlock up to its first colon (the open book's row has it in full). */
export const nextGoalText = (id: ResearchId): string => `Next: ${RESEARCH[id].unlocks.split(':')[0]}`;

/** `📖 Busy wings 1 · 9m`: the level being studied and its time left, short. */
export const studyingGoalText = (current: NonNullable<ResearchView['current']>): string =>
  `📖 ${researchTitle(current.id)} · ${formatShortDuration(current.remainingMs)}`;

/** A book of knobs (🐝 Bees, no single next goal): its knobs' names, or `All learned` once all are at their max. */
function knobsGoal(s: GameState, knobs: KnobId[]): Goal {
  if (knobs.every((knob) => !nextKnobLevel(s, knob))) return words('All learned');
  return words(knobs.map((knob) => KNOBS[knob].name).join(' · '));
}

/** A book of levels: what its next level opens, the lock it waits on, or its done note. */
function levelsGoal(s: GameState, chapter: ChapterId): Goal {
  const { next } = chapterProgress(s, chapter);
  if (!next) return words(chapterDoneText(chapter));
  const missing = missingLevels(s, next);
  return missing.length ? { kind: 'lock', missing } : words(nextGoalText(next), false, `Next: ${RESEARCH[next].unlocks}`);
}

/** A book's goal line (spec §2): the study in it, else its knobs or its next level. */
export function bookGoal(s: GameState, chapter: ChapterId, current: ResearchView['current']): Goal {
  if (current && RESEARCH[current.id].chapter === chapter) return words(studyingGoalText(current), true);
  const knobs = chapterKnobs(chapter);
  return knobs.length ? knobsGoal(s, knobs) : levelsGoal(s, chapter);
}

/** The study's progress when it's in this chapter (the spine's progress line), else null. */
export const studiedProgress = (chapter: ChapterId, current: ResearchView['current']): number | null =>
  (current && RESEARCH[current.id].chapter === chapter ? current.progress : null);

/**
 * One row inside an open book (spec §4): the level its button studies (`id`) as the title, and what it does. A knob
 * at its max has no `id`: its name, its level (`Lv 14`) and what it does now. A level that opens seeds shows each one's
 * lines instead of its result line (`seeds`, j2); Soil 1 and Water 1 say they open keeping too (`alsoKeep`, j1).
 */
export interface StudyRowView {
  key: string; id: ResearchId | null; title: string; level: number | null; result: ResultLine; seeds?: SeedLines[]; alsoKeep?: boolean;
}

function knobRow(s: GameState, knob: KnobId): StudyRowView {
  const level = knobLevel(s, knob);
  const next = nextKnobLevel(s, knob);
  if (!next) return { key: knob, id: null, title: KNOBS[knob].name, level, result: knobDoneLine(knob, level) };
  return { key: knob, id: next, title: researchTitle(next), level: null, result: knobNextLine(knob, level) };
}

/** A chapter's next level: what it opens (its seeds' lines, if any), and whether it opens keeping, until one such level is learned. */
const levelRow = (s: GameState, id: ResearchId): StudyRowView => ({
  key: id, id, title: researchTitle(id), level: null, result: { lead: RESEARCH[id].unlocks },
  seeds: levelSeedLines(s, id), alsoKeep: NOTES_LEVELS.includes(id) && !notesOpen(s),
});

/** A book's rows: one per knob (🐝 Bees), else the chapter's next level; a finished chapter has none. */
export function bookRows(s: GameState, chapter: ChapterId): StudyRowView[] {
  const knobs = chapterKnobs(chapter);
  if (knobs.length) return knobs.map((knob) => knobRow(s, knob));
  const { next } = chapterProgress(s, chapter);
  return next ? [levelRow(s, next)] : [];
}

/** A chapter book's footer once a level is learned: `Learned: 🌽 Corn · …`; null for 🐝 Bees (its rows carry the levels). */
export function learnedText(s: GameState, chapter: ChapterId): string | null {
  const { learned } = chapterProgress(s, chapter);
  return learned && !chapterKnobs(chapter).length ? `Learned: ${learned}` : null;
}
