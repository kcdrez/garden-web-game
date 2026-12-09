// Pre-build economy model of the progression tree (D29). Numbers come from ./data.ts
// (transcribed from design/progression/tech-tree.md). Plain, deterministic, minute-based.
// A player only acts at check-ins (short sessions of 1-minute steps); timers run between them.
// Every modelling shortcut is marked ASSUMPTION and listed in the report.

import {
  CHAPTER_GATES, COMPOST_MULT, COMPOST_REFILL_MIN, EXPLICIT_BUILDS, FIELD_BASE_MAX, FLOORS, FORMULA_BUILDS,
  MILESTONES, PLANTS, RESEARCH, SEED_TRACK, SLOW_SPRING, START, TRICKS, VERGE_JAR_HOURS,
  type BuildId, type Category, type Chapter, type Gate, type HelpType, type Plant, type ResearchId, type SeedRow, type TrickId,
} from './data';

// ---------------------------------------------------------------- config
export type SeedPolicy = 'idle' | 'share' | 'racer';
export type PickPolicy = 'cheapest' | 'roundrobin' | 'milestones';
export interface Policy { name: string; build: PickPolicy; research: PickPolicy; seed: SeedPolicy }
export const POLICIES: Record<string, Policy> = {
  // Buys the cheapest affordable level in each slot; seeds only plots water can't fill well.
  cheapest: { name: 'cheapest', build: 'cheapest', research: 'cheapest', seed: 'idle' },
  // Favourites in turn (one level each, saves up for the next one); a third of plots on seeds.
  planner: { name: 'planner', build: 'roundrobin', research: 'roundrobin', seed: 'share' },
  // Races the seed track: seeds before income, research aims at milestone chapters.
  racer: { name: 'racer', build: 'cheapest', research: 'milestones', seed: 'racer' },
};
export const BUILD_FAVOURITES: BuildId[] = ['field', 'deep_shaft', 'wide_mouth', 'boxes', 'compost_heap', 'slow_spring',
  'frames', 'wildflower_verge', 'overflow_pond', 'pot_corners', 'seed_tray'];
export const RESEARCH_FAVOURITES: ResearchId[] = ['quick_roots', 'keen_eye', 'busy_wings', 'rich_comb', 'thrift', 'mulch',
  'herb_pots', 'fair_prices', 'second_picking', 'pollinators', 'strong_scent', 'quick_regrow', 'bargain_seeds'];

export interface Profile { name: string; perDay: number }
export const PROFILES: Profile[] = [
  { name: 'casual 1/day', perDay: 1 }, { name: 'regular 3/day', perDay: 3 },
  { name: 'regular 5/day', perDay: 5 }, { name: 'active 12/day', perDay: 12 },
];

export interface Config {
  profile: Profile; policy: Policy; days: number; seed: number;
  sessionMin: number; jitterMin: number; field17: boolean;
  seedHeadMult: number; seedHoneyCost: number;
  /** What-if levers (1 = as drafted): level times (before the 36h cap), milestone + chapter-gate thresholds, build coin costs. */
  timeMult: number; milestoneMult: number; buildCostMult: number;
  /** What-if: most seed heads growing at once (Infinity = as drafted). */
  maxHeads: number;
  rush?: { kind: 'build' | 'research'; id: string };
}
export const defaultConfig = (profile: Profile, policy: Policy): Config => ({
  profile, policy, days: 90, seed: 1, sessionMin: 5, jitterMin: 20, field17: true, seedHeadMult: 1, seedHoneyCost: 0,
  timeMult: 1, milestoneMult: 1, buildCostMult: 1, maxHeads: Infinity,
});

// ---------------------------------------------------------------- helpers
const DAY = 1440;
const T0 = 7 * 60; // the game starts at 07:00 on day 0 (ASSUMPTION)
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const plantById = new Map(PLANTS.map((p) => [p.id, p]));
const researchById = new Map(RESEARCH.map((r) => [r.id, r]));
const formulaById = new Map(FORMULA_BUILDS.map((f) => [f.id, f]));
const explicitById = new Map(EXPLICIT_BUILDS.map((e) => [e.id, e]));
const seedRow = new Map(SEED_TRACK.map((s) => [s.plant, s]));

/** Check-in schedule: n visits spread over 07:00-23:00 (8h night away), jittered. Day 0 opens with a 10-min session 1. */
function schedule(cfg: Config): { at: number; session: number }[] {
  const r = rng(cfg.seed * 7919 + cfg.profile.perDay);
  const n = cfg.profile.perDay;
  const out: { at: number; session: number }[] = [{ at: T0, session: 10 }];
  for (let d = 0; d <= cfg.days; d++) {
    for (let i = 0; i < n; i++) {
      const tod = n === 1 ? 19 * 60 : 7 * 60 + (i * 16 * 60) / (n - 1);
      const j = (r() * 2 - 1) * cfg.jitterMin;
      const at = Math.round(d * DAY + Math.min(23 * 60, Math.max(7 * 60, tod + j)));
      if (at > T0 + 15) out.push({ at, session: cfg.sessionMin });
    }
  }
  return out.sort((a, b) => a.at - b.at);
}

// ---------------------------------------------------------------- state types
interface Crop {
  plant: Plant; trick: TrickId | null; readyAt: number; growMin: number;
  coins: number; honey: number; notes: number; hiveMult: number; // yields fixed at planting
  intent: boolean; seedDoneAt: number | null; regrowOnce: boolean; fruit: boolean; climber: boolean;
}
interface Pot { plant: Plant; readyAt: number; seedDoneAt: number | null }
interface Step { kind: 'relative' | 'trick' | 'heirloom'; head: number }

