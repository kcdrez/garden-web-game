// The ramp (#90, D175 item 1; brief design/briefs/2026-12-10-goals-and-ramp.md, targets in
// design/proposals/2026-12-10-goals-and-ramp.md Part 1 §1.5).
// Question: on today's build (D174's E: gift 16 💧, start 30; D171's gates), do the waits climb gradually, so that
// players with different patience leave at different times (R3), on a promise (R4), by choice (R5)? Do later visits
// end with a timer that fits the time away (R6)? How often does something new arrive (G2, G3), and how long are the
// repeat stretches (D1)? Then: which number-only levers (batch size and interval, a 5–15 m rung's water) change that?
// Plays the BUILT game (src/game/). Levers patch content numbers in this process only; `ladder*` levers are a
// sim-only MECHANIC reference (water drops on a growing interval), not a number change.
// Run: npx tsx tools/ramp.ts            (every lever: R1–R5 for session 1, R6/G2/G3/D1 per profile, ~1–2 min)
//      npx tsx tools/ramp.ts base       (one lever, with gap lists and per-pair detail)
//      TRACE=perWater,hiveFirst,5,base npx tsx tools/ramp.ts   (session 1 of one patience-x bot, every action)
// Report: design/sim/2026-12-10-ramp.md

import { PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, START, TUTORIAL, WELL_BATCHES, WELL_LEVELS, HIVE, chapterOffered, type PlantId, type ResearchId } from '../src/game/content';
import { newGame, type GameState } from '../src/game/state';
import { settle } from '../src/game/settle';
import { harvest, type HarvestUse } from '../src/game/harvest';
import { buyAndPlant, tileStatus } from '../src/game/plots';
import { startResearch, notesOpen, hasResearched, researchDoneAt } from '../src/game/research';
import { buildHive, hiveCapacity, hiveHasRoom, hiveStatus, hiveTakesFlowers } from '../src/game/hive';
import { rebaseWater, upgradeWell, waterAt, wellUpgradeDoneAt } from '../src/game/well';
import { drinkCost, giveDrink } from '../src/game/fruitDrink';
import { freePlots, nextPlotHeld, ownedPlots, plotBuildStatus, unlockPlot } from '../src/game/plotUnlocks';
import { seedUnlocked } from '../src/game/seeds';
import { isBuilding } from '../src/game/buildSlot';
import { seededRng } from '../src/game/seededRng';
import { tutorialDone } from '../src/game/tutorial';

const SEC = 1_000, MIN = 60 * SEC, HOUR = 60 * MIN, DAY = 24 * HOUR;
const THINK = 2 * SEC; // one tap
const S1_CAP = 120 * MIN; // session 1 is measured over its first two hours
const HORIZON = 3 * DAY; // days 1–3; day 1 starts 07:00 at the first check-in, sleep 23:00–07:00
const LOOK = 8 * HOUR; // how far the stay-rung lookahead searches
const SEEDS = 3; // visit-time jitter seeds (± 10 min) for the day 1–3 profiles; session 1 has no randomness
const fixedRng = () => 0.5;
// A10: patience applies from the gardener's gift on (the tutorial's rails are exempt). STRICT=1 applies it from 0:00.
const STRICT = !!process.env.STRICT;

// ---------------------------------------------------------------- profiles (Desmond §1.2: x is the patience while present)
interface Profile { id: string; x: number; perDay: number[]; name: string }
const PROFILES: Profile[] = [
  { id: 'casual', x: 1, perDay: [0, 13], name: 'casual, x 1 m, 2/day (07, 20)' },
  { id: 'daily', x: 2, perDay: [0], name: 'once a day, x 2 m (07)' },
  { id: 'regular', x: 5, perDay: [0, 3, 6, 10, 14], name: 'regular, x 5 m, 5/day (07, 10, 13, 17, 21)' },
  { id: 'active', x: 10, perDay: Array.from({ length: 16 }, (_, k) => k), name: 'active, x 10 m, hourly 07–22' },
  { id: 'racer', x: 20, perDay: Array.from({ length: 16 }, (_, k) => k), name: 'racer, x 20 m, hourly 07–22' },
];
const XS = [1, 2, 5, 10, 20];

// ---------------------------------------------------------------- policies (as in tools/drywell.ts, A3–A7)
type CropPolicy = 'priciest' | 'perWater' | 'saver' | 'quick';
const POLS: CropPolicy[] = ['priciest', 'perWater', 'saver', 'quick'];
type BuildPolicy = 'cheapest' | 'hiveFirst';
const BUILDS: BuildPolicy[] = ['cheapest', 'hiveFirst'];

