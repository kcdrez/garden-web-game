// Plants: PlantId, PlantDef, the PLANTS table, relatives and going-to-seed gifts. Part of the content tables; see ./index.ts.
import type { ResearchId } from './research';
import { HOUR, MINUTE, SECOND } from './time';

export type PlantId =
  | 'radish' | 'lettuce' | 'sunflower' | 'carrot' | 'peas' | 'clover' | 'lavender' | 'pumpkin'
  | 'beans' | 'marigold' | 'tomato' | 'cucumber' | 'pepper' | 'tulip' | 'onion' | 'melon' | 'rose'
  | 'corn' | 'waterLily' | 'broccoli' | 'eggplant' | 'potato' | 'nightJasmine' | 'garlic'
  | 'sweetPotato' | 'giantPumpkin'
  | 'strawberry' | 'blueberry' | 'grapes' | 'cherry' | 'apple' | 'lemon'
  | 'basil' | 'chives' | 'mint'
  | 'hybrid';

export type PlantKind = 'veggie' | 'flower' | 'fruit' | 'herb';

/**
 * What unlocks a seed: free from the start, an Almanac level, a later Almanac level ('almanac', not built yet),
 * only a pairing in the Meadow ('pairing': never in the shop, test 2), or a parent going to seed ('seeding', D76:
 * see RELATIVES).
 */
export type Unlock = 'start' | ResearchId | 'almanac' | 'pairing' | 'seeding';

export interface PlantDef {
  id: PlantId;
  name: string;
  emoji: string;
  kind: PlantKind;
  /** Coins to buy one seed. */
  seedPrice: number;
  /** Water spent when planting. */
  waterCost: number;
  /** Real time from planting to ready. */
  growMs: number;
  /** Coins for selling one harvest (one number per harvest, no yield: KC 2026-12-08). */
  sellPrice: number;
  /** Flowers only: honey from one harvest given to the bees. */
  honey?: number;
  /** Flowers only: time the bees take to turn one into honey. */
  hiveMs?: number;
  /**
   * Fruits only: they stay planted. `growMs` is the wait for the first fruit; after each pick the
   * plant waits for a drink (`drinkWater`), then the next is ready this much later, with no seed
   * (KC, 2026-12-08; S1 "a drink for every berry", D54).
   */
  regrowMs?: number;
  /** Fruits only: water for the drink that starts the next fruit after a pick (S1). */
  drinkWater?: number;
  /**
   * Herbs only: they grow in pots on plot corners and help every plot the pot touches while
   * fully grown (KC, 2026-12-08). `faster`: those plots grow this many times as fast (live).
   * `water`: planting there costs this share of the water (checked when you plant).
   * `honey`: a flower from there gives this many times the honey (checked when you harvest it).
   */
  helps?: { faster?: number; water?: number; honey?: number };
  unlock: Unlock;
}

// ---------- The baseline pattern (design/plants.md, section 2) ----------
// A normal crop's water and sell price by grow time. Longer crops earn more per water and less
// per minute (active vs. away). Seeds cost about a quarter of the sell price.
const BASELINE: [growMs: number, water: number, sells: number][] = [
  [10 * SECOND, 1, 4],
  [20 * SECOND, 1, 6],
  [45 * SECOND, 3, 18],
  [1 * MINUTE, 4, 26],
  [2 * MINUTE, 5, 40],
  [5 * MINUTE, 8, 95],
  [15 * MINUTE, 12, 135],
  [30 * MINUTE, 16, 190],
  [1 * HOUR, 20, 240],
  [2 * HOUR, 30, 380],
  [4 * HOUR, 45, 600],
  [8 * HOUR, 80, 1070],
  [12 * HOUR, 110, 1600],
  [24 * HOUR, 160, 2550],
];

/** Light crops use half the water for less money; thirsty ones more water for more money. */
export type Variant = 'normal' | 'light' | 'thirsty';
const VARIANT: Record<Variant, { water: number; sells: number }> = {
  normal: { water: 1, sells: 1 },
  light: { water: 0.5, sells: 0.7 },
  thirsty: { water: 1.5, sells: 1.3 },
};

/** One crop's own water or sell price, replacing the pattern's (the seed still follows the sell price). */
type CropOverrides = { water?: number; sells?: number };

