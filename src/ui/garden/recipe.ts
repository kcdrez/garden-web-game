// The seed card (seed-card clarity, option B; KC 2026-12-10): a "Plant" line with what you put in,
// each cost with a minus, and a "Get" line with what comes back and when. An herb adds "Helps".

import type { PersonalityId, PlantDef } from '../../game/content';
import { keepingLockedFor, keepingOpenFor } from '../../game/friends';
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
import { CARD_KEEP_LOCK_WORDS } from '../friends/keepLock';
import { linePerkText, seedlingPerkText, type CoinWord } from '../friends/labels';
import { needLine, needWords, potNeedLine, potNeedWords } from './needLines';
import { seedSourceText, seedSourceWords } from './signLabels';
import { SHOWS } from '../../mode';

/** cost: sunken · own: a seed you have (leaf) · get: what comes out (accent) · short: not enough coins or water (dashed warning). */
export type StickerKind = 'cost' | 'own' | 'get' | 'short';
/** One chip: `lead` before the icon (a cost's "−1"), `text` after it (a gain's "4", "seed", "· have 0"). */
export type Sticker = { kind: StickerKind; icon: string; lead?: string; text?: string };
/** A line of chips and when it comes (`🪙 4 in 10s`). */
export type RecipeRow = { stickers: Sticker[]; when: string };
export type Recipe = {
  plant: { stickers: Sticker[] };
  get: RecipeRow;
  /** A fruit's repick (S1): its drink → its pick, and when, with the note under it that says what that means (#148). */
  again?: RecipeRow & { note: string };
  helps?: { icon: string; text: string };
  /**
   * A line seed or seedling: what its personality does, a note under the rows (D155 item 2, phase-3 words 2e):
   * `Generous, like Pip: sells for 15% more 🪙`, `Generous: sells for 15% more 🪙`. The boosted number stays plain.
   */
  perkNote?: string;
  /** Where the plant came from (D164): `🐦 Birds brought it from your [🌻 Sunflower].`, for a kind birds brought. */
  source?: LinkedText;
  /** A kind that can be kept, once keeping is open (#137, D103): the card's last line, after the drawn keep heart. */
  keepNote?: string;
  /** A keepable kind while keeping is locked (j1): the card's last line says which levels open it (the view links them). */
  keepLocked?: true;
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

/** The seed: one you own (`−1 🫜 seed`, D122), or its price (`−2 🪙`, dashed warning when you can't pay, D36). */
export function seedPart(def: PlantDef, owned: number, coinsShort: boolean): { sticker: Sticker; words: string } {
  if (owned > 0) return { sticker: { kind: 'own', icon: def.emoji, lead: `${MINUS}1`, text: 'seed' }, words: `uses 1 of your ${def.name.toLowerCase()} seeds` };
  const kind = coinsShort ? 'short' : 'cost';
  return { sticker: { kind, icon: '🪙', lead: `${MINUS}${def.seedPrice}` }, words: `costs ${plural(def.seedPrice, 'Coin')}` };
}

/** Its water; dashed warning when you're short or the well can't hold it (the need line says which, D36). */
export function waterPart(def: PlantDef, have: number, capacity: number): { sticker: Sticker; words: string } {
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
  return { lines: [potNeedLine()], words: ` ${potNeedWords(waiting)}` };
}

/**
 * A line seed's card (step 6): whose line it is and her personality; `seedling`: a pair's seedling (test 2), `name` both
 * parents, `baseGrowMs` the grow time it would be planted with in place of its kind's (the Meadow start).
 */
export type LineInfo = { name: string; personality?: PersonalityId; seedling?: true; baseGrowMs?: number };

/** One of her line's seeds from your pouch, `−1 🎃 seed`, or a pair's seedling, `−1 🫚 seedling` (D122: whose is in the title). */
function lineSeedPart(def: PlantDef, line: LineInfo): { sticker: Sticker; words: string } {
  const own = (text: string): Sticker => ({ kind: 'own', icon: def.emoji, lead: `${MINUS}1`, text });
  if (line.seedling) return { sticker: own('seedling'), words: `uses ${line.name}'s seedling` };
  return { sticker: own('seed'), words: `uses 1 of ${line.name}'s seeds` };
}

/** "4 Coins or 2 Honey or 3 Notes": "or" between every item, no commas (D154 d3). */
const orList = (items: string[]) => items.join(' or ');

/** What comes back and when; a line's personality changes the numbers, plain (its perk note says why). Notes once open (#119). */
export function getPart(def: PlantDef, notes: boolean, personality?: PersonalityId, baseGrowMs?: number) {
  const coins = lineSellPrice(def.id, personality);
  const growMs = lineGrowMs(def.id, personality, baseGrowMs);
  const stickers: Sticker[] = [{ kind: 'get', icon: '🪙', text: `${coins}` }];
  const gains = [plural(coins, 'Coin')];
  if (SHOWS.honey && isFlower(def.id) && def.honey) {
    stickers.push({ kind: 'get', icon: '🍯', text: `${def.honey}` });
    gains.push(`${def.honey} Honey`);
  }
  if (notes) {
    stickers.push({ kind: 'get', icon: '📖', text: `${notesValue(def.id)}` });
    gains.push(plural(notesValue(def.id), 'Note'));
  }
  // Herbs pick again for no more water: say "free" (KC, 2026-12-10). A fruit's repick has its own "Regrow" row (S1, #113).
  const free = def.regrowMs && !def.drinkWater;
  const when = `in ${formatDuration(growMs)}` + (free ? `, then ${everyText(def.regrowMs!)}, free` : '');
  const whenWords = `in ${spokenDuration(growMs)}` + (free ? `, then every ${spokenDuration(def.regrowMs!)} at no extra cost` : '');
  return { stickers, when, words: `Get ${orList(gains)} ${whenWords}.` };
}

/** A fruit's repick (S1): `−5 💧 → 🪙 47 in 15m`, after each pick, and what that means (#148). No math: one drink, one pick. */
export function againPart(def: PlantDef): { row: RecipeRow & { note: string }; words: string } | undefined {
  if (!def.drinkWater || !def.regrowMs) return undefined;
  const stickers: Sticker[] = [
    { kind: 'cost', icon: '💧', lead: `${MINUS}${def.drinkWater}` },
    { kind: 'get', icon: '🪙', text: `${def.sellPrice}` },
  ];
  const words = ` ${REGROW_NOTE}. Regrow, after each pick: give it ${def.drinkWater} Water to get ${plural(def.sellPrice, 'Coin')} in ${spokenDuration(def.regrowMs)}.`;
  return { row: { stickers, when: `in ${formatDuration(def.regrowMs)}`, note: REGROW_NOTE }, words };
}

/** A line seed's or seedling's perk (phase-3 words 2e): the note on screen, and the sentence's words (Coins, not 🪙). */
function perkPart(line?: LineInfo): { note?: string; words: string } {
  if (!line?.personality) return { words: '' };
  const personality = line.personality;
  const text = (coins: CoinWord) =>
    line.seedling ? seedlingPerkText(personality, coins) : linePerkText(personality, line.name, coins);
  return { note: text('🪙'), words: ` ${text('Coins')}.` };
}

/** Where a shop seed came from (D164), and the sentence's words for it; a line seed or seedling says whose instead. */
function sourcePart(s: GameState, def: PlantDef, line?: LineInfo): { text?: LinkedText; words: string } {
  const text = line ? null : seedSourceText(s, def.id);
  return text ? { text, words: ` ${seedSourceWords(s, def.id)}.` } : { words: '' };
}

/**
 * A kind that can be kept: once keeping is open its note (#137, D103), before that which levels open it (j1); and the
 * sentence's words for it.
 */
function keepPart(s: GameState, def: PlantDef): { note?: string; locked?: true; words: string } {
  if (keepingOpenFor(s, def.id)) return { note: KEEP_NOTE, words: ` ${KEEP_NOTE}.` };
  return keepingLockedFor(s, def.id) ? { locked: true, words: ` ${CARD_KEEP_LOCK_WORDS}` } : { words: '' };
}

/** The selected seed's card: a seed of this kind, or with `line`, one of her line's seeds. An herb also needs an empty pot (D49). */
export function seedRecipe(s: GameState, def: PlantDef, now: number, line?: LineInfo): Recipe {
  const w = waterAt(s, now);
  const short = seedNeeds(s, def.id, now, !!line);
  const seed = line ? lineSeedPart(def, line) : seedPart(def, s.seeds[def.id], short.some((n) => n.kind === 'coins'));
  const water = waterPart(def, Math.floor(w.amount), w.capacity);
  const get = getPart(def, SHOWS.research && notesOpen(s), line?.personality, line?.baseGrowMs);
  const again = againPart(def);
  const helps = def.kind === 'herb' ? { icon: def.emoji, text: herbText(def) } : undefined;
  const needs = needsPart(short, tankBatch(s).amount);
  const pot = potNeedPart(s, def);
  const keep = keepPart(s, def);
  const perk = perkPart(line);
  const source = sourcePart(s, def, line);
  const plantWords = `${seed.words} and ${water.words}`;
  const title = line ? lineSeedTitle(def, line.name) : def.name;
  const sentence = `${title}. Plant: ${plantWords}. ${get.words}` + (again?.words ?? '') + (helps ? ` Helps: ${helps.text}.` : '') + needs.words + pot.words + perk.words + source.words + keep.words;
  const plant = { stickers: [seed.sticker, water.sticker] };
  const needLines = [...needs.lines, ...pot.lines];
  return { plant, get: { stickers: get.stickers, when: get.when }, again: again?.row, helps, needs: needLines, perkNote: perk.note, source: source.text, keepNote: keep.note, keepLocked: keep.locked, sentence };
}

/** A line seed card's title: `Pip's pumpkin`. */
export const lineSeedTitle = (def: PlantDef, name: string): string => `${name}'s ${def.name.toLowerCase()}`;