// ---------------------------------------------------------------- levers (sim-only number patches)
interface Lever {
  id: string; name: string;
  batch?: { everyMs: number; amount: number }; // replaces the first batch row (before 💧 Water 1)
  plants?: Partial<Record<PlantId, { water?: number; sells?: number; seed?: number; start?: boolean }>>;
  startWater?: number; giftWater?: number;
  /** MECHANIC reference: before Water 1 the first row adds nothing; instead `drops` (minute, 💧) arrive, then +5 every `thenEvery` m. */
  ladder?: { drops: [number, number][]; thenEvery: number; thenAmount: number };
}
const TOMATO_LIGHT = { start: true, water: 6, sells: 95, seed: 24 }; // the 15 m baseline row, 'light' variant
const TOMATO_CHEAP = { start: true, water: 5, sells: 55, seed: 14 }; // fits one 5 💧 batch; 8.2 net 🪙 per 💧, under the onion's 9 (Simon's variant)
const LEVERS: Lever[] = [
  { id: 'base', name: 'as built (E: gift 16, start 30; +5 💧 every 15 m)' },
  { id: 'b8', name: 'first batch +8 every 15 m', batch: { everyMs: 15 * MIN, amount: 8 } },
  { id: 'b10', name: 'first batch +10 every 15 m', batch: { everyMs: 15 * MIN, amount: 10 } },
  { id: 'f10', name: 'first batch +5 every 10 m', batch: { everyMs: 10 * MIN, amount: 5 } },
  { id: 'f5', name: 'first batch +5 every 5 m (reference: 3× the water)', batch: { everyMs: 5 * MIN, amount: 5 } },
  { id: 'x30', name: 'first batch +10 every 30 m (same 20/h, rarer)', batch: { everyMs: 30 * MIN, amount: 10 } },
  { id: 'pk5', name: 'pumpkin 8 → 5 💧 (a 5 m crop fits one batch)', plants: { pumpkin: { water: 5 } } },
  { id: 'tom', name: 'tomato from the start, light: 15 m · 6 💧 · sells 95 · seed 24', plants: { tomato: TOMATO_LIGHT } },
  { id: 'on10', name: 'onion 14 → 10 💧', plants: { onion: { water: 10 } } },
  { id: 'g20', name: 'gift water 16 → 20 (6 💧 left after the onion)', giftWater: 20 },
  { id: 'tomL', name: 'tomato from the start, cheap: 15 m · 5 💧 · sells 55 · seed 14 (below the onion per 💧)', plants: { tomato: TOMATO_CHEAP } },
  { id: 'g20+tomL', name: 'g20 + tomL', giftWater: 20, plants: { tomato: TOMATO_CHEAP } },
  { id: 'g20+tomL+b8', name: 'g20 + tomL + first batch +8 every 15 m', giftWater: 20, batch: { everyMs: 15 * MIN, amount: 8 }, plants: { tomato: TOMATO_CHEAP } },
  { id: 'pk5+tom', name: 'pk5 + tom (5 m and 15 m rungs at one batch)', plants: { pumpkin: { water: 5 }, tomato: TOMATO_LIGHT } },
  { id: 'x30+pk5+tom', name: 'x30 + pk5 + tom', batch: { everyMs: 30 * MIN, amount: 10 }, plants: { pumpkin: { water: 5 }, tomato: TOMATO_LIGHT } },
  { id: 'b10+pk5+tom', name: 'b10 + pk5 + tom', batch: { everyMs: 15 * MIN, amount: 10 }, plants: { pumpkin: { water: 5 }, tomato: TOMATO_LIGHT } },
  // MECHANIC reference (not numbers): the early water arrives on a growing interval (gaps 2, 3, 5, 5, 10, 15, 20 m), then +10 every 30 m.
  { id: 'ladder', name: 'MECHANIC: water drops at 2, 5, 10, 15, 25, 40, 60 m (+5 each), then +10 every 30 m',
    ladder: { drops: [[2, 5], [5, 5], [10, 5], [15, 5], [25, 5], [40, 5], [60, 5]], thenEvery: 30, thenAmount: 10 } },
  // The same, timed from the gift (~8 m): gaps 1, 2, 3, 4, 6, 8, 12, 16, 20 m, then +10 every 30 m.
  { id: 'ladder2', name: 'MECHANIC: drops of +5 at 9, 11, 14, 18, 24, 32, 44, 60, 80 m, then +10 every 30 m',
    ladder: { drops: [[9, 5], [11, 5], [14, 5], [18, 5], [24, 5], [32, 5], [44, 5], [60, 5], [80, 5]], thenEvery: 30, thenAmount: 10 } },
  { id: 'ladder+g20+tomL', name: 'MECHANIC ladder + g20 + tomL', giftWater: 20,
    ladder: { drops: [[2, 5], [5, 5], [10, 5], [15, 5], [25, 5], [40, 5], [60, 5]], thenEvery: 30, thenAmount: 10 }, plants: { tomato: TOMATO_CHEAP } },
];
const ORIG = {
  batch0: { ...WELL_BATCHES[0] }, start: START.water, gift: TUTORIAL.gift.water,
  plants: Object.fromEntries(PLANT_IDS.map((id) => [id, { ...PLANTS[id] }])) as Record<PlantId, (typeof PLANTS)[PlantId]>,
};
let LEVER: Lever = LEVERS[0];
function applyLever(l: Lever) {
  LEVER = l;
  Object.assign(WELL_BATCHES[0], ORIG.batch0, l.batch ?? {});
  if (l.ladder) Object.assign(WELL_BATCHES[0], { everyMs: 1000 * DAY, amount: 0 });
  START.water = l.startWater ?? ORIG.start;
  TUTORIAL.gift.water = l.giftWater ?? ORIG.gift;
  PLANT_IDS.forEach((id) => Object.assign(PLANTS[id], ORIG.plants[id]));
  for (const [id, p] of Object.entries(l.plants ?? {}) as [PlantId, NonNullable<Lever['plants']>[PlantId]][]) {
    const d = PLANTS[id];
    if (p!.water !== undefined) d.waterCost = p!.water;
    if (p!.sells !== undefined) d.sellPrice = p!.sells;
    if (p!.seed !== undefined) d.seedPrice = p!.seed;
    if (p!.start) d.unlock = 'start';
  }
}
/** The ladder mechanic's drop times (ms) up to the horizon, before Water 1. */
function ladderDrops(l: Lever): [number, number][] {
  if (!l.ladder) return [];
  const out: [number, number][] = l.ladder.drops.map(([m, a]) => [m * MIN, a]);
  const last = l.ladder.drops[l.ladder.drops.length - 1][0];
  for (let m = last + l.ladder.thenEvery; m * MIN <= HORIZON; m += l.ladder.thenEvery) out.push([m * MIN, l.ladder.thenAmount]);
  return out;
}
let DROPS: [number, number][] = [];
/** Settle to `to`, adding any ladder drops on the way (only before Water 1 lands). */
function settleTo(s: GameState, from: number, to: number): GameState {
  for (const [at, amt] of DROPS) {
    if (at <= from || at > to) continue;
    s = settle(s, at);
    if (hasResearched(s, 'water1')) continue;
    const w = waterAt(s, at);
    s = { ...s, water: rebaseWater(w, at, Math.min(w.capacity, w.amount + amt)) };
  }
  return settle(s, to);
}

