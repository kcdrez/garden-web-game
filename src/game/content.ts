// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.
//
// Tuning rules of thumb (2026-12-08):
// - Plants are listed in unlock order. Faster plants earn fewer coins per water, so fast ≠ best.
// - Water is the main limiter: the first session drains one big tank (slow refill).
// - Early seeds are gated by price; a seed you can't fit in the well can't be bought (later tiers).
// - Plot unlocks are the quick early builds (OGame-style 5s, 20s, ...). Well upgrades keep your
//   water and refill progress; they matter between sessions.

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

export type PlantId =
  | 'radish' | 'lettuce' | 'sunflower' | 'carrot' | 'peas' | 'clover' | 'lavender' | 'pumpkin'
  | 'beans' | 'marigold' | 'tomato' | 'cucumber' | 'pepper' | 'tulip' | 'onion' | 'melon' | 'rose'
  | 'corn' | 'waterLily' | 'broccoli' | 'eggplant' | 'potato' | 'nightJasmine' | 'garlic'
  | 'sweetPotato' | 'giantPumpkin'
  | 'strawberry' | 'blueberry' | 'grapes' | 'cherry' | 'apple' | 'lemon'
  | 'basil' | 'chives' | 'mint';

export type PlantKind = 'veggie' | 'flower' | 'fruit' | 'herb';

/** What unlocks a seed: free from the start, a research item, or the Almanac (not built yet). */
export type Unlock = 'start' | ResearchId | 'almanac';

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
   * next is ready this much later, with no seed or water (KC, 2026-12-08).
   */
  regrowMs?: number;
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

