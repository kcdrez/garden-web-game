// Is snipping (picking) a basil ever worth it, or is "never snip" solved? (proposal 2026-12-10-phase2-friends-herbs.md, item 7)
// Run: npx tsx tools/progression/herb-snip.ts      (report: design/sim/2026-12-10-herb-snip.md)
//
// The BUILT game (today's src/game/ rules: the free pot with Herbs 1, buildPot, setDownPot, plantHerb, pickHerb, plotBoost)
// for casual / regular / active, days 0 to SNIP_DAYS. The bot is the pots.ts bot (harvest, research cheapest-first, plant,
// plots and Well), with pots placed and built through the real rules, basil only. Snip policies:
//   never · sell (whenever ready) · notes (📖 when a research is short of notes, else sell) · smart (only when no growing
//   neighbour would be ready after the next check-in because of it).
// Each snip is costed against the same moment unsnipped: the growth its neighbours lose (in normal-growth ms, valued at
// the crop's sell price per ms of its grow time) and whether a neighbour slips past the next check-in.
// Variants (tool-side overrides of PLANTS.basil, never src/): sell price and regrow time. Deterministic (seeded jitter).

import { HIVE, HOUR, PLANTS, PLANT_IDS, RESEARCH, type PlantId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest, notesValue } from '../../src/game/harvest';
import { researchStatus, startResearch, almanacOpen, hasResearched, notesOpen } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot } from '../../src/game/plotUnlocks';
import { isBuilding } from '../../src/game/buildSlot';
import { seedUnlocked } from '../../src/game/seeds';
import { isStuck } from '../../src/game/stuck';
import { plantHerb, pickHerb } from '../../src/game/pots';
import { buildPot, nextPot, potBuildStatus } from '../../src/game/potBuilds';
import { setDownPot } from '../../src/game/loosePots';
import { plotBoost } from '../../src/game/herbs';
import { growthAt, growTime, plotStatus } from '../../src/game/growth';
import { CORNERS, cornerTiles } from '../../src/game/corners';

const MIN = 60_000, D = 24 * HOUR, DAYS = Number(process.env.SNIP_DAYS ?? 42), WINDOW = 14 * D;
const AWARE = !!process.env.AWARE;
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

type Policy = 'never' | 'sell' | 'notes' | 'smart';
interface Snip { t: number; corner: number; use: 'sell' | 'notes'; gain: number; neighbours: number; growing: number; lostMs: number; lostValue: number; slipped: number }
interface Run {
  herbsAt: number | null; snips: Snip[];
  coinsIn: { t: number; v: number }[]; // cumulative coins earned (crops sold + snips sold), at each check-in end
  notesIn: { t: number; v: number }[]; harvests: { t: number; v: number }[]; research: { t: number; v: number }[];
  readyChecks: number; // check-ins where a basil was ready (a snip was possible)
}

