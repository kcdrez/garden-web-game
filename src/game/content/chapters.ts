// Research chapters, the HERBS switch and what each build offers. Part of the content tables; see ./index.ts.
import type { PlantKind } from './plants';

/**
 * The Almanac (research v2, KC 2026-12-08; design/research.md): four chapters with levels. Each
 * level is one research step that unlocks something concrete. Costs honey + 📖 notes (notes come
 * from harvests). [PLACEHOLDER: all costs and times]
 */
export type ChapterId = 'bees' | 'soil' | 'water' | 'herbs';
export const CHAPTERS: Record<ChapterId, { name: string; emoji: string }> = {
  bees: { name: 'Bees', emoji: '🐝' },
  soil: { name: 'Soil', emoji: '🌱' },
  water: { name: 'Water', emoji: '💧' },
  herbs: { name: 'Herbs', emoji: '🌿' },
};
export const CHAPTER_IDS = Object.keys(CHAPTERS) as ChapterId[];
/** Chapters that have more levels coming (shown as "more later"). */
export const CHAPTERS_WITH_MORE_LATER: ChapterId[] = ['herbs'];

/**
 * Herbs are off for option B (D166, D167 item 1), as care was (D95): the 🌿 Herbs chapter, herb seeds, the Herbs tab,
 * pot builds and snipping aren't offered. An old save keeps its pots, herbs and herb seeds (its herbs still help).
 * Tests turn it on.
 */
export const HERBS = { enabled: false };
/** Is this chapter on the Almanac shelf? (🌿 Herbs only while herbs are on.) */
export const chapterOffered = (chapter: ChapterId): boolean => chapter !== 'herbs' || HERBS.enabled;
/** Are this kind's seeds offered? (herbs only while herbs are on.) */
export const kindOffered = (kind: PlantKind): boolean => kind !== 'herb' || HERBS.enabled;