/** A veggie from the pattern: pick its grow time (one of the BASELINE rows) and variant. */
function crop(id: PlantId, name: string, emoji: string, growMs: number, variant: Variant, unlock: Unlock = 'start'): PlantDef {
  const row = BASELINE.find(([ms]) => ms === growMs);
  if (!row) throw new Error(`No baseline row for ${name}'s grow time`);
  const v = VARIANT[variant];
  const sellPrice = Math.round(row[2] * v.sells);
  return {
    id, name, emoji, kind: 'veggie', growMs, unlock, sellPrice,
    waterCost: Math.max(1, Math.round(row[1] * v.water)),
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

/**
 * A fruit plant: plant once (seed + water, sized like a crop that grows as long as its first fruit
 * takes), then pick it again every `regrowMs`. Each pick is worth about a third of a normal crop
 * on the same timer: no seed or water per pick, but the plant holds its plot.
 */
function fruit(id: PlantId, name: string, emoji: string, firstMs: number, regrowMs: number, unlock: Unlock = 'almanac', thirsty = false): PlantDef {
  const first = BASELINE.find(([ms]) => ms === firstMs);
  const regrow = BASELINE.find(([ms]) => ms === regrowMs);
  if (!first || !regrow) throw new Error(`No baseline row for ${name}`);
  return {
    id, name, emoji, kind: 'fruit', unlock, growMs: firstMs, regrowMs,
    waterCost: Math.round(first[1] * (thirsty ? 1.5 : 1)),
    seedPrice: Math.round(first[2] / 2),
    sellPrice: Math.round(regrow[2] * 0.35),
  };
}

/**
 * An herb: grows in a pot on a plot corner (not in a plot). Fully grown, it helps the plots the
 * pot touches; picking it sells cheap and cuts it back until it regrows (KC, 2026-12-08).
 */
function herb(id: PlantId, name: string, emoji: string, d: { growMs: number; regrowMs: number; water: number; seed: number; sells: number; helps: PlantDef['helps'] }, unlock: Unlock): PlantDef {
  return { id, name, emoji, kind: 'herb', unlock, growMs: d.growMs, regrowMs: d.regrowMs, waterCost: d.water, seedPrice: d.seed, sellPrice: d.sells, helps: d.helps };
}

// Listed in rough unlock order. All placeholders (design/plants.md).
export const PLANTS: Record<PlantId, PlantDef> = {
  // The 1-coin seed: something is always affordable (KC, 2026-12-08).
  radish: crop('radish', 'Radish', '🫜', 10 * SECOND, 'normal'),
  lettuce: crop('lettuce', 'Lettuce', '🥬', 20 * SECOND, 'normal'),
  sunflower: flower('sunflower', 'Sunflower', '🌻', { growMs: 20 * SECOND, water: 1, sells: 6, seed: 2, honey: 1, hiveMs: 1 * MINUTE }),
  carrot: crop('carrot', 'Carrot', '🥕', 45 * SECOND, 'normal'),
  // Peas replace strawberry in the first session (strawberry becomes a fruit later).
  peas: crop('peas', 'Peas', '🫛', 1 * MINUTE, 'light'),
  clover: flower('clover', 'Clover', '🍀', { growMs: 10 * SECOND, water: 1, sells: 3, seed: 1, honey: 1, hiveMs: 45 * SECOND }, 'lavender'),
  lavender: flower('lavender', 'Lavender', '🪻', { growMs: 2 * MINUTE, water: 2, sells: 8, seed: 3, honey: 3, hiveMs: 4 * MINUTE }, 'lavender'),
  pumpkin: crop('pumpkin', 'Pumpkin', '🎃', 5 * MINUTE, 'normal'),
  beans: crop('beans', 'Beans', '🫘', 2 * MINUTE, 'thirsty', 'almanac'),
  marigold: flower('marigold', 'Marigold', '🌼', { growMs: 5 * MINUTE, water: 4, sells: 30, seed: 8, honey: 4, hiveMs: 5 * MINUTE }, 'almanac'),
  tomato: crop('tomato', 'Tomato', '🍅', 15 * MINUTE, 'normal', 'almanac'),
  cucumber: crop('cucumber', 'Cucumber', '🥒', 15 * MINUTE, 'thirsty', 'almanac'),
  pepper: crop('pepper', 'Pepper', '🫑', 30 * MINUTE, 'light', 'almanac'),
  tulip: flower('tulip', 'Tulip', '🌷', { growMs: 30 * MINUTE, water: 8, sells: 90, seed: 22, honey: 6, hiveMs: 8 * MINUTE }, 'almanac'),
  onion: crop('onion', 'Onion', '🧅', 1 * HOUR, 'light'),
  melon: crop('melon', 'Melon', '🍈', 1 * HOUR, 'normal'),
  rose: flower('rose', 'Rose', '🌹', { growMs: 1 * HOUR, water: 10, sells: 150, seed: 38, honey: 8, hiveMs: 12 * MINUTE }, 'almanac'),
  corn: crop('corn', 'Corn', '🌽', 2 * HOUR, 'normal', 'corn'),
  waterLily: flower('waterLily', 'Water lily', '🪷', { growMs: 2 * HOUR, water: 30, sells: 200, seed: 50, honey: 12, hiveMs: 20 * MINUTE }, 'almanac'),
  broccoli: crop('broccoli', 'Broccoli', '🥦', 4 * HOUR, 'normal', 'almanac'),
  eggplant: crop('eggplant', 'Eggplant', '🍆', 4 * HOUR, 'thirsty', 'almanac'),
  potato: crop('potato', 'Potato', '🥔', 8 * HOUR, 'normal'),
  nightJasmine: flower('nightJasmine', 'Night jasmine', '🌙', { growMs: 8 * HOUR, water: 30, sells: 400, seed: 100, honey: 25, hiveMs: 1 * HOUR }, 'almanac'),
  garlic: crop('garlic', 'Garlic', '🧄', 12 * HOUR, 'light', 'almanac'),
  sweetPotato: crop('sweetPotato', 'Sweet potato', '🍠', 12 * HOUR, 'thirsty', 'almanac'),
  giantPumpkin: crop('giantPumpkin', 'Giant pumpkin', '🏆', 24 * HOUR, 'thirsty', 'almanac'),
  // Fruits: plant once, pick again and again.
  strawberry: fruit('strawberry', 'Strawberry', '🍓', 15 * MINUTE, 5 * MINUTE, 'start'),
  blueberry: fruit('blueberry', 'Blueberry bush', '🫐', 2 * HOUR, 30 * MINUTE, 'fruitBushes'),
  grapes: fruit('grapes', 'Grapevine', '🍇', 4 * HOUR, 1 * HOUR),
  cherry: fruit('cherry', 'Cherry tree', '🍒', 12 * HOUR, 2 * HOUR),
  apple: fruit('apple', 'Apple tree', '🍎', 24 * HOUR, 4 * HOUR),
  lemon: fruit('lemon', 'Lemon tree', '🍋', 24 * HOUR, 8 * HOUR, 'almanac', true),
  // Herbs (pots on corners), one per Herb lore level. [PLACEHOLDER numbers and emoji]
  basil: herb('basil', 'Basil', '🌿', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { faster: 1.5 } }, 'herbLore'),
  chives: herb('chives', 'Chives', '🌾', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { water: 0.5 } }, 'herbLore2'),
  mint: herb('mint', 'Mint', '🍃', { growMs: 1 * HOUR, regrowMs: 1 * HOUR, water: 10, seed: 40, sells: 6, helps: { honey: 1.5 } }, 'herbLore3'),
};

export const PLANT_IDS = Object.keys(PLANTS) as PlantId[];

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
export const WELL_BATCH = { everyMs: 15 * MINUTE, amount: 5 };

export interface PlotUnlock {
  cost: number;
  buildMs: number;
}

/** Each extra plot, in unlock order. */
export const PLOT_UNLOCKS: PlotUnlock[] = [
  { cost: 10, buildMs: 5 * SECOND },
  { cost: 30, buildMs: 20 * SECOND },
  { cost: 60, buildMs: 45 * SECOND },
  { cost: 40, buildMs: 10 * MINUTE },
  { cost: 80, buildMs: 30 * MINUTE },
  { cost: 150, buildMs: 1 * HOUR },
  { cost: 300, buildMs: 2 * HOUR },
  { cost: 500, buildMs: 4 * HOUR },
  { cost: 800, buildMs: 8 * HOUR },
  { cost: 1200, buildMs: 12 * HOUR },
  { cost: 1800, buildMs: 16 * HOUR },
];