// ---------------------------------------------------------------- the bot (tools/drywell.ts's, with Devin's fixes)
const profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
const perWater = (id: PlantId) => profit(id) / PLANTS[id].waterCost;
const shelfOrder = (Object.keys(RESEARCH) as ResearchId[]).filter((id) => chapterOffered(RESEARCH[id].chapter));
const chapterRank: Record<string, number> = { soil: 0, water: 1, bees: 2, herbs: 3 };
function researchGoal(s: GameState): ResearchId | null {
  if (!s.hive.built) return null;
  const open = shelfOrder.filter((id) => !hasResearched(s, id) && s.research.current?.id !== id && RESEARCH[id].after.every((a) => hasResearched(s, a)));
  open.sort((a, b) => RESEARCH[a].cost - RESEARCH[b].cost || chapterRank[RESEARCH[a].chapter] - chapterRank[RESEARCH[b].chapter]);
  return open[0] ?? null;
}
function honeyWanted(s: GameState): number {
  const g = researchGoal(s);
  if (!g) return 0;
  const queued = s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const growing = s.plots.reduce((n, p) => n + (p && PLANTS[p.plant].honey ? PLANTS[p.plant].honey! : 0), 0);
  return Math.max(0, RESEARCH[g].cost - s.honey - queued - growing);
}
const notesWanted = (s: GameState) => { const g = researchGoal(s); return g && notesOpen(s) ? Math.max(0, RESEARCH[g].notes - s.notes) : 0; };

function choose(pol: CropPolicy, s: GameState, water: number): PlantId | 'wait' | null {
  const cap = WELL_LEVELS[s.well.level].capacity;
  const gift = s.giftSeeds.find((id) => s.seeds[id] > 0);
  if (gift) return PLANTS[gift].waterCost <= water ? gift : 'wait';
  const have = (id: PlantId) => s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice;
  const afford = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && have(id) && PLANTS[id].waterCost <= cap);
  if (!afford.length) return null;
  const fits = afford.filter((id) => PLANTS[id].waterCost <= water);
  if (honeyWanted(s) > 0 && hiveTakesFlowers(s) && s.hive.queue.length < hiveCapacity(s) && afford.includes('sunflower')) return fits.includes('sunflower') ? 'sunflower' : 'wait';
  if (pol === 'priciest' || !tutorialDone(s)) return fits.sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice || PLANTS[b].sellPrice - PLANTS[a].sellPrice)[0] ?? 'wait';
  const crops = (ids: PlantId[]) => ids.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => perWater(b) - perWater(a));
  if (pol === 'perWater') return crops(fits)[0] ?? 'wait';
  if (pol === 'quick') return fits.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => profit(b) / PLANTS[b].growMs - profit(a) / PLANTS[a].growMs)[0] ?? 'wait';
  const best = crops(afford)[0];
  return best && fits.includes(best) ? best : 'wait';
}

type Act = { s: GameState; what: string } | null;
function tryBuild(pol: BuildPolicy, s: GameState, now: number): Act {
  if (isBuilding(s)) return null;
  const hive = hiveStatus(s, now);
  const opts: { id: string; cost: number; run: () => ReturnType<typeof buildHive> }[] = [];
  if (hive.kind === 'available') opts.push({ id: 'hive', cost: hive.cost, run: () => buildHive(s, now) });
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'idle' && plot.next && !nextPlotHeld(s)) opts.push({ id: 'plot', cost: plot.next.cost, run: () => unlockPlot(s, now) });
  const well = WELL_LEVELS[s.well.level + 1];
  if (well && s.hive.built) opts.push({ id: `well${s.well.level + 2}`, cost: well.cost, run: () => upgradeWell(s, now) }); // A6
  if (!opts.length) return null;
  let pick = opts.slice().sort((a, b) => a.cost - b.cost)[0];
  if (pol === 'hiveFirst' && opts.find((o) => o.id === 'hive')) pick = opts.find((o) => o.id === 'hive')!;
  if (s.coins < pick.cost) return null;
  const r = pick.run();
  return r.ok ? { s: r.state, what: pick.id } : null;
}

