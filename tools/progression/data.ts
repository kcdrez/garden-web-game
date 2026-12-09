// Progression design data, transcribed ONCE from design/progression/tech-tree.md (game designer,
// draft dated 2026-12-09). Section numbers below refer to that file. Do not "fix" numbers here:
// change the tree, then re-transcribe. Plant stats were copied by the designer from
// src/game/content.ts; run.ts cross-checks them and content.ts wins if they differ.

export type Kind = 'veggie' | 'flower' | 'fruit' | 'herb';
export type Category = 'veg' | 'flower' | 'low_fruit' | 'bush_vine' | 'tree' | 'water' | 'herb';
export type TrickId = 'baby' | 'big' | 'dry' | 'cut_again' | 'self_sow' | 'for_bees' | 'study' | 'climber' | 'strong';
export type HelpType = 'faster' | 'water' | 'honey' | 'notes' | 'hive';

export interface Plant {
  id: string; kind: Kind; category: Category; from: string; // 'start' or parent id
  grow_s: number; regrow_s: number | null; water: number; seed: number; sell: number;
  honey: number | null; hive_s: number | null; notes: number; helps: [HelpType, number] | null;
}

// Section 2 table, row order kept.
const P = (id: string, kind: Kind, category: Category, from: string, grow_s: number, regrow_s: number | null,
  water: number, seed: number, sell: number, honey: number | null, hive_s: number | null, notes: number,
  helps: [HelpType, number] | null = null): Plant =>
  ({ id, kind, category, from, grow_s, regrow_s, water, seed, sell, honey, hive_s, notes, helps });

export const PLANTS: Plant[] = [
  P('radish', 'veggie', 'veg', 'start', 10, null, 1, 1, 4, null, null, 1),
  P('lettuce', 'veggie', 'veg', 'start', 20, null, 1, 2, 6, null, null, 1),
  P('sunflower', 'flower', 'flower', 'start', 20, null, 1, 2, 6, 1, 60, 1),
  P('carrot', 'veggie', 'veg', 'start', 45, null, 3, 5, 18, null, null, 3),
  P('peas', 'veggie', 'veg', 'start', 60, null, 2, 5, 18, null, null, 2),
  P('pumpkin', 'veggie', 'veg', 'start', 300, null, 8, 24, 95, null, null, 8),
  P('onion', 'veggie', 'veg', 'start', 3600, null, 10, 42, 168, null, null, 10),
  P('melon', 'veggie', 'veg', 'start', 3600, null, 20, 60, 240, null, null, 20),
  P('potato', 'veggie', 'veg', 'start', 28800, null, 80, 268, 1070, null, null, 80),
  P('strawberry', 'fruit', 'low_fruit', 'start', 900, 300, 12, 68, 33, null, null, 4),
  P('clover', 'flower', 'flower', 'peas', 10, null, 1, 1, 3, 1, 45, 1),
  P('lavender', 'flower', 'flower', 'sunflower', 120, null, 2, 3, 8, 3, 240, 2),
  P('beans', 'veggie', 'veg', 'carrot', 120, null, 8, 13, 52, null, null, 8),
  P('marigold', 'flower', 'flower', 'lettuce', 300, null, 4, 8, 30, 4, 300, 4),
  P('tomato', 'veggie', 'veg', 'potato', 900, null, 12, 34, 135, null, null, 12),
  P('cucumber', 'veggie', 'veg', 'pumpkin', 900, null, 18, 44, 176, null, null, 18),
  P('pepper', 'veggie', 'veg', 'tomato', 1800, null, 8, 33, 133, null, null, 8),
  P('tulip', 'flower', 'flower', 'marigold', 1800, null, 8, 22, 90, 6, 480, 8),
  P('rose', 'flower', 'flower', 'clover', 3600, null, 10, 38, 150, 8, 720, 10),
  P('corn', 'veggie', 'veg', 'beans', 7200, null, 30, 95, 380, null, null, 30),
  P('waterLily', 'flower', 'water', 'cucumber', 7200, null, 30, 50, 200, 12, 1200, 30),
  P('broccoli', 'veggie', 'veg', 'radish', 14400, null, 45, 150, 600, null, null, 45),
  P('eggplant', 'veggie', 'veg', 'pepper', 14400, null, 68, 195, 780, null, null, 68),
  P('nightJasmine', 'flower', 'flower', 'tulip', 28800, null, 30, 100, 400, 25, 3600, 30),
  P('garlic', 'veggie', 'veg', 'onion', 43200, null, 55, 280, 1120, null, null, 55),
  P('sweetPotato', 'veggie', 'veg', 'broccoli', 43200, null, 165, 520, 2080, null, null, 165),
  P('giantPumpkin', 'veggie', 'veg', 'melon', 86400, null, 240, 829, 3315, null, null, 240),
  P('blueberry', 'fruit', 'bush_vine', 'strawberry', 7200, 1800, 30, 190, 67, null, null, 10),
  P('grapes', 'fruit', 'bush_vine', 'blueberry', 14400, 3600, 45, 300, 84, null, null, 15),
  P('cherry', 'fruit', 'tree', 'grapes', 43200, 7200, 110, 800, 133, null, null, 37),
  P('apple', 'fruit', 'tree', 'rose', 86400, 14400, 160, 1275, 210, null, null, 53),
  P('lemon', 'fruit', 'tree', 'waterLily', 86400, 28800, 240, 1275, 375, null, null, 80),
  P('basil', 'herb', 'herb', 'eggplant', 3600, 3600, 10, 40, 6, null, null, 3, ['faster', 1.5]),
  P('chives', 'herb', 'herb', 'garlic', 3600, 3600, 10, 40, 6, null, null, 3, ['water', 0.5]),
  P('mint', 'herb', 'herb', 'lavender', 3600, 3600, 10, 40, 6, null, null, 3, ['honey', 1.5]),
  P('thyme', 'herb', 'herb', 'sweetPotato', 7200, 7200, 15, 60, 10, null, null, 5, ['notes', 1.5]),
  P('dill', 'herb', 'herb', 'corn', 7200, 7200, 15, 60, 10, null, null, 5, ['hive', 0.67]),
];

