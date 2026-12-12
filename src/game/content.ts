// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.
//
// Tuning rules of thumb (2026-12-08):
// - Plants are listed in unlock order. Faster plants earn fewer coins per water, so fast ≠ best.
// - Water is the main limiter: the first session drains one big tank (slow refill).
// - Early seeds are gated by price; a seed you can't fit in the well can't be bought (later tiers).
// - Plot unlocks are the quick early builds (10s, 1m, 3m, ...; D99). Well upgrades keep your
//   water and refill progress; they matter between sessions.

import type { StageRung } from './stages';

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
export const HOUR = 60 * MINUTE;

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

export interface WellLevel {
  /** Most water the well holds at this level. */
  capacity: number;
  /** Coins to upgrade *to* this level (unused for level 0). */
  cost: number;
  /** Build time to upgrade *to* this level (unused for level 0). */
  buildMs: number;
}

export const WELL_LEVELS: WellLevel[] = [
  { capacity: 160, cost: 0, buildMs: 0 },
  { capacity: 200, cost: 60, buildMs: 2 * MINUTE },
  { capacity: 250, cost: 60, buildMs: 10 * MINUTE },
  { capacity: 310, cost: 100, buildMs: 30 * MINUTE },
  { capacity: 390, cost: 160, buildMs: 1 * HOUR },
  { capacity: 490, cost: 260, buildMs: 2 * HOUR },
  { capacity: 610, cost: 420, buildMs: 4 * HOUR },
  { capacity: 760, cost: 670, buildMs: 8 * HOUR },
  { capacity: 950, cost: 1070, buildMs: 12 * HOUR },
  { capacity: 1190, cost: 1710, buildMs: 16 * HOUR },
  { capacity: 1490, cost: 2740, buildMs: 24 * HOUR },
  { capacity: 1860, cost: 4380, buildMs: 36 * HOUR },
  { capacity: 2325, cost: 7010, buildMs: 48 * HOUR },
];

/**
 * The well fills in batches, not a trickle (KC, 2026-12-08; design/water.md): every `everyMs`,
 * counted from when the garden started, it adds `amount` water up to its size. Between batches
 * nothing arrives, so a session ends when the water's planted. [PLACEHOLDER: numbers]
 */
export const WELL_BATCHES = [
  { everyMs: 15 * MINUTE, amount: 5 },
  // Water lore makes batches bigger and less frequent (D27): a bit more water per hour each time,
  // so checking in less often isn't a loss and long crops become the best use of water.
  { everyMs: 30 * MINUTE, amount: 12 },
  { everyMs: 1 * HOUR, amount: 30 },
  { everyMs: 2 * HOUR, amount: 80 },
];
export type WellBatch = (typeof WELL_BATCHES)[number];

export interface PlotUnlock {
  cost: number;
  buildMs: number;
}

/** Each extra plot, in unlock order: plots 2–12, one ladder (D99, the designer's numbers; sim #56). */
export const PLOT_UNLOCKS: PlotUnlock[] = [
  { cost: 10, buildMs: 10 * SECOND },
  { cost: 25, buildMs: 1 * MINUTE },
  { cost: 45, buildMs: 3 * MINUTE },
  { cost: 70, buildMs: 10 * MINUTE },
  { cost: 110, buildMs: 30 * MINUTE },
  { cost: 180, buildMs: 1 * HOUR },
  { cost: 300, buildMs: 2 * HOUR },
  { cost: 500, buildMs: 4 * HOUR },
  { cost: 800, buildMs: 8 * HOUR },
  { cost: 1200, buildMs: 12 * HOUR },
  { cost: 1800, buildMs: 16 * HOUR },
];

/** The beehive (D20): a workshop that turns flowers into honey, one at a time. */
export const HIVE = {
  /** The hive can be built once this plant first blooms (is ready) in the garden (D62): a bee finds it. */
  opensWithBloom: 'sunflower' as PlantId,
  // 100 → 90 (D54; strawberry-drink sim §3): a climber who builds before replanting gets the hive
  // no later than a saver. 95 fails by 1 🪙 to the build guard that keeps a seed's worth.
  cost: 90,
  buildMs: 10 * MINUTE,
  /** Flowers the hive holds at once before 📦 Boxes (each Boxes level holds one more; D131). */
  capacity: 5,
  // Each flower has its own time in the hive (PlantDef.hiveMs): quick flowers suit players who are around, slow
  // rich ones suit players who leave (KC, 2026-12-08). 🐝 Busy wings shortens every flower's time (BEE_KNOB_LEVELS).
};

/**
 * 📦 Boxes (D29, D131): a Hive knob built with the builder for coins. Level n (row n − 1) holds one more flower
 * (HIVE.capacity + n). Costs 60 🪙 × 1.35 a level and 10 m × 1.4 a level, rounded (the plan's table).
 * [PLACEHOLDER: Boxes prices, until #38's next run]
 */
export const BOXES_LEVELS: { cost: number; buildMs: number }[] = [
  { cost: 60, buildMs: 10 * MINUTE },
  { cost: 81, buildMs: 14 * MINUTE },
  { cost: 109, buildMs: 20 * MINUTE },
  { cost: 148, buildMs: 27 * MINUTE },
  { cost: 199, buildMs: 38 * MINUTE },
  { cost: 269, buildMs: 54 * MINUTE },
  { cost: 363, buildMs: 75 * MINUTE },
  { cost: 490, buildMs: 105 * MINUTE },
  { cost: 662, buildMs: 148 * MINUTE },
  { cost: 894, buildMs: 207 * MINUTE },
  { cost: 1206, buildMs: 289 * MINUTE },
  { cost: 1629, buildMs: 405 * MINUTE },
  { cost: 2199, buildMs: 567 * MINUTE },
  { cost: 2968, buildMs: 794 * MINUTE },
  { cost: 4007, buildMs: 1111 * MINUTE },
];


/** Plots you can have before researching a bigger garden. */
/**
 * The garden is a fixed grid so neighbors never change (herbs help the plots next to them).
 * It's split into fenced areas (KC, 2026-12-08): the left 2×3 is yours from the start, the right
 * 2×3 opens with 🌱 Soil 2. Inside an open area any tile can be unlocked; the price
 * depends on how many plots you own, not which one. How big gardens get long term: not decided.
 */
