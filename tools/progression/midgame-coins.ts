// Mid-game coins (#38, D53): do coins stay a choice past two weeks? Options A / B / C × scale k, plus the seed-share control.
// Source: design/proposals/2026-12-09-midgame-coins.md ("For the simulator", runs 1–8). Report: design/sim/2026-12-09-midgame-coins.md
// Run: npx tsx tools/progression/midgame-coins.ts            (~4 min; MC_DAYS=45 by default, MC_SEEDS=12)
//      MC_SET=price …  (D80 follow-up: study and tree price sweep around R k2, study-price shapes; ~12 min; MC_PART=1|2|3 for one part)
//      MC_SET=extra …  (C on the last three levels, alone and with B; ~2.5 min) · MC_SET=time …  (probe: longer mid-game builds; ~1.5 min)
//      MC_SET=r …  (candidate R, runs R1–R4, ~3 min) · MC_SET=r MC_RK2=1 …  (R1 / R3 with trees and study at k2, ~30 s)
//
// The BUILT game through src/game/ (crops, water, builds, hive, research, harvest routing, one pumpkin friend with the
// 2 💧 drink: letItStay / fillPetal / collectGift at design pace; S1 fruit drinks via giveDrink), days 0–45, casual / regular / active, 12 seeds.
// Modelled in this tool (not built yet): D52's pots (free first pot with 🌿 Herbs 1; 150 → 1,200, 5/15/30 min builder
// jobs, as tools/progression/pots.ts), and option C's coin cost on Almanac levels. Prices are set per variant by
// mutating the imported content tables in this process only (src/ is untouched). Deterministic (seeded).
// Buy policies (how the bot spends coins after planting): cheapest / well / plants; each saves for the first open
// buy it can't take yet (see `buy`). Assumptions M1.. are listed in the report.

import { BOXES_LEVELS, HIVE, HOUR, PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, WELL_LEVELS, BPLUS_PACE, type PlantId, type ResearchId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest, notesValue } from '../../src/game/harvest';
import { researchStatus, startResearch, almanacOpen, hasResearched } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot, nextPlotHeld } from '../../src/game/plotUnlocks';
import { tutorialDone } from '../../src/game/tutorial';
import { isBuilding } from '../../src/game/buildSlot';
import { seedUnlocked } from '../../src/game/seeds';
import { isStuck } from '../../src/game/stuck';
import { plantHerb } from '../../src/game/pots';
import { CORNERS, cornerTiles } from '../../src/game/corners';
import { letItStay, friendsUnlocked, collectGift } from '../../src/game/friends';
import { fillPetal } from '../../src/game/petals';
import { giftStatus } from '../../src/game/gifts';
import { giveDrink } from '../../src/game/fruitDrink';
import { startBoxes, boxesDoneAt, boxesOpen } from '../../src/game/boxes';

const MIN = 60_000, D = 24 * HOUR;
const DAYS = Number(process.env.MC_DAYS ?? 45), NSEEDS = Number(process.env.MC_SEEDS ?? 12);
/** M10: what a 💧 earns in a crop after its seed (potato 10.0, corn 9.5, melon 9.0 🪙 per 💧), to price a fruit's drink. */
const WATER_COINS = 9.5;
const EARLY = 1000, THINK = 2_000, IDLE = Number(process.env.MC_IDLE_MS ?? 60_000), CAP = 30 * MIN; // MC_IDLE_MS: #56 sensitivity
const PACE = { ...BPLUS_PACE, friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 }; // design time (M8)
const CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'fruit' && PLANTS[id].kind !== 'herb');
const TREES: PlantId[] = ['blueberry', 'grapes', 'cherry', 'apple', 'lemon']; // M4: the strawberry is the strawberry sim's

// ---------------------------------------------------------------- prices
export interface Prices { plots: number[]; well: number[]; pots: number[]; fruit: Partial<Record<PlantId, number>>; study: Partial<Record<ResearchId, number>>; seedShare: number | null; /** probe: build times × this on plots 10–12 and Well 8–12 */ timeScale?: number;
  /** candidate R: build hours for plots 10–12 and Well 8–12, and Well 8–12 capacities */ plotH?: number[]; wellH?: number[]; wellCap?: number[];
  /** MC_SET=price: rising study prices; the n-th coin-priced study bought costs studyRamp[n] (any level in `study`) */ studyRamp?: number[];
  /** #56 plot ladder: build time of every plot (2–12), in ms */ plotMs?: number[];
  /** well-options.ts: the whole Well table (start row first; may have fewer rows than today's). Replaces `well` and the time/cap knobs. */
  wellTable?: { capacity: number; cost: number; buildMs: number }[];
  /** well-options.ts: the bot also buys 📦 Boxes (built, D131) as one more builder job, cheapest-first like the rest. */
  boxes?: boolean;
  /** well-options.ts: research levels the bot studies before any other open level, in this order (default: cheapest first). */
  studyFirst?: ResearchId[];
  /** spread-c-levers.ts: 🍯 / 📖 cost of research levels (sim-only overrides; content.ts untouched). Coins go in `study`. */
  research?: Partial<Record<ResearchId, { honey?: number; notes?: number }>>;
  /** spread-c-levers.ts, "kinds first": the study goal is the first open level in this list (a new kind of play);
   *  while it can't be started, spare 🍯 (beyond what that level needs) goes to the cheapest bee level. */
  kindsFirst?: ResearchId[] }
export const BASE: Prices = {
  plots: PLOT_UNLOCKS.map((p) => p.cost),
  well: WELL_LEVELS.map((w) => w.cost),
  pots: [150, 300, 500, 800, 1200], // D52: price of pot n+1 when you own n (the free pot is pot 1); the last repeats (cap)
  fruit: Object.fromEntries(TREES.map((f) => [f, PLANTS[f].seedPrice])),
  study: {},
  seedShare: null,
};
const WELL0 = WELL_LEVELS.map((w) => ({ ...w }));
const PLOT_MS0 = PLOT_UNLOCKS.map((p) => p.buildMs), WELL_MS0 = WELL_LEVELS.map((w) => w.buildMs), CAP0 = WELL_LEVELS.map((w) => w.capacity);
const RESEARCH0 = Object.fromEntries(Object.values(RESEARCH).map((r) => [r.id, { cost: r.cost, notes: r.notes }])) as Record<ResearchId, { cost: number; notes: number }>;
const SEED0 = Object.fromEntries(PLANT_IDS.map((id) => [id, PLANTS[id].seedPrice])) as Record<PlantId, number>;
const POT_MS = [5 * MIN, 15 * MIN, 30 * MIN]; // D52; 30 min for every later pot
const clone = (p: Prices): Prices => ({ ...p, plots: [...p.plots], well: [...p.well], pots: [...p.pots], fruit: { ...p.fruit }, study: { ...p.study } });
/** M1: k scales the option's raised price; never below today's price; rounded to 10. */
const sc = (k: number, raised: number, now: number) => Math.max(now, Math.round((k * raised) / 10) * 10);

export function optA(k: number, p = clone(BASE)): Prices {
  [3000, 6000, 12000, 24000, 45000].forEach((v, i) => (p.well[8 + i] = sc(k, v, BASE.well[8 + i])));
  return p;
}
export function optB(k: number, p = clone(BASE)): Prices {
  [2500, 5000, 9000].forEach((v, i) => (p.plots[8 + i] = sc(k, v, BASE.plots[8 + i]))); // plots 10/11/12
  [2000, 4000, 8000, 14000, 22000].forEach((v, i) => (p.well[8 + i] = sc(k, v, BASE.well[8 + i])));
  p.pots = [150, 300, 500, sc(k, 1500, 800), sc(k, 3000, 1200), sc(k, 5000, 1200)]; // pots 5 / 6 / 7+
  const f: [PlantId, number][] = [['grapes', 1200], ['cherry', 3000], ['apple', 5000], ['lemon', 6000]];
  for (const [id, v] of f) p.fruit[id] = sc(k, v, BASE.fruit[id]!);
  return p;
}
export function optC(k: number, p = clone(BASE)): Prices {
  const t: [ResearchId[], number][] = [[['soil3', 'water3'], 2000], [['soil4', 'water4', 'herbs2'], 7000], [['soil5', 'water5', 'herbs3'], 18000]];
  for (const [ids, v] of t) for (const id of ids) p.study[id] = sc(k, v, 0);
  return p;
}
/** The designer's fallback (proposal, "Why not C, yet"): C's coin costs on Soil 5 / Water 5 / Herbs 3 only. */
export function optCLate(k: number, p = clone(BASE)): Prices {
  for (const id of ['soil5', 'water5', 'herbs3'] as ResearchId[]) p.study[id] = sc(k, 18000, 0);
  return p;
}
export const seed35 = (p = clone(BASE)): Prices => ({ ...p, seedShare: 0.35 });

