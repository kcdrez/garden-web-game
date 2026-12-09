// The derived words and checks the place panels show (Almanac chapters, shop rows).

import {
  CHAPTERS_WITH_MORE_LATER, PLANTS, RESEARCH, RESEARCH_IDS, researchName,
  type ChapterId, type PlantId, type ResearchDef, type ResearchId,
} from '../../game/content';
import { harvestValue } from '../../game/harvest';
import { hiveMsFor, isFlower } from '../../game/hive';
import { hasResearched, type ResearchItemStatus } from '../../game/research';
import type { GameState } from '../../game/state';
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

/** The next level: `🔒 needs X + Y · → 2: unlocks · 1h` (the lock only while earlier levels are missing). */
export function nextLevelText(s: GameState, def: ResearchDef, status: ResearchItemStatus): string {
  const missing = def.after.filter((a) => !hasResearched(s, a));
  const lock = status === 'locked' ? `🔒 needs ${missing.map(researchName).join(' + ')} · ` : '';
  return `${lock}→ ${def.level}: ${def.unlocks} · ${formatDuration(def.durationMs)}`;
}

/** `20 🍯 5 📖`. */
export const researchCost = (def: ResearchDef): string => `${def.cost} 🍯${def.notes ? ` ${def.notes} 📖` : ''}`;

/** You can start this level: it's open, nothing is `studying`, and you have the honey and notes. */
export function canStudy(s: GameState, def: ResearchDef, status: ResearchItemStatus, studying: boolean): boolean {
  return status === 'available' && !studying && s.honey >= def.cost && s.notes >= def.notes;
}

/** Every seed shows; locked ones say what unlocks them. */
export function lockHint(id: PlantId): string {
  const u = PLANTS[id].unlock;
  return u === 'almanac' ? '🔒 A later Almanac chapter' : `🔒 ${researchName(u as ResearchId)}`;
}

/** A shop row's numbers: water, time, sale (or honey and its hive time), regrow, too big for the well. */
export function shopStatsText(s: GameState, id: PlantId, tooBig: boolean): string {
  const def = PLANTS[id];
  const honey = isFlower(id) ? ` or ${def.honey} 🍯 in ${formatDuration(hiveMsFor(s, id))}` : '';
  const regrow = def.regrowMs ? `, then again every ${formatDuration(def.regrowMs)}` : '';
  const basics = `${def.waterCost} 💧 · ${formatDuration(def.growMs)} · ${harvestValue(id)} 🪙`;
  return `${basics}${honey}${regrow}${tooBig ? ' · needs a bigger well' : ''}`;
}