export const GARDEN = {
  /** The header shows the player's own garden name (KC, rails Q4); this until they change it. [PLACEHOLDER] */
  defaultName: 'My Garden',
  columns: 4,
  size: 12,
  /** Where your first plot is. [PLACEHOLDER: middle row of the left area] */
  startPlot: 5,
  /** Which area a tile is in: 0 is open from the start, 1 needs 🌱 Soil 2. */
  areaOf: (i: number) => (i % 4 < 2 ? 0 : 1),
};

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

/**
 * 🐝 Bees is two knobs, honey only (D130, D131): Busy wings (the bees' time on each flower) and Rich comb (honey
 * per flower). A knob's levels are ordinary research levels (`busyWings3`), each after the one before.
 */
export type KnobId = 'busyWings' | 'richComb';
type UpTo15 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
export type KnobLevelId = `busyWings${UpTo15}` | `richComb${Exclude<UpTo15, 15>}`;
export const KNOBS: Record<KnobId, { name: string; emoji: string; chapter: ChapterId }> = {
  busyWings: { name: 'Busy wings', emoji: '🐝', chapter: 'bees' },
  richComb: { name: 'Rich comb', emoji: '🐝', chapter: 'bees' },
};
export const KNOB_IDS = Object.keys(KNOBS) as KnobId[];

export type ResearchId =
  | KnobLevelId
  | 'soil1' | 'soil2' | 'soil3' | 'soil4' | 'soil5'
  | 'water1' | 'water2' | 'water3' | 'water4' | 'water5'
  | 'herbs1' | 'herbs2' | 'herbs3';

export interface ResearchDef {
  id: ResearchId;
  chapter: ChapterId;
  level: number;
  /** What this level unlocks, in a few words (the goal you see before you start it). */
  unlocks: string;
  /** Honey to start it. */
  cost: number;
  /** 📖 Notes to start it. */
  notes: number;
  durationMs: number;
  /** Needs ALL of these first (the previous level, sometimes a level in another chapter). */
  after: ResearchId[];
  /** A knob's level (🐝 Bees), not a chapter's own. */
  knob?: KnobId;
}

const TIMES = [5 * MINUTE, 30 * MINUTE, 2 * HOUR, 6 * HOUR, 12 * HOUR];
const HONEY = [5, 15, 40, 90, 200];
const NOTES = [0, 20, 60, 150, 400];
/** One chapter level. Costs follow the level unless given (`at` shifts a chapter that starts late). */
function level(chapter: ChapterId, n: number, unlocks: string, opts: { also?: ResearchId[]; honey?: number[]; notes?: number[]; at?: number; durationMs?: number } = {}): ResearchDef {
  const k = n - 1 + (opts.at ?? 0);
  const prev = n > 1 ? [`${chapter}${n - 1}` as ResearchId] : [];
  return {
    id: `${chapter}${n}` as ResearchId, chapter, level: n, unlocks,
    cost: (opts.honey ?? HONEY)[k], notes: (opts.notes ?? NOTES)[k], durationMs: opts.durationMs ?? TIMES[k],
    after: [...prev, ...(opts.also ?? [])],
  };
}
/**
 * Bees' two knobs by level (D130's steps; D131): honey cost (L1 10, × 1.4 a level, rounded), study minutes (L1 15,
 * × 1.45 a level, rounded, capped at 36 h), Busy wings' % off each flower's hive time (20 at L1, +3 a level, at most
 * 60), Rich comb's % more honey a flower (50 at L1, +2 a level, at most 75; it stops at level 14). No notes.
 * [PLACEHOLDER: per-level numbers, until the simulator's Run 1 rerun with these steps (D130)]
 */
export const BEE_KNOB_LEVELS: { cost: number; minutes: number; busyWings: number; richComb: number | null }[] = [
  { cost: 10, minutes: 15, busyWings: 20, richComb: 50 },
  { cost: 14, minutes: 22, busyWings: 23, richComb: 52 },
  { cost: 20, minutes: 32, busyWings: 26, richComb: 54 },
  { cost: 27, minutes: 46, busyWings: 29, richComb: 56 },
  { cost: 38, minutes: 66, busyWings: 32, richComb: 58 },
  { cost: 54, minutes: 96, busyWings: 35, richComb: 60 },
  { cost: 75, minutes: 139, busyWings: 38, richComb: 62 },
  { cost: 105, minutes: 202, busyWings: 41, richComb: 64 },
  { cost: 148, minutes: 293, busyWings: 44, richComb: 66 },
  { cost: 207, minutes: 425, busyWings: 47, richComb: 68 },
  { cost: 289, minutes: 616, busyWings: 50, richComb: 70 },
  { cost: 405, minutes: 894, busyWings: 53, richComb: 72 },
  { cost: 567, minutes: 1296, busyWings: 56, richComb: 74 },
  { cost: 794, minutes: 1879, busyWings: 59, richComb: 75 },
  { cost: 1111, minutes: 2160, busyWings: 60, richComb: null },
];

/**
 * The gate hook for 🐝 Bees (D166, brief part 1 item 3): the levels each knob's first level and 📦 Boxes wait for, on
 * top of the built Hive. D171 (option A′): Busy wings comes with the Hive; Boxes once 🫐 Soil 3 and 💧 Water 2 are both
 * learned; Rich comb with 🍇 Soil 4.
 */
export const BEES_OPENS_AFTER: Record<KnobId | 'boxes', ResearchId[]> = {
  busyWings: [],
  boxes: ['soil3', 'water2'],
  richComb: ['soil4'],
};

/** What a knob level does, in a few words (its `unlocks`). */
const KNOB_EFFECT: Record<KnobId, (pct: number) => string> = {
  busyWings: (pct) => `Bees ${pct}% quicker on each flower`,
  richComb: (pct) => `${pct}% more 🍯 from each flower`,
};