/** Write a variant's prices into the content tables (this process only). */
function apply(p: Prices) {
  WELL_LEVELS.splice(0, WELL_LEVELS.length, ...WELL0.map((w) => ({ ...w }))); // restore today's 13 rows first
  p.plots.forEach((c, i) => (PLOT_UNLOCKS[i].cost = c));
  p.well.forEach((c, i) => (WELL_LEVELS[i].cost = c));
  const ts = p.timeScale ?? 1;
  PLOT_UNLOCKS.forEach((u, i) => (u.buildMs = i >= 8 ? PLOT_MS0[i] * ts : PLOT_MS0[i]));
  WELL_LEVELS.forEach((w, i) => (w.buildMs = i >= 8 ? WELL_MS0[i] * ts : WELL_MS0[i]));
  p.plotH?.forEach((h, j) => (PLOT_UNLOCKS[8 + j].buildMs = h * HOUR));
  p.plotMs?.forEach((ms, i) => (PLOT_UNLOCKS[i].buildMs = ms));
  p.wellH?.forEach((h, j) => (WELL_LEVELS[8 + j].buildMs = h * HOUR));
  WELL_LEVELS.forEach((w, i) => (w.capacity = i >= 8 && p.wellCap ? p.wellCap[i - 8] : CAP0[i]));
  for (const id of PLANT_IDS) {
    const def = PLANTS[id];
    def.seedPrice = SEED0[id];
    if (p.seedShare !== null && def.kind === 'veggie' && id !== 'radish') def.seedPrice = Math.max(1, Math.round(def.sellPrice * p.seedShare));
  }
  for (const f of TREES) PLANTS[f].seedPrice = p.fruit[f]!;
  for (const r of Object.values(RESEARCH)) { r.cost = p.research?.[r.id]?.honey ?? RESEARCH0[r.id].cost; r.notes = p.research?.[r.id]?.notes ?? RESEARCH0[r.id].notes; }
  if (p.wellTable) WELL_LEVELS.splice(0, WELL_LEVELS.length, ...p.wellTable.map((w) => ({ ...w })));
}

// ---------------------------------------------------------------- profiles
/** `away` (R4): from day 7, each week one 24 h gap (day 2 of the week, from 07:00) and a 48 h weekend (days 5–6). */
/** #56 (plot-ladder.ts): `jitterMin` replaces the ±20 min check-in jitter; `firstTutorial`: the first visit lasts until the tutorial's gift is planted. */
export interface Prof { name: string; times: number[]; away?: boolean; jitterMin?: number; firstTutorial?: boolean }
export const PROFS: Prof[] = [
  { name: 'casual', times: [1, 13] }, // 08:00, 20:00
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16] }, // 07:00, 12:20, 17:40, 23:00
  { name: 'active', times: Array.from({ length: 17 }, (_, i) => i) }, // hourly 07:00–23:00
];
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function checkins(p: Prof, R: () => number): number[] {
  const out: number[] = [];
  for (let d = 0; d < DAYS; d++) for (const h of p.times) out.push(Math.max(0, (d * 24 + h) * HOUR + (d || h ? (R() * 2 - 1) * (p.jitterMin ?? 20) * MIN : 0)));
  const gone = (t: number) => { const d = Math.floor(t / D), w = Math.floor(d / 7), dw = d % 7; return !!p.away && w >= 1 && (dw === 2 || dw === 5 || dw === 6); };
  return out.filter((t) => !gone(t)).sort((a, b) => a - b); // jitter is drawn first, so the RNG stream matches the home profile
}

// ---------------------------------------------------------------- one player
/** #56: cheapestAll = the hive is one more cheapest-first buy (not built the moment it opens); plotsFirst = the next plot before any other buy, the hive included. */
/** wellFirst (unlock-timing.ts): the next Well level first whenever it's affordable (no saving for it), else cheapest. */
export type Policy = 'cheapest' | 'well' | 'plants' | 'cheapestAll' | 'plotsFirst' | 'wellFirst';
type Sink = 'plot' | 'well' | 'pot' | 'tree' | 'study' | 'hive' | 'boxes';
/** #56: what the caller sees: each arrival, each action, each leave (visit = check-in index). */
export type Observe = (s: GameState, now: number, visit: number, ev: 'arrive' | 'act' | 'leave') => void;
interface Cand { sink: Sink; price: number; ok: boolean; id?: PlantId | ResearchId }
export interface Run {
  visits: { t: number; n: number; sum: number; min: number; purse: number; level: number; full: boolean; water: number; freeAfter: number; coinShort: boolean; timeShort: boolean }[];
  builder: { t: number; ms: number }[]; study: { t: number; ms: number }[];
  buys: { t: number; sink: Sink; price: number; id?: string }[];
  harvests: { t: number; use: 'sell' | 'bees' | 'notes'; we: number; fruit: boolean }[];
  plotsAt: { t: number; crop: number }[]; // crop plots (owned − trees − the friend) at each check-in end
  trees: { id: PlantId; tile: number; t: number; seed: number; earned: number; drunk: number; paidAt: number | null; netPaidAt: number | null }[];
  loop: { t: number; we: number; coins: number }[];
  at: Partial<Record<string, number>>; // milestones: herbs1, soil5, plots12, well12, studyAll
}