/** One meaningful action the policy would take now, or null. Pure (also used by the stay-rung lookahead). */
function act(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number): Act {
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    if (!p || p.friend) continue;
    const st = tileStatus(s, i, now);
    if (st.kind === 'waiting' && waterAt(s, now).amount >= drinkCost(s, i)) {
      const r = giveDrink(s, i, now);
      if (r.ok) return { s: r.state, what: `drink ${p.plant}` };
    }
    if (st.kind !== 'ready') continue;
    const flower = PLANTS[p.plant].honey !== undefined;
    // A5 (D65): one bloom waits for the bees until the Hive is started; from the start of its build the bees take it
    // (D174, built), through harvest(…, 'bees') so the game's unlessStuck guard applies.
    const firstBloom = s.plots.findIndex((q, j) => !!q && PLANTS[q.plant].honey !== undefined && tileStatus(s, j, now).kind === 'ready');
    const broke = !PLANT_IDS.some((id) => seedUnlocked(s, id) && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice));
    if (flower && !hiveTakesFlowers(s) && i === firstBloom && !broke) continue;
    let use: HarvestUse = 'sell';
    if (flower && hiveTakesFlowers(s) && hiveHasRoom(s)) use = 'bees';
    else if (notesWanted(s) > 0) use = 'notes';
    const r = harvest(s, i, now, use);
    const ok = r.ok ? r : harvest(s, i, now, 'sell');
    if (ok.ok) return { s: ok.state, what: `harvest ${p.plant}${r.ok ? ` → ${use}` : ''}` };
  }
  const g = researchGoal(s);
  if (g && !s.research.current && s.honey >= RESEARCH[g].cost && s.notes >= RESEARCH[g].notes) {
    const r = startResearch(s, g, now);
    if (r.ok) return { s: r.state, what: `research ${g}` };
  }
  const b = tryBuild(bpol, s, now);
  if (b) return b;
  const free = freePlots(s);
  if (free.length) {
    const pick = choose(pol, s, waterAt(s, now).amount);
    if (pick && pick !== 'wait') {
      const r = buyAndPlant(s, free[0], pick, now, fixedRng);
      if (r.ok) return { s: r.state, what: `plant ${pick}` };
    }
  }
  return null;
}

function nextEvent(s: GameState, now: number): number {
  const ts: number[] = [];
  s.plots.forEach((p, i) => {
    if (!p) return;
    const st = tileStatus(s, i, now);
    if (st.kind === 'growing' || st.kind === 'seeding') ts.push(now + st.remainingMs);
  });
  const wd = wellUpgradeDoneAt(s); if (wd !== null) ts.push(wd);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
  const hv = hiveStatus(s, now);
  if (hv.kind === 'building') ts.push(now + hv.remainingMs);
  if (hv.kind === 'built' && hv.nextHoneyInMs !== null) ts.push(now + hv.nextHoneyInMs);
  const rd = researchDoneAt(s); if (rd !== null) ts.push(rd);
  const wn = waterAt(s, now).nextInMs; if (wn !== null) ts.push(now + wn);
  for (const [at] of DROPS) if (at > now) { ts.push(at); break; }
  const t = Math.min(...ts.filter((x) => x > now));
  return Number.isFinite(t) ? t : now + HOUR;
}

/** The stay rung: time from now until the policy has a meaningful action (∞ if none within LOOK). */
function stayRung(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number): number {
  let u = now, st = s;
  while (u - now <= LOOK) {
    const n = nextEvent(st, u);
    st = settleTo(st, u, n); u = n;
    if (act(pol, bpol, st, u)) return u - now;
  }
  return Infinity;
}

/** The promise rung: the longest timer running (crops, builds, the study). */
function promise(s: GameState, now: number): number {
  const ts = [0];
  s.plots.forEach((p, i) => { if (!p) return; const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(st.remainingMs); });
  const wd = wellUpgradeDoneAt(s); if (wd !== null) ts.push(wd - now);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(pb.remainingMs);
  const hv = hiveStatus(s, now); if (hv.kind === 'building') ts.push(hv.remainingMs);
  const rd = researchDoneAt(s); if (rd !== null) ts.push(rd - now);
  return Math.max(...ts);
}
const growing = (s: GameState, now: number) => s.plots.some((p, i) => !!p && ['growing', 'seeding'].includes(tileStatus(s, i, now).kind));

/** Firsts the bot can reach (G2): each new plant planted, the gardener's gift, the first plot, the Hive, first honey,
 * first notes, Well 2, each chapter level and each knob's first level. (Not reached by the bot: Let it stay, friends,
 * the Meadow, going to seed, pairing.) */
function firstsOf(s: GameState, planted: Set<PlantId>, notesUsed: boolean): string[] {
  const out = [...planted].map((id) => `${PLANTS[id].emoji}`);
  if (tutorialDone(s)) out.push('gift');
  if (ownedPlots(s) > 1) out.push('plot');
  if (s.hive.built) out.push('Hive');
  if (s.hive.madeHoney || s.honey > 0) out.push('🍯');
  if (notesUsed) out.push('📖');
  if (s.well.level >= 1) out.push('Well 2');
  for (const id of s.research.done) out.push(RESEARCH[id].knob ? (RESEARCH[id].level === 1 ? id : '') : id);
  return out.filter(Boolean);
}