/** A knob's levels, as research levels: `busyWings1` … each after the one before. */
function knobLevels(knob: KnobId): [ResearchId, ResearchDef][] {
  const rows = BEE_KNOB_LEVELS.filter((row) => row[knob] !== null);
  return rows.map((row, i) => {
    const id = `${knob}${i + 1}` as ResearchId;
    const after = i > 0 ? [`${knob}${i}` as ResearchId] : BEES_OPENS_AFTER[knob];
    const unlocks = KNOB_EFFECT[knob](row[knob]!);
    return [id, { id, chapter: KNOBS[knob].chapter, level: i + 1, unlocks, cost: row.cost, notes: 0, durationMs: row.minutes * MINUTE, after, knob }];
  });
}

export const RESEARCH: Record<ResearchId, ResearchDef> = {
  ...(Object.fromEntries(KNOB_IDS.flatMap(knobLevels)) as Record<KnobLevelId, ResearchDef>),
  // Soil 1 and Water 1 take an hour, so notes and friends (which open with them) land a check-in
  // after the hive, not in the same sitting (R16 TA2-L1, KC 2026-12-10) [PLACEHOLDER: test 1].
  soil1: level('soil', 1, '🌽 Corn', { durationMs: HOUR }),
  // Soil 2 costs less than the first bee levels (KC, 2026-12-10: was 15 🍯 + 20 📖); its time is the table's.
  // It also opens going to seed (D160; the artist's words).
  soil2: { ...level('soil', 2, `🌱 Bigger garden: plots 7–12 · Going to seed`), cost: 5, notes: 4 },
  soil3: level('soil', 3, '🫐 Blueberry bushes'),
  soil4: level('soil', 4, '🍇 Grapevines', { also: ['water2'] }),
  soil5: level('soil', 5, '🍒 Cherry and 🍎 apple trees'),
  water1: level('water', 1, '💧 Bigger batches: +12 every 30m', { durationMs: HOUR }),
  water2: level('water', 2, '🪷 Water lily'),
  water3: level('water', 3, '💧 Bigger batches: +30 every 1h'),
  water4: level('water', 4, '🍋 Lemon trees', { also: ['soil4'] }),
  water5: level('water', 5, '💧 Bigger batches: +80 every 2h'),
  // [PLACEHOLDER: meant to land around the end of the first week of play]
  herbs1: level('herbs', 1, '🪴 Your first herb pot and 🌿 basil', { also: ['soil2'], at: 2 }),
  herbs2: level('herbs', 2, '🌾 Chives', { at: 2 }),
  herbs3: level('herbs', 3, '🍃 Mint', { at: 2 }),
};

export const RESEARCH_IDS = Object.keys(RESEARCH) as ResearchId[];
/** What a level belongs to (its knob, else its chapter): its name and emoji. */
const levelOwner = (id: ResearchId) => { const def = RESEARCH[id]; return def.knob ? KNOBS[def.knob] : CHAPTERS[def.chapter]; };
/** "Soil 2", "Busy wings 3": a level's name without its emoji (what a screen reader hears). */
export const researchTitle = (id: ResearchId) => `${levelOwner(id).name} ${RESEARCH[id].level}`;
/** "🌱 Soil 2", "🐝 Busy wings 3": how a level is named everywhere. */
export const researchName = (id: ResearchId) => `${levelOwner(id).emoji} ${researchTitle(id)}`;
/** The Water levels that make batches bigger, in order. */
export const BATCH_LEVELS: ResearchId[] = ['water1', 'water3', 'water5'];

/** Names the player types (their garden, their friends). [PLACEHOLDER: 24 characters] */
export const NAMES = { maxLength: 24 };

/**
 * Herb pots (D52, KC 2026-12-09): the builder makes them, you set them down on plot corners.
 * Pot 1 is a gift with 🌿 Herbs 1 (already built, loose); every pot after is a 👷 job. The ladder
 * counts the pots you own (placed or loose); the last step repeats.
 */
export const POT = {
  /** The research that gives the first pot. */
  giftWith: 'herbs1' as ResearchId,
  /** Pot 2, 3, 4 and on: the builder's time. */
  buildMs: [5 * MINUTE, 15 * MINUTE, 30 * MINUTE],
  /** Pot 2, 3, 4, 5, 6 and on: coins. [PLACEHOLDER: the cap at 1,200, the plot ladder's 12 h price] */
  costs: [150, 300, 500, 800, 1200],
};

/**
 * The three-crop tutorial (D62, D66): radish → carrot → pumpkin. Until the first pumpkin is harvested
 * only these seeds and the plots up to `plots` are open; that harvest ends it with the master
 * gardener's line and gift.
 */
export const TUTORIAL = {
  seeds: ['radish', 'carrot', 'pumpkin'] as PlantId[],
  /** Its first harvest ends the tutorial. */
  endsWith: 'pumpkin' as PlantId,
  /** Plots you can have during it (D64: plot 2 stays open, plots 3–4 are held). */
  plots: 2,
  /** The gardener's gift: one seed and some water: an onion's worth, so the first free choice can be slow (D174, option E). */
  gift: { seed: 'sunflower' as PlantId, water: 16 },
  /** The master gardener (🧑‍🌾, distinct from the 👷 builder) and their one line. [PLACEHOLDER: copy, PM to confirm; judged in play] */
  gardener: { face: '🧑‍🌾', line: "Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive." },
};

export const START = {
  /** One coin, enough for the 1-coin radish; no seed in hand (D35, KC 2026-12-11). */
  coins: 1,
  /**
   * Starting water; the well can hold more (its capacity) and refills over time. 24 → 30 (D174): one more tutorial
   * pumpkin, so the onion and the Hive both fit in the first session.
   */
  water: 30,
  plots: 1,
};

/**
 * B+ "plant friends" test pace (plan 2026-12-09, §4; KC: a dev control per kind of timer).
 * Each B+ timer runs at its design time ÷ its divisor (÷720: one design day ≈ 2 real minutes).
 * Crops, the well, builds and research don't use this; they keep the dev clock speed-up.
 */