export function play(prices: Prices, prof: Prof, policy: Policy, seed: number, observe?: Observe): Run {
  apply(prices);
  const R = rng(seed * 7919 + prof.times.length * 31);
  let s: GameState = newGame(0);
  const run: Run = { visits: [], builder: [], study: [], buys: [], harvests: [], trees: [], loop: [], at: {}, plotsAt: [] };
  let sold = 0, spentH = 0, spentN = 0, friendTile = -1;
  let potJob: { corner: number; doneAt: number } | null = null;
  /** D52 (modelled): the pot job is done, the pot sits on its corner. */
  const finishPot = (now: number) => {
    const job = potJob as { corner: number; doneAt: number } | null;
    if (!job || now < job.doneAt) return;
    const pots = s.pots.slice(); pots[job.corner] = { herb: null }; s = { ...s, pots }; potJob = null;
  };
  const builderBusy = (st: GameState, now: number) => isBuilding(st) || (potJob !== null && now < potJob.doneAt);
  let coinStudies = 0;
  const coinCost = (id: ResearchId) => (!prices.study[id] ? 0 : prices.studyRamp ? prices.studyRamp[Math.min(coinStudies, prices.studyRamp.length - 1)] : prices.study[id]!);
  const goal = (st: GameState, now: number) => {
    const open = researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
    const first = (prices.kindsFirst ?? prices.studyFirst)?.map((id) => open.find((o) => o.id === id)).find(Boolean);
    if (first) return first;
    return open.sort((a, b) => a.cost + a.notes + coinCost(a.id) / 12 - (b.cost + b.notes + coinCost(b.id) / 12))[0] ?? null;
  };
  const queued = (st: GameState) => st.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const nextCorner = (st: GameState): number | null => {
    const covered = new Set<number>();
    st.pots.forEach((p, c) => { if (p) cornerTiles(c).forEach((t) => covered.add(t)); });
    if (potJob) cornerTiles(potJob.corner).forEach((t) => covered.add(t));
    let best: { c: number; n: number } | null = null;
    for (let c = 0; c < CORNERS; c++) {
      if (st.pots[c] || potJob?.corner === c) continue;
      const n = cornerTiles(c).filter((t) => st.owned[t] && !covered.has(t)).length;
      if (n >= 2 && (!best || n > best.n)) best = { c, n };
    }
    return best ? best.c : null;
  };
  const potsOwned = (st: GameState) => st.pots.filter(Boolean).length + (potJob ? 1 : 0);
  const potPrice = (n: number) => prices.pots[Math.min(n - 1, prices.pots.length - 1)];
  const owned = (st: GameState) => st.owned.filter(Boolean).length;
  const planted = new Set<PlantId>();
  const stuckBot = (st: GameState, now: number) => isStuck({ ...st, pots: st.pots.map(() => null), plots: st.plots.map((p) => (p?.friend ? null : p)) }, now);

  /** Every coin buy open now (the "for sale" list), with whether it can be taken this moment. */
  const candidates = (st: GameState, now: number): Cand[] => {
    const out: Cand[] = [];
    const pb = plotBuildStatus(st, now), ws = wellStatus(st, now), busy = builderBusy(st, now);
    const nPlot = owned(st) - 1 + (pb.kind === 'building' ? 1 : 0);
    // #56: a plot the tutorial holds (D64) isn't for sale yet (before: listed, failed, and saved for)
    if (nPlot < PLOT_UNLOCKS.length && !nextPlotHeld(st) && (owned(st) + (pb.kind === 'building' ? 1 : 0) < 6 || hasResearched(st, 'soil2')))
      out.push({ sink: 'plot', price: PLOT_UNLOCKS[nPlot].cost, ok: !busy && pb.kind === 'idle' && !!pb.next });
    const lv = st.well.level + 1 + (ws.kind === 'upgrading' ? 1 : 0);
    if (lv < WELL_LEVELS.length) out.push({ sink: 'well', price: WELL_LEVELS[lv].cost, ok: !busy && ws.kind === 'idle' });
    if ((policy === 'cheapestAll' || policy === 'plotsFirst') && st.hive.unlocked && !st.hive.built && st.hive.buildStartedAt === null) out.push({ sink: 'hive', price: HIVE.cost, ok: !busy });
    if (prices.boxes && boxesOpen(st) && st.hive.boxes < BOXES_LEVELS.length && st.hive.boxesStartedAt === null) out.push({ sink: 'boxes', price: BOXES_LEVELS[st.hive.boxes].cost, ok: !busy });
    if (hasResearched(st, 'herbs1') && potsOwned(st) > 0 && nextCorner(st) !== null) out.push({ sink: 'pot', price: potPrice(potsOwned(st)), ok: !busy });
    const free = freePlots(st).length, w = waterAt(st, now).amount;
    for (const f of TREES) if (seedUnlocked(st, f) && !planted.has(f)) out.push({ sink: 'tree', id: f, price: PLANTS[f].seedPrice, ok: free > 0 && w >= PLANTS[f].waterCost });
    if (Object.keys(prices.study).length) {
      for (const it of researchStatus(st, now).items) {
        const c = coinCost(it.id);
        if (it.status !== 'available' || !c) continue;
        out.push({ sink: 'study', id: it.id, price: c, ok: almanacOpen(st) && !st.research.current && st.honey >= RESEARCH[it.id].cost && st.notes >= RESEARCH[it.id].notes });
      }
    }
    return out;
  };
  // M2: the early ladder (≤ 1,000 🪙) is bought cheapest-first by every policy; the policy orders the dearer buys
  const slotFree = (c: Cand) => (c.sink === 'tree' ? true : c.sink === 'study' ? !s.research.current : c.ok); // builder jobs: ok = the builder is free
  const rank = (c: Cand) => (policy === 'plotsFirst' && c.sink === 'plot' ? -2 : policy === 'wellFirst' && c.sink === 'well' ? -2 : c.price <= EARLY ? -1 : policy === 'well' ? (c.sink === 'well' ? 0 : 1) : policy === 'plants' ? (c.sink === 'tree' || c.sink === 'plot' ? 0 : 1) : 0);
  /** Buy the first open buy in policy order that's free to take and affordable after saving for the ones ahead of it. */
  const buy = (now: number, only?: Sink): boolean => {
    const cands = candidates(s, now).filter((c) => !only || c.sink === only).sort((a, b) => rank(a) - rank(b) || a.price - b.price);
    let reserve = 0;
    for (const c of cands) {
      if (c.ok && s.coins - reserve >= c.price) {
        let r: ReturnType<typeof unlockPlot> | null = null, ms = 0;
        if (c.sink === 'plot') { const pb = plotBuildStatus(s, now); r = unlockPlot(s, now); ms = pb.kind === 'idle' && pb.next ? pb.next.buildMs : 0; }
        else if (c.sink === 'well') { r = upgradeWell(s, now); ms = WELL_LEVELS[s.well.level + 1].buildMs; }
        else if (c.sink === 'hive') { r = buildHive(s, now); ms = HIVE.buildMs; }
        else if (c.sink === 'boxes') { r = startBoxes(s, now); ms = BOXES_LEVELS[s.hive.boxes].buildMs; }
        else if (c.sink === 'pot') {
          const corner = nextCorner(s)!, n = potsOwned(s);
          s = { ...s, coins: s.coins - c.price };
          ms = POT_MS[Math.min(n - 1, POT_MS.length - 1)];
          potJob = { corner, doneAt: now + ms };
          run.builder.push({ t: now, ms }); run.buys.push({ t: now, sink: 'pot', price: c.price });
          return true;
        } else if (c.sink === 'tree') {
          const tile = freePlots(s)[0];
          r = buyAndPlant(s, tile, c.id as PlantId, now, R);
          if (r.ok && !stuckBot(r.state, now)) { planted.add(c.id as PlantId); run.trees.push({ id: c.id as PlantId, tile, t: now, seed: c.price, earned: 0, drunk: 0, paidAt: null, netPaidAt: null }); }
        } else {
          const id = c.id as ResearchId, st = startResearch(s, id, now);
          r = st.ok ? { ok: true, state: { ...st.state, coins: st.state.coins - c.price } } : st;
          if (r.ok) { spentH += RESEARCH[id].cost; spentN += RESEARCH[id].notes; coinStudies++; run.study.push({ t: now, ms: RESEARCH[id].durationMs }); }
        }
        if (r && r.ok && !stuckBot(r.state, now)) {
          s = r.state;
          if (c.sink === 'plot' || c.sink === 'well' || c.sink === 'hive' || c.sink === 'boxes') run.builder.push({ t: now, ms });
          run.buys.push({ t: now, sink: c.sink, price: c.price, id: c.id });
          return true;
        }
      }
      if (!(policy === 'wellFirst' && c.sink === 'well')) reserve += c.price; // wellFirst: take the Well when affordable, never save for it
    }
    return false;
  };

  const step = (now: number, nextAt: number): boolean => {
    s = settle(s, now);
    finishPot(now);
    if (run.at.herbs1 === undefined && hasResearched(s, 'herbs1')) {
      run.at.herbs1 = now;
      const c = nextCorner(s); // D52: the free first pot, already built
      if (c !== null && potsOwned(s) === 0) { const pots = s.pots.slice(); pots[c] = { herb: null }; s = { ...s, pots }; }
    }
    for (const id of ['soil5', 'water5', 'herbs3'] as const) if (run.at[id] === undefined && hasResearched(s, id)) run.at[id] = now;
    if (run.at.plots12 === undefined && owned(s) === 12) run.at.plots12 = now;
    if (run.at.well12 === undefined && s.well.level === 12) run.at.well12 = now;
    if (run.at.studyAll === undefined && s.research.done.length === Object.keys(RESEARCH).length) run.at.studyAll = now;
    const horizon = Math.max(10_000, nextAt - now);
    // 0. the friend (M8): collect a ripe gift, give the 2 💧 drink, befriend the first ready pumpkin once friends open
    if (friendTile >= 0) {
      const f = s.plots[friendTile]!.friend!;
      if (giftStatus(s, f, now).kind === 'ripe') { const r = collectGift(s, friendTile, now, PACE, R); if (r.ok) { s = r.state; return true; } }
      if (!(f.gift.petals ?? []).length) { const r = fillPetal(s, friendTile, 'water', now); if (r.ok) { s = r.state; return true; } }
    } else if (friendsUnlocked(s) && s.hive.built) {
      const t = s.plots.findIndex((p, i) => p && p.plant === 'pumpkin' && tileStatus(s, i, now).kind === 'ready');
      if (t >= 0) { const r = letItStay(s, t, now, PACE, R); if (r.ok && !stuckBot(r.state, now)) { s = r.state; friendTile = t; return true; } }
    }
    // 1. harvest: bees while honey is short for the next level, notes while notes are short, else sell (pots.ts bot)
    const g = goal(s, now);
    const gn = prices.kindsFirst && g && g.notes > 0 ? g : researchStatus(s, now).items.filter((i) => i.status === 'available' && RESEARCH[i.id].notes > 0).map((i) => RESEARCH[i.id]).sort((a, b) => a.notes - b.notes)[0];
    const honeyNeed = g ? g.cost - s.honey - queued(s) : 0, notesNeed = gn ? gn.notes - s.notes : 0;
    const pb = plotBuildStatus(s, now), ws = wellStatus(s, now);
    const nextBuild = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const reserve = nextBuild <= 300 ? nextBuild : 100;
    for (let i = 0; i < s.plots.length; i++) {
      const p = s.plots[i];
      if (!p || p.friend || tileStatus(s, i, now).kind !== 'ready') continue;
      const def = PLANTS[p.plant];
      const tries: ('bees' | 'notes' | 'sell')[] = [];
      if (def.honey !== undefined && honeyNeed > 0 && s.hive.built) tries.push('bees');
      if (notesNeed > 0 && almanacOpen(s) && s.coins >= reserve) tries.push('notes');
      tries.push('sell');
      for (const use of tries) {
        const r = harvest(s, i, now, use);
        if (!r.ok || (use !== 'sell' && stuckBot(r.state, now))) continue;
        s = r.state;
        if (use === 'sell') sold += def.sellPrice;
        run.harvests.push({ t: now, use, we: use === 'sell' ? def.sellPrice / 12 : use === 'notes' ? notesValue(p.plant) : def.honey ?? 0, fruit: def.kind === 'fruit' });
        const tree = def.kind === 'fruit' ? run.trees.find((x) => x.tile === i) : undefined;
        if (tree) { tree.earned += use === 'sell' ? def.sellPrice : use === 'notes' ? 12 * notesValue(p.plant) : 0; if (tree.paidAt === null && tree.earned >= tree.seed) tree.paidAt = now; if (tree.netPaidAt === null && tree.earned - WATER_COINS * tree.drunk >= tree.seed) tree.netPaidAt = now; }
        return true;
      }
    }
    // 1b. S1 (built, D54): a picked fruit plant waits for its drink; the bot gives it first (M9)
    for (let i = 0; i < s.plots.length; i++) {
      if (!s.plots[i]?.awaitingDrink) continue;
      const r = giveDrink(s, i, now);
      if (r.ok) { const tr = run.trees.find((x) => x.tile === i); if (tr) tr.drunk += PLANTS[s.plots[i]!.plant].drinkWater ?? 0; s = r.state; return true; }
    }
    // 2. research (levels with no coin cost; coin-cost levels are bought in step 6)
    if (g && !s.research.current && !coinCost(g.id)) {
      const r = startResearch(s, g.id, now);
      if (r.ok) { s = r.state; spentH += g.cost; spentN += g.notes; run.study.push({ t: now, ms: g.durationMs }); return true; }
    }
    // 2b. kinds first: while the kind can't start, spare honey goes to the cheapest bee level
    if (prices.kindsFirst && g && !s.research.current && almanacOpen(s) && (s.honey < g.cost || s.notes < g.notes || s.coins < coinCost(g.id))) {
      const bee = researchStatus(s, now).items.filter((i) => i.status === 'available' && RESEARCH[i.id].knob).map((i) => RESEARCH[i.id]).sort((a, b) => a.cost - b.cost)[0];
      if (bee && bee.cost <= s.honey - g.cost) {
        const r = startResearch(s, bee.id, now);
        if (r.ok) { s = r.state; spentH += bee.cost; run.study.push({ t: now, ms: bee.durationMs }); return true; }
      }
    }
    // 3. basil into an empty pot
    for (let c = 0; c < CORNERS; c++) {
      if (!s.pots[c] || s.pots[c]!.herb) continue;
      const r = plantHerb(s, c, 'basil', now);
      if (r.ok) { s = r.state; return true; }
    }
    // 4. the hive
    if (policy !== 'cheapestAll' && policy !== 'plotsFirst' && s.hive.buildStartedAt === null && !s.hive.built && !builderBusy(s, now)) {
      const r = buildHive(s, now);
      if (r.ok && !stuckBot(r.state, now)) { s = r.state; run.builder.push({ t: now, ms: HIVE.buildMs }); return true; }
    }
    // 4b. #56 plots-first: the next plot before planting (the stuck guard still keeps a seed's worth)
    if (policy === 'plotsFirst' && buy(now, 'plot')) return true;
    // 5. plant (tools/sim.ts's smart player; a pumpkin first for the hive and the friend)
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now);
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w.amount && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      const fits = CROPS.filter((id) => ok(id) && PLANTS[id].growMs <= horizon);
      const growingFlowers = s.plots.filter((p) => p && PLANTS[p.plant].honey !== undefined).length;
      const hiveRoom = s.hive.built ? hiveCapacity(s) - s.hive.queue.length - growingFlowers : 0;
      let pick: PlantId | undefined;
      const wantPumpkin = s.harvested.pumpkin < 1 || (friendTile < 0 && friendsUnlocked(s) && s.hive.built);
      if (wantPumpkin && ok('pumpkin') && !s.plots.some((p) => p && p.plant === 'pumpkin' && !p.friend)) pick = 'pumpkin';
      // D62 (built 13620e7): the gardener's gift sunflower; its bloom opens the hive, so plant it first (M14)
      if (!pick && !s.hive.unlocked && !s.hive.built && s.seeds[HIVE.opensWithBloom] > 0 && ok(HIVE.opensWithBloom) && !s.plots.some((p) => p && p.plant === HIVE.opensWithBloom)) pick = HIVE.opensWithBloom;
      if (!pick && honeyNeed > 0 && hiveRoom > 0) pick = fits.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
      if (!pick) {
        const per = w.amount / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per && !PLANTS[id].honey);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.filter((id) => !PLANTS[id].honey).sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      // M3: keep one plot free for a tree the bot is saving for
      const treeWanted = candidates(s, now).some((c) => c.sink === 'tree');
      if (pick && !(treeWanted && free.length === 1)) { const r = buyAndPlant(s, free[0], pick, now, R); if (r.ok) { s = r.state; return true; } }
    }
    // 6. coin buys, by policy
    return buy(now);
  };
  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((p, i) => { if (p && !p.friend) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    if (potJob) ts.push(potJob.doneAt);
    const bx = boxesDoneAt(s); if (bx !== null) ts.push(bx);
    return ts.length ? Math.min(...ts) : Infinity;
  };
  const times = checkins(prof, R);
  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], run.loop.length ? run.loop[run.loop.length - 1].t : 0);
    const nextAt = times[k + 1] ?? now + 12 * HOUR, start = now;
    // arrival: what's for sale vs the purse (coins + what the ready harvests would sell for), and is the well full?
    s = settle(s, now);
    finishPot(now);
    const cands = candidates(s, now), w = waterAt(s, now);
    const ready = s.plots.reduce((n, p, i) => n + (p && !p.friend && tileStatus(s, i, now).kind === 'ready' ? PLANTS[p.plant].sellPrice : 0), 0);
    const visit = { t: now, n: cands.length, sum: cands.reduce((a, c) => a + c.price, 0), min: cands.length ? Math.min(...cands.map((c) => c.price)) : 0, purse: s.coins + ready, level: s.well.level, full: w.amount >= w.capacity, water: w.amount, freeAfter: 0,
      // KC's limit measure (2026-12-09): coins short = an open buy whose slot is free costs more than the purse;
      // time short = a builder job (or a coin-priced study) is affordable but its slot is busy
      coinShort: cands.some((c) => slotFree(c) && c.price > s.coins + ready),
      timeShort: cands.some((c) => !slotFree(c) && c.price <= s.coins + ready) };
    observe?.(settle(s, now), now, k, 'arrive');
    // #56: a first visit that waits for the tutorial's gift to be planted (the bot jumps to the next event meanwhile)
    const holding = () => k === 0 && !!prof.firstTutorial && !(tutorialDone(s) && s.seeds[HIVE.opensWithBloom] === 0);
    while (now - start < (k === 0 && prof.firstTutorial ? 2 * HOUR : CAP)) {
      if (step(now, nextAt)) { now += THINK; observe?.(settle(s, now), now, k, 'act'); continue; }
      const t = Math.max(now + 1_000, nextEvent(now));
      if ((t - now > IDLE && !holding()) || !Number.isFinite(t)) break;
      now = t;
    }
    const st = settle(s, now);
    observe?.(st, now, k, 'leave');
    visit.freeAfter = freePlots(st).length;
    run.visits.push(visit);
    run.plotsAt.push({ t: now, crop: owned(st) - st.plots.filter((p) => p && (p.friend || PLANTS[p.plant].kind === 'fruit')).length });
    run.loop.push({ t: now, we: sold / 12 + st.honey + spentH + st.notes + spentN, coins: st.coins });
  }
  apply(BASE);
  return run;
}