// ---------------------------------------------------------------- send-off fit (R6)
type Fit = 'ok' | 'water' | 'coins' | 'both' | 'plots' | 'none';
function sendOff(s: GameState, now: number, away: number): Fit {
  const lo = away / 2, hi = away * 2, inW = (ms: number) => ms >= lo && ms <= hi;
  // Running timers count (crops and builds and the study), as does anything startable now.
  const running: number[] = [];
  s.plots.forEach((p, i) => { if (!p) return; const st = tileStatus(s, i, now); if (st.kind === 'growing') running.push(st.remainingMs); });
  const pr = promise(s, now); running.push(pr);
  if (running.some(inW)) return 'ok';
  if (!isBuilding(s)) {
    const pb = plotBuildStatus(s, now);
    if (pb.kind === 'idle' && pb.next && s.coins >= pb.next.cost && inW(pb.next.buildMs)) return 'ok';
    const wl = WELL_LEVELS[s.well.level + 1];
    if (s.hive.built && wl && s.coins >= wl.cost && inW(wl.buildMs)) return 'ok';
    if (hiveStatus(s, now).kind === 'available' && s.coins >= HIVE.cost && inW(HIVE.buildMs)) return 'ok';
  }
  const g = researchGoal(s);
  if (g && !s.research.current && s.honey >= RESEARCH[g].cost && s.notes >= RESEARCH[g].notes && inW(RESEARCH[g].durationMs)) return 'ok';
  const w = waterAt(s, now).amount;
  const cands = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && inW(PLANTS[id].growMs));
  if (!cands.length) return 'none';
  const coinOk = (id: PlantId) => s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice, waterOk = (id: PlantId) => PLANTS[id].waterCost <= w;
  if (cands.some((id) => coinOk(id) && waterOk(id))) return freePlots(s).length ? 'ok' : 'plots';
  if (cands.some(coinOk)) return 'water';
  if (cands.some(waterOk)) return 'coins';
  return 'both';
}

// ---------------------------------------------------------------- one run
interface Visit {
  start: number; end: number; acts: number[]; firsts: [number, string][]; deadMs: number;
  leaveRung: number; leavePromise: number; capped: boolean; fit: Fit | null; away: number | null; arrival: GameState; fitArrival?: Fit;
}
interface Run { visits: Visit[]; gaps: number[]; gapAt: number[]; samples: { t: number; wait: number; promise: number }[]; marks: Record<number, number> }
const MARKS = [15, 30];

function runOne(pol: CropPolicy, bpol: BuildPolicy, x: number, visitsAt: number[], horizon: number, trace = false): Run {
  let s = newGame(0);
  let t = 0, here = true, vi = 0;
  const planted = new Set<PlantId>();
  let notesUsed = false;
  const seen = new Set<string>();
  const visits: Visit[] = [];
  let cur: Visit = { start: 0, end: 0, acts: [], firsts: [], deadMs: 0, leaveRung: 0, leavePromise: 0, capped: false, fit: null, away: null, arrival: s };
  const samples: Run['samples'] = [];
  const noteFirsts = () => {
    for (const f of firstsOf(s, planted, notesUsed)) if (!seen.has(f)) { seen.add(f); if (here) cur.firsts.push([t, f]); else pendingFirsts.push(f); }
  };
  let pendingFirsts: string[] = [];
  const marks: Record<number, number> = {};
  const advance = (to: number) => {
    for (const m of MARKS) if (t < m * MIN && m * MIN <= to && vi === 0) marks[m] = promise(settleTo(s, t, m * MIN), m * MIN);
    if (here && !growing(s, t) && !isBuilding(s) && !s.research.current && !s.hive.queue.length) cur.deadMs += to - t; // dead: nothing to do (act was null), nothing growing, builder idle
    s = settleTo(s, t, to); t = to;
    noteFirsts();
  };
  while (t < horizon) {
    if (here) {
      const a = act(pol, bpol, s, t);
      if (a) {
        if (a.what.startsWith('plant ')) planted.add(a.what.slice(6) as PlantId);
        if (a.what.endsWith('→ notes')) notesUsed = true;
        if (trace) console.log(mm(t), a.what, `🪙${a.s.coins}`, `💧${waterAt(a.s, t).amount}`);
        s = a.s; cur.acts.push(t);
        advance(t + THINK);
        continue;
      }
      const r = stayRung(pol, bpol, s, t);
      const capped = vi === 0 && t >= S1_CAP && horizon === S1_CAP;
      const bedtime = (t + r) % DAY >= 16 * HOUR || Math.floor((t + r) / DAY) > Math.floor(t / DAY); // 23:00: everyone sleeps
      if ((r <= x * MIN || (!STRICT && !tutorialDone(s))) && !capped && !bedtime && t + r < horizon) {
        if (vi === 0 && t < S1_CAP) samples.push({ t, wait: r, promise: promise(s, t) });
        while ((visitsAt[vi + 1] ?? Infinity) <= t + r) vi++; // a check-in inside a long visit is part of it
        let to = t + r;
        while (t < to) advance(Math.min(nextEvent(s, t), to));
        continue;
      }
      if (vi === 0) samples.push({ t, wait: r, promise: promise(s, t) });
      cur.end = t; cur.leaveRung = r; cur.leavePromise = promise(s, t); cur.capped = capped || t + r >= horizon;
      const next = visitsAt[vi + 1];
      if (next !== undefined && next < horizon) { cur.away = next - t; cur.fit = sendOff(s, t, next - t); cur.fitArrival = sendOff(cur.arrival, cur.start, next - cur.start); }
      if (trace) console.log(mm(t), `LEAVE (stay rung ${r === Infinity ? '∞' : mm(r)}, promise ${mm(cur.leavePromise)}${cur.fit ? `, send-off ${cur.fit}` : ''})`);
      visits.push(cur);
      here = false;
      if (horizon === S1_CAP) break;
    } else {
      const nextVisit = visitsAt[vi + 1] ?? horizon;
      advance(Math.min(nextEvent(s, t), nextVisit, horizon));
      if (t >= nextVisit && nextVisit < horizon) {
        vi++; here = true;
        cur = { start: t, end: t, acts: [], firsts: pendingFirsts.map((f) => [t, f] as [number, string]), deadMs: 0, leaveRung: 0, leavePromise: 0, capped: false, fit: null, away: null, arrival: s };
        pendingFirsts = [];
      }
    }
  }
  if (here) { cur.end = t; visits.push(cur); }
  // Session 1's gap list (R1): gaps between action clusters (actions within one tap of each other are one cluster).
  const acts = visits[0].acts, gaps: number[] = [], gapAt: number[] = [];
  for (let k = 1; k < acts.length; k++) { const g = acts[k] - acts[k - 1] - THINK; if (g > 1 * SEC) { gaps.push(g); gapAt.push(acts[k - 1]); } }
  return { visits, gaps, gapAt, samples, marks };
}

