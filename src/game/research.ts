// The Almanac's research (D20): its own slot, one level at a time, paid in honey and notes.
// Pure rules: `now` comes in as an argument.

import { RESEARCH, RESEARCH_IDS, chapterOffered, researchName, type KnobId, type ResearchId } from './content';
import type { GameState, Result } from './state';
import { settle } from './settle';

/** Research has its own slot, separate from the builder (D20). */
export interface ResearchState {
  done: ResearchId[];
  current: { id: ResearchId; startedAt: number } | null;
}

export const hasResearched = (s: GameState, id: ResearchId) => s.research.done.includes(id);

/** A knob's level: how many of its levels are learned (they're learned in order). */
export const knobLevel = (s: GameState, knob: KnobId): number => s.research.done.filter((id) => RESEARCH[id].knob === knob).length;

/**
 * The Almanac opens when the beehive is built (KC, 2026-12-08): every level costs honey, so it
 * comes with the bees. Until then a harvest can't go to notes.
 */
export const almanacOpen = (s: GameState) => s.hive.built;

/** The levels that open 📖 Notes (and keeping a plant, which opens with them): either one. */
export const NOTES_LEVELS: ResearchId[] = ['soil1', 'water1'];

/**
 * 📖 Notes open with the first page that asks for them: once a 🌱 Soil or 💧 Water level is
 * learned (R16 N1, KC 2026-12-10). Until then a harvest can't go to notes.
 */
export const notesOpen = (s: GameState) => NOTES_LEVELS.some((id) => hasResearched(s, id));
export const NOTES_LOCKED = 'Notes open once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac';

export function researchDoneAt(state: GameState): number | null {
  const c = state.research.current;
  return c ? c.startedAt + RESEARCH[c.id].durationMs : null;
}

/** Settle step: the level being studied is done (call it once `researchDoneAt` has passed). */
export function finishResearch(s: GameState): GameState {
  const id = s.research.current!.id;
  return { ...s, research: { done: [...s.research.done, id], current: null } };
}

export type ResearchItemStatus = 'done' | 'researching' | 'available' | 'locked';

export interface ResearchView {
  current: { id: ResearchId; remainingMs: number; progress: number } | null;
  items: { id: ResearchId; status: ResearchItemStatus }[];
}

/** Where one level stands: done, being studied, open to start, or waiting on earlier levels. */
function itemStatus(s: GameState, id: ResearchId): ResearchItemStatus {
  if (hasResearched(s, id)) return 'done';
  if (s.research.current?.id === id) return 'researching';
  return RESEARCH[id].after.every((a) => hasResearched(s, a)) ? 'available' : 'locked';
}

/** The level being studied (time left and progress), or null. */
function currentResearch(s: GameState, now: number): ResearchView['current'] {
  const c = s.research.current;
  const doneAt = researchDoneAt(s);
  if (!c || doneAt === null) return null;
  return { id: c.id, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / RESEARCH[c.id].durationMs };
}

/** A level on the shelf: its chapter is offered (🌿 Herbs is off for now, D167). */
const levelOffered = (id: ResearchId): boolean => chapterOffered(RESEARCH[id].chapter);

/** The level being studied and every offered level's status (a level already studying finishes either way). */
export function researchStatus(state: GameState, now: number): ResearchView {
  const s = settle(state, now);
  const items = RESEARCH_IDS.filter(levelOffered).map((id) => ({ id, status: itemStatus(s, id) }));
  return { current: currentResearch(s, now), items };
}

export function startResearch(state: GameState, id: ResearchId, now: number): Result {
  const s = settle(state, now);
  const def = RESEARCH[id];
  if (!levelOffered(id)) return { ok: false, error: 'That chapter is closed for now' };
  const item = researchStatus(s, now).items.find((i) => i.id === id)!;
  if (!almanacOpen(s)) return { ok: false, error: 'The Almanac opens when the beehive is built' };
  if (item.status === 'done') return { ok: false, error: 'Already researched' };
  if (s.research.current) return { ok: false, error: 'Already researching something' };
  if (item.status === 'locked') {
    const missing = def.after.filter((a) => !hasResearched(s, a)).map(researchName);
    return { ok: false, error: `Study ${missing.join(' and ')} first` };
  }
  if (s.honey < def.cost) return { ok: false, error: 'Not enough Honey' };
  if (s.notes < def.notes) return { ok: false, error: 'Not enough Notes' };
  const research = { ...s.research, current: { id, startedAt: now } };
  return { ok: true, state: { ...s, honey: s.honey - def.cost, notes: s.notes - def.notes, research } };
}