// ---------------------------------------------------------------- measures
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; };
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const pc = (x: number) => (Number.isFinite(x) ? `${Math.round(100 * x)}%` : '—');
const dy = (t: number | undefined | null) => (t === undefined || t === null || !Number.isFinite(t) ? '—' : (t / D).toFixed(1));
const at = (r: Run, t: number) => [...r.loop].reverse().find((x) => x.t <= t) ?? { t: 0, we: 0, coins: 0 };
/** "Coins are a choice" (proposal run 2): ≥ 2 buys open and the purse can't cover them all. `strict`: and it covers at least one. */
const isChoice = (v: Run['visits'][number], strict = false) => v.n >= 2 && v.purse < v.sum && (!strict || v.purse >= v.min);
const window = (r: Run, a: number, b: number) => r.visits.filter((v) => v.t >= a * D && v.t < b * D);
const choiceShare = (r: Run, a: number, b: number, strict = false) => { const w = window(r, a, b); return w.length ? w.filter((v) => isChoice(v, strict)).length / w.length : NaN; };
/** The last day on which at least half the check-ins were a coin choice. */
const lastChoiceDay = (r: Run) => { let last = -1; for (let d = 0; d < DAYS; d++) if (choiceShare(r, d, d + 1) >= 0.5) last = d; return last; };
const lastBuy = (r: Run) => (r.buys.length ? r.buys[r.buys.length - 1].t : NaN);
/** Idle hours of a slot in days 0–7 (one job at a time, so busy = the sum of clipped jobs). */
const idleH = (jobs: { t: number; ms: number }[]) => (7 * D - jobs.reduce((n, j) => n + Math.max(0, Math.min(j.t + j.ms, 7 * D) - Math.min(j.t, 7 * D)), 0)) / HOUR;