export const BPLUS_PACE = {
  /** Friend → Grown → "I think I'm ready". */
  friendStages: 720,
  /** Gift ripening (friend: plot time; mother: drinking time). */
  gifts: 720,
  /** Pairing (test 2). */
  pairing: 720,
  /**
   * Mother upkeep: 1 water per design hour, every HOUR ÷ this in real time.
   * [PLACEHOLDER: ÷1, not ÷720. The plan's seat count (¼ × flow ÷ upkeep = 5–10 seats) assumes the
   * well and upkeep share a clock; at ÷720 mothers would drink 720/hr from a 20/hr well.]
   */
  motherUpkeep: 1,
};

export type BPlusTimer = keyof typeof BPLUS_PACE;
/**
 * The pace the game starts at: every B+ timer at its real design time (KC, 2026-12-10, D156: "the default values for
 * growth be the real ones"). BPLUS_PACE stays the fast pace for rule tests; the dev panel still offers ÷60 and ÷720.
 */
export const PLAY_PACE: { [K in BPlusTimer]: number } = { friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 };
export type BPlusPace = Record<BPlusTimer, number>;
/** The divisors the dev panel offers per timer. */
export const BPLUS_PACE_CHOICES = [1, 60, 720];

/**
 * B+ plant colours (proposal "Colour: a tint system"; plan 2026-12-09 §4). A colour is hue
 * (0–359°), saturation and brightness (0–100). These kinds roll one when planted, near their
 * natural hue; other kinds have none yet.
 */
export interface ColourRange {
  /** Natural hue, in degrees. */
  hue: number;
  /** The rolled hue is the natural hue ± up to this many degrees. */
  hueSpread: number;
  saturation: [min: number, max: number];
  brightness: [min: number, max: number];
}

export const PLANT_COLOURS: Partial<Record<PlantId, ColourRange>> = {
  // [PLACEHOLDER: hue ~345° ± 15°, saturation 60–85, brightness 45–75 (inside the 25–90 band);
  // #58 narrowed the hue from 350 ± 20 to keep the red-brown end off the soil]
  radish: { hue: 345, hueSpread: 15, saturation: [60, 85], brightness: [45, 75] },
  // [PLACEHOLDER: hue ~28° ± 20°, saturation 60–85, brightness 74–90 (#58 raised it from 45–75:
  // darker pumpkins were soil-coloured)]
  pumpkin: { hue: 28, hueSpread: 20, saturation: [60, 85], brightness: [74, 90] },
};

/**
 * #58: every random roll (PLANT_COLOURS, not a line seed's drift) stays at least `minDeltaE`
 * (CIEDE2000) from the soil every tinted plant sits on, so it never reads as bare soil. `soil`
 * mirrors --color-soil in theme.css; change both together.
 */
export const SOIL_CLEARANCE = { soil: '#7A4E2E', minDeltaE: 15 };

// ---------- The Looks slice (D182; Arthur's spec 2026-12-10-looks-slice-spec.md) ----------

/**
 * A colour's name in words: the entry whose centre hue is nearest on the wheel; a tie goes to the one listed first. The
 * colour itself isn't snapped (D182 item 4). `ref` is the reference colour the 3:1 test checks (the game never draws it).
 * [PLACEHOLDER: names last, Arthur's 16]
 */
export const COLOUR_NAMES: { name: string; hue: number; ref: { hue: number; saturation: number; brightness: number } }[] = [
  { name: 'Poppy', hue: 0, ref: { hue: 0, saturation: 75, brightness: 80 } },
  { name: 'Persimmon', hue: 16, ref: { hue: 16, saturation: 80, brightness: 78 } },
  { name: 'Apricot', hue: 30, ref: { hue: 30, saturation: 55, brightness: 95 } },
  { name: 'Marigold', hue: 42, ref: { hue: 42, saturation: 85, brightness: 85 } },
  { name: 'Butter', hue: 54, ref: { hue: 54, saturation: 50, brightness: 98 } },
  { name: 'Pear', hue: 68, ref: { hue: 68, saturation: 70, brightness: 75 } },
  { name: 'Pea', hue: 90, ref: { hue: 90, saturation: 55, brightness: 78 } },
  { name: 'Clover', hue: 120, ref: { hue: 120, saturation: 60, brightness: 55 } },
  { name: 'Mint', hue: 150, ref: { hue: 150, saturation: 35, brightness: 88 } },
  { name: 'Teal', hue: 175, ref: { hue: 175, saturation: 75, brightness: 55 } },
  { name: 'Sky', hue: 198, ref: { hue: 198, saturation: 40, brightness: 92 } },
  { name: 'Cornflower', hue: 222, ref: { hue: 222, saturation: 70, brightness: 78 } },
  { name: 'Indigo', hue: 248, ref: { hue: 248, saturation: 65, brightness: 50 } },
  { name: 'Violet', hue: 272, ref: { hue: 272, saturation: 40, brightness: 85 } },
  { name: 'Plum', hue: 296, ref: { hue: 296, saturation: 55, brightness: 45 } },
  { name: 'Raspberry', hue: 330, ref: { hue: 330, saturation: 70, brightness: 70 } },
];

/**
 * The patterns, in the order two parents with the same one step to the next (the last steps back to the first, D182
 * item 5). [PLACEHOLDER: the ring's order, Desire; names last]
 */
export const PATTERN_RING = ['plain', 'spots', 'stripes', 'rings', 'patches', 'dipped'] as const;
export type PatternId = (typeof PATTERN_RING)[number];

/** A pattern drawn on a body with the 3:1 rule needs at least this contrast ratio against it (Arthur's spec §3). */
export const PATTERN_CONTRAST = 3;

// ---------- B+ plant friends (plan 2026-12-09, step 2) ----------

/** The three things a gift can be. */
export type Currency = 'coins' | 'honey' | 'notes';
export const CURRENCIES: Currency[] = ['coins', 'honey', 'notes'];
/**
 * What one 💧 of gift is paid as (B+ round 15, L1: the loops' own parity, 1 💧 of crop ≈ 1 🍯 ≈
 * 1 📖 ≈ 12 🪙). [PLACEHOLDER: 12 🪙 per 💧, KC 2026-12-09 (R15)]
 */