/** The beehive (D20): a workshop that turns flowers into honey, one at a time. */
export const HIVE = {
  /** The hive can be built once you've harvested this plant (placeholder: "on your first return"). */
  unlockAfterHarvesting: 'pumpkin' as PlantId,
  cost: 100,
  buildMs: 10 * MINUTE,
  /** Flowers the hive holds at once (Roomy hive research: roomyCapacity). */
  capacity: 5,
  roomyCapacity: 10,
  /**
   * Each flower has its own time in the hive (PlantDef.hiveMs): quick flowers suit players who
   * are around, slow rich ones suit players who leave (KC, 2026-12-08). Busy bees research
   * multiplies every flower's time by this.
   */
  busyFactor: 0.75,
};

/** Plots you can have before researching a bigger garden. */
/**
 * The garden is a fixed grid so neighbors never change (herbs help the plots next to them).
 * It's split into fenced areas (KC, 2026-12-08): the left 2×3 is yours from the start, the right
 * 2×3 opens with Bigger garden research. Inside an open area any tile can be unlocked; the price
 * depends on how many plots you own, not which one. How big gardens get long term: not decided.
 */
export const GARDEN = {
  columns: 4,
  size: 12,
  /** Where your first plot is. [PLACEHOLDER: middle row of the left area] */
  startPlot: 5,
  /** Which area a tile is in: 0 is open from the start, 1 needs Bigger garden. */
  areaOf: (i: number) => (i % 4 < 2 ? 0 : 1),
};

export type ResearchId = 'lavender' | 'hiveRoom' | 'hiveSpeed' | 'biggerGarden' | 'corn' | 'fruitBushes' | 'herbLore' | 'herbLore2' | 'herbLore3';

export interface ResearchDef {
  id: ResearchId;
  name: string;
  emoji: string;
  description: string;
  /** Honey to start it. */
  cost: number;
  durationMs: number;
  /** Available once ANY of these is done (empty: available from the start). */
  after: ResearchId[];
}

const research = (id: ResearchId, name: string, emoji: string, description: string, cost: number, durationMs: number, after: ResearchId[]): ResearchDef => ({
  id, name, emoji, description, cost, durationMs, after,
});

/** First research path (D22): a straight line, with a pick-your-order fork at the hive. */
export const RESEARCH: Record<ResearchId, ResearchDef> = {
  lavender: research('lavender', 'Lavender', '🪻', 'Lavender and clover: two new flowers.', 5, 5 * MINUTE, []),
  hiveRoom: research('hiveRoom', 'Roomy hive', '🏠', 'The hive holds 10 flowers instead of 5.', 10, 15 * MINUTE, ['lavender']),
  hiveSpeed: research('hiveSpeed', 'Busy bees', '🐝', 'The bees work every flower a third faster.', 10, 15 * MINUTE, ['lavender']),
  fruitBushes: research('fruitBushes', 'Fruit bushes', '🫐', 'Blueberry bushes: plant once, pick every 30 minutes.', 20, 30 * MINUTE, ['hiveRoom', 'hiveSpeed']),
  biggerGarden: research('biggerGarden', 'Bigger garden', '🌱', `Unlock plots beyond ${6}.`, 20, 30 * MINUTE, ['hiveRoom', 'hiveSpeed']),
  corn: research('corn', 'Corn', '🌽', 'A new veggie that grows over 2 hours.', 30, 1 * HOUR, ['biggerGarden']),
  // [PLACEHOLDER: meant to land around the end of the first week of play] Each level unlocks an herb.
  herbLore: research('herbLore', 'Herb lore', '🌿', 'Herb pots on plot corners, and basil: it speeds up every plot its pot touches.', 40, 2 * HOUR, ['biggerGarden']),
  herbLore2: research('herbLore2', 'Herb lore 2', '🌾', 'Chives: anything planted next to them needs half the water.', 60, 4 * HOUR, ['herbLore']),
  herbLore3: research('herbLore3', 'Herb lore 3', '🍃', 'Mint: flowers next to it give half again as much honey.', 80, 8 * HOUR, ['herbLore2']),
};

export const RESEARCH_IDS = Object.keys(RESEARCH) as ResearchId[];

/** Shown at the end of the research list as a teaser (D22). */
export const RESEARCH_COMING_LATER = ['🌿 More herbs'];

/** Herb pots sit on plot corners (KC, 2026-12-08): research opens them, coins place one. */
export const POT = {
  /** [PLACEHOLDER] Coins to place a pot. */
  cost: 50,
};

export const START = {
  coins: 0,
  /** Starting water; the well can hold more (its capacity) and refills over time. */
  water: 24,
  plots: 1,
  seeds: { radish: 1 } as Partial<Record<PlantId, number>>,
};