/** KC's limit measure per visit: (a) coins only · (b) builder only · (c) both · (d) neither. */
const limOf = (v: Run['visits'][number]) => (v.coinShort && v.timeShort ? 'c' : v.coinShort ? 'a' : v.timeShort ? 'b' : 'd');
/** Per seed, d7–35: share of days on which coins (a or c) / the builder (b or c) bind on at least half the visits; switches between the day's dominant limit. */
const limitDays = (r: Run) => {
  let coin = 0, build = 0, n = 0, sw = 0, last = '';
  for (let d = 7; d < 35; d++) {
    const v = window(r, d, d + 1).map(limOf); if (!v.length) continue; n++;
    const a = v.filter((x) => x === 'a' || x === 'c').length / v.length, b = v.filter((x) => x === 'b' || x === 'c').length / v.length;
    if (a >= 0.5) coin++; if (b >= 0.5) build++;
    const m = a >= 0.5 && a >= b ? 'a' : b >= 0.5 ? 'b' : '';
    if (m) { if (last && m !== last) sw++; last = m; }
  }
  return { coin: coin / n, build: build / n, sw };
};
/** Share of visits in days a–b with nothing open to buy. */
const nothingToBuy = (r: Run, a: number, b: number) => { const w = window(r, a, b); return w.filter((v) => v.n === 0).length / w.length; };

export interface Cell { id: string; prof: string; policy: Policy; runs: Run[] }
const SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const cell = (id: string, p: Prices, prof: Prof, policy: Policy): Cell => ({ id, prof: prof.name, policy, runs: SEEDS.map((sd) => play(p, prof, policy, sd)) });

function summary(c: Cell) {
  const R = c.runs;
  return {
    choice: mean(R.map((r) => choiceShare(r, 14, 28))), strict: mean(R.map((r) => choiceShare(r, 14, 28, true))),
    last: med(R.map(lastChoiceDay)), finish: med(R.map(lastBuy)),
    plots12: med(R.map((r) => r.at.plots12 ?? Infinity)), well12: med(R.map((r) => r.at.well12 ?? Infinity)),
    herbs1: med(R.map((r) => r.at.herbs1 ?? Infinity)), soil5: med(R.map((r) => r.at.soil5 ?? Infinity)), studyAll: med(R.map((r) => r.at.studyAll ?? Infinity)),
    tree1: med(R.map((r) => r.trees[0]?.t ?? Infinity)), trees28: mean(R.map((r) => r.trees.filter((x) => x.t < 28 * D).length)),
    held: [7, 14, 21, 28, 35].map((d) => med(R.map((r) => at(r, d * D).coins))),
    we28: mean(R.map((r) => at(r, 28 * D).we)),
    bIdle: mean(R.map((r) => idleH(r.builder))), sIdle: mean(R.map((r) => idleH(r.study))),
    route: (['sell', 'bees', 'notes'] as const).map((u) => { const h = R.flatMap((r) => r.harvests.filter((x) => x.t >= 14 * D && x.t < 28 * D)); return h.length ? h.filter((x) => x.use === u).length / h.length : NaN; }),
    free: mean(R.flatMap((r) => window(r, 14, 28).map((v) => v.freeAfter))),
    // M5: what a crop plot earns a day on d14–28 (non-fruit harvests ÷ mean crop plots), in 🪙 at 12 per 💧-eq
    cropPlotDay: mean(R.map((r) => { const h = r.harvests.filter((x) => !x.fruit && x.t >= 14 * D && x.t < 28 * D); const pl = mean(r.plotsAt.filter((x) => x.t >= 14 * D && x.t < 28 * D).map((x) => x.crop)); return (12 * h.reduce((a, x) => a + x.we, 0)) / pl / 14; })),
  };
}