export const GIFT_PER_WATER: Record<Currency, number> = { coins: 12, honey: 1, notes: 1 };

export type PersonalityId = 'eager' | 'generous' | 'spicy';
export interface PersonalityDef {
  name: string;
  /** Who they are and what they bring, under their name (W1, D50): `Loves to share · Gifts a bit of everything`. */
  note: string;
  /** Gift odds: base weights (sum 100) for 🪙 / 🍯 / 📖. */
  odds: Record<Currency, number>;
  /**
   * Her perk on her line's crops (plan step 6, see lineBonus.ts). `growTime`: they grow in this
   * share of the time; `value`: they sell for this many times as much.
   */
  bonus: { growTime?: number; value?: number };
}
/**
 * Rolled 50/50 when a plant is asked to stay. [PLACEHOLDER: odds from the B+ proposal; bonuses
 * from round 14b V5b with Generous ×1.15 (KC, R14 Q1, 2026-12-09)]
 */
export const PERSONALITIES: Record<PersonalityId, PersonalityDef> = {
  // Notes from the friends-words proposal's shared set; KC picked W1 (D50). Eager's `Always in a hurry` (D147 item 1) is
  // the artist's final words (2026-12-10): a temper, not a promise that the plant grows faster; More info says the perk.
  eager: { name: 'Eager', note: 'Always in a hurry · Gifts mostly Coins or Honey', odds: { coins: 50, honey: 40, notes: 10 }, bonus: { growTime: 0.85 } },
  generous: { name: 'Generous', note: 'Loves to share · Gifts a bit of everything', odds: { coins: 34, honey: 33, notes: 33 }, bonus: { value: 1.15 } },
  // The first-friend slice's third voice (D208), Meadow builds only: no gifts or perk there, so its odds and bonus are
  // plain. [PLACEHOLDER: voices; the note is the developer's stand-in for Desire]
  spicy: { name: 'Spicy', note: 'Says what they think · Gifts a bit of everything', odds: { coins: 34, honey: 33, notes: 33 }, bonus: {} },
};
/** The personalities the normal game rolls (spicy is the Meadow builds' only, FIRST_FRIEND.voices). */
export const PERSONALITY_IDS: PersonalityId[] = ['eager', 'generous'];

/**
 * A kept plant's voice (D50, speaking plants A): one line per moment and personality. `named` and
 * `intro` are the first meeting's two beats. `{name}` is their name. Without the quote marks (the
 * UI adds them). [PLACEHOLDER: the game designer's V2 script, the 13 essential lines plus the
 * softer napping line (KC, 2026-12-11)]
 */
export type VoiceLineId =
  | 'named' | 'intro' | 'firstGift' | 'watered' | 'grown' | 'ready' | 'roots' | 'napping' | 'paired' | 'hatched'
  | 'sprouted';
// Spicy's lines, and `sprouted` (the first-friend slice's S2), are Desire's draft
// (first-friend proposal, "Draft lines") where she wrote one, else the developer's stand-in. [PLACEHOLDER: lines; names last]
export const VOICE: Record<VoiceLineId, Record<PersonalityId, string>> = {
  named: { generous: '{name}. I like that. Thank you.', eager: '{name}! That’s me!', spicy: '{name}? Fine. It’s growing on me.' },
  intro: {
    generous: 'I love to share, so my gifts are a bit of everything.', eager: 'I can’t wait to grow! My gifts are mostly Coins or Honey.',
    spicy: 'I’m the interesting one. You’ll see.',
  },
  firstGift: { generous: 'That one’s for you. There’s more on the way.', eager: 'I made that! Already starting the next one!', spicy: 'Don’t make a fuss. It’s for you.' },
  watered: { generous: 'Ahh, thank you. My next gift will be sweeter.', eager: 'Ooh, cold! Next gift’s going to be sweet!', spicy: 'Cold! Warn a plant first.' },
  grown: { generous: 'Look how tall I’ve grown.', eager: 'Look! Look how big I got!', spicy: 'Taller than you expected, I bet.' },
  ready: { generous: 'I think I’m ready.', eager: 'I think I’m ready.', spicy: 'I think I’m ready.' },
  roots: { generous: 'So much room. Thank you for all of it.', eager: 'Look at all this space! Roots, go!', spicy: 'This spot will do. For now.' },
  napping: { generous: 'A rest in the sun. Your gift is safe with me.', eager: 'A rest in the sun. Your gift is safe with me.', spicy: 'A rest in the sun. Your gift is safe with me.' },
  // Test 2's pairing and hatch (plan Step 8 §3). [PLACEHOLDER: the developer's stand-in until the game designer writes them]
  // [PLACEHOLDER: designer] D111: a bee visits them now (the spec's example line).
  paired: { generous: 'A bee! It tickles.', eager: 'A bee! Wait and see!', spicy: 'Careful, bee. Those are my good petals.' },
  hatched: { generous: 'Look what we made. Be gentle with them.', eager: 'It opened! Look, look!', spicy: 'Obviously they take after me.' },
  // S2: their first words, at sprout, before they have a name (Desire's example for spicy).
  sprouted: { generous: 'Oh, hello. Is there room in the sun for me too?', eager: 'Hi! Hi! Am I big yet?', spicy: 'Ha. Took you long enough to plant me.' },
};

/**
 * The Meadow builds' lines over VOICE (mode.ts): no Coins or Honey in any Meadow line (the first-friend brief), so the
 * intro is Desire's Meadow row; a friend moves to the Meadow when they flower (R2), so `roots` is her Flower row.
 * [PLACEHOLDER: lines; names last]
 */
export const MEADOW_VOICE: Partial<Record<VoiceLineId, Record<PersonalityId, string>>> = {
  intro: { generous: 'I’ll share anything. Mostly the sun.', eager: 'I want to be big already!', spicy: 'I’m the interesting one. You’ll see.' },
  roots: { generous: 'Oh. I’m a flower now.', eager: 'I flowered! Who’s next?', spicy: 'Took me long enough. Worth it, though.' },
};

