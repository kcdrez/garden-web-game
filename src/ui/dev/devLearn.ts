// Dev Learn (D117): learn a chapter's next level (a knob's, for 🐝 Bees) now, free, with any level it needs. Keeps the garden.

import { RESEARCH, RESEARCH_IDS, type ChapterId, type ResearchId } from '../../game/content';
import type { ResearchState } from '../../game/research';
import { settle } from '../../game/settle';
import type { GameState } from '../../game/state';

/** A level's track: its knob (🐝 Bees has two), else its chapter. */
const track = (id: ResearchId) => RESEARCH[id].knob ?? RESEARCH[id].chapter;

/** How many levels of this track are learned. */
const learnedOn = (research: ResearchState, id: ResearchId) => research.done.filter((d) => track(d) === track(id)).length;

/**
 * The chapter's next level to learn, or null once it's all learned. A chapter with knobs raises the knob with the
 * fewest levels learned (Busy wings on a tie), so 🐝 alternates Busy wings 1, Rich comb 1, Busy wings 2, …
 */
export function nextLevel(research: ResearchState, chapter: ChapterId): ResearchId | null {
  const open = RESEARCH_IDS.filter((id) => RESEARCH[id].chapter === chapter && !research.done.includes(id));
  const firstOfTrack = open.filter((id, i) => open.findIndex((o) => track(o) === track(id)) === i);
  return firstOfTrack.reduce<ResearchId | null>((best, id) => (best && learnedOn(research, best) <= learnedOn(research, id) ? best : id), null);
}

/** This level and every level it needs that isn't learned yet, needs first (herbs1 → soil1, soil2, herbs1). */
function withNeeds(id: ResearchId, done: ResearchId[]): ResearchId[] {
  if (done.includes(id)) return [];
  const needs = RESEARCH[id].after.flatMap((a) => withNeeds(a, done));
  return [...new Set([...needs, id])];
}

/** One level finished at `now` through the real rules (its batches, gift pot, waking plants), as if studied. */
function finishNow(s: GameState, id: ResearchId, now: number): GameState {
  const current = { id, startedAt: now - RESEARCH[id].durationMs };
  return settle({ ...s, research: { ...s.research, current } }, now);
}

/**
 * Learn the chapter's next level and what it needs: no cost, no wait, no Hive check. A level being
 * studied stays in study unless it was one of these.
 */
export function devLearn(state: GameState, chapter: ChapterId, now: number): GameState {
  const next = nextLevel(state.research, chapter);
  if (!next) return state;
  const studying = state.research.current;
  const s = withNeeds(next, state.research.done).reduce((g, id) => finishNow(g, id, now), settle(state, now));
  const current = studying && !s.research.done.includes(studying.id) ? studying : null;
  return { ...s, research: { ...s.research, current } };
}
