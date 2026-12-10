// The seed card (seed-card clarity, option B; KC 2026-12-10): a "Plant" line with what you put in,
// each cost with a minus, and a "Get" line with what comes back and when. An herb adds "Helps".

import { PERSONALITIES, type PersonalityId, type PlantDef } from '../../game/content';
import { keepingOpenFor } from '../../game/friends';
import { notesValue } from '../../game/harvest';
import { isFlower } from '../../game/hive';
import { lineGrowMs, lineSellPrice } from '../../game/lineBonus';
import type { PlantShortfall } from '../../game/plots';
import { hasEmptyPot } from '../../game/pots';
import { notesOpen } from '../../game/research';
import { seedNeeds } from '../../game/seedNeeds';
import type { GameState } from '../../game/state';
import { tankBatch, waterAt } from '../../game/well';
import type { LinkedText } from '../common/links';
import { formatDuration, herbText } from '../format';
import { likeParentText } from '../friends/labels';
import { needLine, needWords, potNeedLine, potNeedWords } from './needLines';

/** cost: sunken · own: a seed you have (leaf) · get: what comes out (accent) · short: not enough coins or water (dashed warning). */
export type StickerKind = 'cost' | 'own' | 'get' | 'short';
/** One chip: `lead` before the icon (a cost's "−1"), `text` after it (a gain's "4", "your seed", "· have 0"). */
export type Sticker = { kind: StickerKind; icon: string; lead?: string; text?: string };
/** A line of chips and when it comes (`🪙 4 in 10s`). */
export type RecipeRow = { stickers: Sticker[]; when: string };
export type Recipe = {
  plant: { stickers: Sticker[] };
  get: RecipeRow;
  /** A fruit's repick (S1): its drink → its pick, and when, with the note under it that says what that means (#148). */
  again?: RecipeRow & { note: string };
  helps?: { icon: string; text: string };
  /** A line seed (#63): whose personality it shares, `Generous, like Pip`. */
  familyNote?: string;
  /** A kind that can be kept, once keeping is open (#137, D103): the card's last line, after the drawn keep heart. */
  keepNote?: string;
  /** One line per thing it's short of (D36): `Need 3 more 🪙`; a well too small links to it (#51); an herb with no empty pot (D49). */
  needs: LinkedText[];
  /** The whole card as one sentence, for screen readers. */
  sentence: string;
};

const MINUS = '−';
/** Under a fruit's Regrow row (#148): the deal's shape, not its numbers. */
const REGROW_NOTE = 'Plant once, pick again and again';
/** The last line on a keepable kind's card (#137); the view puts the keep heart before it (D103). */
const KEEP_NOTE = "Can be kept when it's ready";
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

/** The seed: one you own (`−1 🫜 your seed`), or its price (`−2 🪙`, dashed warning when you can't pay, D36). */
function seedPart(def: PlantDef, owned: number, coinsShort: boolean): { sticker: Sticker; words: string } {
  if (owned > 0) return { sticker: { kind: 'own', icon: def.emoji, lead: `${MINUS}1`, text: 'your seed' }, words: `uses 1 of your ${def.name.toLowerCase()} seeds` };
  const kind = coinsShort ? 'short' : 'cost';
  return { sticker: { kind, icon: '🪙', lead: `${MINUS}${def.seedPrice}` }, words: `costs ${plural(def.seedPrice, 'Coin')}` };
}

/** Its water; dashed warning when you're short or the well can't hold it (the need line says which, D36). */
function waterPart(def: PlantDef, have: number, capacity: number): { sticker: Sticker; words: string } {
  const cost = def.waterCost;
  const base = { icon: '💧', lead: `${MINUS}${cost}` };
  // Short: the dashed chip alone (the water pill shows what you have; KC 2026-12-10). A well too
  // small is said once, by its need line.
  if (cost > capacity) return { sticker: { ...base, kind: 'short' }, words: `${cost} Water` };
  if (cost > have) return { sticker: { ...base, kind: 'short' }, words: `${cost} Water; you have ${have}` };
  return { sticker: { ...base, kind: 'cost' }, words: `${cost} Water` };
}

/** What it's short of (D36): the visible need lines and the words they add to the sentence. */
function needsPart(needs: PlantShortfall[], batch: number): { lines: LinkedText[]; words: string } {
  return { lines: needs.map((n) => needLine(n, batch)), words: needs.map((n) => ` ${needWords(n)}`).join('') };
}

/** An herb with no empty pot on the bed (D49): one more need line, after coins and water. */
function potNeedPart(s: GameState, def: PlantDef): { lines: LinkedText[]; words: string } {
  if (def.kind !== 'herb' || hasEmptyPot(s)) return { lines: [], words: '' };
  const waiting = s.loosePots > 0;
  return { lines: [potNeedLine(waiting)], words: ` ${potNeedWords(waiting)}` };
}

/** A line seed's card (step 6): whose line it is and her personality; `seedling`: a pair's seedling (test 2), `name` both parents. */
export type LineInfo = { name: string; personality: PersonalityId; seedling?: true };