// ---------------------------------------------------------------- scoring
const median = (xs: number[]) => { const a = xs.filter((v) => !Number.isNaN(v)).sort((p, q) => p - q); return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN; };
const mm = (ms: number) => (ms === Infinity ? '∞' : ms >= HOUR ? `${Math.floor(ms / HOUR)}h${String(Math.round((ms % HOUR) / MIN)).padStart(2, '0')}` : ms >= MIN ? `${Math.floor(ms / MIN)}:${String(Math.round((ms % MIN) / SEC)).padStart(2, '0')}` : `${Math.round(ms / SEC)}s`);
const short = (ms: number) => (ms === Infinity ? '∞' : ms >= HOUR ? `${(ms / HOUR).toFixed(1)}h` : ms >= MIN ? `${Math.round(ms / MIN)}m` : `${Math.round(ms / SEC)}s`);

/** R1 on a gap list: each gap ≤ 3× the median of the previous three (ratio breaches, gaps over 30 s only); no step
 * from < 2 m to > 10 m (cliffs). Returns the breaches with the minute they start. */
function r1(run: Run): { ratio: string[]; cliffs: string[] } {
  const { gaps, gapAt } = run, ratio: string[] = [], cliffs: string[] = [];
  for (let k = 1; k < gaps.length; k++) {
    const prev = gaps.slice(Math.max(0, k - 3), k);
    const at = `@${Math.round(gapAt[k] / MIN)}`;
    if (gaps[k - 1] < 2 * MIN && gaps[k] > 10 * MIN) cliffs.push(`${short(gaps[k - 1])}→${short(gaps[k])}${at}`);
    else if (gaps[k] > 3 * median(prev) && gaps[k] > 30 * SEC) ratio.push(`${short(median(prev))}→${short(gaps[k])}${at}`);
  }
  return { ratio, cliffs };
}
/** R2: the stay rung by band (the wait the player is in at each moment, time-weighted median), the promise at 15 / 30 m. */
const BANDS: [number, number, number][] = [[0, 3, 0.5], [3, 10, 2], [10, 20, 5], [20, 40, 10], [40, 60, Infinity], [60, 120, Infinity]];
function r2(run: Run) {
  const band = BANDS.map(([a, b]) => {
    const ws: [number, number][] = [];
    for (const smp of run.samples) {
      if (smp.wait === Infinity) continue;
      const ov = Math.min(b * MIN, smp.t + smp.wait) - Math.max(a * MIN, smp.t);
      if (ov > 0) ws.push([smp.wait, ov]);
    }
    ws.sort((p, q) => p[0] - q[0]);
    const tot = ws.reduce((n, w) => n + w[1], 0);
    let acc = 0; for (const [w, ov] of ws) { acc += ov; if (acc >= tot / 2) return w; }
    return 0; // no waits at all in the band: busy the whole time
  });
  return { band, p15: run.marks[15] ?? 0, p30: run.marks[30] ?? 0 };
}

