// Should placing an herb pot take the builder? (#37; design/proposals/2026-12-11-pot-time.md)
// Run: npx tsx tools/progression/pots.ts      (~1 min; report: design/sim/2026-12-11-pot-time.md)
//
// The BUILT game (src/game/ rules) from day 0 to day 21 for casual / regular / active, extended only as far as this question
// needs: after 🌿 Herbs 1 the bot places pots and grows basil in them (the real placePot / plantHerb rules; basil's
// ×1.5 speed is the real plotBoost). Variants:
//   flat 50 / A rising price (instant, like today)  ·  B: a pot is a builder job of 2 min / 15 min / 1 h (modelled here:
//   the build rules have no pot job), flat or rising price, with two builder orders: pot first, or plots/Well first.
// Control: same seed, no pots. Deterministic (seeded check-in jitter). Assumptions P1.. are in the report.

import { HOUR, PLANTS, PLANT_IDS, RESEARCH, WELL_LEVELS, PLOT_UNLOCKS, START, type PlantId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest } from '../../src/game/harvest';
import { researchStatus, startResearch, almanacOpen, hasResearched } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot } from '../../src/game/plotUnlocks';
import { isBuilding } from '../../src/game/buildSlot';
import { seedUnlocked } from '../../src/game/seeds';
import { isStuck } from '../../src/game/stuck';
import { placePot, plantHerb } from '../../src/game/pots';
import { CORNERS, cornerTiles } from '../../src/game/corners';

const MIN = 60_000, D = 24 * HOUR, DAYS = Number(process.env.POT_DAYS ?? 21);
const THINK = 2_000, IDLE = 60_000, CAP = 30 * MIN;
const CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'fruit' && PLANTS[id].kind !== 'herb');

interface Prof { name: string; times: number[] }
const PROFS: Prof[] = [
  { name: 'casual', times: [1, 13] },
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16] },
  { name: 'active', times: Array.from({ length: 17 }, (_, i) => i) },
];
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function checkins(p: Prof, R: () => number): number[] {
  const out: number[] = [];
  for (let d = 0; d < DAYS; d++) for (const h of p.times) out.push(Math.max(0, (d * 24 + h) * HOUR + (d || h ? (R() * 2 - 1) * 20 * MIN : 0)));
  return out.sort((a, b) => a - b);
}

export interface Variant {
  id: string; pots: boolean; prices: number[]; buildMs: number; order: 'potFirst' | 'buildsFirst';
  /** Pot ladder (#37, KC 2026-12-11): builder time per pot, by pots owned (capped at the last). Overrides buildMs. */
  times?: number[];
  /** The first pot comes free with Herbs 1: placed at once, no coins, no builder job (assumption Q1). */
  freeFirst?: boolean;
}
const FLAT = [50], RISING = [50, 75, 100, 150, 200, 300];
const price = (v: Variant, n: number) => v.prices[Math.min(n, v.prices.length - 1)];
const potMs = (v: Variant, n: number) => (v.times ? v.times[Math.min(n, v.times.length - 1)] : v.buildMs);

interface Run {
  herbsAt: number | null; busyAtHerbs: number | null; // ms of builder job left when Herbs 1 finished (0 = free)
  firstPotAt: number | null; firstBasilFullAt: number | null; pots: { t: number; tiles: number }[];
  loop: { t: number; we: number }[]; jobs: { t: number; kind: 'plot' | 'well' | 'pot' | 'hive'; ms: number }[];
  potFirstChoices: number; potChoices: number; // when the builder was free and both a pot and a plot/Well were affordable
  /** Each bought pot: when, its price, coins in hand, the cheapest open build (plot or Well), and coins sold so far. */
  buys: { t: number; n: number; price: number; coins: number; build: number; soldSoFar: number; wantedAt: number }[];
  sold: { t: number; sold: number }[];
}

