// The derived words and checks the place panels show (Almanac chapters, the Hive).

import {
  CHAPTERS_WITH_MORE_LATER, HIVE, PLANTS, RESEARCH, RESEARCH_IDS,
  type ChapterId, type ResearchDef, type ResearchId,
} from '../../game/content';
import { hasResearched, type ResearchItemStatus, type ResearchView } from '../../game/research';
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