function sessionOne(lever: Lever, detail: boolean) {
  applyLever(lever); DROPS = ladderDrops(lever);
  const rows: { pol: CropPolicy; b: BuildPolicy; leave: number[]; promise: number[]; rung: number[]; firstGap: number; d1: number; inf: Run }[] = [];
  for (const pol of POLS) for (const b of BUILDS) {
    const leave: number[] = [], prom: number[] = [], rung: number[] = [];
    for (const x of XS) {
      const r = runOne(pol, b, x, [0], S1_CAP);
      const v = r.visits[0];
      leave.push(v.capped ? Infinity : v.end); prom.push(v.leavePromise); rung.push(v.leaveRung);
    }
    const inf = runOne(pol, b, 1e9, [0], S1_CAP);
    // D1 for session 1: the longest stretch present without a first (x = ∞ bot, first two hours).
    const fts = [0, ...inf.visits[0].firsts.map(([t]) => t), S1_CAP];
    let d1 = 0; for (let k = 1; k < fts.length; k++) d1 = Math.max(d1, fts[k] - fts[k - 1]);
    const firstGap = Math.max(...inf.visits[0].firsts.map(([t], k, a) => (k ? t - a[k - 1][0] : t)));
    rows.push({ pol, b, leave, promise: prom, rung, firstGap, d1, inf });
  }
  console.log(`\n=== ${lever.id}: ${lever.name}`);
  // R3: leave time per x.
  // R3: in order, each ≥ 5 m after the last, and the racer (x 20) does leave within the two hours (D9 ends it).
  const spread = (lv: number[]) => lv.every((l, k) => l !== Infinity && (k === 0 || l - lv[k - 1] >= 5 * MIN));
  const exits = (lv: number[]) => lv.filter((l, k) => k === 0 || l - lv[k - 1] >= 5 * MIN).length;
  const r3ok = rows.filter((r) => spread(r.leave)).length;
  const r4ok = rows.map((r) => XS.filter((x, k) => r.leave[k] !== Infinity && r.promise[k] >= 20 * MIN && r.promise[k] >= 2 * x * MIN).length);
  const r5 = XS.filter((x) => x <= 10).map((x) => rows.filter((r) => r.leave[XS.indexOf(x)] !== Infinity && r.rung[XS.indexOf(x)] <= 2 * x * MIN).length);
  const r1s = rows.map((r) => r1(r.inf));
  const r2s = rows.map((r) => r2(r.inf));
  const bandMed = BANDS.map((_, k) => median(r2s.map((z) => z.band[k])));
  const r2ok = rows.filter((_, i) => BANDS.slice(0, 4).every(([, , lim], k) => !(r2s[i].band[k] > lim * MIN)) && r2s[i].p15 >= 10 * MIN && r2s[i].p30 >= 30 * MIN).length;
  console.log(`  R3 leave minute by x = ${XS.join(' / ')} (∞ = still there at 2 h); pairs passing (distinct, ≥ 5 m apart, x 20 leaves by 2 h): ${r3ok}/${rows.length}; distinct exits per pair (of 5): ${rows.map((r) => exits(r.leave)).join(' ')}`);
  for (const r of rows) console.log(`     ${r.pol.padEnd(8)} ${r.b.padEnd(9)} ${r.leave.map((l) => (l === Infinity ? '  ∞ ' : String(Math.round(l / MIN)).padStart(4))).join(' ')}   promise at leave ${r.promise.map(short).join('/')} · rung ${r.rung.map(short).join('/')}`);
  console.log(`  R4 walk-aways on a promise (≥ 20 m and ≥ 2x), per pair: ${r4ok.join(' ')} (of ${XS.length})`);
  console.log(`  R5 x ≤ 10 leaves with an action within 2x, pairs per x ${XS.filter((x) => x <= 10).join('/')}: ${r5.join('/')} of ${rows.length}`);
  console.log(`  R1 (x = ∞ bot, 2 h): pairs with no cliff ${r1s.filter((z) => !z.cliffs.length).length}/${rows.length}, with no breach at all ${r1s.filter((z) => !z.cliffs.length && !z.ratio.length).length}/${rows.length}; cliffs (< 2 m → > 10 m) per pair: ${r1s.map((z) => z.cliffs.length).join(' ')}; first cliff: ${r1s.map((z) => z.cliffs[0] ?? '–').join(' · ')}`);
  console.log(`  R2 median wait by band ${BANDS.map(([a, b]) => `${a}–${b}`).join(' | ')}: ${bandMed.map(short).join(' | ')} (limits 30s | 2m | 5m | 10m) · promise @15 ${short(median(r2s.map((z) => z.p15)))} @30 ${short(median(r2s.map((z) => z.p30)))} · pairs passing ${r2ok}/${rows.length}`);
  console.log(`  G2/D1 session 1 (x = ∞): longest gap between firsts, median ${short(median(rows.map((r) => r.firstGap)))}, worst ${short(Math.max(...rows.map((r) => r.firstGap)))}`);
  if (detail) for (const r of rows) {
    console.log(`  --- ${r.pol} ${r.b}: gaps (first 2 h): ${r.inf.gaps.map(short).join(' ')}`);
    console.log(`      R1 ratio breaches: ${r1(r.inf).ratio.join(' ')} · cliffs: ${r1(r.inf).cliffs.join(' ') || 'none'}`);
    console.log(`      firsts: ${r.inf.visits[0].firsts.map(([t, f]) => `${f}@${Math.round(t / MIN)}`).join(' ')}`);
    console.log(`      R2 bands: ${r2(r.inf).band.map(short).join(' | ')}, promise @15 ${short(r2(r.inf).p15)} @30 ${short(r2(r.inf).p30)}`);
  }
  return { exits: rows.map((r) => exits(r.leave)), r3ok, r1: r1s.filter((z) => !z.cliffs.length).length, r2ok, rows: rows.length, leaveMed: XS.map((_, k) => median(rows.map((r) => r.leave[k]))) };
}