// Section 3 seed track. [relative_gives, relative_needs, relative_head_min, trick, trick_head_min, heirloom_head_min]
export interface SeedRow { plant: string; relative: string | null; needs: Category | null; relHead: number | null; trick: TrickId; trickHead: number; heirHead: number }
const S = (plant: string, relative: string | null, needs: Category | null, relHead: number | null, trick: TrickId, trickHead: number, heirHead: number): SeedRow =>
  ({ plant, relative, needs, relHead, trick, trickHead, heirHead });
export const SEED_TRACK: SeedRow[] = [
  S('radish', 'broccoli', null, 480, 'self_sow', 60, 720),
  S('lettuce', 'marigold', null, 10, 'cut_again', 60, 720),
  S('sunflower', 'lavender', null, 4, 'for_bees', 60, 720),
  S('carrot', 'beans', null, 4, 'baby', 60, 720),
  S('peas', 'clover', null, 2, 'climber', 60, 720),
  S('pumpkin', 'cucumber', null, 30, 'big', 60, 720),
  S('onion', 'garlic', null, 1440, 'dry', 360, 720),
  S('melon', 'giantPumpkin', null, 2880, 'big', 360, 720),
  S('potato', 'tomato', null, 30, 'dry', 2880, 5760),
  S('strawberry', 'blueberry', 'bush_vine', 240, 'big', 90, 720),
  S('clover', 'rose', null, 120, 'self_sow', 60, 720),
  S('lavender', 'mint', 'herb', 120, 'for_bees', 60, 720),
  S('beans', 'corn', null, 240, 'climber', 60, 720),
  S('marigold', 'tulip', null, 60, 'cut_again', 60, 720),
  S('tomato', 'pepper', null, 60, 'cut_again', 90, 720),
  S('cucumber', 'waterLily', 'water', 240, 'climber', 90, 720),
  S('pepper', 'eggplant', null, 480, 'baby', 180, 720),
  S('tulip', 'nightJasmine', null, 960, 'big', 180, 720),
  S('rose', 'apple', 'tree', 2880, 'for_bees', 360, 720),
  S('corn', 'dill', 'herb', 240, 'study', 720, 1440),
  S('waterLily', 'lemon', 'tree', 2880, 'big', 720, 1440),
  S('broccoli', 'sweetPotato', null, 1440, 'cut_again', 1440, 2880),
  S('eggplant', 'basil', 'herb', 120, 'study', 1440, 2880),
  S('garlic', 'chives', 'herb', 120, 'dry', 2880, 5760),
  S('sweetPotato', 'thyme', 'herb', 240, 'big', 2880, 5760),
  S('blueberry', 'grapes', null, 480, 'big', 720, 1440),
  S('grapes', 'cherry', 'tree', 1440, 'climber', 1440, 2880),
  S('mint', null, null, null, 'strong', 360, 720),
  S('nightJasmine', null, null, null, 'for_bees', 2880, 5760),
  S('apple', null, null, null, 'big', 2880, 5760),
  S('cherry', null, null, null, 'big', 2880, 5760),
  S('lemon', null, null, null, 'dry', 2880, 5760),
  S('giantPumpkin', null, null, null, 'study', 2880, 5760),
  S('basil', null, null, null, 'strong', 360, 720),
  S('chives', null, null, null, 'strong', 360, 720),
  S('dill', null, null, null, 'strong', 720, 1440),
  S('thyme', null, null, null, 'strong', 720, 1440),
];