/**
 * Petals on a friend (proposal "Gifts and petals"; test 1 has only 💧). A filled petal adds its
 * weight to one currency's gift odds and its portions to the gift, until that gift ripens.
 */
export type PetalId = 'water';
export interface PetalDef {
  emoji: string;
  name: string;
  /** The currency it tilts toward, and by how much (added to the personality's base weight). */
  tilts: Currency;
  weight: number;
  /** Extra gift portions while filled. */
  portions: number;
  /** 💧 from the well to fill it. */
  waterCost: number;
}
export const PETALS: Record<PetalId, PetalDef> = {
  // [PLACEHOLDER: +20 to 🍯 (proposal); flat 6 💧 for +1½ portions for test 2 (D82, F1; care sim
  // 2026-12-10: the only point in the not-solved band for every profile at day 14). It doesn't scale
  // with the well; after test 2, F2 adds a second care.]
  water: { emoji: '💧', name: 'drink', tilts: 'honey', weight: 20, portions: 1.5, waterCost: 6 },
};
export const PETAL_IDS = Object.keys(PETALS) as PetalId[];

/**
 * Care (watering a kept plant's gift, D82) is off for test 2 (D95) while #55 redesigns it. Off: no
 * care shows, watering is refused, and a gift watered before keeps the size it earned. Tests turn it on.
 */
export const CARE = { enabled: false };

export const FRIENDS = {
  /** Kinds that can be asked to stay (test 1; test 2 adds the hybrid, D105). */
  kinds: ['radish', 'pumpkin', 'hybrid'] as PlantId[],
  /** [PLACEHOLDER: 12 h of design time; paced by BPLUS_PACE.gifts] */
  giftMs: 12 * HOUR,
  /** [PLACEHOLDER: 7 portions, + PETALS[…].portions per filled petal (round 14b, V5b: `7 + ½ per petal`)] */
  giftPortions: 7,
  /**
   * A gift of `giftPortions` is worth this many hours of the well's flow (B+ round 15, W3), the
   * same for every kind, paid at GIFT_PER_WATER. It reads the well, never the gift's (paced) time,
   * so the dev pace can't change a gift's value. [PLACEHOLDER: 0.8 h, the sim's WC0.8-U1 (KC, R15)]
   */
  giftWellHours: 0.8,
  /**
   * Design time from asking her to stay until she's Grown, and until "I think I'm ready" (step 4).
   * Paced by BPLUS_PACE.friendStages and stored on her when she stays.
   * [PLACEHOLDER: radish ~2⅓ d → 7 d, pumpkin 7 d → 21 d (plan §4); the hybrid a radish's (plan Step 8 §7, D105)]
   */
  stages: {
    radish: { grownMs: 56 * HOUR, readyMs: 7 * 24 * HOUR },
    pumpkin: { grownMs: 7 * 24 * HOUR, readyMs: 21 * 24 * HOUR },
    hybrid: { grownMs: 56 * HOUR, readyMs: 7 * 24 * HOUR },
  } as Partial<Record<PlantId, { grownMs: number; readyMs: number }>>,
  /**
   * Suggested names (the player names each friend; one of these is prefilled). Object, food and
   * nature words, none that reads as a girl's or boy's name (KC, neutral language). No tree names or titles, ever: those
   * are the elders' (D237), so the elders always stand out. [PLACEHOLDER: list, names last]
   */
  names: [
    'Pip', 'Acorn', 'Bramble', 'Pickle', 'Sprout', 'Moss', 'Teacup', 'Bean',
    'Thimble', 'Fern', 'Biscuit', 'Wren', 'Dot', 'Nutmeg', 'Puddle', 'Pebble', 'Peanut', 'Button',
  ],
};

/**
 * B+ mothers drink from the one shared well (proposal round 13; plan 2026-12-09 §4 "Water").
 * Each drinking mother takes a flat upkeep from the well's flow; the guard keeps a share of the
 * flow for planting, so seats = floor((1 − plantingShare) × flow per hour ÷ upkeep).
 */
export const MOTHERS = {
  /**
   * Water per design hour per drinking mother, paced by BPLUS_PACE.motherUpkeep and stored on her
   * when she graduates. [PLACEHOLDER: 1/hr for the test (KC, plan Q3); the design's is 4/hr]
   */
  upkeepPerHour: 1,
  /** [PLACEHOLDER: ¾ of the flow always goes to planting (round 13)] */
  plantingShare: 0.75,
};

/**
 * B+ line seeds (plan 2026-12-09, "Step 6 details", KC 2026-12-10): when a mother's gift is ripe,
 * the player takes her gift or `perTap` seeds of her line. Each line's seeds sit in her pouch.
 * A line crop carries her personality and her colour, shifted a little.
 */
export const LINE_SEEDS = {
  /** [PLACEHOLDER: 3 seeds a tap (plan §4)] */
  perTap: 3,
  /** [PLACEHOLDER: the pouch holds 5 per line (plan §4)] */
  pouch: 5,
  /** [PLACEHOLDER: colour ± 4° hue, ± 3 saturation and brightness (plan §4)] */
  shift: { hue: 4, saturation: 3, brightness: 3 },
  /**
   * A shifted colour stays inside these bounds, so a line can drift over generations but never
   * leaves the colour band. [PLACEHOLDER: brightness 25–90 is the plan's band; saturation 0–100]
   */
  bounds: { saturation: [0, 100] as [number, number], brightness: [25, 90] as [number, number] },
};

/**
 * Test 2: two awake rooted plants pair; the Meadow's clearing holds their seed; when it opens, a seedling stands
 * there (plan 2026-12-09, Step 8 refresh; D104). All [PLACEHOLDER: plan Step 8 §7, test pace].
 */
/**
 * The pairing's one verb on screen (D111: a bee pollinates them), in every form a line needs, so a rename is one place:
 * the button, the picker, the toast, the state line, the chips, the rail and the reasons it can't start.
 */
export const PAIR_VERB = { base: 'pollinate', ing: 'pollinating', done: 'pollinated' } as const;