export function play(v: Variant, prof: Prof, seed: number): Run {
  const R = rng(seed * 7919 + prof.times.length * 31);
  let s: GameState = newGame(0);
  const run: Run = { herbsAt: null, busyAtHerbs: null, firstPotAt: null, firstBasilFullAt: null, pots: [], loop: [], jobs: [], potFirstChoices: 0, potChoices: 0, buys: [], sold: [] };
  let sold = 0, spentH = 0, spentN = 0;
  let potJob: { corner: number; doneAt: number } | null = null;
  const builderBusy = (st: GameState, now: number) => isBuilding(st) || (potJob !== null && now < potJob.doneAt);
  const jobLeft = (st: GameState, now: number) => {
    const ts: number[] = [];
    const pb = plotBuildStatus(st, now); if (pb.kind === 'building') ts.push(pb.remainingMs);
    const wl = wellStatus(st, now); if (wl.kind === 'upgrading') ts.push(wl.remainingMs);
    const hs = hiveStatus(st, now); if (hs.kind === 'building') ts.push(hs.remainingMs);
    if (potJob && now < potJob.doneAt) ts.push(potJob.doneAt - now);
    return ts.length ? Math.max(...ts) : 0;
  };
  const goal = (st: GameState, now: number) => {
    const open = researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
    return open.sort((a, b) => a.cost + a.notes - (b.cost + b.notes))[0] ?? null;
  };
  const queued = (st: GameState) => st.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  /** Where the next pot goes: the corner adding the most owned plots not yet next to a pot (needs ≥ 2 new). */
  const nextCorner = (st: GameState): { corner: number; tiles: number } | null => {
    const covered = new Set<number>();
    st.pots.forEach((p, c) => { if (p) cornerTiles(c).forEach((t) => covered.add(t)); });
    if (potJob) cornerTiles(potJob.corner).forEach((t) => covered.add(t));
    let best: { corner: number; tiles: number } | null = null;
    for (let c = 0; c < CORNERS; c++) {
      if (st.pots[c] || potJob?.corner === c) continue;
      const n = cornerTiles(c).filter((t) => st.owned[t] && !covered.has(t)).length;
      if (n >= 2 && (!best || n > best.tiles)) best = { corner: c, tiles: n };
    }
    return best;
  };
  const potsOwned = (st: GameState) => st.pots.filter(Boolean).length + (potJob ? 1 : 0);
  const wantPot = (st: GameState) => v.pots && hasResearched(st, 'herbs1') ? nextCorner(st) : null;
  let wantedSince: number | null = null; // when the next pot first had a corner and the builder was free (for Q2's wait for coins)
  const cheapestBuild = (st: GameState, now: number) => {
    const pb = plotBuildStatus(st, now), ws = wellStatus(st, now);
    return Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
  };
  const tryPot = (now: number): boolean => {
    const c = wantPot(s);
    if (!c) return false;
    const n = potsOwned(s);
    if (v.freeFirst && n === 0 && !potJob) { // Q1: the free pot arrives with Herbs 1
      const pots = s.pots.slice(); pots[c.corner] = { herb: null };
      s = { ...s, pots };
      run.pots.push({ t: now, tiles: c.tiles });
      if (run.firstPotAt === null) run.firstPotAt = now;
      return true;
    }
    if (wantedSince === null && (v.buildMs === 0 && !v.times || !builderBusy(s, now))) wantedSince = now;
    const cost = price(v, n);
    if (s.coins < cost + PLANTS.basil.seedPrice + 30) return false; // P3: keep enough for the basil that goes in it, and seeds
    const buy = { t: now, n: n + 1, price: cost, coins: s.coins, build: cheapestBuild(s, now), soldSoFar: sold, wantedAt: wantedSince ?? now };
    if (v.buildMs === 0 && !v.times) {
      run.buys.push(buy); wantedSince = null;
      const r = placePot({ ...s, coins: s.coins + 50 - cost }, c.corner, now); // the build charges 50: pay the rising price instead
      if (!r.ok) return false;
      s = r.state;
      run.pots.push({ t: now, tiles: c.tiles });
      if (run.firstPotAt === null) run.firstPotAt = now;
      return true;
    }
    if (builderBusy(s, now)) return false;
    run.buys.push(buy); wantedSince = null;
    s = { ...s, coins: s.coins - cost };
    const ms = potMs(v, n);
    potJob = { corner: c.corner, doneAt: now + ms };
    run.jobs.push({ t: now, kind: 'pot', ms });
    return true;
  };
  const finishPotJob = (now: number) => {
    if (!potJob || now < potJob.doneAt) return;
    const pots = s.pots.slice(); pots[potJob.corner] = { herb: null };
    s = { ...s, pots };
    run.pots.push({ t: potJob.doneAt, tiles: cornerTiles(potJob.corner).filter((t) => s.owned[t]).length });
    if (run.firstPotAt === null) run.firstPotAt = potJob.doneAt;
    potJob = null;
  };

  // P5: the build's isStuck counts a potted herb as a way out (pick it for coins); this bot never picks herbs, so its guards ignore them.
  const isStuckBot = (st: GameState, now: number) => isStuck({ ...st, pots: st.pots.map(() => null) }, now);
  const step = (now: number, nextAt: number): boolean => {
    s = settle(s, now);
    finishPotJob(now);
    if (run.herbsAt === null && hasResearched(s, 'herbs1')) {
      const done = s.research.done.includes('herbs1') ? now : now; // seen at this check-in
      run.herbsAt = done; run.busyAtHerbs = jobLeft(s, now);
    }
    const horizon = Math.max(10_000, nextAt - now);
    // 1. harvest (as the gift-size bot: bees while honey is short, notes while notes are short)
    const g = goal(s, now);
    const gn = researchStatus(s, now).items.filter((i) => i.status === 'available' && RESEARCH[i.id].notes > 0).map((i) => RESEARCH[i.id]).sort((a, b) => a.notes - b.notes)[0];
    const honeyNeed = g ? g.cost - s.honey - queued(s) : 0, notesNeed = gn ? gn.notes - s.notes : 0;
    const pb = plotBuildStatus(s, now), ws = wellStatus(s, now);
    const nextBuild = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const reserve = nextBuild <= 300 ? nextBuild : 100;
    for (let i = 0; i < s.plots.length; i++) {
      const p = s.plots[i];
      if (!p || tileStatus(s, i, now).kind !== 'ready') continue;
      const def = PLANTS[p.plant];
      const tries: ('bees' | 'notes' | 'sell')[] = [];
      if (def.honey !== undefined && honeyNeed > 0 && s.hive.built) tries.push('bees');
      if (notesNeed > 0 && almanacOpen(s) && s.coins >= reserve) tries.push('notes');
      tries.push('sell');
      for (const use of tries) {
        const r = harvest(s, i, now, use);
        if (!r.ok || (use !== 'sell' && isStuckBot(r.state, now))) continue;
        s = r.state;
        if (use === 'sell') sold += def.sellPrice;
        return true;
      }
    }
    // 2. research
    if (g && !s.research.current) {
      const r = startResearch(s, g.id, now);
      if (r.ok) { s = r.state; spentH += g.cost; spentN += g.notes; return true; }
    }
    // 3. basil into an empty pot (P4: herbs are the point of the pot; picked never, so it keeps helping)
    for (let c = 0; c < CORNERS; c++) {
      if (!s.pots[c] || s.pots[c]!.herb) continue;
      const r = plantHerb(s, c, 'basil', now);
      if (r.ok) { s = r.state; if (run.firstBasilFullAt === null) run.firstBasilFullAt = now + PLANTS.basil.growMs; return true; }
    }
    // 4. the hive
    if (s.hive.buildStartedAt === null && !s.hive.built) {
      const r = buildHive(s, now);
      if (r.ok && !isStuckBot(r.state, now) && !builderBusy(s, now)) { s = r.state; run.jobs.push({ t: now, kind: 'hive', ms: 10 * MIN }); return true; }
    }
    // 5. pots that don't need the builder, or pot-first builder order
    const potAffordable = !!wantPot(s) && s.coins >= price(v, potsOwned(s)) + PLANTS.basil.seedPrice + 30;
    const buildAffordable = !builderBusy(s, now) && Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity) <= s.coins;
    const timed = v.buildMs > 0 || !!v.times;
    if (timed && potAffordable && buildAffordable && !builderBusy(s, now)) { run.potChoices++; if (v.order === 'potFirst') run.potFirstChoices++; }
    if (v.freeFirst && potsOwned(s) === 0 && wantPot(s)) { if (tryPot(now)) return true; }
    if (!timed || v.order === 'potFirst') if (tryPot(now)) return true;
    // 6. plant (as tools/sim.ts's smart player)
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now);
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w.amount && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      const fits = CROPS.filter((id) => ok(id) && PLANTS[id].growMs <= horizon);
      const growingFlowers = s.plots.filter((p) => p && PLANTS[p.plant].honey !== undefined).length;
      const hiveRoom = s.hive.built ? hiveCapacity(s) - s.hive.queue.length - growingFlowers : 0;
      let pick: PlantId | undefined;
      if (s.harvested.pumpkin < 1 && ok('pumpkin') && !s.plots.some((p) => p && p.plant === 'pumpkin')) pick = 'pumpkin';
      if (!pick && honeyNeed > 0 && hiveRoom > 0) pick = fits.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
      if (!pick) {
        const per = w.amount / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per && !PLANTS[id].honey);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.filter((id) => !PLANTS[id].honey).sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      if (pick) { const r = buyAndPlant(s, free[0], pick, now, R); if (r.ok) { s = r.state; return true; } }
    }
    // 7. builds: a plot, then the well (the pot job waits its turn under buildsFirst)
    if (!builderBusy(s, now)) {
      const pc = plotBuildStatus(s, now);
      const up = unlockPlot(s, now); if (up.ok && !isStuckBot(up.state, now)) { s = up.state; if (pc.kind === 'idle' && pc.next) run.jobs.push({ t: now, kind: 'plot', ms: pc.next.buildMs }); return true; }
      const wl = wellStatus(s, now);
      const wu = upgradeWell(s, now); if (wu.ok && !isStuckBot(wu.state, now)) { s = wu.state; if (wl.kind === 'idle' && wl.next) run.jobs.push({ t: now, kind: 'well', ms: wl.next.buildMs }); return true; }
    }
    if (timed && v.order === 'buildsFirst') if (tryPot(now)) return true;
    return false;
  };
  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((p, i) => { if (p) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    if (potJob) ts.push(potJob.doneAt);
    return ts.length ? Math.min(...ts) : Infinity;
  };
  const times = checkins(prof, R);
  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], run.loop.length ? run.loop[run.loop.length - 1].t : 0);
    const nextAt = times[k + 1] ?? now + 12 * HOUR, start = now;
    while (now - start < CAP) {
      if (step(now, nextAt)) { now += THINK; continue; }
      const t = Math.max(now + 1_000, nextEvent(now));
      if (t - now > IDLE) break;
      now = t;
    }
    const st = settle(s, now);
    run.loop.push({ t: now, we: sold / 12 + st.honey + spentH + st.notes + spentN });
    run.sold.push({ t: now, sold });
  }
  return run;
}

