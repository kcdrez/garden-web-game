// Which Almanac book is open when you arrive (spec §3). A link that asks for a chapter (rule 1) is `showResearch`'s;
// these are rules 2–4. Pure: the game, the time and the remembered book come in.

import { CHAPTER_IDS, RESEARCH, type ChapterId } from '../../game/content';
import { researchStatus } from '../../game/research';
import type { GameState } from '../../game/state';

/** A first visit's book: the first chapter on the shelf with a level you can study now (open, not done), else 🐝 Bees. */
export function firstOpenChapter(s: GameState, now: number): ChapterId {
  const open = researchStatus(s, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id].chapter);
  return CHAPTER_IDS.find((chapter) => open.includes(chapter)) ?? 'bees';
}

/**
 * The book open on arrival: the chapter being studied, else the one last opened on this device (`remembered`; null
 * when they were all closed), else, never chosen here (`undefined`), the first one you can study.
 */
export function arrivalBook(s: GameState, now: number, remembered: ChapterId | null | undefined): ChapterId | null {
  const current = researchStatus(s, now).current;
  if (current) return RESEARCH[current.id].chapter;
  return remembered === undefined ? firstOpenChapter(s, now) : remembered;
}