export const PAIRING = {
  /** Kinds that can pair (a rooted hybrid can't: level 2 is out of test 2; corn: the first-friend slice's elders, D208). */
  kinds: ['radish', 'pumpkin', 'corn'] as PlantId[],
  /** One gift's length of design time; paced by BPLUS_PACE.pairing (÷720: 1 min). */
  ms: 12 * HOUR,
  /** What a radish × pumpkin makes; a same-kind pair makes its own kind. */
  hybrid: 'hybrid' as PlantId,
  /** Seedlings waiting in the seed tray; past this one waits in the clearing. */
  trayCap: 3,
  /** The blend: hue the parents' midpoint ± this many degrees, saturation and brightness their average ± these. */
  blend: { hue: 4, saturation: 3, brightness: 3 },
  /** "A bit of both": its colour is within this ΔE of being as near one parent as the other. */
  bothWithin: 3,
  /** 1 in this many seedlings gets any personality; the rest take one parent's, 50/50. */
  anyPersonalityOneIn: 5,
};

/**
 * The "Meadow start" proof of concept (cute-first §5 step 0; KC, 2026-12-10): `npm run meadow` starts a new save with
 * rooted friends already in the Meadow and pairs them on a short ladder. The normal game doesn't read this.
 */
export const MEADOW_START = {
  /**
   * The gardener's elders a fresh save starts with (the first-friend slice, D208): one kind in three primaries, all plain,
   * all in flower, three voices. `colour`: set outright; `end`: their colour at that end of their kind's range (−1 the
   * low hue end, +1 the high one); neither: rolled. Names: Old Rowan, Old Linden, Old Yew (KC, D237; tree names and
   * titles stay out of FRIENDS.names). [PLACEHOLDER: kind (corn); voices: red spicy, yellow eager, blue generous; the hues are the Looks slice's red, yellow and blue (KC, 2026-12-10: "rby")]
   */
  friends: [
    { name: 'Old Rowan', plant: 'corn', personality: 'spicy', colour: { hue: 2, saturation: 75, brightness: 80 }, pattern: { kind: 'plain' } },
    { name: 'Old Linden', plant: 'corn', personality: 'eager', colour: { hue: 55, saturation: 80, brightness: 88 }, pattern: { kind: 'plain' } },
    { name: 'Old Yew', plant: 'corn', personality: 'generous', colour: { hue: 225, saturation: 70, brightness: 78 }, pattern: { kind: 'plain' } },
  ] as {
    name: string; plant: PlantId; personality: PersonalityId; end?: -1 | 1; colour?: { hue: number; saturation: number; brightness: number };
    pattern: { kind: PatternId; colour?: { hue: number; saturation: number; brightness: number } };
  }[],
  /**
   * A pair's child planted in a bed sprouts in at most this long (a quicker kind keeps its own time; its personality's
   * bonus applies). The cradle row's seeds sprout on the stage ladder instead (RAISE_STAGES). [PLACEHOLDER: 3 s (D245)]
   */
  childGrowMs: 3 * SECOND,
  /**
   * Bees (B4-1, D220; were nursery spots, D183 items 3–4): 1 at the start, a 2nd once the 5th pairing starts (with one
   * bee that's the first after the 4th pairing's stowaway, #108 A), a 3rd after the 10th, free and by themselves, but
   * never more than your friends in the Meadow (D229; at least one, bees.ts); each climbs its own ladder.
   * [PLACEHOLDER: 1, then the 5th and 10th pairing (#108 A: one bee until the stowaway); was 2, then the 3rd and 10th]
   */
  bees: { start: 1, after: [5, 10] },
  /**
   * The POC's B+ pace over the play pace. `friendStages` ∞: a kept child is Grown and ready to move to the Meadow the
   * moment it's kept (D183 item 1) [PLACEHOLDER: 0; the first-friend slice sets real raising time]. `motherUpkeep` 0:
   * Meadow plants drink no water, so no one naps for a seat and everyone stays awake (D183 item 2: the seat rule is
   * paused with the water economy, D178); resting by choice still works.
   */
  pace: { friendStages: Infinity, motherUpkeep: 0 },
  /** [PLACEHOLDER: enough to buy a few crops; the proposal says only "the player isn't stuck"] */
  coins: 100,
  /** Beds owned at the start (the proposal's "2 beds"). */
  plots: 2,
};

/**
 * The stage ladder (B's thin slice, batch 1; D257, D263; Meadow builds only, both cores' shared opening): a friend
 * raised in the cradle row grows sprout → leaves → bud → bloom (stages.ts). One rung per friend, by their friend number
 * when the seed is planted (friends raised so far + 1); the last rung repeats. Each rung: `sproutMs` from planting to
 * the sprout; `stagesMs` the sprout's, the leaves' and the bud's lengths in turn, counted from the sprout (fewer: the
 * later stages are skipped); `afterNameMs` the least time from the name to the bloom (nothing blooms before the name).
 * [PLACEHOLDER: Simon's run (c52b851); friend 2's sprout 15 s while KC picks 10 or 15 s (#113)]
 */
const FRIEND_4_STAGES = { sproutMs: 20 * SECOND, stagesMs: [45 * SECOND, 60 * SECOND, 90 * SECOND], afterNameMs: 0 };
/** Friend 5 on: friend 4's times ×1.5 (Simon's S1). */
const LATER_STAGES_TIMES = 1.5;
export const RAISE_STAGES: readonly StageRung[] = [
  /** The elder's pick: a sprout only, blooming 6 s after their name. */
  { sproutMs: 3 * SECOND, stagesMs: [], afterNameMs: 6 * SECOND },
  { sproutMs: 15 * SECOND, stagesMs: [20 * SECOND, 30 * SECOND, 40 * SECOND], afterNameMs: 0 },
  { sproutMs: 15 * SECOND, stagesMs: [30 * SECOND, 45 * SECOND, 60 * SECOND], afterNameMs: 0 },
  FRIEND_4_STAGES,
  {
    sproutMs: FRIEND_4_STAGES.sproutMs * LATER_STAGES_TIMES,
    stagesMs: FRIEND_4_STAGES.stagesMs.map((ms) => ms * LATER_STAGES_TIMES),
    afterNameMs: 0,
  },
];