// ---------------------------------------------------------------- runner
const SEEDS = Array.from({ length: 12 }, (_, i) => i + 1);
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const at = (r: Run, t: number) => [...r.loop].reverse().find((x) => x.t <= t)?.we ?? 0;
const h = (ms: number) => (ms >= HOUR ? `${(ms / HOUR).toFixed(1)} h` : `${Math.round(ms / MIN)} min`);
const V = (id: string, pots: boolean, prices: number[], buildMs: number, order: Variant['order'] = 'buildsFirst'): Variant => ({ id, pots, prices, buildMs, order });
const VARIANTS: Variant[] = [
  V('control (no pots)', false, FLAT, 0),
  V('today: instant, 50', true, FLAT, 0),
  V('A: instant, rising', true, RISING, 0),
  ...[2 * MIN, 15 * MIN, HOUR].flatMap((ms) => [
    V(`B ${h(ms)}, 50, builds first`, true, FLAT, ms, 'buildsFirst'),
    V(`B ${h(ms)}, 50, pot first`, true, FLAT, ms, 'potFirst'),
    V(`B ${h(ms)}, rising, builds first`, true, RISING, ms, 'buildsFirst'),
  ]),
];

if (process.argv[1]?.endsWith('pots.ts') && !process.env.POT_LADDER) {
  for (const p of PROFS) {
    const control = SEEDS.map((sd) => play(VARIANTS[0], p, sd));
    const herbsDay = control.map((r) => r.herbsAt).filter((x): x is number => x !== null);
    console.log(`\n-- ${p.name}: Herbs 1 done by day ${DAYS} in ${herbsDay.length}/12 seeds, median day ${(herbsDay.sort((a, b) => a - b)[Math.floor(herbsDay.length / 2)] / D).toFixed(1)}`);
    console.log('variant | builder busy at Herbs 1 (share · median left) | wait to 1st pot · 1st basil helping | pots d+7 · d+14 | loop gain vs control d+3 · d+7 · d+14 | builder jobs d+0–14 plot/well/pot | moments a pot and a build were both open (builder free, both affordable)');
    for (const v of VARIANTS.slice(1)) {
      const rows = SEEDS.map((sd, i) => {
        const r = play(v, p, sd), c = control[i];
        if (r.herbsAt === null) return null;
        const t0 = r.herbsAt;
        const gain = (d: number) => (at(r, t0 + d * D) - at(r, t0)) / Math.max(1, at(c, t0 + d * D) - at(c, t0)) - 1;
        const win = r.jobs.filter((j) => j.t >= t0 && j.t < t0 + 14 * D);
        return {
          busy: (r.busyAtHerbs ?? 0) > 0, left: r.busyAtHerbs ?? 0,
          wait: r.firstPotAt === null ? Infinity : r.firstPotAt - t0, basil: r.firstBasilFullAt === null ? Infinity : r.firstBasilFullAt - t0,
          p7: r.pots.filter((x) => x.t < t0 + 7 * D).length, p14: r.pots.filter((x) => x.t < t0 + 14 * D).length,
          g3: gain(3), g7: gain(7), g14: gain(14),
          jobs: ['plot', 'well', 'pot'].map((k) => win.filter((j) => j.kind === k).length),
          choices: r.potChoices,
        };
      }).filter((x): x is NonNullable<typeof x> => x !== null);
      const med = (xs: number[]) => { const a = xs.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; };
      const busy = rows.filter((x) => x.busy);
      const pc = (x: number) => `${x >= 0 ? '+' : ''}${(100 * x).toFixed(0)}%`;
      console.log(`${v.id.padEnd(30)} | ${Math.round(100 * busy.length / rows.length)}% · ${busy.length ? h(med(busy.map((x) => x.left))) : '—'} | ${h(med(rows.map((x) => x.wait)))} · ${h(med(rows.map((x) => x.basil)))} | ${mean(rows.map((x) => x.p7)).toFixed(1)} · ${mean(rows.map((x) => x.p14)).toFixed(1)} | ${pc(mean(rows.map((x) => x.g3)))} · ${pc(mean(rows.map((x) => x.g7)))} · ${pc(mean(rows.map((x) => x.g14)))} | ${[0, 1, 2].map((k) => mean(rows.map((x) => x.jobs[k])).toFixed(1)).join('/')} | ${mean(rows.map((x) => x.choices)).toFixed(1)}`);
    }
  }
}
export { WELL_LEVELS, PLOT_UNLOCKS, START };