/** One of her line's seeds from your pouch, `−1 🎃 Pip's seed`, or a pair's seedling, `−1 🌱 Pip and Moss's seedling`. */
function lineSeedPart(def: PlantDef, line: LineInfo): { sticker: Sticker; words: string } {
  const own = (icon: string, text: string): Sticker => ({ kind: 'own', icon, lead: `${MINUS}1`, text });
  if (line.seedling) return { sticker: own('🌱', `${line.name}'s seedling`), words: `uses ${line.name}'s seedling` };
  return { sticker: own(def.emoji, `${line.name}'s seed`), words: `uses 1 of ${line.name}'s seeds` };
}

/** "4 Coins, 2 Honey or 3 Notes": commas, and "or" before the last. */
const orList = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`);

/** What comes back and when; a line's personality tags the number it boosts (`🪙 21 · Generous`, `in 2m 33s · Eager`). Notes once open (#119). */
function getPart(def: PlantDef, notes: boolean, personality?: PersonalityId) {
  const coins = lineSellPrice(def.id, personality);
  const growMs = lineGrowMs(def.id, personality);
  const p = personality ? PERSONALITIES[personality] : undefined;
  const tag = (boosts: number | undefined) => (p && boosts !== undefined ? ` · ${p.name}` : '');
  const stickers: Sticker[] = [{ kind: 'get', icon: '🪙', text: `${coins}${tag(p?.bonus.value)}` }];
  const gains = [plural(coins, 'Coin')];
  if (isFlower(def.id) && def.honey) {
    stickers.push({ kind: 'get', icon: '🍯', text: `${def.honey}` });
    gains.push(`${def.honey} Honey`);
  }
  if (notes) {
    stickers.push({ kind: 'get', icon: '📖', text: `${notesValue(def.id)}` });
    gains.push(plural(notesValue(def.id), 'Note'));
  }
  // Herbs pick again for no more water: say "free" (KC, 2026-12-10). A fruit's repick has its own "Regrow" row (S1, #113).
  const free = def.regrowMs && !def.drinkWater;
  const when = `in ${formatDuration(growMs)}` + (free ? `, then ${everyText(def.regrowMs!)}, free` : '') + tag(p?.bonus.growTime);
  const whenWords = `in ${spokenDuration(growMs)}` + (free ? `, then every ${spokenDuration(def.regrowMs!)} at no extra cost` : '');
  const perk = p ? ` ${p.name}: ${p.perk}.` : '';
  return { stickers, when, words: `Get ${orList(gains)} ${whenWords}.${perk}` };
}

/** A fruit's repick (S1): `−5 💧 → 🪙 47 in 15m`, after each pick, and what that means (#148). No math: one drink, one pick. */
function againPart(def: PlantDef): { row: RecipeRow & { note: string }; words: string } | undefined {
  if (!def.drinkWater || !def.regrowMs) return undefined;
  const stickers: Sticker[] = [
    { kind: 'cost', icon: '💧', lead: `${MINUS}${def.drinkWater}` },
    { kind: 'get', icon: '🪙', text: `${def.sellPrice}` },
  ];
  const words = ` ${REGROW_NOTE}. Regrow, after each pick: give it ${def.drinkWater} Water to get ${plural(def.sellPrice, 'Coin')} in ${spokenDuration(def.regrowMs)}.`;
  return { row: { stickers, when: `in ${formatDuration(def.regrowMs)}`, note: REGROW_NOTE }, words };
}

/** A kind that can be kept, once keeping is open (#137, D103): its note, and the sentence's words for it. */
const keepPart = (s: GameState, def: PlantDef): { note?: string; words: string } =>
  keepingOpenFor(s, def.id) ? { note: KEEP_NOTE, words: ` ${KEEP_NOTE}.` } : { words: '' };
/** The selected seed's card: a seed of this kind, or with `line`, one of her line's seeds. An herb also needs an empty pot (D49). */
export function seedRecipe(s: GameState, def: PlantDef, now: number, line?: LineInfo): Recipe {
  const w = waterAt(s, now);
  const short = seedNeeds(s, def.id, now, !!line);
  const seed = line ? lineSeedPart(def, line) : seedPart(def, s.seeds[def.id], short.some((n) => n.kind === 'coins'));
  const water = waterPart(def, Math.floor(w.amount), w.capacity);
  const get = getPart(def, notesOpen(s), line?.personality);
  const again = againPart(def);
  const helps = def.kind === 'herb' ? { icon: def.emoji, text: herbText(def) } : undefined;
  const needs = needsPart(short, tankBatch(s).amount);
  const pot = potNeedPart(s, def);
  const keep = keepPart(s, def);
  const familyNote = line && !line.seedling ? likeParentText(line.personality, line.name) : undefined;
  const plantWords = `${seed.words} and ${water.words}`;
  const title = line ? lineSeedTitle(def, line.name) : def.name;
  const sentence = `${title}. Plant: ${plantWords}. ${get.words}` + (again?.words ?? '') + (helps ? ` Helps: ${helps.text}.` : '') + needs.words + pot.words + (familyNote ? ` ${familyNote}.` : '') + keep.words;
  const plant = { stickers: [seed.sticker, water.sticker] };
  const needLines = [...needs.lines, ...pot.lines];
  return { plant, get: { stickers: get.stickers, when: get.when }, again: again?.row, helps, needs: needLines, familyNote, keepNote: keep.note, sentence };
}

/** A line seed card's title: `Pip's pumpkin`. */
export const lineSeedTitle = (def: PlantDef, name: string): string => `${name}'s ${def.name.toLowerCase()}`;