/**
 * The Meadow's two cores, for KC's real day on each (D239, D240): one per build (mode.ts). Each has:
 * - `pairingLadderMs`: each bee's flight, by the flights it has carried (the last step repeats). The child's look shows
 *   the moment the seed opens, so this is the whole wait to see it. The elder's pick isn't a flight: it opens at once
 *   (D263; elderSeeds.ts);
 * - `beeRestMs`: how long a bee rests after each flight, by the flights it carried before it (the last step repeats:
 *   `[0]`: never rests). Friends never rest under either core.
 * Raising a friend is the stage ladder under both (RAISE_STAGES).
 */
/**
 * The opening both cores share (#108 option A, then B's slice, D263): each bee's first flights. Then each core's own
 * later steps (CORES). [PLACEHOLDER: Simon's run (c52b851): 10 s, 2:30, 3 min]
 */
const OPENING_FLIGHTS_MS = [10 * SECOND, 150 * SECOND, 3 * MINUTE];

export const CORES = {
  /**
   * The slow clock (D248, Simon's A), with the shared opening: each bee's ladder goes on past 15 min.
   * [PLACEHOLDER: Simon rechecks; flights 10 s, 2:30, 3 min, then 5, 10, 15, 30 min, 1, 2, then 4 h]
   */
  slow: {
    pairingLadderMs: [
      ...OPENING_FLIGHTS_MS, 5 * MINUTE, 10 * MINUTE, 15 * MINUTE, 30 * MINUTE, 1 * HOUR, 2 * HOUR, 4 * HOUR,
    ],
    beeRestMs: [0],
  },
  /**
   * The bloom clock (D247, Simon's Cbee), with the shared opening: then quick flights, and the wait sits on the hive:
   * each bee rests after a flight, none for its first five (a free hive start). [PLACEHOLDER: Simon rechecks; flights
   * 10 s, 2:30, 3 min, then 10 s (the core's own later flight, the rests take over); rests 0 ×5, then 1, 5, 30 min,
   * 1 h, then 4 h (D250)]
   */
  bloom: {
    pairingLadderMs: [...OPENING_FLIGHTS_MS, 10 * SECOND],
    beeRestMs: [0, 0, 0, 0, 0, 1 * MINUTE, 5 * MINUTE, 30 * MINUTE, 1 * HOUR, 4 * HOUR],
  },
};

/** A Meadow core (D239): `slow` or `bloom`. */
export type Core = keyof typeof CORES;

/**
 * The first-friend slice (Meadow builds only; brief 2026-12-11, D189–D209): the gardener's offers, raising a friend
 * (R2), the spots moment (T2), the earned gifts (D243), returns and the huff (H1). All [PLACEHOLDER: numbers and lines; names last] (#96).
 */
export const FIRST_FRIEND = {
  /** The personalities a seedling's 1-in-5 "any" roll draws from in the Meadow builds (the elders' three, D208). */
  voices: ['spicy', 'eager', 'generous'] as PersonalityId[],
  /** The pairing (all pairings, the gardener's offers included; PM call 1) whose seed comes out spotted (T2, D207). */
  spotsAtPairing: 4,
  /**
   * The nudge (D243, PM addition 2): from your pairing this many on (the first pick's seed not counted), with an elder's
   * gift still unearned, the gardener points at each waiting elder once. [PLACEHOLDER: the 3rd pairing]
   */
  nudgeAfterPairings: 3,
  /** A return: the first open this long after the game was last seen open (PM call 5; it only brings the huff now, D243). */
  returnMs: 4 * HOUR,
  /** A return this long after brings a huff (H1, D186 item 1). */
  huffMs: 24 * HOUR,
  /** How often an open game notes that it's being seen (a return is measured from the last note). */
  seenEveryMs: 1 * MINUTE,
  /** The gardener's lines in the Meadow (Desire's drafts, round 4; the spots line is KC's own). */
  gardener: {
    pick: 'Each of my old things can set a seed on their own. Pick one, and it’s yours.',
    firstFlower: 'Your {name}’s flowered, and the bee’s buzzing about. Who should it visit?',
    /** The nudge (D243): once per waiting elder. [PLACEHOLDER: words, Paige's draft] */
    nudge: '{elder}’s been hoping to meet one of yours.',
    spots: 'You got spots! There must be something else pollinating nearby…',
    /** Once, while two of your friends' pod would step from a pattern no seed has gone past yet (B2-1, D220, D223). [PLACEHOLDER: words] */
    patternsMeet: 'Two with {pattern}… when {pattern} meet, one of their seeds is never {pattern}. I wonder what it’ll be.',
  },
  /**
   * Each waiting elder's line by their bundle, from your first pick until their gift is earned (D243).
   * [PLACEHOLDER: words, the developer's stand-in until Desire drafts them]
   */
  promise: {
    spicy: 'Raise one of mine, and I’ll give you something worth having.',
    eager: 'Raise one of mine, and you get one of my very own!',
    generous: 'When one of mine flowers for you, dear, this is yours.',
  } as Record<PersonalityId, string>,
  /** Each elder's "pick me" line, tapped at the first choice. [PLACEHOLDER: not yet drafted by Desire] */
  pickMe: {
    spicy: 'Me. Obviously me. Mine come out with opinions.',
    eager: 'Pick me! Pick me! Mine grow so fast!',
    generous: 'If you like, dear. I’d be glad to.',
  } as Record<PersonalityId, string>,
  /** A parent greets their child once it's named (S3's lines, per voice). A cross gets both parents' lines. */
  greeting: {
    spicy: 'Look at that colour. That’s mine, that is.',
    eager: 'Welcome, little one! Grow fast!',
    generous: 'Welcome, little one.',
  } as Record<PersonalityId, string>,
  /** H1 (spicy only): a tease that ends warm in the same breath; never the same one twice in a row. */
  huff: [
    'HOW RUDE. A whole day! …Come here, look what the bee did.',
    'Oh, *now* you’re back. Fine. I saved you the sunny spot.',
    'I was about to send a search party. Of one bee. Hello!',
  ],
};