/** A veggie from the pattern: pick its grow time (one of the BASELINE rows) and variant. */
function crop(
  id: PlantId, name: string, emoji: string, growMs: number, variant: Variant,
  unlock: Unlock = 'start', overrides: CropOverrides = {},
): PlantDef {
  const row = BASELINE.find(([ms]) => ms === growMs);
  if (!row) throw new Error(`No baseline row for ${name}'s grow time`);
  const v = VARIANT[variant];
  const sellPrice = overrides.sells ?? Math.round(row[2] * v.sells);
  return {
    id, name, emoji, kind: 'veggie', growMs, unlock, sellPrice,
    waterCost: overrides.water ?? Math.max(1, Math.round(row[1] * v.water)),
    seedPrice: Math.max(1, Math.round(sellPrice / 4)),
  };
}

/** A flower: sells for less than a veggie, or goes to the bees (each has its own hive time, D25). */
function flower(
  id: PlantId, name: string, emoji: string,
  d: { growMs: number; water: number; sells: number; seed: number; honey: number; hiveMs: number },
  unlock: Unlock = 'start',
): PlantDef {
  return {
    id, name, emoji, kind: 'flower', unlock,
    growMs: d.growMs, waterCost: d.water, sellPrice: d.sells, seedPrice: d.seed, honey: d.honey, hiveMs: d.hiveMs,
  };
}

/** A fruit's own numbers, replacing the rule's: thirsty (planting takes 1.5× the water), its drink, its seed. */
type FruitOverrides = { thirsty?: boolean; drink?: number; seed?: number };

/**
 * A fruit plant: plant once (seed + water, sized like a crop that grows as long as its first fruit
 * takes), then after each pick give it a drink and it fruits again `regrowMs` later (S1, D54). Each
 * pick is worth about a third of a normal crop on the regrow timer. The drink is half that row's
 * water [PLACEHOLDER: later-stage sim; only the strawberry's drink is tested].
 */
function fruit(
  id: PlantId, name: string, emoji: string, firstMs: number, regrowMs: number,
  unlock: Unlock = 'almanac', overrides: FruitOverrides = {},
): PlantDef {
  const first = BASELINE.find(([ms]) => ms === firstMs);
  const regrow = BASELINE.find(([ms]) => ms === regrowMs);
  if (!first || !regrow) throw new Error(`No baseline row for ${name}`);
  return {
    id, name, emoji, kind: 'fruit', unlock, growMs: firstMs, regrowMs,
    waterCost: Math.round(first[1] * (overrides.thirsty ? 1.5 : 1)),
    seedPrice: overrides.seed ?? Math.round(first[2] / 2),
    sellPrice: Math.round(regrow[2] * 0.35),
    drinkWater: overrides.drink ?? Math.round(regrow[1] / 2),
  };
}

/**
 * An herb: grows in a pot on a plot corner (not in a plot). Fully grown, it helps the plots the
 * pot touches; picking it sells cheap and cuts it back until it regrows (KC, 2026-12-08).
 */
function herb(id: PlantId, name: string, emoji: string, d: { growMs: number; regrowMs: number; water: number; seed: number; sells: number; helps: PlantDef['helps'] }, unlock: Unlock): PlantDef {
  return { id, name, emoji, kind: 'herb', unlock, growMs: d.growMs, regrowMs: d.regrowMs, waterCost: d.water, seedPrice: d.seed, sellPrice: d.sells, helps: d.helps };
}

const PUMPKIN = crop('pumpkin', 'Pumpkin', '🎃', 5 * MINUTE, 'normal');