// ---------------------------------------------------------------- #37 follow-up: KC's pot ladder (POT_LADDER=1)
// Report: design/sim/2026-12-11-pot-ladder.md. Run: POT_LADDER=1 POT_DAYS=35 npx tsx tools/progression/pots.ts
// Q1: does the free first pot with Herbs 1 matter? Q2: does a cost ladder stay a real coin decision in weeks 2–4?
const KC_TIMES = [2 * MIN, 5 * MIN, 15 * MIN, 30 * MIN];
const LADDERS: Record<string, number[]> = {
  'designer 50→300': RISING,
  ...(process.env.POT_LADDERS ? JSON.parse(process.env.POT_LADDERS) as Record<string, number[]> : {}),
};
if (process.argv[1]?.endsWith('pots.ts') && process.env.POT_LADDER) {
  const LV = (id: string, prices: number[], freeFirst: boolean, order: Variant['order']): Variant => ({ id, pots: true, prices, buildMs: 0, order, times: KC_TIMES, freeFirst });
  const variants: Variant[] = Object.entries(LADDERS).flatMap(([name, prices]) => [
    LV(`${name}, bought first`, prices, false, 'potFirst'),
    LV(`${name}, free first`, prices, true, 'potFirst'),
    LV(`${name}, bought first, builds first`, prices, false, 'buildsFirst'),
    LV(`${name}, free first, builds first`, prices, true, 'buildsFirst'),
  ]);
  const med = (xs: number[]) => { const a = xs.filter((x) => Number.isFinite(x)).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; };
  const pc = (x: number) => `${x >= 0 ? '+' : ''}${(100 * x).toFixed(0)}%`;
  const soldAt = (r: Run, t: number) => [...r.sold].reverse().find((x) => x.t <= t)?.sold ?? 0;
  for (const p of PROFS) {
    const control = SEEDS.map((sd) => play(VARIANTS[0], p, sd));
    console.log(`\n-- ${p.name} (${DAYS} days)`);
    console.log('variant | busy at Herbs 1 | 1st pot wait (all · busy seeds) | 1st basil helping | pots d+7·d+14·d+28 | loop gain d+7·d+14 | 1 day\'s coins at Herbs 1');
    for (const v of variants) {
      const rows = SEEDS.map((sd, i) => {
        const r = play(v, p, sd), c = control[i];
        if (r.herbsAt === null) return null;
        const t0 = r.herbsAt;
        const gain = (d: number) => (at(r, t0 + d * D) - at(r, t0)) / Math.max(1, at(c, t0 + d * D) - at(c, t0)) - 1;
        const perDay = (t: number) => (soldAt(r, t) - soldAt(r, t - 3 * D)) / 3;
        return { r, t0, busy: (r.busyAtHerbs ?? 0) > 0, wait: r.firstPotAt === null ? Infinity : r.firstPotAt - t0, basil: r.firstBasilFullAt === null ? Infinity : r.firstBasilFullAt - t0,
          pots: [7, 14, 28].map((d) => r.pots.filter((x) => x.t < t0 + d * D).length), g7: gain(7), g14: gain(14), day0: perDay(t0), perDay };
      }).filter((x): x is NonNullable<typeof x> => x !== null);
      const busy = rows.filter((x) => x.busy);
      console.log(`${v.id.padEnd(44)} | ${Math.round(100 * busy.length / rows.length)}% | ${h(med(rows.map((x) => x.wait)))} · ${busy.length ? h(med(busy.map((x) => x.wait))) : '—'} | ${h(med(rows.map((x) => x.basil)))} | ${[0, 1, 2].map((k) => mean(rows.map((x) => x.pots[k])).toFixed(1)).join('·')} | ${pc(mean(rows.map((x) => x.g7)))} · ${pc(mean(rows.map((x) => x.g14)))} | ${Math.round(med(rows.map((x) => x.day0)))}`);
      if (process.env.BUYS) {
        // Q2: each bought pot, by its number: median day (after Herbs 1), price as a share of a day's coins then, coins in hand,
        // cheapest open build, the wait for coins (from wanting it with the builder free), and how often both were affordable at once.
        for (let n = 1; n <= 8; n++) {
          const b = rows.flatMap((x) => x.r.buys.filter((y) => y.n === n).map((y) => ({ ...y, t0: x.t0, day: x.perDay(y.t) })));
          if (!b.length) continue;
          const both = b.filter((y) => y.coins >= y.price + y.build + PLANTS.basil.seedPrice + 30).length;
          console.log(`     pot ${n}: ${b.length}/${rows.length} seeds · day +${med(b.map((y) => (y.t - y.t0) / D)).toFixed(1)} (game day ${med(b.map((y) => y.t / D)).toFixed(1)}) · price ${b[0].price} = ${Math.round(100 * med(b.map((y) => y.price / Math.max(1, y.day))))}% of a day's coins (${Math.round(med(b.map((y) => y.day)))}/day) · in hand ${Math.round(med(b.map((y) => y.coins)))} · next build ${med(b.map((y) => y.build))} · waited ${h(med(b.map((y) => y.t - y.wantedAt)))} · could afford pot + build: ${Math.round(100 * both / b.length)}%`);
        }
      }
    }
  }
}