export interface StartRec { t: number; slot: 'build' | 'research'; id: string; level: number; dur: number; coins: number; honey: number; notes: number }
export interface Result {
  cfg: Config; ms: number;
  stepsAt: Record<number, number>; // day -> steps learned
  seedDone: number | null; allPlants: number | null; buildsDone: number | null; researchDone: number | null;
  milestones: Record<string, number | null>; firstReturn: { hive: number | null; almanac: number | null; goToSeed: number | null; firstRelative: number | null };
  starts: StartRec[];
  idle: { build: Record<string, number>[]; research: Record<string, number>[] }; // per day, minutes by reason
  daily: { coins: number; honey: number; notes: number; honeyFlowers: number; honeyVerge: number; earnedCoins: number; earnedNotes: number; flowerPlantings: number; plots: number; water: number; emptyPlotMin: number; plotMin: number }[];
  checkins: { total: number; nothing: number; slotFreeUnaffordable: number }[]; // per day
  builtLevels: Record<string, number>; researchLevels: Record<string, number>;
  totalSteps: number;
}

// ---------------------------------------------------------------- the model
export function run(cfg: Config): Result {
  const started = Date.now();
  const R = rng(cfg.seed);
  const pol = cfg.policy;
  const sched = schedule(cfg);
  const acts: number[] = [];
  const sessionStart = new Set<number>();
  for (const c of sched) { sessionStart.add(c.at); for (let m = 0; m <= c.session; m++) acts.push(c.at + m); }
  acts.sort((a, b) => a - b);
  const nextAct = (t: number) => { let lo = 0, hi = acts.length; while (lo < hi) { const m = (lo + hi) >> 1; if (acts[m] < t) lo = m + 1; else hi = m; } return lo < acts.length ? acts[lo] : t + DAY; };
  const nextVisit = (t: number) => { for (const c of sched) if (c.at > t + 6) return c.at; return t + DAY; };
  const dayOf = (t: number) => Math.floor((t - T0) / DAY);

  // stocks
  let coins = START.coins, honey = 0, notes = 0, water = START.water, pond = 0;
  let freeRadish = START.seeds.radish;
  const bl: Record<string, number> = {}; for (const k of [...FORMULA_BUILDS.map((f) => f.id), ...EXPLICIT_BUILDS.map((e) => e.id)]) bl[k] = 0;
  const rl: Record<string, number> = {}; for (const k of RESEARCH) rl[k.id] = 0;
  let builder: { id: BuildId; doneAt: number; level: number } | null = null;
  let research: { id: ResearchId; doneAt: number; level: number } | null = null;
  let builderFreeReason = 'gate', researchFreeReason = 'gate';
  let rrBuild = 0, rrResearch = 0;
  const plots: { main: Crop | null; climber: Crop | null }[] = [{ main: null, climber: null }];
  const pots: (Pot | null)[] = [];
  const hive: { done: number; honey: number; credited?: boolean }[] = []; let hiveFree: number[] = [];
  let verge = 0, scoops = 0, scoopProg = 0;
  let nextBatchAt = T0 + SLOW_SPRING[0][0];
  const unlocked = new Set(PLANTS.filter((p) => p.from === 'start').map((p) => p.id));
  const steps: Record<string, number> = {}; for (const s of SEED_TRACK) steps[s.plant] = 0;
  const seedingNow = new Set<string>();
  let firstPumpkin = false, firstHoney = false;

  // records
  const res: Result = {
    cfg, ms: 0, stepsAt: {}, seedDone: null, allPlants: null, buildsDone: null, researchDone: null, milestones: {},
    firstReturn: { hive: null, almanac: null, goToSeed: null, firstRelative: null }, starts: [], idle: { build: [], research: [] },
    daily: [], checkins: [], builtLevels: bl, researchLevels: rl, totalSteps: 0,
  };
  for (const m of MILESTONES) res.milestones[m.id] = null;
  const totalSteps = SEED_TRACK.reduce((n, s) => n + (s.relative ? 3 : 2), 0);
  res.totalSteps = totalSteps;
  let learned = 0;
  const dayRec = (d: number) => {
    while (res.daily.length <= d) res.daily.push({ coins: 0, honey: 0, notes: 0, honeyFlowers: 0, honeyVerge: 0, earnedCoins: 0, earnedNotes: 0, flowerPlantings: 0, plots: 0, water: 0, emptyPlotMin: 0, plotMin: 0 });
    while (res.idle.build.length <= d) { res.idle.build.push({}); res.idle.research.push({}); res.checkins.push({ total: 0, nothing: 0, slotFreeUnaffordable: 0 }); }
    return res.daily[d];
  };
  const addIdle = (which: 'build' | 'research', from: number, to: number, reason: string) => {
    if (to <= from) return;
    const d = Math.max(0, dayOf(from)); dayRec(d);
    const b = res.idle[which][d]; b[reason] = (b[reason] ?? 0) + (to - from);
  };

  // ---------------- derived numbers
  const plotCount = () => plots.length;
  const lvlPct = (id: ResearchId) => (rl[id] * researchById.get(id)!.pct) / 100;
  const chapterLevel = (c: Chapter) => RESEARCH.filter((r) => r.chapter === c).reduce((n, r) => n + rl[r.id], 0);
  const almanacLevel = () => RESEARCH.reduce((n, r) => n + rl[r.id], 0);
  const milestoneOpen = (id: string) => { const m = MILESTONES.find((x) => x.id === id)!; return chapterLevel(m.chapter) >= Math.max(1, Math.round(m.at * cfg.milestoneMult)); };
  const categoryOpen = (c: Category | null) => !c || MILESTONES.every((m) => m.opens !== c || milestoneOpen(m.id));
  const well = () => {
    const ss = SLOW_SPRING[bl.slow_spring];
    const rate = ss[1] + 3 * bl.deep_shaft;
    return { cap: 160 + 40 * bl.wide_mouth, pondCap: 20 * bl.overflow_pond, interval: ss[0], rate, batch: Math.round((rate * ss[0]) / 60) };
  };
  const workers = () => bl.frames + 1;
  const boxes = () => 5 + bl.boxes;
  const hivePending = (t: number) => { while (hive.length > 400 && hive[0].done < t - DAY) hive.shift(); return hive.filter((h) => h.done > t); };
  const gateOpen = (g: Gate): boolean => {
    switch (g) {
      case 'start': return true;
      case 'first_pumpkin': return firstPumpkin;
      case 'hive_built': case 'almanac': return bl.hive >= 1;
      case 'herb_pots': return rl.herb_pots >= 1;
      case 'field11': return bl.field >= 11;
      case 'water_chapter': return bl.hive >= 1 && almanacLevel() >= Math.round(CHAPTER_GATES.water_chapter * cfg.milestoneMult);
      case 'market_chapter': return bl.hive >= 1 && almanacLevel() >= Math.round(CHAPTER_GATES.market_chapter * cfg.milestoneMult);
      case 'herbs_chapter': return bl.hive >= 1 && almanacLevel() >= Math.round(CHAPTER_GATES.herbs_chapter * cfg.milestoneMult);
    }
  };
  // herb help (section 6), as a multiplier for a plot the pot reaches
  const herbStrength = (h: HelpType): number => {
    const p = PLANTS.find((x) => x.helps?.[0] === h)!;
    const v = p.helps![1];
    const strong = steps[p.id] >= 1 ? 1.25 : 1; // ASSUMPTION: once Strong herb is learned, the pot uses it
    const amp = (1 + lvlPct('strong_scent')) * strong;
    return v >= 1 ? 1 + (v - 1) * amp : Math.max(FLOORS.herbMultFloor, 1 - (1 - v) * amp);
  };
  const herbCoverage = (h: HelpType, t: number): number => {
    const reach = milestoneOpen('wide_reach') ? 10 : 4; // ASSUMPTION: a corner pot touches 4 plots; wide reach ~10
    const n = pots.filter((p) => p && p.plant.helps?.[0] === h && p.readyAt <= t).length;
    return Math.min(1, (reach * n) / plotCount());
  };

  // ---------------- buildings & research levels
  type BuildLevel = { id: BuildId; level: number; cost: number; time: number };
  const nextBuild = (id: BuildId): BuildLevel | null => {
    const f = formulaById.get(id);
    const L = bl[id] + 1;
    if (f) {
      if (L > f.max || !gateOpen(f.opens)) return null;
      return { id, level: L, cost: Math.round(f.l1Cost * f.costX ** (L - 1) * cfg.buildCostMult), time: Math.min(f.l1Time * cfg.timeMult * f.timeX ** (L - 1), f.cap) };
    }
    const e = explicitById.get(id)!;
    const max = id === 'field' && !cfg.field17 ? FIELD_BASE_MAX : e.levels.length;
    if (L > max || !gateOpen(e.opens)) return null;
    return { id, level: L, cost: Math.round(e.levels[L - 1][0] * cfg.buildCostMult), time: Math.min(e.levels[L - 1][1] * cfg.timeMult, 2160) };
  };
  const allBuildIds = Object.keys(bl) as BuildId[];
  const buildMaxed = () => allBuildIds.every((id) => {
    const f = FORMULA_BUILDS.find((x) => x.id === id);
    if (f) return bl[id] >= f.max;
    const e = EXPLICIT_BUILDS.find((x) => x.id === id)!;
    return bl[id] >= (id === 'field' && !cfg.field17 ? FIELD_BASE_MAX : e.levels.length);
  });
  type ResLevel = { id: ResearchId; level: number; honey: number; notes: number; time: number };
  const nextResearch = (id: ResearchId): ResLevel | null => {
    const k = researchById.get(id)!;
    const L = rl[id] + 1;
    if (L > k.max || !gateOpen(k.opens)) return null;
    const m = k.costX ** (L - 1);
    return { id, level: L, honey: Math.round(k.l1Honey * m), notes: Math.round(k.l1Notes * m), time: Math.min(k.l1Time * cfg.timeMult * k.timeX ** (L - 1), k.cap) };
  };
  const researchMaxed = () => RESEARCH.every((k) => rl[k.id] >= k.max);

  const desiredBuild = (): BuildLevel | null => {
    const hiveL = nextBuild('hive');
    if (hiveL) return hiveL; // every policy builds the hive first (it gates the Almanac and seeding)
    const avail = allBuildIds.map(nextBuild).filter((x): x is BuildLevel => !!x);
    if (!avail.length) return null;
    const cheapest = avail.reduce((a, b) => (b.cost < a.cost ? b : a));
    if (cfg.rush?.kind === 'build') {
      const r = avail.find((x) => x.id === cfg.rush!.id);
      if (r && r.cost <= 3 * cheapest.cost) return r;
    }
    if (pol.build === 'roundrobin') {
      for (let i = 0; i < BUILD_FAVOURITES.length; i++) {
        const id = BUILD_FAVOURITES[(rrBuild + i) % BUILD_FAVOURITES.length];
        const x = avail.find((a) => a.id === id);
        if (x) return x;
      }
    }
    return cheapest;
  };
  const resCost = (x: ResLevel) => x.honey + x.notes;
  const desiredResearch = (): ResLevel | null => {
    const avail = RESEARCH.map((k) => nextResearch(k.id)).filter((x): x is ResLevel => !!x);
    if (!avail.length) return null;
    const cheapest = avail.reduce((a, b) => (resCost(b) < resCost(a) ? b : a));
    if (cfg.rush?.kind === 'research') {
      const r = avail.find((x) => x.id === cfg.rush!.id);
      if (r && resCost(r) <= 3 * resCost(cheapest)) return r;
    }
    if (pol.research === 'roundrobin') {
      for (let i = 0; i < RESEARCH_FAVOURITES.length; i++) {
        const id = RESEARCH_FAVOURITES[(rrResearch + i) % RESEARCH_FAVOURITES.length];
        const x = avail.find((a) => a.id === id);
        if (x) return x;
      }
    }
    if (pol.research === 'milestones') {
      // aim at the next gate: herb pots, then soil (bushes, trees), water plants, herbs chapter (almanac 25)
      const hp = avail.find((a) => a.id === 'herb_pots'); if (hp) return hp;
      const want = (c: Chapter) => avail.filter((a) => RESEARCH.find((k) => k.id === a.id)!.chapter === c);
      const pools: ResLevel[][] = [];
      if (!milestoneOpen('trees')) pools.push(want('soil'));
      if (!milestoneOpen('water_plants')) pools.push(want('water'));
      const pool = pools.flat();
      if (pool.length) return pool.reduce((a, b) => (resCost(b) < resCost(a) ? b : a));
    }
    return cheapest;
  };

  // ---------------- needs (what the player is saving for: the next two levels' worth)
  const needs = (t: number, extra = { coins: 0, honey: 0, notes: 0 }) => {
    const b = desiredBuild(); const r = desiredResearch();
    const tc = b ? 2 * b.cost : 0, th = r ? 2 * r.honey : 0, tn = r ? 2 * r.notes : 0;
    const pend = hivePending(t).reduce((n, h) => n + h.honey, 0);
    return {
      coins: tc ? Math.max(0, tc - coins - extra.coins) / tc : 0,
      honey: th && bl.hive ? Math.max(0, th - honey - pend - extra.honey) / th : 0,
      notes: tn ? Math.max(0, tn - notes - extra.notes) / tn : 0,
    };
  };

  // ---------------- seed track
  const nextStep = (id: string): Step | null => {
    const s: SeedRow | undefined = seedRow.get(id); if (!s) return null;
    const order: Step[] = [];
    if (s.relative) order.push({ kind: 'relative', head: s.relHead! });
    order.push({ kind: 'trick', head: s.trickHead }, { kind: 'heirloom', head: s.heirHead });
    const st = order[steps[id]];
    if (!st) return null;
    if (st.kind === 'relative' && !categoryOpen(s.needs)) return null; // locked on the packet
    return { ...st, head: st.head * cfg.seedHeadMult };
  };
  const goToSeedOpen = () => firstHoney;
  const canSeed = (id: string) => goToSeedOpen() && !seedingNow.has(id) && seedingNow.size < cfg.maxHeads && !!nextStep(id) && honey >= cfg.seedHoneyCost;
  const trickOf = (id: string): TrickId | null => { const s = seedRow.get(id); if (!s) return null; const trickIdx = s.relative ? 1 : 0; return steps[id] > trickIdx ? s.trick : null; };
  const heirloom = (id: string) => { const s = seedRow.get(id)!; return steps[id] >= (s.relative ? 3 : 2); };
  const learn = (id: string, t: number) => {
    const s = seedRow.get(id)!;
    const wasRel = s.relative && steps[id] === 0;
    steps[id]++; learned++; seedingNow.delete(id);
    if (wasRel) { unlocked.add(s.relative!); if (res.firstReturn.firstRelative === null) res.firstReturn.firstRelative = t; }
    if (learned === totalSteps && res.seedDone === null) res.seedDone = t;
    if (unlocked.size === PLANTS.length && res.allPlants === null) res.allPlants = t;
  };

  // ---------------- planting options
  const seedPrice = (p: Plant) => (heirloom(p.id) ? 0 : Math.max(1, Math.round(p.seed * (1 + lvlPct('bargain_seeds')))));
  interface Opt { plant: Plant; trick: TrickId | null; grow: number; water: number; seedCost: number; coins: number; honey: number; notes: number; climber: boolean }
  const options = (p: Plant): Opt[] => {
    const tk = trickOf(p.id);
    const list: (TrickId | null)[] = [null];
    if (tk && tk !== 'strong') list.push(tk);
    const base = p.kind === 'fruit' ? p.regrow_s! : p.grow_s;
    const qr = Math.max(FLOORS.grow, 1 + lvlPct('quick_roots'));
    const long = Math.max(p.grow_s, p.regrow_s ?? 0) >= 7200;
    return list.map((trick) => {
      const tr = trick ? TRICKS[trick] : { grow: 1, water: 1, coins: 1, honey: 1, notes: 1 };
      const mul = (k: 'coins' | 'honey' | 'notes', extra: number) => tr[k] * (1 + extra + (long ? lvlPct('mulch') : 0));
      const o: Opt = {
        plant: p, trick, grow: (base / 60) * tr.grow * qr,
        water: Math.max(1, Math.round(p.water * tr.water * Math.max(FLOORS.water, 1 + lvlPct('thrift')))),
        // self-sowing: the replant is free, so on average the seed costs much less (ASSUMPTION: ~1/3)
        seedCost: trick === 'self_sow' ? seedPrice(p) / 3 : seedPrice(p),
        coins: p.sell * mul('coins', lvlPct('fair_prices')), honey: (p.honey ?? 0) * mul('honey', lvlPct('rich_comb')),
        notes: p.notes * mul('notes', lvlPct('keen_eye')), climber: trick === 'climber',
      };
      // regrow once (handled on the plot); for scoring: +50% yield over +50% time, no extra seed or water
      return o;
    });
  };

  const completeBuild = (id: BuildId, level: number, at: number) => {
    bl[id] = level;
    if (id === 'field') plots.push({ main: null, climber: null });
    if (id === 'pot_corners') pots.push(null);
    if (id === 'slow_spring') nextBatchAt = at + well().interval;
  };

  // ---------------- time advance
  const credit = (d: number, k: 'honeyFlowers' | 'honeyVerge', v: number) => { dayRec(Math.max(0, d))[k] += v; };
  const advance = (to: number, from: number) => {
    // slots idle for the whole interval keep the reason set at the last check-in
    if (!builder) addIdle('build', from, to, builderFreeReason);
    if (!research) addIdle('research', from, to, researchFreeReason);
    let t = from;
    while (true) {
      const ev = Math.min(nextBatchAt, builder?.doneAt ?? Infinity, research?.doneAt ?? Infinity);
      const segEnd = Math.min(ev, to);
      const dt = segEnd - t;
      if (bl.wildflower_verge) { const cap = VERGE_JAR_HOURS * bl.wildflower_verge; verge = Math.min(cap, verge + (bl.wildflower_verge * dt) / 60); }
      if (bl.compost_heap && scoops < bl.compost_heap) { scoopProg += dt / COMPOST_REFILL_MIN; while (scoopProg >= 1 && scoops < bl.compost_heap) { scoops++; scoopProg--; } } else scoopProg = 0;
      t = segEnd;
      if (ev > to) break;
      if (nextBatchAt === ev) {
        const w = well();
        water += w.batch;
        if (water > w.cap) { pond = Math.min(w.pondCap, pond + water - w.cap); water = w.cap; }
        nextBatchAt += w.interval;
      }
      if (builder && builder.doneAt === ev) {
        completeBuild(builder.id, builder.level, ev);
        builder = null; builderFreeReason = 'visit';
        addIdle('build', ev, to, 'visit');
      }
      if (research && research.doneAt === ev) {
        rl[research.id] = research.level;
        for (const m of MILESTONES) if (res.milestones[m.id] === null && milestoneOpen(m.id)) res.milestones[m.id] = ev;
        research = null; researchFreeReason = 'visit';
        addIdle('research', ev, to, 'visit');
      }
    }
    // hive honey
    for (const h of hive) if (!h.credited && h.done <= to) { h.credited = true; honey += h.honey; credit(dayOf(h.done), 'honeyFlowers', h.honey); if (!firstHoney) { firstHoney = true; res.firstReturn.goToSeed = h.done; } }
    // seeding finishing between visits
    for (const pl of plots) for (const slot of ['main', 'climber'] as const) {
      const c = pl[slot];
      if (c && c.seedDoneAt !== null && c.seedDoneAt <= to) {
        learn(c.plant.id, c.seedDoneAt);
        if (c.fruit) { c.readyAt = c.seedDoneAt + (c.plant.regrow_s! / 60); c.seedDoneAt = null; c.intent = false; }
        else pl[slot] = null;
      }
    }
    for (const p of pots) if (p && p.seedDoneAt !== null && p.seedDoneAt <= to) { learn(p.plant.id, p.seedDoneAt); p.seedDoneAt = null; }
  };

  // ---------------- giving flowers to the hive
  const giveFlower = (t: number, h: number, dur: number): boolean => {
    if (hivePending(t).length >= boxes()) return false;
    while (hiveFree.length < workers()) hiveFree.push(t);
    hiveFree.sort((a, b) => a - b);
    const start = Math.max(t, hiveFree[0]);
    const done = start + dur;
    hiveFree[0] = done;
    hive.push({ done, honey: h });
    return true;
  };
  const hiveTime = (c: Crop) => (c.plant.hive_s! / 60) * Math.max(FLOORS.hive, 1 + lvlPct('busy_wings')) * c.hiveMult;

  // ---------------- one action step
  let harvestedThisVisit = 0, startedThisVisit = 0, plantedThisVisit = 0;
  const harvest = (c: Crop, t: number, slot: { main: Crop | null; climber: Crop | null }, key: 'main' | 'climber') => {
    harvestedThisVisit++;
    const dbl = R() < lvlPct('second_picking') ? 2 : 1;
    const y = { coins: c.coins * dbl, honey: c.honey * dbl, notes: c.notes * dbl };
    if (c.plant.id === 'pumpkin') firstPumpkin = true;
    // route by need (ties -> coins)
    const n = needs(t);
    const opts: [string, number][] = [];
    if (y.coins > 0) opts.push(['coins', n.coins + 0.001]);
    if (y.notes > 0) opts.push(['notes', n.notes]);
    if (c.plant.kind === 'flower' && y.honey > 0 && bl.hive && hivePending(t).length < boxes()) opts.push(['honey', n.honey + (y.coins === 0 ? 1 : 0)]);
    opts.sort((a, b) => b[1] - a[1]);
    const route = opts[0]?.[0] ?? 'coins';
    const d = dayRec(Math.max(0, dayOf(t)));
    if (route === 'honey') giveFlower(t, y.honey, hiveTime(c) * 1);
    else if (route === 'notes') { notes += y.notes; d.earnedNotes += y.notes; }
    else { coins += y.coins; d.earnedCoins += y.coins; }
    // what happens to the plot
    if (c.fruit) { c.readyAt = t + c.growMin; return; }
    if (c.regrowOnce) { c.regrowOnce = false; c.coins /= 2; c.honey /= 2; c.notes /= 2; c.readyAt = t + c.growMin / 2; return; }
    if (c.trick === 'self_sow' && water >= 1) {
      const o = options(c.plant).find((x) => x.trick === 'self_sow');
      if (o && water + pond >= o.water) { spendWater(o.water); slot[key] = makeCrop(o, t, false, 1, 1); return; }
    }
    slot[key] = null;
  };
  const spendWater = (w: number) => { const a = Math.min(water, w); water -= a; pond -= w - a; };
  const makeCrop = (o: Opt, t: number, intent: boolean, growMult: number, yieldMult: number, hiveMult = 1): Crop => ({
    plant: o.plant, trick: o.trick, readyAt: t + (o.plant.kind === 'fruit' ? (o.plant.grow_s / 60) * Math.max(FLOORS.grow, 1 + lvlPct('quick_roots')) : o.grow * growMult),
    growMin: o.grow * growMult, coins: o.coins * yieldMult, honey: o.honey * yieldMult, notes: o.notes * yieldMult, hiveMult,
    intent, seedDoneAt: null, regrowOnce: o.trick === 'cut_again', fruit: o.plant.kind === 'fruit', climber: o.climber,
  });
  /** Plant o: pay, roll herb coverage, maybe compost. */
  const plantIt = (o: Opt, t: number, intent: boolean, useScoop: boolean): Crop => {
    if (o.plant.id === 'radish' && freeRadish > 0) freeRadish--; else coins -= o.seedCost;
    let w = o.water;
    if (R() < herbCoverage('water', t)) w = Math.max(1, Math.round(w * herbStrength('water')));
    spendWater(w);
    let gm = 1, ym = 1, hm = 1;
    if (R() < herbCoverage('faster', t)) gm /= herbStrength('faster');
    if (o.plant.kind === 'veggie' && rl.pollinators) {
      const fl = plots.filter((p) => p.main?.plant.kind === 'flower').length, vg = Math.max(1, plots.filter((p) => p.main?.plant.kind === 'veggie').length);
      if (R() < Math.min(1, (3 * fl) / vg)) { // ASSUMPTION: each flower plot borders up to 3 veggie plots
        const qr = -lvlPct('quick_roots'), po = -lvlPct('pollinators');
        gm *= Math.max(FLOORS.grow, 1 - qr - po) / Math.max(FLOORS.grow, 1 - qr);
      }
    }
    const c = makeCrop(o, t, intent, gm, ym, hm);
    if (R() < herbCoverage('honey', t)) c.honey *= herbStrength('honey');
    if (R() < herbCoverage('notes', t)) c.notes *= herbStrength('notes');
    if (R() < herbCoverage('hive', t)) c.hiveMult = herbStrength('hive');
    if (useScoop && scoops > 0) { scoops--; c.coins *= COMPOST_MULT; c.honey *= COMPOST_MULT; c.notes *= COMPOST_MULT; }
    plantedThisVisit++;
    return c;
  };

  const act = (t: number) => {
    const d = dayRec(Math.max(0, dayOf(t)));
    if (verge > 0) { honey += verge; credit(dayOf(t), 'honeyVerge', verge); verge = 0; }
    // herb pots: go to seed when a step is open (costs nothing but the help pauses? ASSUMPTION: help continues)
    for (const p of pots) if (p && p.seedDoneAt === null && p.readyAt <= t && canSeed(p.plant.id)) {
      seedingNow.add(p.plant.id); honey -= cfg.seedHoneyCost; p.seedDoneAt = t + nextStep(p.plant.id)!.head;
    }
    // harvest or go to seed
    for (const pl of plots) for (const key of ['main', 'climber'] as const) {
      const c = pl[key];
      if (!c || c.seedDoneAt !== null || c.readyAt > t) continue;
      const wantSeed = canSeed(c.plant.id) && (c.intent || c.fruit); // fruits seed in place (costs only picks)
      if (wantSeed) { seedingNow.add(c.plant.id); honey -= cfg.seedHoneyCost; c.seedDoneAt = t + nextStep(c.plant.id)!.head; c.intent = true; continue; }
      harvest(c, t, pl, key);
    }
    plantAll(t);
    // builder
    if (!builder) {
      const b = desiredBuild();
      const pumpkinReserve = !firstPumpkin && !plots.some((p) => p.main?.plant.id === 'pumpkin') ? 24 : 0; // D8 path: the pumpkin comes first
      if (b && coins - Math.max(pumpkinReserve, replantReserve()) >= b.cost) {
        coins -= b.cost; builder = { id: b.id, level: b.level, doneAt: t + b.time };
        res.starts.push({ t, slot: 'build', id: b.id, level: b.level, dur: b.time, coins: b.cost, honey: 0, notes: 0 });
        if (b.id === 'hive') res.firstReturn.hive = t + b.time;
        if (pol.build === 'roundrobin' && b.id !== 'hive') rrBuild = (BUILD_FAVOURITES.indexOf(b.id) + 1) % BUILD_FAVOURITES.length;
        startedThisVisit++;
        if (b.time < 1) { completeBuild(b.id, b.level, t); builder = null; } // near-instant early plots
      } else builderFreeReason = b ? 'coins' : buildMaxed() ? 'done' : 'gate';
    }
    if (!research) {
      const r = desiredResearch();
      if (r && honey >= r.honey && notes >= r.notes) {
        honey -= r.honey; notes -= r.notes; research = { id: r.id, level: r.level, doneAt: t + r.time };
        res.starts.push({ t, slot: 'research', id: r.id, level: r.level, dur: r.time, coins: 0, honey: r.honey, notes: r.notes });
        if (res.firstReturn.almanac === null) res.firstReturn.almanac = t;
        if (pol.research === 'roundrobin') rrResearch = (RESEARCH_FAVOURITES.indexOf(r.id) + 1) % RESEARCH_FAVOURITES.length;
        startedThisVisit++;
      } else researchFreeReason = !r ? (researchMaxed() ? 'done' : 'gate') : honey < r.honey && notes < r.notes ? 'both' : honey < r.honey ? 'honey' : 'notes';
    }
    if (res.buildsDone === null && buildMaxed() && !builder) res.buildsDone = t;
    if (res.researchDone === null && researchMaxed() && !research) res.researchDone = t;
    d.coins = coins; d.honey = honey; d.notes = notes; d.plots = plotCount(); d.water = water + pond;
  };

  /** ASSUMPTION: players keep a few coins to replant every plot with something cheap (no dead ends). */
  const replantReserve = () => 5 * plotCount();
  const seedSlotsInUse = () => plots.reduce((n, p) => n + (p.main && (p.main.intent || p.main.seedDoneAt !== null) ? 1 : 0), 0);
  const seedBudgetLeft = () => {
    if (pol.seed === 'racer') return Math.max(0, Math.min(plotCount() - 1, Math.ceil((2 * plotCount()) / 3)) - seedSlotsInUse());
    if (pol.seed === 'share') return Math.max(0, Math.ceil(plotCount() / 3) - seedSlotsInUse());
    return 0; // 'idle' seeds only plots left over after income planting
  };

  /** Hours until a crop planted now would be harvested (first act after it's ready). */
  const cycleH = (t: number, grow: number) => (nextAct(t + grow) - t) / 60;

  const plantAll = (t: number) => {
    const free = () => plots.filter((p) => !p.main);
    const H = Math.max(1, (nextVisit(t) - t) / 60);
    const w = well();
    const wpph = (w.rate * H + water + pond) / (plotCount() * H);
    const available = (o: Opt) => (o.plant.id === 'radish' && freeRadish > 0 ? true : coins >= o.seedCost) && water + pond >= o.water;

    // 0) onboarding: the D8 path makes the player grow a pumpkin
    if (!firstPumpkin && !plots.some((p) => p.main?.plant.id === 'pumpkin')) {
      const f = free()[0]; const o = options(plantById.get('pumpkin')!)[0];
      if (f && available(o)) f.main = plantIt(o, t, false, false);
    }
    // herb pots
    for (let i = 0; i < pots.length; i++) if (!pots[i]) {
      const herbs = PLANTS.filter((p) => p.kind === 'herb' && unlocked.has(p.id));
      if (!herbs.length) break;
      const order = ['basil', 'thyme', 'mint', 'chives', 'dill'];
      herbs.sort((a, b) => pots.filter((p) => p?.plant.id === a.id).length - pots.filter((p) => p?.plant.id === b.id).length || order.indexOf(a.id) - order.indexOf(b.id));
      // prefer a herb whose seed step is open (seed track), else the least-placed one
      const h = herbs.find((p) => canSeed(p.id) && !pots.some((q) => q?.plant.id === p.id)) ?? herbs[0];
      const sp = seedPrice(h);
      if (coins >= sp && water + pond >= h.water) { coins -= sp; spendWater(h.water); pots[i] = { plant: h, readyAt: t + (h.grow_s / 60) * Math.max(FLOORS.grow, 1 + lvlPct('quick_roots')), seedDoneAt: null }; }
    }

    const seedCandidates = () => {
      const intents = new Set(plots.flatMap((p) => [p.main, p.climber]).filter((c) => c && (c.intent || c.seedDoneAt !== null)).map((c) => c!.plant.id));
      return [...unlocked].map((id) => plantById.get(id)!).filter((p) => p.kind !== 'herb' && canSeed(p.id) && !intents.has(p.id)
        && !(p.kind === 'fruit' && plots.some((q) => q.main?.plant.id === p.id))) // an existing fruit plant seeds in place
        .map((p) => ({ p, step: nextStep(p.id)!, o: options(p).reduce((a, b) => (b.grow < a.grow ? b : a)) }))
        .sort((a, b) => (a.step.kind === 'relative' ? 0 : 1) - (b.step.kind === 'relative' ? 0 : 1) || (a.o.grow + a.step.head) - (b.o.grow + b.step.head));
    };
    const plantSeeds = (max: number) => {
      let n = 0;
      for (const c of seedCandidates()) {
        if (n >= max) break;
        const f = free()[0]; if (!f) break;
        if (!available(c.o) || coins - c.o.seedCost < replantReserve()) continue;
        f.main = plantIt(c.o, t, true, false); n++;
      }
    };

    if (pol.seed !== 'idle') plantSeeds(seedBudgetLeft());

    // income plantings, by the currency most needed right now
    const committed = { coins: 0, honey: 0, notes: 0 };
    let flowersForHive = plots.filter((p) => p.main && !p.main.intent && p.main.plant.kind === 'flower').length;
    const hiveRoom = () => boxes() - hivePending(t).length;
    const fruitCap = Math.floor(plotCount() / 2); // ASSUMPTION: players keep at least half their plots for crops
    const unlockedPlants = [...unlocked].map((id) => plantById.get(id)!).filter((p) => p.kind !== 'herb');
    let bestUnconstrained = 0;
    for (const f of free()) {
      const n = needs(t, committed);
      let mode: 'coins' | 'honey' | 'notes' = 'coins';
      if (n.notes > n.coins && n.notes >= n.honey) mode = 'notes';
      if (n.honey > n.coins && n.honey > n.notes && bl.hive && flowersForHive < hiveRoom()) mode = 'honey';
      const fruits = plots.filter((p) => p.main?.fruit).length;
      let best: { o: Opt; s: number } | null = null;
      for (const p of unlockedPlants) {
        if (p.kind === 'fruit' && fruits >= fruitCap) continue;
        if (mode === 'honey' && p.kind !== 'flower') continue;
        for (const o of options(p)) {
          if (o.climber) continue;
          const ca = o.trick === 'cut_again' ? 1.5 : 1; // regrow once: +50% yield for +50% time, no extra seed/water
          const val = ca * (mode === 'coins' ? o.coins * (1 + lvlPct('second_picking')) - o.seedCost / ca : mode === 'honey' ? o.honey : o.notes);
          if (val <= 0) continue;
          const effWater = p.kind === 'fruit' ? 0 : o.water;
          const s = val / Math.max(cycleH(t, o.grow * ca), effWater / Math.max(0.01, wpph), 1 / 60);
          if (s > bestUnconstrained && mode === 'coins' && (coins >= o.seedCost || (p.id === 'radish' && freeRadish > 0))) bestUnconstrained = s;
          if (!available(o)) continue;
          if (!best || s > best.s) best = { o, s };
        }
      }
      if (!best) continue;
      if (pol.seed === 'idle' && mode === 'coins' && goToSeedOpen() && best.s < 0.5 * bestUnconstrained) continue; // leave it for seeds
      const useScoop = best.o.grow >= 60 || scoops >= 3;
      f.main = plantIt(best.o, t, false, useScoop);
      if (mode === 'honey') { flowersForHive++; dayRec(Math.max(0, dayOf(t))).flowerPlantings++; }
      committed[mode] += mode === 'coins' ? best.o.coins : mode === 'honey' ? best.o.honey : best.o.notes;
    }
    if (pol.seed === 'idle') plantSeeds(plotCount());
    // climbers share plots already growing a non-climber
    for (const p of plots) if (p.main && !p.main.climber && !p.main.fruit && !p.climber) {
      const cl = unlockedPlants.flatMap((x) => options(x)).filter((o) => o.climber && available(o));
      if (!cl.length) break;
      const o = cl.reduce((a, b) => ((b.coins - b.seedCost) / b.water > (a.coins - a.seedCost) / a.water ? b : a));
      if (o.water / Math.max(0.01, wpph) > 24) break; // not worth the water
      p.climber = plantIt(o, t, false, false);
    }
  };

  // ---------------- main loop
  let last = acts[0];
  let visitStart = -1;
  const endT = T0 + cfg.days * DAY;
  for (const a of acts) {
    if (a > endT) break;
    { const dr = dayRec(Math.max(0, dayOf(last))); dr.emptyPlotMin += plots.filter((p) => !p.main).length * (a - last); dr.plotMin += plots.length * (a - last); }
    advance(a, last); last = a;
    if (sessionStart.has(a)) {
      if (visitStart >= 0) { // close the previous visit
        const c = res.checkins[Math.max(0, dayOf(visitStart))];
        c.total++; if (!harvestedThisVisit && !startedThisVisit && !plantedThisVisit) c.nothing++;
      }
      harvestedThisVisit = 0; startedThisVisit = 0; plantedThisVisit = 0; visitStart = a;
      dayRec(Math.max(0, dayOf(a)));
    }
    const wasBuilderFree = !builder, wasResFree = !research;
    act(a);
    if (sessionStart.has(a) && ((wasBuilderFree && builderFreeReason === 'coins') || (wasResFree && ['honey', 'notes', 'both'].includes(researchFreeReason)))) {
      res.checkins[Math.max(0, dayOf(a))].slotFreeUnaffordable++;
    }
    const day = dayOf(a);
    if (!(day in res.stepsAt)) res.stepsAt[day] = learned;
    res.stepsAt[day] = learned;
  }
  res.ms = Date.now() - started;
  return res;
}

export const days = (t: number | null) => (t === null ? null : (t - T0) / DAY);
export const T_START = T0;