function profiles(lever: Lever) {
  applyLever(lever); DROPS = ladderDrops(lever);
  for (const p of PROFILES) {
    const agg = { s1: [] as number[], d1fit: [0, 0], d23fit: [0, 0], arrFit: [0, 0], miss: {} as Record<string, number>, g2d1: [0, 0], g2days: [] as number[], g3: 0,
      laterVisits: 0, noFirst: 0, d1later: [] as number[], dead: [] as number[], visitLen: [] as number[], firstsS1: [] as number[] };
    for (const pol of POLS) for (const b of BUILDS) for (let seed = 1; seed <= SEEDS; seed++) {
      const rng = seededRng(seed * 7919 + 17);
      const visitsAt = [0];
      for (let d = 0; d < 3; d++) for (const h of p.perDay) { const at = d * DAY + h * HOUR + (d || h ? Math.round((rng() * 2 - 1) * 10 * MIN) : 0); if (at > 0) visitsAt.push(at); }
      visitsAt.sort((a, c) => a - c);
      const r = runOne(pol, b, p.x, visitsAt, HORIZON);
      const [v0, ...later] = r.visits;
      agg.s1.push(v0.end); agg.firstsS1.push(v0.firsts.length);
      for (const v of r.visits) {
        if (v.fitArrival) { agg.arrFit[1]++; if (v.fitArrival === 'ok') agg.arrFit[0]++; }
        if (v.fit) { const arr = v.start < DAY ? agg.d1fit : agg.d23fit; arr[1]++; if (v.fit === 'ok') arr[0]++; else agg.miss[v.fit] = (agg.miss[v.fit] ?? 0) + 1; }
      }
      for (const v of later) {
        agg.laterVisits++; agg.dead.push(v.deadMs); agg.visitLen.push(v.end - v.start);
        if (v.firsts.length > 3) agg.g3++;
        if (v.start < DAY) { agg.g2d1[1]++; if (v.firsts.length) agg.g2d1[0]++; }
        // D1 later: longest stretch present without a first, as a share of the visit.
        const fts = [v.start, ...v.firsts.map(([t]) => t), v.end];
        let d1 = 0; for (let k = 1; k < fts.length; k++) d1 = Math.max(d1, fts[k] - fts[k - 1]);
        agg.d1later.push(d1); if (!v.firsts.length) agg.noFirst++;
      }
      for (const d of [1, 2]) agg.g2days.push(r.visits.reduce((n, v) => n + v.firsts.filter(([t]) => t >= d * DAY && t < (d + 1) * DAY).length, 0));
    }
    const pct = (a: number[]) => (a[1] ? `${Math.round((100 * a[0]) / a[1])}%` : '—');
    const daysWithFirst = agg.g2days.filter((n) => n > 0).length;
    console.log(`  ${p.id.padEnd(7)} S1 leaves ${short(median(agg.s1))} (${agg.firstsS1.length ? median(agg.firstsS1) : 0} firsts) · R6 fit day 1 ${pct(agg.d1fit)}, days 2–3 ${pct(agg.d23fit)} (misses ${Object.entries(agg.miss).map(([k, n]) => `${k} ${n}`).join(', ') || 'none'}; on arrival's 💧/🪙, days 1–3: ${pct(agg.arrFit)})` +
      ` · G2 day-1 later visits with a first ${pct(agg.g2d1)}, days 2–3 with a first ${daysWithFirst}/${agg.g2days.length} · G3 visits > 3 firsts ${agg.g3}/${agg.laterVisits}` +
      ` · later visit ${short(median(agg.visitLen))}, dead ${short(median(agg.dead))} (worst ${short(Math.max(0, ...agg.dead))}) · D1 later visits with no first ${Math.round((100 * agg.noFirst) / agg.laterVisits)}%, longest no-first stretch ${short(Math.max(...agg.d1later))}`);
  }
}

// ---------------------------------------------------------------- main
const t0 = Date.now();
if (process.env.TRACE) {
  const [pol, b, x, lid] = process.env.TRACE.split(',');
  const l = LEVERS.find((z) => z.id === (lid ?? 'base'))!;
  applyLever(l); DROPS = ladderDrops(l);
  const r = runOne(pol as CropPolicy, b as BuildPolicy, Number(x), [0], S1_CAP, true);
  console.log('gaps', r.gaps.map(short).join(' '));
  process.exit(0);
}
const arg = process.argv[2];
const chosen = arg ? LEVERS.filter((l) => l.id === arg) : LEVERS;
for (const l of chosen) {
  sessionOne(l, !!arg);
  if (arg || process.env.PROFILES || l.id === 'base' || ['pk5+tom', 'g20+tomL', 'g20+tomL+b8', 'ladder', 'ladder2'].includes(l.id)) {
    console.log('  Profiles (days 1–3; 4 crop × 2 build policies × ' + SEEDS + ' seeds):');
    profiles(l);
  }
}
console.log(`\n(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