export function play(policy: Policy, prof: Prof, seed: number): Run {
  const R = rng(seed * 7919 + prof.times.length * 31);
  let s: GameState = newGame(0);
  const run: Run = { herbsAt: null, snips: [], coinsIn: [], notesIn: [], harvests: [], research: [], readyChecks: 0 };
  let coinsIn = 0, notesIn = 0, harvests = 0;
  const goal = (st: GameState, now: number) => {
    const open = researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
    return open.sort((a, b) => a.cost + a.notes - (b.cost + b.notes))[0] ?? null;
  };
  const notesShort = (st: GameState, now: number) => {
    const gn = researchStatus(st, now).items.filter((i) => i.status === 'available' && RESEARCH[i.id].notes > 0).map((i) => RESEARCH[i.id]).sort((a, b) => a.notes - b.notes)[0];
    return gn ? gn.notes - st.notes : 0;
  };
  const queued = (st: GameState) => st.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  /** The corner adding the most owned plots not yet next to a pot (≥ 2 new), as pots.ts (P4). */
  const nextCorner = (st: GameState): number | null => {
    const covered = new Set<number>();
    st.pots.forEach((p, c) => { if (p) cornerTiles(c).forEach((t) => covered.add(t)); });
    if (st.potBuild) cornerTiles(st.potBuild.corner).forEach((t) => covered.add(t));
    let best: number | null = null, bestN = 0;
    for (let c = 0; c < CORNERS; c++) {
      if (st.pots[c] || st.potBuild?.corner === c) continue;
      const n = cornerTiles(c).filter((t) => st.owned[t] && !covered.has(t)).length;
      if (n >= 2 && n > bestN) { best = c; bestN = n; }
    }
    return best;
  };
  // The build's isStuck counts a potted herb as a way out; the bot's guards ignore herbs (as pots.ts P5).
  const isStuckBot = (st: GameState, now: number) => isStuck({ ...st, pots: st.pots.map(() => null) }, now);

  /** Cost of snipping this corner now: neighbours' lost growth over the regrow pause, and slips past the next check-in. */
  const costOf = (before: GameState, after: GameState, corner: number, now: number, nextAt: number) => {
    let growing = 0, lostMs = 0, lostValue = 0, slipped = 0, neighbours = 0;
    const end = now + growTime(after.pots[corner]!.herb!);
    for (const tile of cornerTiles(corner)) {
      if (!before.owned[tile]) continue;
      neighbours++;
      const st0 = tileStatus(before, tile, now);
      if (st0.kind !== 'growing') continue;
      growing++;
      const p0 = before.plots[tile]!, p1 = after.plots[tile]!;
      const T = Math.min(end, now + st0.remainingMs);
      const lost = growthAt(p0, plotBoost(before, tile), T) - growthAt(p1, plotBoost(after, tile), T);
      lostMs += lost; lostValue += PLANTS[p0.plant].sellPrice * lost / growTime(p0);
      const st1 = tileStatus(after, tile, now);
      const r1 = st1.kind === 'growing' ? st1.remainingMs : 0;
      if (now + st0.remainingMs <= nextAt && now + r1 > nextAt) slipped++;
    }
    return { growing, lostMs, lostValue, slipped, neighbours };
  };

  const snipStep = (now: number, nextAt: number): boolean => {
    if (policy === 'never') return false;
    for (let c = 0; c < CORNERS; c++) {
      const herb = s.pots[c]?.herb;
      if (!herb || plotStatus(herb, now).kind !== 'ready') continue;
      const use: 'sell' | 'notes' = policy === 'notes' && notesOpen(s) && notesShort(s, now) > 0 ? 'notes' : 'sell';
      const r = pickHerb(s, c, now, use);
      if (!r.ok) continue;
      if (policy === 'smart' && costOf(s, r.state, c, now, nextAt).slipped > 0) continue;
      const gain = use === 'sell' ? PLANTS.basil.sellPrice : notesValue('basil');
      const neighbours = cornerTiles(c).filter((tile) => s.owned[tile]).length;
      run.snips.push({ t: now, corner: c, use, gain, neighbours, growing: 0, lostMs: 0, lostValue: 0, slipped: 0 });
      if (use === 'sell') coinsIn += gain; else notesIn += gain;
      s = r.state;
      return true;
    }
    return false;
  };

  const step = (now: number, nextAt: number, late: boolean): boolean => {
    s = settle(s, now);
    if (run.herbsAt === null && hasResearched(s, 'herbs1')) run.herbsAt = now;
    const horizon = Math.max(10_000, nextAt - now);
    const g = goal(s, now);
    const honeyNeed = g ? g.cost - s.honey - queued(s) : 0, notesNeed = notesShort(s, now);
    const pb = plotBuildStatus(s, now), ws = wellStatus(s, now);
    const nextBuild = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const reserve = nextBuild <= 300 ? nextBuild : 100;
    // 1. harvest
    for (let i = 0; i < s.plots.length; i++) {
      const p = s.plots[i];
      if (!p || tileStatus(s, i, now).kind !== 'ready') continue;
      const def = PLANTS[p.plant];
      const tries: ('bees' | 'notes' | 'sell')[] = [];
      if (def.honey !== undefined && honeyNeed > 0 && s.hive.built) tries.push('bees');
      if (notesNeed > 0 && almanacOpen(s) && s.coins >= reserve) tries.push('notes');
      tries.push('sell');
      for (const use of tries) {
        const before = s.notes;
        const r = harvest(s, i, now, use);
        if (!r.ok || (use !== 'sell' && isStuckBot(r.state, now))) continue;
        s = r.state; harvests++;
        if (use === 'sell') coinsIn += def.sellPrice;
        if (use === 'notes') notesIn += s.notes - before;
        return true;
      }
    }
    // 2. snips: "sell" and "notes" snip the moment the basil is ready (between plantings, before replanting);
    //    "smart" waits until the check-in's planting is done and snips only if no neighbour slips past the next check-in.
    if (policy !== 'smart' && snipStep(now, nextAt)) return true;
    // 3. research
    if (g && !s.research.current) {
      const r = startResearch(s, g.id, now);
      if (r.ok) { s = r.state; return true; }
    }
    // 4. pots: set the loose (gift) pot down; basil into empty pots; build more pots (pot first, as the pot-ladder sim)
    if (s.loosePots > 0) { const c = nextCorner(s); if (c !== null) { const r = setDownPot(s, c, now); if (r.ok) { s = r.state; return true; } } }
    for (let c = 0; c < CORNERS; c++) {
      if (!s.pots[c] || s.pots[c]!.herb) continue;
      const r = plantHerb(s, c, 'basil', now);
      if (r.ok) { s = r.state; return true; }
    }
    if (hasResearched(s, 'herbs1') && !isBuilding(s) && potBuildStatus(s, now).kind === 'idle') {
      const c = nextCorner(s);
      if (c !== null && s.coins >= nextPot(s).cost + PLANTS.basil.seedPrice + 30) { const r = buildPot(s, c, now); if (r.ok) { s = r.state; return true; } }
    }
    // 5. the hive
    if (s.hive.buildStartedAt === null && !s.hive.built && !isBuilding(s)) {
      const r = buildHive(s, now);
      if (r.ok && !isStuckBot(r.state, now)) { s = r.state; return true; }
    }
    // 6. plant (as tools/sim.ts's smart player)
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now);
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w.amount && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      // AWARE=1: a basil-aware planter (assumption A3) fills the plots basil is helping first, and counts the help in
      // what fits before the next check-in (a 1.5× plot fits a crop 1.5× as long). Default: basil is ignored when choosing.
      const speed = (tile: number) => { const b = plotBoost(s, tile); return AWARE && b && b.from <= now ? b.factor : 1; };
      free.sort((a, b) => speed(b) - speed(a));
      const fits = CROPS.filter((id) => ok(id) && PLANTS[id].growMs / speed(free[0]) <= horizon);
      const growingFlowers = s.plots.filter((p) => p && PLANTS[p.plant].honey !== undefined).length;
      const hiveRoom = s.hive.built ? hiveCapacity(s) - s.hive.queue.length - growingFlowers : 0;
      let pick: PlantId | undefined;
      if (s.harvested.pumpkin < 1 && ok('pumpkin') && !s.plots.some((p) => p && p.plant === 'pumpkin')) pick = 'pumpkin';
      // The gardener's gift sunflower: its bloom opens the hive, so plant it first (as midgame-coins.ts M14).
      if (!pick && !s.hive.unlocked && !s.hive.built && s.seeds[HIVE.opensWithBloom] > 0 && ok(HIVE.opensWithBloom) && !s.plots.some((p) => p && p.plant === HIVE.opensWithBloom)) pick = HIVE.opensWithBloom;
      if (!pick && honeyNeed > 0 && hiveRoom > 0) pick = fits.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
      if (!pick) {
        const per = w.amount / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per && !PLANTS[id].honey);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.filter((id) => !PLANTS[id].honey).sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      if (pick) { const r = buyAndPlant(s, free[0], pick, now, R); if (r.ok) { s = r.state; return true; } }
    }
    // 7. builds: a plot, then the well
    if (!isBuilding(s)) {
      const up = unlockPlot(s, now); if (up.ok && !isStuckBot(up.state, now)) { s = up.state; return true; }
      const wu = upgradeWell(s, now); if (wu.ok && !isStuckBot(wu.state, now)) { s = wu.state; return true; }
    }
    // 8. smart snips, once the rest of the check-in is done (only at the end of the visit, not mid-wait)
    if (policy === 'smart' && late && snipStep(now, nextAt)) return true;
    return false;
  };
  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((p, i) => { if (p) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const ps = potBuildStatus(s, now); if (ps.kind === 'building') ts.push(now + ps.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    s.pots.forEach((p) => { if (p?.herb) { const st = plotStatus(p.herb, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
    return ts.length ? Math.min(...ts) : Infinity;
  };
  /**
   * The snip ledger, at the end of each check-in: for every pot still regrowing after a snip, compare each growing neighbour
   * with the same garden where that basil was fully grown at the snip (the counterfactual). This counts the crops planted
   * right after the snip (between plantings), which an at-the-moment check misses. Each crop is costed once per snip.
   */
  const costed = new Set<string>();
  const ledger = (now: number, nextAt: number) => {
    for (const sn of run.snips) {
      const herb = s.pots[sn.corner]?.herb;
      if (!herb || herb.plantedAt !== sn.t || plotStatus(herb, now).kind === 'ready') continue;
      const pots = s.pots.slice();
      pots[sn.corner] = { herb: { ...herb, plantedAt: herb.plantedAt - growTime(herb) } };
      const cf: GameState = { ...s, pots };
      const fullAt = herb.plantedAt + growTime(herb);
      for (const tile of cornerTiles(sn.corner)) {
        const plot = s.plots[tile];
        const key = `${sn.t}:${sn.corner}:${tile}:${plot?.plantedAt}`;
        if (!plot || costed.has(key)) continue;
        const st = tileStatus(s, tile, now), stCf = tileStatus(cf, tile, now);
        if (st.kind !== 'growing') continue;
        const rCf = stCf.kind === 'growing' ? stCf.remainingMs : 0;
        const T = Math.min(fullAt, now + rCf);
        const lost = Math.max(0, growthAt(plot, plotBoost(cf, tile), T) - growthAt(plot, plotBoost(s, tile), T));
        if (lost <= 0) continue;
        costed.add(key);
        sn.growing++; sn.lostMs += lost; sn.lostValue += PLANTS[plot.plant].sellPrice * lost / growTime(plot);
        if (now + rCf <= nextAt && now + st.remainingMs > nextAt) sn.slipped++;
      }
    }
  };
  const times = checkins(prof, R);
  let last = 0;
  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], last);
    const nextAt = times[k + 1] ?? now + 12 * HOUR, start = now;
    if (s.pots.some((p) => p?.herb && plotStatus(p.herb, now).kind === 'ready')) run.readyChecks++;
    while (now - start < CAP) {
      if (step(now, nextAt, false)) { now += THINK; continue; }
      const t = Math.max(now + 1_000, nextEvent(now));
      if (t - now > IDLE) { if (step(now, nextAt, true)) { now += THINK; continue; } break; }
      now = t;
    }
    last = now;
    ledger(now, nextAt);
    run.coinsIn.push({ t: now, v: coinsIn }); run.notesIn.push({ t: now, v: notesIn });
    run.harvests.push({ t: now, v: harvests }); run.research.push({ t: now, v: s.research.done.length });
  }
  return run;
}

// ---------------------------------------------------------------- runner
const SEEDS = Array.from({ length: 12 }, (_, i) => i + 1);
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const med = (xs: number[]) => { const a = xs.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; };
const at = (xs: { t: number; v: number }[], t: number) => [...xs].reverse().find((x) => x.t <= t)?.v ?? 0;
const inWin = (xs: { t: number; v: number }[], t0: number) => at(xs, t0 + WINDOW) - at(xs, t0);
const POLICIES: Policy[] = ['never', 'sell', 'notes', 'smart'];
const BASE = { sell: PLANTS.basil.sellPrice, regrow: PLANTS.basil.regrowMs!, water: PLANTS.basil.waterCost };
const VARIANTS = process.env.SNIP_VARIANTS ? JSON.parse(process.env.SNIP_VARIANTS) as { sell: number; regrowMin: number; water?: number }[]
  : [{ sell: 6, regrowMin: 60 }, { sell: 30, regrowMin: 60 }, { sell: 6, regrowMin: 15 }, { sell: 30, regrowMin: 15 }];

for (const v of VARIANTS) {
  PLANTS.basil.sellPrice = v.sell; PLANTS.basil.regrowMs = v.regrowMin * MIN; PLANTS.basil.waterCost = v.water ?? BASE.water; // water also sets 📖 per snip (notesValue)
  console.log(`\n==== ${AWARE ? 'basil-aware planter' : 'basil-blind planter'} · basil sells ${v.sell} 🪙 · regrow ${v.regrowMin} min (notes per snip: ${notesValue('basil')}) · window: Herbs 1 → +14 d, ${SEEDS.length} seeds`);
  for (const p of PROFS) {
    const base = SEEDS.map((sd) => play('never', p, sd));
    const herbs = base.map((r) => r.herbsAt).filter((x): x is number => x !== null);
    console.log(`-- ${p.name}: Herbs 1 in ${herbs.length}/12 seeds, median day ${(med(herbs) / D).toFixed(1)}`);
    console.log('policy | snips/day | snip 🪙·📖 per day | per snip: neighbours (owned·growing) · lost growth min · lost crop value 🪙 · slips past next check-in | crop+snip 🪙 vs never | 📖 vs never | harvests vs never | research levels vs never | basil-ready check-ins');
    for (const pol of POLICIES) {
      const rows = SEEDS.map((sd, i) => {
        const r = pol === 'never' ? base[i] : play(pol, p, sd), c = base[i];
        const t0 = c.herbsAt;
        if (t0 === null) return null;
        const sn = r.snips.filter((x) => x.t >= t0 && x.t < t0 + WINDOW);
        return {
          perDay: sn.length / 14, coins: sn.filter((x) => x.use === 'sell').reduce((a, x) => a + x.gain, 0) / 14, notes: sn.filter((x) => x.use === 'notes').reduce((a, x) => a + x.gain, 0) / 14,
          sn, dc: inWin(r.coinsIn, t0) / Math.max(1, inWin(c.coinsIn, t0)) - 1, dcAbs: inWin(r.coinsIn, t0) - inWin(c.coinsIn, t0),
          dn: inWin(r.notesIn, t0) - inWin(c.notesIn, t0), dh: inWin(r.harvests, t0) - inWin(c.harvests, t0), dr: inWin(r.research, t0) - inWin(c.research, t0),
          base: inWin(c.coinsIn, t0) / 14, ready: r.readyChecks,
        };
      }).filter((x): x is NonNullable<typeof x> => x !== null);
      const all = rows.flatMap((x) => x.sn);
      const pc = (x: number) => `${x >= 0 ? '+' : ''}${(100 * x).toFixed(1)}%`;
      const sg = (x: number) => `${x >= 0 ? '+' : ''}${x.toFixed(0)}`;
      console.log(`${pol.padEnd(6)} | ${mean(rows.map((x) => x.perDay)).toFixed(1)} | ${mean(rows.map((x) => x.coins)).toFixed(0)}·${mean(rows.map((x) => x.notes)).toFixed(1)} | ${all.length ? `${mean(all.map((x) => x.neighbours)).toFixed(1)}·${mean(all.map((x) => x.growing)).toFixed(1)} · ${mean(all.map((x) => x.lostMs / MIN)).toFixed(0)} · ${mean(all.map((x) => x.lostValue)).toFixed(1)} · ${(100 * mean(all.map((x) => x.slipped > 0 ? 1 : 0))).toFixed(0)}% (no cost: ${(100 * mean(all.map((x) => x.growing === 0 ? 1 : 0))).toFixed(0)}%)` : '—'} | ${pc(mean(rows.map((x) => x.dc)))} (${sg(mean(rows.map((x) => x.dcAbs)))}, base ${mean(rows.map((x) => x.base)).toFixed(0)}/day) | ${sg(mean(rows.map((x) => x.dn)))} | ${sg(mean(rows.map((x) => x.dh)))} | ${mean(rows.map((x) => x.dr)).toFixed(2)} [${Math.min(...rows.map((x) => x.dr))}..${Math.max(...rows.map((x) => x.dr))}] | ${mean(rows.map((x) => x.ready)).toFixed(0)}`);
    }
  }
}
PLANTS.basil.sellPrice = BASE.sell; PLANTS.basil.regrowMs = BASE.regrow; PLANTS.basil.waterCost = BASE.water;