// Section 3, Tricks table. extra: regrow_once | replant_free_seed | shares_plot | help_x1.25
export const TRICKS: Record<TrickId, { grow: number; water: number; coins: number; honey: number; notes: number; extra?: string }> = {
  baby: { grow: 0.5, water: 1, coins: 0.4, honey: 0.4, notes: 0.4 },
  big: { grow: 2, water: 2, coins: 2.4, honey: 2.4, notes: 2.4 },
  dry: { grow: 1.5, water: 0.5, coins: 0.85, honey: 0.85, notes: 0.5 },
  cut_again: { grow: 1, water: 1, coins: 1, honey: 1, notes: 1, extra: 'regrow_once' },
  self_sow: { grow: 1, water: 1, coins: 1, honey: 1, notes: 1, extra: 'replant_free_seed' },
  for_bees: { grow: 1, water: 1, coins: 0, honey: 1.5, notes: 0 },
  study: { grow: 1, water: 1, coins: 0, honey: 1, notes: 2 },
  climber: { grow: 1, water: 1, coins: 0.8, honey: 0.8, notes: 0.8, extra: 'shares_plot' },
  strong: { grow: 1, water: 1, coins: 0, honey: 1, notes: 0, extra: 'help_x1.25' },
};

// Section 4: formula knobs. cost(L)=round(l1_cost*cost_x^(L-1)), time(L)=min(l1_time*time_x^(L-1), cap)
export type BuildId = 'wide_mouth' | 'deep_shaft' | 'overflow_pond' | 'pot_corners' | 'compost_heap' | 'seed_tray'
  | 'boxes' | 'wildflower_verge' | 'hive' | 'frames' | 'slow_spring' | 'field';