// ---------------------------------------------------------------- runner
if (process.argv[1]?.endsWith('midgame-coins.ts') && process.env.MC_SET !== 'r' && process.env.MC_SET !== 'price') {
  const t0 = Date.now();
  const KS = [0.5, 1, 1.5, 2];
  const VARS: [string, Prices][] = [
    ['today', clone(BASE)],
    ...KS.map((k) => [`A k${k}`, optA(k)] as [string, Prices]),
    ...KS.map((k) => [`B k${k}`, optB(k)] as [string, Prices]),
    ...KS.map((k) => [`C k${k}`, optC(k)] as [string, Prices]),
    ['seeds 35%', seed35()],
    ['B k1 + seeds 35%', seed35(optB(1))],
  ];
  // MC_SET=extra: the designer's fallback, C on the last three levels only, alone and on top of B; ±20% around the pick
  if (process.env.MC_SET === 'extra') VARS.splice(0, VARS.length,
    ['today', clone(BASE)],
    ['C-late k1', optCLate(1)], ['C-late k1.5', optCLate(1.5)],
    ['B k1 + C-late k1', optCLate(1, optB(1))], ['B k1.5 + C-late k1', optCLate(1, optB(1.5))],
    ['B k1 + C-late k1.5', optCLate(1.5, optB(1))], ['B k1.5 + C-late k1.5', optCLate(1.5, optB(1.5))],
    ['C k1.2', optC(1.2)], ['C k1.8', optC(1.8)],
  );
  // MC_SET=time: a probe for KC's limit goal (not in the proposal): the same prices with longer mid-game builds
  if (process.env.MC_SET === 'time') VARS.splice(0, VARS.length,
    ['B k1 + C-late k1', optCLate(1, optB(1))],
    ['… builds ×2', { ...optCLate(1, optB(1)), timeScale: 2 }], ['… builds ×3', { ...optCLate(1, optB(1)), timeScale: 3 }],
    ['B k1 builds ×3', { ...optB(1), timeScale: 3 }], ['today builds ×3', { ...clone(BASE), timeScale: 3 }],
  );
  const POLS: Policy[] = ['cheapest', 'well', 'plants'];
  const only = process.env.MC_ONLY; // e.g. MC_ONLY='B k1' for a quick look
  const cells: Cell[] = [];
  for (const [id, p] of VARS) if (!only || id === only) for (const prof of PROFS) for (const pol of POLS) cells.push(cell(id, p, prof, pol));
  const get = (id: string, prof: string, pol: Policy) => cells.find((c) => c.id === id && c.prof === prof && c.policy === pol)!;
  const S = new Map(cells.map((c) => [c, summary(c)]));

  console.log(`# Mid-game coins, built game d0–${DAYS}, ${NSEEDS} seeds (medians unless "mean")\n`);
  console.log('## 1–2. Coins are a choice (cheapest-first): share of d14–28 check-ins with ≥2 buys open and not all affordable (strict: and ≥1 affordable) · last day ≥50% · finish (last coin buy) · plots 12 · Well 12 · 🪙 held d7/14/21/28/35');
  for (const prof of PROFS) {
    console.log(`\n### ${prof.name}\n| variant | choice d14–28 (strict) | last choice day | finish | plots 12 | Well 12 | 🪙 held d7/14/21/28/35 | trees by d28 |\n|---|---|---|---|---|---|---|---|`);
    for (const [id] of VARS) {
      if (only && id !== only) continue;
      const x = S.get(get(id, prof.name, 'cheapest'))!;
      console.log(`| ${id} | ${pc(x.choice)} (${pc(x.strict)}) | ${x.last < 0 ? '—' : x.last} | ${dy(x.finish)} | ${dy(x.plots12)} | ${dy(x.well12)} | ${x.held.map((h) => (h >= 1000 ? `${(h / 1000).toFixed(1)}k` : Math.round(h))).join(' / ')} | ${x.trees28.toFixed(1)} |`);
    }
  }
  console.log('\n## 3. Solved order: loop income by d28 (💧-eq, mean) per policy, and the choice share, per policy');
  console.log('| variant | profile | cheapest | well first | plants first | spread | choice d14–28 c / w / p |\n|---|---|---|---|---|---|---|');
  for (const [id] of VARS) for (const prof of PROFS) {
    if (only && id !== only) continue;
    const xs = POLS.map((pol) => S.get(get(id, prof.name, pol))!);
    const ws = xs.map((x) => x.we28), best = Math.max(...ws), worst = Math.min(...ws);
    console.log(`| ${id} | ${prof.name} | ${ws.map((w) => Math.round(w)).join(' | ')} | ${pc(best / worst - 1)} (${POLS[ws.indexOf(best)]}) | ${xs.map((x) => pc(x.choice)).join(' / ')} |`);
  }
  console.log('\n## 4. First week (cheapest): builder · research idle hours d0–7 (mean, of 168) · Herbs 1 · first tree · Soil 5 · all study');
  console.log('| variant | casual | regular | active |\n|---|---|---|---|');
  for (const [id] of VARS) {
    if (only && id !== only) continue;
    console.log(`| ${id} | ${PROFS.map((p) => { const x = S.get(get(id, p.name, 'cheapest'))!; return `${x.bIdle.toFixed(0)} · ${x.sIdle.toFixed(0)} h · d${dy(x.herbs1)} · d${dy(x.tree1)} · d${dy(x.soil5)} · d${dy(x.studyAll)}`; }).join(' | ')} |`);
  }
  console.log('\n## 5. Well felt (cheapest, d0–45): full on arrival while at this level (n arrivals) · level L "felt": arrivals, once you own L, holding more water than level L−1 could (it saved water)');
  for (const id of ['today', 'A k1', 'B k1', 'C k1'].filter((x) => VARS.some(([v]) => v === x))) {
    if (only && id !== only) continue;
    console.log(`\n${id}:\n| level (cap) | ${PROFS.map((p) => p.name).join(' | ')} |\n|---|---|---|---|`);
    for (let lv = 1; lv <= 12; lv++) {
      const cols = PROFS.map((p) => {
        const R = get(id, p.name, 'cheapest').runs;
        const v = R.flatMap((r) => r.visits.filter((x) => x.level === lv)), own = R.flatMap((r) => r.visits.filter((x) => x.level >= lv));
        const felt = own.length ? own.filter((x) => x.water > WELL_LEVELS[lv - 1].capacity).length / own.length : NaN;
        return `${v.length ? pc(v.filter((x) => x.full).length / v.length) : '—'} (${v.length}) · ${pc(felt)}`;
      });
      console.log(`| ${lv} (${WELL_LEVELS[lv].capacity}) | ${cols.join(' | ')} |`);
    }
  }
  console.log('\n## 6. Trees (cheapest): planted (of seeds) · median day planted · days to repay its seed (picks sold, or notes at 12 🪙) · free plots after a visit d14–28');
  for (const id of ['today', 'B k0.5', 'B k1', 'B k1.5', 'B k2'].filter((x) => VARS.some(([v]) => v === x))) {
    if (only && id !== only) continue;
    for (const prof of PROFS) {
      const c = get(id, prof.name, 'cheapest');
      const cols = TREES.map((f) => { const ts = c.runs.flatMap((r) => r.trees.filter((x) => x.id === f)); if (!ts.length) return `${f} —`; return `${f} ${ts.length}/${NSEEDS} d${dy(med(ts.map((x) => x.t)))} pay ${dy(med(ts.map((x) => (x.paidAt === null ? Infinity : x.paidAt - x.t))))} (net of drinks ${dy(med(ts.map((x) => (x.netPaidAt === null ? Infinity : x.netPaidAt - x.t))))})`; });
      const x = S.get(c)!;
      const net = TREES.map((f) => { const ts = c.runs.flatMap((r) => r.trees.filter((y) => y.id === f && y.t < 30 * D)); if (!ts.length) return null; const perDay = mean(ts.map((y) => y.earned / Math.max(1, (DAYS * D - y.t) / D))); return `${f} ${Math.round(perDay)}/day → ${perDay > x.cropPlotDay ? (ts[0].seed / (perDay - x.cropPlotDay)).toFixed(1) : '∞'} d`; }).filter(Boolean);
      console.log(`- ${id} ${prof.name}: ${cols.join(' · ')} · free plots ${x.free.toFixed(1)} · a crop plot earns ${Math.round(x.cropPlotDay)} 🪙/day · net of the crop it displaces: ${net.join(', ')}`);
    }
  }
  console.log('\n## 7. Harvest routing d14–28 (cheapest): 🪙 / 🍯 / 📖');
  console.log('| variant | casual | regular | active |\n|---|---|---|---|');
  for (const [id] of VARS) {
    if (only && id !== only) continue;
    console.log(`| ${id} | ${PROFS.map((p) => S.get(get(id, p.name, 'cheapest'))!.route.map(pc).join(' / ')).join(' | ')} |`);
  }
  console.log('\n## 8. Which limit (KC 2026-12-09), d7–35, cheapest: (a) coins only · (b) builder only · (c) both · (d) neither — share of visits; then each day\'s majority (a/b/c/d, d7→d35) and a↔b switches');
  const lim = (v: Run['visits'][number]) => (v.coinShort && v.timeShort ? 'c' : v.coinShort ? 'a' : v.timeShort ? 'b' : 'd');
  console.log('| variant | profile | a coins | b builder | c both | d neither | days d7–35 | switches a↔b |\n|---|---|---|---|---|---|---|---|');
  for (const [id] of VARS) for (const prof of PROFS) {
    if (only && id !== only) continue;
    const R = get(id, prof.name, 'cheapest').runs;
    const vs = R.flatMap((r) => window(r, 7, 35));
    const sh = (k: string) => pc(vs.filter((v) => lim(v) === k).length / vs.length);
    // the day string from the median seed path: per day, the most common limit across all seeds' visits that day
    let str = '';
    for (let d = 7; d < 35; d++) { const dv = R.flatMap((r) => window(r, d, d + 1)).map(lim); const cnt = ['a', 'b', 'c', 'd'].map((k) => dv.filter((x) => x === k).length); str += 'abcd'[cnt.indexOf(Math.max(...cnt))]; }
    const sw = mean(R.map((r) => { let last = '', n = 0; for (let d = 7; d < 35; d++) { const dv = window(r, d, d + 1).map(lim).filter((x) => x === 'a' || x === 'b'); if (!dv.length) continue; const m = dv.filter((x) => x === 'a').length >= dv.length / 2 ? 'a' : 'b'; if (last && m !== last) n++; last = m; } return n; }));
    console.log(`| ${id} | ${prof.name} | ${sh('a')} | ${sh('b')} | ${sh('c')} | ${sh('d')} | ${str} | ${sw.toFixed(1)} |`);
  }
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

// ---------------------------------------------------------------- MC_SET=r: the designer's candidate R (proposal "Recommendation after the sim"), runs R1–R4
export function optR(study: boolean, p = clone(BASE)): Prices {
  p.plots[8] = 2500; p.plots[9] = 5000; p.plots[10] = 9000;
  [2000, 4000, 8000, 14000, 22000].forEach((v, i) => (p.well[8 + i] = v));
  p.pots = [150, 300, 500, 1500, 3000, 5000];
  Object.assign(p.fruit, { grapes: 1800, cherry: 4500, apple: 7500, lemon: 9000 });
  if (study) for (const id of ['soil5', 'water5', 'herbs3'] as ResearchId[]) p.study[id] = 18000;
  return { ...p, plotH: [24, 36, 48], wellH: [36, 48, 72, 96, 120] };
}
if (process.argv[1]?.endsWith('midgame-coins.ts') && process.env.MC_SET === 'r') {
  const t0 = Date.now();
  const AWAY = PROFS.map((p) => ({ ...p, name: `${p.name}-away`, away: true }));
  const R1 = optR(true), R2 = optR(false);
  const R3 = { ...R1, plotH: [16, 24, 32], wellH: [24, 32, 48, 64, 80] };
  const R4 = { ...R1, wellCap: [960, 1440, 1920, 2400, 2880] };
  const RUNS: [string, Prices, Prof[]][] = [
    ['today', clone(BASE), PROFS], ['R1 (R, study 🪙)', R1, PROFS], ['R2 (R−, D26 kept)', R2, PROFS], ['R3 (R, times ×2)', R3, PROFS],
    ['today away', clone(BASE), AWAY], ['R4 (R away, new Well)', R4, AWAY], ['R2 away, new Well', { ...R2, wellCap: R4.wellCap }, AWAY],
  ];
  // MC_RK2=1: the designer's fallback, builder-free sinks at k2 (trees 2,400 / 6,000 / 10,000 / 12,000; study 24,000)
  if (process.env.MC_RK2) {
    const k2 = (p: Prices): Prices => ({ ...p, fruit: { ...p.fruit, grapes: 2400, cherry: 6000, apple: 10000, lemon: 12000 }, study: Object.fromEntries(Object.keys(p.study).map((k) => [k, 24000])) });
    RUNS.splice(0, RUNS.length, ['today', clone(BASE), PROFS], ['R1 k2', k2(R1), PROFS], ['R3 k2', k2(R3), PROFS]);
  }
  const lim = limOf, days = limitDays, none = nothingToBuy;
  const base: Record<string, Cell> = {};
  for (const [id, pr, profs] of RUNS) {
    console.log(`\n## ${id}`);
    console.log('| profile · policy | a/b/c/d visits d7–35 | days coins ≥½ · builder ≥½ | switches | last choice day | nothing to buy d7–30 · d25–35 | wk-1 idle builder · research (vs today) | active Soil 5 | finish · Well 12 | 🪙 d28 |\n|---|---|---|---|---|---|---|---|---|---|');
    for (const prof of profs) for (const pol of ['cheapest', 'well'] as Policy[]) {
      const c = cell(id, pr, prof, pol), x = summary(c);
      if (id.startsWith('today') && pol === 'cheapest') base[prof.name] = c;
      const vs = c.runs.flatMap((r) => window(r, 7, 35));
      const sh = (k: string) => Math.round((100 * vs.filter((v) => lim(v) === k).length) / vs.length);
      const ds = c.runs.map(days), b0 = base[prof.name] ? summary(base[prof.name]) : x;
      const rel = (v: number, w: number) => `${v >= w ? '+' : ''}${Math.round((100 * (v - w)) / w)}%`;
      console.log(`| ${prof.name} · ${pol} | ${sh('a')}/${sh('b')}/${sh('c')}/${sh('d')} | ${pc(mean(ds.map((d) => d.coin)))} · ${pc(mean(ds.map((d) => d.build)))} | ${mean(ds.map((d) => d.sw)).toFixed(1)} | ${x.last < 0 ? '—' : x.last} | ${pc(mean(c.runs.map((r) => none(r, 7, 30))))} · ${pc(mean(c.runs.map((r) => none(r, 25, 35))))} | ${x.bIdle.toFixed(0)} · ${x.sIdle.toFixed(0)} h (${rel(x.bIdle, b0.bIdle)} · ${rel(x.sIdle, b0.sIdle)}) | ${prof.name.startsWith('active') ? `d${dy(x.soil5)}` : ''} | ${dy(x.finish)} · ${dy(x.well12)} | ${Math.round(x.held[3] / 1000)}k |`);
    }
    if (id.includes('away')) {
      console.log('\nWell felt (cheapest): full on arrival at this level · once owned, arrivals holding more than the level below could');
      console.log(`| level | ${profs.map((p) => p.name).join(' | ')} |\n|---|---|---|---|`);
      for (let lv = 5; lv <= 12; lv++) {
        const cols = profs.map((p) => {
          const R = cell(id, pr, p, 'cheapest').runs; apply(pr);
          const below = WELL_LEVELS[lv - 1].capacity; apply(BASE);
          const v = R.flatMap((r) => r.visits.filter((x) => x.level === lv)), own = R.flatMap((r) => r.visits.filter((x) => x.level >= lv));
          return `${v.length ? pc(v.filter((x) => x.full).length / v.length) : '—'} · ${own.length ? pc(own.filter((x) => x.water > below).length / own.length) : '—'}`;
        });
        console.log(`| ${lv} | ${cols.join(' | ')} |`);
      }
    }
  }
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

// ---------------------------------------------------------------- MC_SET=price: D80 follow-up (KC 2026-12-10, "find the right balance of costs")
// The recommended set (R at k2 on the builder-free sinks, builds ×3, the new Well capacities), then: Soil 5 coin-free;
// a tree × study price sweep; and the shape of the study prices (flat vs rising). Pass lines: proposal "Recommendation
// after the sim" 5, with KC's change (casual: the builder binds, coins needn't). Assumptions M14–M17 in the report.
const STUDY3: ResearchId[] = ['soil5', 'water5', 'herbs3'], STUDY2: ResearchId[] = ['water5', 'herbs3'];
const TREES_K2: Partial<Record<PlantId, number>> = { grapes: 2400, cherry: 6000, apple: 10000, lemon: 12000 };
/** R at k2 with the new Well; trees × tk (rounded to 100), study levels `ids` at `study` 🪙 each, or a rising `ramp`. */
export function optRK2(o: { tk?: number; study?: number; ids?: ResearchId[]; ramp?: number[]; perLevel?: Partial<Record<ResearchId, number>> } = {}): Prices {
  const p = optR(false);
  const tk = o.tk ?? 1;
  for (const [id, v] of Object.entries(TREES_K2)) p.fruit[id as PlantId] = Math.round((tk * v!) / 100) * 100;
  p.study = o.perLevel ? { ...o.perLevel } : Object.fromEntries((o.ids ?? STUDY3).map((id) => [id, o.ramp ? o.ramp[0] : o.study ?? 24000]));
  return { ...p, wellCap: [960, 1440, 1920, 2400, 2880], studyRamp: o.ramp };
}
if (process.argv[1]?.endsWith('midgame-coins.ts') && process.env.MC_SET === 'price') {
  const t0 = Date.now();
  const part = process.env.MC_PART; // '1' | '2' | '3' | undefined (all)
  const V: [string, Prices][] = [];
  if (!part || part === '1') V.push(['k2 (S5 W5 H3 24k)', optRK2()], ['k2, Soil 5 free (W5 H3 24k)', optRK2({ ids: STUDY2 })], ['k2, no study 🪙 (R2 k2)', optRK2({ ids: [] })]);
  const SC = (process.env.MC_SCALES ?? '0.7,0.85,1,1.15,1.3').split(',').map(Number);
  const IDS = process.env.MC_IDS === '2' ? [STUDY2] : process.env.MC_IDS === '3' ? [STUDY3] : [STUDY3, STUDY2]; // MC_IDS: sweep one study set only
  if (!part || part === '2') for (const ids of IDS) for (const tk of SC) for (const sk of SC)
    V.push([`${ids.length === 3 ? 'S5W5H3' : 'W5H3'} trees×${tk} study ${Math.round(24 * sk)}k`, optRK2({ tk, ids, study: Math.round((24000 * sk) / 1000) * 1000 })]);
  if (!part || part === '3') V.push(
    ['shape S5W5H3 flat 24k', optRK2()], ['shape S5W5H3 rising 12/24/36k', optRK2({ ramp: [12000, 24000, 36000] })],
    ['shape S5W5H3 rising 16/24/32k', optRK2({ ramp: [16000, 24000, 32000] })], ['shape per level S5 12k W5 24k H3 36k', optRK2({ perLevel: { soil5: 12000, water5: 24000, herbs3: 36000 } })],
    ['probe S5W5H3 flat 3k (what week 1 needs)', optRK2({ study: 3000 })], ['shape S5W5H3 rising 3/24/45k', optRK2({ ramp: [3000, 24000, 45000] })],
    ['shape W5H3 flat 24k', optRK2({ ids: STUDY2 })], ['shape W5H3 rising 18/30k', optRK2({ ids: STUDY2, ramp: [18000, 30000] })], ['shape W5H3 rising 12/36k', optRK2({ ids: STUDY2, ramp: [12000, 36000] })],
  );
  const POLS: Policy[] = ['cheapest', 'well'];
  const today = new Map<string, ReturnType<typeof summary>>();
  for (const prof of PROFS) for (const pol of POLS) today.set(`${prof.name}/${pol}`, summary(cell('today', clone(BASE), prof, pol)));
  const t = (x: number) => (Number.isFinite(x) ? x.toFixed(0) : '—');
  console.log(`# D80 price sweep, built game d0–${DAYS}, ${NSEEDS} seeds; policies cheapest / Well-first\n`);
  console.log('| variant | regular: coin days · builder days · switches (c / w) | active: same | casual builder days | last choice day c / r | nothing to buy d7–30 (max) | wk-1 idle Δ builder · research (max) | active Soil 5 · W5 · H3 day | min slack: coin · build · sw · last · none · wk1 | fails |\n|---|---|---|---|---|---|---|---|---|---|');
  const detail: string[] = [];
  for (const [id, pr] of V) {
    const m: Record<string, { d: { coin: number; build: number; sw: number }; x: ReturnType<typeof summary>; none: number; split: number[]; dRes: number; dBld: number; at: number[] }> = {};
    for (const prof of PROFS) for (const pol of POLS) {
      const c = cell(id, pr, prof, pol), x = summary(c), ds = c.runs.map(limitDays), b0 = today.get(`${prof.name}/${pol}`)!;
      const vs = c.runs.flatMap((r) => window(r, 7, 35));
      m[`${prof.name}/${pol}`] = {
        d: { coin: mean(ds.map((d) => d.coin)), build: mean(ds.map((d) => d.build)), sw: mean(ds.map((d) => d.sw)) }, x,
        none: mean(c.runs.map((r) => nothingToBuy(r, 7, 30))),
        split: ['a', 'b', 'c', 'd'].map((k) => vs.filter((v) => limOf(v) === k).length / vs.length),
        dRes: x.sIdle / b0.sIdle - 1, dBld: x.bIdle / b0.bIdle - 1,
        at: [x.soil5, med(c.runs.map((r) => r.at.water5 ?? Infinity)), med(c.runs.map((r) => r.at.herbs3 ?? Infinity))],
      };
    }
    const g = (p: string, pol: Policy) => m[`${p}/${pol}`];
    const both = (p: string, f: (y: (typeof m)[string]) => number) => POLS.map((pol) => f(g(p, pol)));
    const cw = (p: string) => POLS.map((pol) => { const y = g(p, pol).d; return `${pc(y.coin)} · ${pc(y.build)} · ${y.sw.toFixed(1)}`; }).join(' / ');
    const RA = ['regular', 'active'];
    const slack = {
      coin: Math.min(...RA.flatMap((p) => both(p, (y) => y.d.coin))) - 0.15,
      build: Math.min(...[...RA, 'casual'].flatMap((p) => both(p, (y) => y.d.build))) - 0.15,
      sw: Math.min(...RA.flatMap((p) => both(p, (y) => y.d.sw))) - 2,
      last: Math.min(...['casual', 'regular'].flatMap((p) => both(p, (y) => y.x.last))) - 28,
      none: 0.25 - Math.max(...PROFS.flatMap((p) => both(p.name, (y) => y.none))),
      wk1: 0.10 - Math.max(...PROFS.flatMap((p) => both(p.name, (y) => Math.max(y.dRes, y.dBld)))),
    };
    const fails = Object.entries(slack).filter(([, v]) => v < 0).map(([k]) => k);
    const wk = (f: (y: (typeof m)[string]) => number) => { const v = Math.max(...PROFS.flatMap((p) => both(p.name, f))); return `${v >= 0 ? '+' : ''}${Math.round(100 * v)}%`; };
    const worstRes = PROFS.map((p) => p.name).sort((a, b) => Math.max(...both(b, (y) => y.dRes)) - Math.max(...both(a, (y) => y.dRes)))[0];
    console.log(`| ${id} | ${cw('regular')} | ${cw('active')} | ${both('casual', (y) => y.d.build).map(pc).join(' / ')} | ${both('casual', (y) => y.x.last).map(t).join('–')} / ${both('regular', (y) => y.x.last).map(t).join('–')} | ${pc(Math.max(...PROFS.flatMap((p) => both(p.name, (y) => y.none))))} | ${wk((y) => y.dBld)} · ${wk((y) => y.dRes)} (${worstRes}) | ${g('active', 'cheapest').at.map(dy).join(' · ')} | ${pc(slack.coin)} · ${pc(slack.build)} · ${slack.sw.toFixed(1)} · ${t(slack.last)} · ${pc(slack.none)} · ${pc(slack.wk1)} | ${fails.join(', ') || '**pass**'} |`);
    detail.push(`| ${id} | ${PROFS.map((p) => POLS.map((pol) => g(p.name, pol).split.map((v) => Math.round(100 * v)).join('/')).join(' · ')).join(' | ')} | ${PROFS.map((p) => g(p.name, 'cheapest').d.sw.toFixed(1)).join(' / ')} |`);
  }
  console.log('\n## Visit split d7–35, a coins / b builder / c both / d neither (cheapest · Well-first), and day switches per profile (cheapest)');
  console.log(`| variant | ${PROFS.map((p) => p.name).join(' | ')} | switches c / r / a |\n|---|---|---|---|---|`);
  detail.forEach((l) => console.log(l));
  console.log('\nToday (wk-1 idle builder · research h, cheapest):', PROFS.map((p) => { const x = today.get(`${p.name}/cheapest`)!; return `${p.name} ${x.bIdle.toFixed(0)} · ${x.sIdle.toFixed(0)}, Soil 5 d${dy(x.soil5)}, all study d${dy(x.studyAll)}`; }).join('; '));
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