// Listed in rough unlock order. All placeholders (design/plants.md).
export const PLANTS: Record<PlantId, PlantDef> = {
  // The 1-coin seed: something is always affordable (KC, 2026-12-08).
  radish: crop('radish', 'Radish', '🫜', 10 * SECOND, 'normal'),
  // First-hour option A (KC, 2026-12-09; design/sim/ first-hour re-check, commit ba9264c): lettuce
  // sells 6 → 7 and carrot 18 → 20 to split them from their twins; seeds stay 2 and 5.
  // D61 (KC, 2026-12-10): lettuce leaves the starting seeds; it comes back later with a job of its own.
  lettuce: crop('lettuce', 'Lettuce', '🥬', 20 * SECOND, 'normal', 'almanac', { sells: 7 }),
  // honey 1 → 2 (R16 H1a, KC 2026-12-10): bees pay better for check-in players [PLACEHOLDER: test 1].
  sunflower: flower('sunflower', 'Sunflower', '🌻', { growMs: 20 * SECOND, water: 1, sells: 6, seed: 2, honey: 2, hiveMs: 1 * MINUTE }),
  carrot: crop('carrot', 'Carrot', '🥕', 45 * SECOND, 'normal', 'start', { sells: 20 }),
  // D63 (2026-12-10): the 2-minute light row (2 min · 3 💧 · 28 🪙 · seed 7): a carrot's water, more coins, slower.
  peas: crop('peas', 'Peas', '🫛', 2 * MINUTE, 'light'),
  // hive 45s → 20s: the stay-and-watch flower (3 🍯/min while you wait vs sunflower's 2) [PLACEHOLDER: test 1, KC 2026-12-10].
  clover: flower('clover', 'Clover', '🍀', { growMs: 10 * SECOND, water: 1, sells: 3, seed: 1, honey: 1, hiveMs: 20 * SECOND }, 'seeding'),
  lavender: flower('lavender', 'Lavender', '🪻', { growMs: 2 * MINUTE, water: 2, sells: 8, seed: 3, honey: 3, hiveMs: 4 * MINUTE }, 'seeding'),
  pumpkin: PUMPKIN,
  beans: crop('beans', 'Beans', '🫘', 2 * MINUTE, 'thirsty', 'almanac'),
  marigold: flower('marigold', 'Marigold', '🌼', { growMs: 5 * MINUTE, water: 4, sells: 30, seed: 8, honey: 4, hiveMs: 5 * MINUTE }, 'almanac'),
  tomato: crop('tomato', 'Tomato', '🍅', 15 * MINUTE, 'normal', 'almanac'),
  cucumber: crop('cucumber', 'Cucumber', '🥒', 15 * MINUTE, 'thirsty', 'almanac'),
  pepper: crop('pepper', 'Pepper', '🫑', 30 * MINUTE, 'light', 'almanac'),
  tulip: flower('tulip', 'Tulip', '🌷', { growMs: 30 * MINUTE, water: 8, sells: 90, seed: 22, honey: 6, hiveMs: 8 * MINUTE }, 'almanac'),
  // Water 10 → 14 so the onion stops being hour 1's solved pick (first-hour option A, KC 2026-12-09;
  // design/sim/ first-hour re-check, commit ba9264c).
  onion: crop('onion', 'Onion', '🧅', 1 * HOUR, 'light', 'start', { water: 14 }),
  melon: crop('melon', 'Melon', '🍈', 1 * HOUR, 'normal'),
  rose: flower('rose', 'Rose', '🌹', { growMs: 1 * HOUR, water: 10, sells: 150, seed: 38, honey: 8, hiveMs: 12 * MINUTE }, 'almanac'),
  corn: crop('corn', 'Corn', '🌽', 2 * HOUR, 'normal', 'soil1'),
  waterLily: flower('waterLily', 'Water lily', '🪷', { growMs: 2 * HOUR, water: 30, sells: 200, seed: 50, honey: 12, hiveMs: 20 * MINUTE }, 'water2'),
  broccoli: crop('broccoli', 'Broccoli', '🥦', 4 * HOUR, 'normal', 'almanac'),
  eggplant: crop('eggplant', 'Eggplant', '🍆', 4 * HOUR, 'thirsty', 'almanac'),
  potato: crop('potato', 'Potato', '🥔', 8 * HOUR, 'normal'),
  nightJasmine: flower('nightJasmine', 'Night jasmine', '🌙', { growMs: 8 * HOUR, water: 30, sells: 400, seed: 100, honey: 25, hiveMs: 1 * HOUR }, 'almanac'),
  garlic: crop('garlic', 'Garlic', '🧄', 12 * HOUR, 'light', 'almanac'),
  sweetPotato: crop('sweetPotato', 'Sweet potato', '🍠', 12 * HOUR, 'thirsty', 'almanac'),
  giantPumpkin: crop('giantPumpkin', 'Giant pumpkin', '🏆', 24 * HOUR, 'thirsty', 'almanac'),
  // Fruits: plant once, pick again and again.
  // S1 "a drink for every berry" (D54; design/sim/2026-12-11-strawberry-drink.md): regrow 5 → 15 min
  // (a pick sells 47), drink 5 💧 (the rule says 6, which is best for nobody; 4 is solved again),
  // seed 68 → 34 (a quarter of the row's price, as crops) so it's no longer the hive-money trap.
  strawberry: fruit('strawberry', 'Strawberry', '🍓', 15 * MINUTE, 15 * MINUTE, 'start', { drink: 5, seed: 34 }),
  blueberry: fruit('blueberry', 'Blueberry bush', '🫐', 2 * HOUR, 30 * MINUTE, 'soil3'),
  grapes: fruit('grapes', 'Grapevine', '🍇', 4 * HOUR, 1 * HOUR, 'soil4'),
  cherry: fruit('cherry', 'Cherry tree', '🍒', 12 * HOUR, 2 * HOUR, 'soil5'),
  apple: fruit('apple', 'Apple tree', '🍎', 24 * HOUR, 4 * HOUR, 'soil5'),
  lemon: fruit('lemon', 'Lemon tree', '🍋', 24 * HOUR, 8 * HOUR, 'water4', { thirsty: true }),
  // Herbs (pots on corners), one per Herb lore level. [PLACEHOLDER numbers and emoji]
  basil: herb('basil', 'Basil', '🌿', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { faster: 1.5 } }, 'herbs1'),
  chives: herb('chives', 'Chives', '🌾', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { water: 0.5 } }, 'herbs2'),
  mint: herb('mint', 'Mint', '🍃', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { honey: 1.5 } }, 'herbs3'),
  // Test 2: a radish × pumpkin pairing's seedling grows into this, an hourly crop worth more than either parent
  // (D129, KC; replaces D34's 2 min · 32 water · 95): the most coins per hour of the hourly crops, the fewest per
  // water. Never in the shop. [PLACEHOLDER: name and emoji (plan, Step 8 §4, §7)]
  hybrid: crop('hybrid', 'Hybrid', '🫚', 1 * HOUR, 'normal', 'pairing', { sells: 380, water: 64 }),
};