export type Gate = 'start' | 'first_pumpkin' | 'hive_built' | 'herb_pots' | 'field11' | 'almanac' | 'water_chapter' | 'market_chapter' | 'herbs_chapter';
export interface FormulaKnob { id: BuildId; base: number; per: number; max: number; l1Cost: number; costX: number; l1Time: number; timeX: number; cap: number; opens: Gate }
export const FORMULA_BUILDS: FormulaKnob[] = [
  { id: 'wide_mouth', base: 160, per: 40, max: 25, l1Cost: 60, costX: 1.28, l1Time: 2, timeX: 1.4, cap: 2160, opens: 'start' },
  { id: 'deep_shaft', base: 0, per: 3, max: 30, l1Cost: 40, costX: 1.22, l1Time: 5, timeX: 1.3, cap: 2160, opens: 'first_pumpkin' },
  { id: 'overflow_pond', base: 0, per: 20, max: 10, l1Cost: 400, costX: 1.4, l1Time: 60, timeX: 1.4, cap: 2160, opens: 'first_pumpkin' },
  { id: 'pot_corners', base: 0, per: 1, max: 10, l1Cost: 200, costX: 1.45, l1Time: 30, timeX: 1.45, cap: 2160, opens: 'herb_pots' },
  { id: 'compost_heap', base: 0, per: 1, max: 15, l1Cost: 100, costX: 1.35, l1Time: 20, timeX: 1.35, cap: 2160, opens: 'first_pumpkin' },
  { id: 'seed_tray', base: 0, per: 1, max: 10, l1Cost: 2500, costX: 1.25, l1Time: 240, timeX: 1.3, cap: 2160, opens: 'field11' },
  { id: 'boxes', base: 5, per: 1, max: 15, l1Cost: 60, costX: 1.35, l1Time: 10, timeX: 1.4, cap: 2160, opens: 'hive_built' },
  { id: 'wildflower_verge', base: 0, per: 1, max: 10, l1Cost: 300, costX: 1.45, l1Time: 60, timeX: 1.45, cap: 2160, opens: 'hive_built' },
];
// Section 4, explicit levels: [cost_coins, time_min] per level (index 0 = level 1).
export const EXPLICIT_BUILDS: { id: BuildId; opens: Gate; levels: [number, number][] }[] = [
  { id: 'hive', opens: 'first_pumpkin', levels: [[100, 10]] },
  { id: 'frames', opens: 'hive_built', levels: [[1000, 120], [8000, 720], [30000, 2160]] },
  { id: 'slow_spring', opens: 'first_pumpkin', levels: [[300, 60], [3000, 360], [15000, 1440]] },
  { id: 'field', opens: 'start', levels: [[10, 0.08], [30, 0.33], [60, 0.75], [40, 10], [80, 30], [150, 60], [300, 120], [500, 240],
    [800, 480], [1200, 720], [1800, 960], [4000, 1440], [5600, 1656], [7840, 1904], [10976, 2160], [15366, 2160], [21513, 2160]] },
];
/** Field 12-17 are new land, [PLACEHOLDER] in the tree: "sim with and without". */
export const FIELD_BASE_MAX = 11;
// Slow spring rows: [batch every min, base water per hour] for levels 0..3.
export const SLOW_SPRING: [number, number][] = [[15, 20], [30, 24], [60, 30], [120, 40]];
export const COMPOST_REFILL_MIN = 120; // 1 scoop every 120 min
export const COMPOST_MULT = 1.5; // [PLACEHOLDER] in the tree
export const VERGE_JAR_HOURS = 6;

// Section 1 starting state.
export const START = { coins: 0, water: 24, plots: 1, seeds: { radish: 1 } };

// Section 5 research. cost(L) = round(l1 * cost_x^(L-1)); time as builds.
export type ResearchId = 'quick_roots' | 'second_picking' | 'keen_eye' | 'thrift' | 'mulch' | 'busy_wings' | 'rich_comb'
  | 'pollinators' | 'herb_pots' | 'strong_scent' | 'quick_regrow' | 'fair_prices' | 'bargain_seeds';
export type Chapter = 'soil' | 'water' | 'bees' | 'herbs' | 'market';
export interface ResearchKnob { id: ResearchId; chapter: Chapter; pct: number; limit: number; max: number; l1Honey: number; l1Notes: number; costX: number; l1Time: number; timeX: number; cap: number; opens: Gate }
const R = (id: ResearchId, chapter: Chapter, pct: number, limit: number, max: number, l1Honey: number, l1Notes: number, costX: number, l1Time: number, timeX: number, cap: number, opens: Gate): ResearchKnob =>
  ({ id, chapter, pct, limit, max, l1Honey, l1Notes, costX, l1Time, timeX, cap, opens });
