// The derived words and checks the place panels show (Almanac chapters).

import {
  CHAPTERS_WITH_MORE_LATER, RESEARCH, RESEARCH_IDS,
  type ChapterId, type ResearchDef, type ResearchId,
} from '../../game/content';
import { hasResearched, type ResearchItemStatus } from '../../game/research';
import type { GameState } from '../../game/state';
import { linkIfThere, type LinkedText } from '../common/links';
import { formatDuration } from '../format';

/** A chapter's levels: how many are learned, what they unlocked, and the next one (if any). */
export function chapterProgress(s: GameState, chapter: ChapterId) {
  const levels = RESEARCH_IDS.filter((id) => RESEARCH[id].chapter === chapter);
  const done = levels.filter((id) => hasResearched(s, id));
  const learned = done.map((id) => RESEARCH[id].unlocks).join(' · ');
  return { level: done.length, learned, next: levels.find((id) => !hasResearched(s, id)) };
}

/** A finished chapter's note. */
export const chapterDoneText = (chapter: ChapterId): string =>
  CHAPTERS_WITH_MORE_LATER.includes(chapter) ? 'More coming later' : 'All learned';

/** The earlier levels this one still waits for (shown as links while it's locked). */
export const missingLevels = (s: GameState, def: ResearchDef): ResearchId[] => def.after.filter((a) => !hasResearched(s, a));

/** The next level: `→ 2: unlocks · 1h`. */
export const nextLevelText = (def: ResearchDef): string => `→ ${def.level}: ${def.unlocks} · ${formatDuration(def.durationMs)}`;

/** `20 🍯 5 📖`. */
export const researchCost = (def: ResearchDef): string => `${def.cost} 🍯${def.notes ? ` ${def.notes} 📖` : ''}`;

/** You can start this level: it's open, nothing is `studying`, and you have the honey and notes. */
export function canStudy(s: GameState, def: ResearchDef, status: ResearchItemStatus, studying: boolean): boolean {
  return status === 'available' && !studying && s.honey >= def.cost && s.notes >= def.notes;
}

/** The Hive before it's built: `Bees turn [flowers] into 🍯 · 10m`, "flowers" linking the Flowers seeds once there are some (D40, #64). */
export const hiveNoteText = (s: GameState, buildMs: number): LinkedText =>
  linkIfThere(s, 'Bees turn ', { to: 'kind', kind: 'flower' }, ` into 🍯 · ${formatDuration(buildMs)}`);