export const PLANT_IDS = Object.keys(PLANTS) as PlantId[];

/**
 * Going to seed (D29 slice 1, D76): a ready parent can give up its harvest to grow a head; when the head is done,
 * the child kind is learned (`GameState.relatives`). Head = clamp(2 × the child's grow time, 2 m, 48 h) (tech tree).
 */
export const RELATIVES: Partial<Record<PlantId, { child: PlantId; headMs: number }>> = {
  sunflower: { child: 'lavender', headMs: 4 * MINUTE },
  peas: { child: 'clover', headMs: 2 * MINUTE },
};

/**
 * The kinds going to seed offers now (D166, D167 item 3): 🪻 lavender only. 🍀 clover is off until D29 slice 2 gives it
 * a reason to be planted. A head already growing still finishes, and a kind already learned stays.
 */
export const SEEDING_GIVES: PlantId[] = ['lavender'];

/** The kind this parent's going to seed gives now, or undefined (no Relative, or its child is off). */
export const offeredChild = (parent: PlantId): PlantId | undefined => {
  const child = RELATIVES[parent]?.child;
  return child && SEEDING_GIVES.includes(child) ? child : undefined;
};

/**
 * The seed tabs that end with a "More …" sign (D164): its card says how more of that kind come. Herbs wait for D29
 * slice 2 (no Herbs tab before the first herb).
 */
export const SIGN_KINDS: PlantKind[] = ['veggie', 'flower', 'fruit'];

/** The Almanac level that opens going to seed (D160: 🌱 Soil 2, with plots 7–12; was the first honey, D76). */
export const SEEDING_OPENS_WITH: ResearchId = 'soil2';

/** A hybrid: a plant only a pairing makes (D165: it has its own seed tab; its rule kind is unchanged). */
export const isHybrid = (id: PlantId): boolean => PLANTS[id].unlock === 'pairing';

/** The plant whose going to seed gives this one, or null. */
export const relativeParent = (child: PlantId): PlantId | null =>
  PLANT_IDS.find((id) => RELATIVES[id]?.child === child) ?? null;
