// The seed card (seed-card clarity, option B; KC 2026-12-10): a "Plant" line with what you put in,
// each cost with a minus, and a "Get" line with what comes back and when. An herb adds "Helps".

import { POT, type PlantDef } from '../../game/content';
import { harvestValue } from '../../game/harvest';
import { isFlower } from '../../game/hive';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { formatDuration, herbText } from '../format';

/** cost: sunken · own: a seed you have (leaf) · get: what comes out (accent) · short: not enough water (dashed warning). */
export type StickerKind = 'cost' | 'own' | 'get' | 'short';
/** One chip: `lead` before the icon (a cost's "−1"), `text` after it (a gain's "4", "your seed", "· have 0"). */
export type Sticker = { kind: StickerKind; icon: string; lead?: string; text?: string };
export type Recipe = {
  plant: { stickers: Sticker[]; potCost?: Sticker };
  get: { stickers: Sticker[]; when: string };
  helps?: { icon: string; text: string };
  /** The whole card as one sentence, for screen readers. */
  sentence: string;
};

const MINUS = '−';
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** A duration in words, for screen readers: "10 seconds", "1 hour 30 minutes". */
export function spokenDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts = [h && plural(h, 'hour'), m && plural(m, 'minute'), sec && plural(sec, 'second')].filter(Boolean);
  return parts.join(' ') || '0 seconds';
}

/** "every 5m" / "every hour" for a regrow time (visible text). */
const everyText = (ms: number) => `every ${formatDuration(ms)}`;

/** The seed: one you own (`−1 🫜 your seed`), or its price (`−2 🪙`). */
function seedPart(def: PlantDef, owned: number): { sticker: Sticker; words: string } {
  if (owned > 0) return { sticker: { kind: 'own', icon: def.emoji, lead: `${MINUS}1`, text: 'your seed' }, words: `uses 1 of your ${def.name.toLowerCase()} seeds` };
  return { sticker: { kind: 'cost', icon: '🪙', lead: `${MINUS}${def.seedPrice}` }, words: `costs ${plural(def.seedPrice, 'coin')}` };
}

/** Its water; dashed warning when you're short, plus `· well too small` when the well can't hold it. */
function waterPart(def: PlantDef, have: number, capacity: number): { sticker: Sticker; words: string } {
  const cost = def.waterCost;
  const base = { icon: '💧', lead: `${MINUS}${cost}` };
  // Short: the dashed chip alone (the water pill shows what you have; KC 2026-12-10). A well too
  // small for the plant gets words, because waiting won't fix it.
  if (cost > capacity) return { sticker: { ...base, kind: 'short', text: '· well too small' }, words: `${cost} water; your well holds ${capacity}` };
  if (cost > have) return { sticker: { ...base, kind: 'short' }, words: `${cost} water; you have ${have}` };
  return { sticker: { ...base, kind: 'cost' }, words: `${cost} water` };
}

/** The selected seed's card. An herb also needs a pot on a corner. */
export function seedRecipe(s: GameState, def: PlantDef, now: number): Recipe {
  const w = waterAt(s, now);
  const seed = seedPart(def, s.seeds[def.id]);
  const water = waterPart(def, Math.floor(w.amount), w.capacity);
  const herb = def.kind === 'herb';
  const potCost: Sticker | undefined = herb ? { kind: 'cost', icon: '🪴', text: `${MINUS}${POT.cost} 🪙` } : undefined;

  const coins = harvestValue(def.id);
  const gets: Sticker[] = [{ kind: 'get', icon: '🪙', text: `${coins}` }];
  let getWords = plural(coins, 'coin');
  if (isFlower(def.id) && def.honey) {
    gets.push({ kind: 'get', icon: '🍯', text: `${def.honey}` });
    getWords += ` or ${def.honey} honey`;
  }
  // Plants that pick again cost no more water: say "free" (KC, 2026-12-10).
  const when = `in ${formatDuration(def.growMs)}` + (def.regrowMs ? `, then ${everyText(def.regrowMs)}, free` : '');
  const whenWords = `in ${spokenDuration(def.growMs)}` + (def.regrowMs ? `, then every ${spokenDuration(def.regrowMs)} at no extra cost` : '');

  const helps = herb ? { icon: def.emoji, text: herbText(def) } : undefined;
  const plantWords = `${seed.words} and ${water.words}` + (herb ? `, plus a pot that costs ${plural(POT.cost, 'coin')}` : '');
  const sentence = `${def.name}. Plant: ${plantWords}. Get ${getWords} ${whenWords}.` + (helps ? ` Helps: ${helps.text}.` : '');

  return { plant: { stickers: [seed.sticker, water.sticker], potCost }, get: { stickers: gets, when }, helps, sentence };
}
