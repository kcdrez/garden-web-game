// A level that opens a seed shows what that seed is (D175 j2, Arthur's j2a): its Plant, Get and Regrow lines in the seed
// card's words, numbers and order, read from the seed card's own parts so the two never disagree.

import { kindOffered, PLANTS, RESEARCH, type PlantDef, type ResearchId } from '../../game/content';
import { notesOpen } from '../../game/research';
import type { GameState } from '../../game/state';
import { againPart, getPart, seedPart, waterPart, type Sticker } from '../garden/recipe';

/**
 * One seed's block under a study row: its name, then one line each, and the block as spoken. A line is its tags, each
 * kept on one line (J1: `−30 💧` never splits from its icon): plant `['−95 🪙', '−30 💧']`.
 */
export interface SeedLines { key: string; name: string; plant: string[]; get: string[]; regrow?: string[]; spoken: string }

/** A seed card chip as text: a cost number first (`−95 🪙`), a gain icon first (`🪙 380`), §4a. */
const stickerText = ({ lead, icon, text }: Sticker): string => [lead, icon, text].filter(Boolean).join(' ');

/** Tags with a word between them: `['🪙 200', 'or', '🍯 12']`, as the card's Get row. */
const between = (stickers: Sticker[], word: string): string[] => stickers.flatMap((st, i) => (i ? [word, stickerText(st)] : [stickerText(st)]));

/** One seed's lines, named `name` (the level's own words when it opens just this one: `🫐 Blueberry bushes`). */
function seedLines(s: GameState, def: PlantDef, name: string): SeedLines {
  const seed = seedPart(def, s.seeds[def.id], false);
  const water = waterPart(def, Infinity, Infinity);
  const get = getPart(def, notesOpen(s));
  const again = againPart(def);
  const regrow = again ? [...between(again.row.stickers, '→'), again.row.when] : undefined;
  const spoken = `${def.name}. Plant: ${seed.words} and ${water.words}. ${get.words}${again?.words ?? ''}`;
  const plant = [stickerText(seed.sticker), stickerText(water.sticker)];
  return { key: def.id, name, plant, get: [...between(get.stickers, 'or'), get.when], regrow, spoken };
}

/** The seeds this level opens (none for most), each its own block, in content order (Soil 5: the cherry first). */
export function levelSeedLines(s: GameState, id: ResearchId): SeedLines[] {
  const defs = Object.values(PLANTS).filter((def) => def.unlock === id && kindOffered(def.kind));
  const nameOf = (def: PlantDef) => (defs.length === 1 ? RESEARCH[id].unlocks : `${def.emoji} ${def.name}`);
  return defs.map((def) => seedLines(s, def, nameOf(def)));
}