export const RESEARCH: ResearchKnob[] = [
  R('quick_roots', 'soil', -3, -45, 15, 5, 5, 1.4, 15, 1.45, 2160, 'almanac'),
  R('second_picking', 'soil', 2, 30, 15, 5, 5, 1.4, 15, 1.45, 2160, 'almanac'),
  R('keen_eye', 'soil', 5, 75, 15, 5, 5, 1.4, 15, 1.45, 2160, 'almanac'),
  R('thrift', 'water', -3, -45, 15, 5, 5, 1.4, 15, 1.45, 2160, 'water_chapter'),
  R('mulch', 'water', 4, 60, 15, 5, 5, 1.4, 15, 1.45, 2160, 'water_chapter'),
  R('busy_wings', 'bees', -4, -60, 15, 10, 0, 1.4, 15, 1.45, 2160, 'almanac'),
  R('rich_comb', 'bees', 5, 75, 15, 10, 0, 1.4, 15, 1.45, 2160, 'almanac'),
  R('pollinators', 'bees', -3, -30, 10, 10, 0, 1.4, 60, 1.45, 2160, 'almanac'),
  R('herb_pots', 'herbs', 0, 0, 1, 300, 300, 1, 480, 1, 480, 'herbs_chapter'),
  R('strong_scent', 'herbs', 5, 50, 10, 20, 20, 1.4, 60, 1.45, 2160, 'herb_pots'),
  R('quick_regrow', 'herbs', -5, -50, 10, 20, 20, 1.4, 60, 1.45, 2160, 'herb_pots'),
  R('fair_prices', 'market', 3, 45, 15, 5, 5, 1.4, 15, 1.45, 2160, 'market_chapter'),
  R('bargain_seeds', 'market', -4, -40, 10, 5, 5, 1.4, 60, 1.45, 2160, 'market_chapter'),
];
// Section 1 chapter gates (almanac level = total research levels finished).
export const CHAPTER_GATES = { water_chapter: 5, market_chapter: 15, herbs_chapter: 25 };
// Section 5b milestones: [chapter, at chapter level, unlocks, target day]
export const MILESTONES = [
  { id: 'bushes_vines', chapter: 'soil' as Chapter, at: 12, opens: 'bush_vine' as Category, target: 3 },
  { id: 'water_plants', chapter: 'water' as Chapter, at: 10, opens: 'water' as Category, target: 6 },
  { id: 'herb_pots', chapter: 'herbs' as Chapter, at: 1, opens: 'herb' as Category, target: 7 },
  { id: 'trees', chapter: 'soil' as Chapter, at: 30, opens: 'tree' as Category, target: 15 },
  { id: 'wide_reach', chapter: 'herbs' as Chapter, at: 11, opens: null, target: 25 },
];
// Section 0 pacing targets (day, seed steps) for comparison in reports.
export const PACING = { day1Steps: 6, week1Steps: 25, week2Steps: 45, month1Steps: 75, seedDoneDays: [55, 65], allDoneDays: [70, 85], week1TimerHours: [4, 12] };
// Section 6 floors.
export const FLOORS = { grow: 0.40, water: 0.55, hive: 0.40, herbRegrow: 0.50, herbMultFloor: 0.25 };

// ---- 2026-12-09 rerun: revised targets from design/progression/target-audit.md (designer + KC's answers).
/** Milestone target days (audit): Bushes 3, Water 5, Herb pots 8, Trees 14, Wide reach ~25. */
export const AUDIT_MILESTONE_DAYS: Record<string, number> = { bushes_vines: 3, water_plants: 5, herb_pots: 8, trees: 14, wide_reach: 25 };
/** Casual (1/day) targets: all milestones ~30, all 37 plants ~60, seed track ~90-100. Spread band vs regular: active 1.3-1.5x, casual ~0.6x. */
export const AUDIT_CASUAL = { milestones: 30, allPlants: 60, seedDone: [90, 100] };
export const AUDIT_SPREAD = { active: [1.3, 1.5], casual: 0.6 };
/** Seed track: regular ~2 months (55-65), active racers >= ~40 days. */
export const AUDIT_SEED = { regular: [55, 65], activeRacerMin: 40 };

// Late currency pulls: design/proposals/2026-12-09-queue-and-currencies.md Part 2 names them only.
// [PLACEHOLDER: every number below is the simulator's, not the designer's] Each is an endless catalog:
// opens on day `opensDay`, item n costs base * growth^n, bought at a visit when the stock covers it
// after the next wanted level. Base ~ half a day of that currency's day-14 income (3/day planner run).
export const SINKS = {
  coins: { name: 'decorations', base: 5000, growth: 1.15, opensDay: 14 },
  honey: { name: 'hive crafts', base: 60, growth: 1.15, opensDay: 14 },
  notes: { name: 'garden journal', base: 60, growth: 1.15, opensDay: 14 },
};
