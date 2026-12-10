// B+ round 15 (gift size), part A: the BUILT game's early weeks, through the real rules in src/game/.
// Question (designer, Round 15; KC L3 feedback #24/#25): is a friend's gift a shortcut that skips the flower/hive
// and notes loops in the first days, and do gifts pay 🍯/📖 before those loops open? Which size/rate/unlock variant fixes it?
// Reproduce: npx tsx tools/progression/bplus-giftsize.ts   (both parts; report: design/sim/2026-12-09-bplus-gift-size.md)
// Source: design/proposals/2026-12-09-plant-friends-bplus.md, Round 15 (variants V0..WC2-U1, 7 report lines).
// Crops, water, builds, hive, research and harvest-to-notes are the real rules (src/game/, read-only). The gift itself
// is sized here per variant (the build has one formula), at DESIGN time (12 h; fault 3). Deterministic (seeded).
// Assumptions (G1..) are listed in the report.

import { BPLUS_PACE, FRIENDS, HOUR, PERSONALITIES, PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, START, WELL_LEVELS, type Currency, type PlantId, type ResearchId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest } from '../../src/game/harvest';
import { researchStatus, startResearch, almanacOpen } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus, wellBatch, rebaseWater } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot } from '../../src/game/plotUnlocks';
import { seedUnlocked } from '../../src/game/seeds';
import { letItStay, friendsUnlocked } from '../../src/game/friends';
import { isStuck } from '../../src/game/stuck';

// ---------------------------------------------------------------- variants (Round 15 table)
export interface Variant {
  id: string;
  size: { kind: 'plot'; share: number; capH: number } | { kind: 'well'; hours: number };
  rates: { honey: number; notes: number }; // 🪙 per 🍯 / 📖
  unlock: 'pumpkin' | 'hive';
  coinsPerWater?: number; // W3 coin gifts: 🪙 per 💧 (sensitivity only; default 12)
}
const plot = (share: number, capH = 0) => ({ kind: 'plot' as const, share, capH });
const well = (hours: number) => ({ kind: 'well' as const, hours });
const OLD = { honey: 5, notes: 4 }, L1 = { honey: 12, notes: 12 };
export const VARIANTS: Variant[] = [
  { id: 'V0', size: plot(0.1), rates: OLD, unlock: 'pumpkin' },
  { id: 'WA1', size: plot(0.01), rates: OLD, unlock: 'pumpkin' },
  { id: 'WA2', size: plot(0.005), rates: OLD, unlock: 'pumpkin' },
  { id: 'WA3*', size: plot(0.002), rates: OLD, unlock: 'pumpkin' }, // sim's extra: the share that brings a pumpkin gift down to WC2's size
  { id: 'WB1', size: plot(0.1, 2), rates: L1, unlock: 'pumpkin' },
  { id: 'WB2', size: plot(0.1, 4), rates: L1, unlock: 'pumpkin' },
  { id: 'WB3', size: plot(0.1, 6), rates: L1, unlock: 'pumpkin' },
  { id: 'WC1', size: well(1.0), rates: L1, unlock: 'pumpkin' },
  { id: 'WC2', size: well(1.4), rates: L1, unlock: 'pumpkin' },
  { id: 'WC3', size: well(2.0), rates: L1, unlock: 'pumpkin' },
  { id: 'WC2-old', size: well(1.4), rates: OLD, unlock: 'pumpkin' },
  { id: 'WC2-U1', size: well(1.4), rates: L1, unlock: 'hive' },
  { id: 'WC0.6*-U1', size: well(0.6), rates: L1, unlock: 'hive' }, // sim's extra: the hours that bring a regular's first gift near 25% of 12 h income
  { id: 'WC0.8*-U1', size: well(0.8), rates: L1, unlock: 'hive' },
  { id: 'ctrl-0*', size: plot(0), rates: L1, unlock: 'hive' }, // control: a friend whose gifts are 1 coin (befriending's cost alone)
];
export const BASE_PORTIONS = 7, PETAL_PORTIONS = 0.5; // round 14b (the build still has 6 and +1: G2)
const GIFT_MS = FRIENDS.giftMs; // design time, 12 h
export const COINS_PER_WATER = 12; // the build's crop parity (Round 15 fault 2; checked below)

/** A gift's value in 🪙 (plot sizes) or 💧 (well sizes; `flowPerH` = the well's batches per hour now). */
export function giftAmount(v: Variant, kind: PlantId, portions: number, flowPerH: number, cur: Currency): number {
  if (v.size.kind === 'plot') {
    const def = PLANTS[kind];
    const crops = GIFT_MS / Math.max(def.growMs, v.size.capH * HOUR);
    const coins = portions * v.size.share * crops * def.sellPrice;
    return cur === 'coins' ? coins : coins / v.rates[cur];
  }
  const water = (portions / BASE_PORTIONS) * v.size.hours * flowPerH; // 7 portions = `hours` of flow; +½ portion per petal
  const coins = water * (v.coinsPerWater ?? COINS_PER_WATER); // L1: 1 💧 of gift = 1 🍯 = 1 📖 = [12] 🪙
  return cur === 'coins' ? coins : v.rates === L1 ? water : (water * COINS_PER_WATER) / v.rates[cur];
}
/** Value in water-equivalents at the build's loop parity (1 💧 = 1 🍯 = 1 📖 = 12 🪙). */
export const we = (cur: Currency, amt: number) => (cur === 'coins' ? amt / COINS_PER_WATER : amt);

// ---------------------------------------------------------------- profiles and policies
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export interface Prof { name: string; times: number[] } // check-in hours of the day (t = 0 is 07:00 on day 0)
export const PROFS: Prof[] = [
  { name: 'casual', times: [1, 13] }, // G3: 08:00 and 20:00
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16] }, // 07:00, 12:20, 17:40, 23:00 (as the paper models)
  { name: 'active', times: Array.from({ length: 17 }, (_, i) => i) }, // hourly 07:00-23:00
];
function checkins(p: Prof, days: number, R: () => number): number[] {
  const out: number[] = [];
  for (let d = 0; d < days; d++) for (const h of p.times) out.push(Math.max(0, (d * 24 + h) * HOUR + (d || h ? (R() * 2 - 1) * 20 * 60_000 : 0)));
  return out.sort((a, b) => a - b);
}
export type Befriend = 'never' | 'pumpkin' | 'radish';
export type ResearchPol = 'cheapest' | 'water';
const PACE = { ...BPLUS_PACE, friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 };
const THINK = 2_000, IDLE = 60_000, CAP = 30 * 60_000;
const CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'fruit' && PLANTS[id].kind !== 'herb');

interface Run {
  research: { id: ResearchId; t: number }[];
  gifts: { t: number; cur: Currency; amt: number; locked: boolean; size: number }[];
  loop: { t: number; coins: number; honey: number; notes: number; plots: number; short?: Currency | null }[]; // cumulative loop income at each check-in end
  bees: number; notesHarvests: number; befriendedAt: number | null; hiveAt: number | null; flow: number[];
  /** Each watering (petal fill): when, and the well's flow per hour then. */
  waterings: { t: number; flow: number; cost?: number }[];
  /** Each check-in's arrival: was the well full (it spilled while you were away)? pairing-leg.ts adds the water, the well's
   *  cap, plots owned (friend plots excluded), friends, crops whose seeds are open, and the hive's room. */
  arrivals: { t: number; full: boolean; water: number; cap: number; plots: number; friends: number; open: PlantId[]; hiveCap: number }[];
  /** d29-run1 (2026-12-10): planting steps where 🍯 was wanted (bot's honeyNeed > 0, hive built) but the hive was full. */
  hiveBlocks: number[];
  /** d29-run1: hive queue length at each check-in's end. */
  hiveLeave: number[];
}
/** The 💧 petal as played (watering.ts varies it; defaults = the build's round 14b numbers). */
export interface PetalOpts {
  on: boolean; water: number; portions: number;
  /** care.ts (#46): cost as minutes of the well's current flow, rounded to whole 💧 (overrides `water`). */
  costMin?: number;
  /** 🍯 weight a watering adds (default 20, the build's). */
  lean?: number;
  /** 'always' (default) waters at the first check-in it can; 'need' only when 🍯 is the currency furthest from its next spend (N1). */
  policy?: 'always' | 'need';
  /** The build's P2 (D50): watering opens once a gift has been collected (default true). */
  gate?: boolean;
}

/** One player for `days` days. */
export function play(v: Variant, prof: Prof, bef: Befriend, rpol: ResearchPol, seed: number, days = 14, petal: PetalOpts = { on: true, water: 5, portions: PETAL_PORTIONS }): Run {
  const R = rng(seed * 7919 + prof.times.length * 31 + bef.length);
  let s: GameState = newGame(0);
  const run: Run = { research: [], gifts: [], loop: [], bees: 0, notesHarvests: 0, befriendedAt: null, hiveAt: null, flow: [], waterings: [], arrivals: [], hiveBlocks: [], hiveLeave: [] };
  let sold = 0, spentH = 0, spentN = 0, giftH = 0, giftN = 0;
  let gift: { start: number; roll: number; petal: boolean } | null = null, friendTile = -1;
  const times = checkins(prof, days, R);
  const flowPerH = (st: GameState) => { const b = wellBatch(st); return (b.amount * HOUR) / b.everyMs; };
  const goal = (st: GameState, now: number) => {
    const open = researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
    if (!open.length) return null;
    const water = rpol === 'water' ? open.filter((r) => r.chapter === 'water') : [];
    return (water.length ? water : open).sort((a, b) => a.cost + a.notes - (b.cost + b.notes))[0];
  };
  const queued = (st: GameState) => st.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  // N1 (care.ts, #46): is 🍯 the currency furthest from the next planned spend? Shortfall as a share of the price:
  // 🍯 and 📖 for the next research level (honey in the hive's queue counts), 🪙 for the next plot or well build.
  const honeyFurthest = (st: GameState, now: number) => {
    const g = goal(st, now);
    if (!g) return false;
    const short = (need: number, have: number) => (need > 0 ? Math.max(0, (need - have) / need) : 0);
    const pb = plotBuildStatus(st, now), ws = wellStatus(st, now);
    const build = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const h = short(g.cost, st.honey + queued(st)), n = short(g.notes, st.notes), c = Number.isFinite(build) ? short(build, st.coins) : 0;
    return h > 0 && h >= n && h >= c;
  };
  const unlocked = (st: GameState) => friendsUnlocked(st) && (v.unlock === 'pumpkin' || st.hive.built);

  // G12: the build's isStuck counts a friend's plot as a crop, so its guards let you spend your last coins (builds, bees, notes)
  // or befriend your last crop with only a friend left: stuck until a coin gift. The bot applies the guard without friends.
  const stuck = (st: GameState, now: number) => isStuck({ ...st, plots: st.plots.map((p) => (p?.friend ? null : p)) }, now);
  const step = (now: number, nextAt: number): boolean => {
    s = settle(s, now);
    const horizon = Math.max(10_000, nextAt - now);
    // 1. a ripe gift
    if (gift && now >= gift.start + GIFT_MS) {
      const f = s.plots[friendTile]!.friend!;
      const odds = { ...PERSONALITIES[f.personality].odds };
      if (gift.petal) odds.honey += petal.lean ?? 20;
      const tot = odds.coins + odds.honey + odds.notes;
      const cur: Currency = gift.roll < odds.coins / tot ? 'coins' : gift.roll < (odds.coins + odds.honey) / tot ? 'honey' : 'notes';
      const amt = Math.max(1, Math.round(giftAmount(v, s.plots[friendTile]!.plant, BASE_PORTIONS + (gift.petal ? petal.portions : 0), flowPerH(s), cur)));
      const locked = (cur === 'honey' && !s.hive.built) || (cur === 'notes' && !almanacOpen(s));
      run.gifts.push({ t: now, cur, amt, locked, size: giftAmount(v, s.plots[friendTile]!.plant, BASE_PORTIONS, flowPerH(s), 'coins') }); // size: base gift before currency
      s = { ...s, [cur]: s[cur] + amt };
      if (cur === 'honey') giftH += amt; if (cur === 'notes') giftN += amt;
      gift = { start: now, roll: R(), petal: false };
      return true;
    }
    // 2. fill her 💧 petal (5 water) once per gift (G4)
    if (gift && !gift.petal && petal.on && (petal.gate === false || run.gifts.length > 0) && (petal.policy !== 'need' || honeyFurthest(s, now))) {
      const w = waterAt(s, now);
      const cost = petal.costMin ? Math.max(1, Math.round((petal.costMin / 60) * flowPerH(s))) : petal.water;
      if (w.amount >= cost) { s = { ...s, water: rebaseWater(w, now, w.amount - cost) }; gift.petal = true; run.waterings.push({ t: now, flow: flowPerH(s), cost }); return true; }
    }
    // 3. befriend
    if (bef !== 'never' && friendTile < 0 && unlocked(s)) {
      const t = s.plots.findIndex((p, i) => p && p.plant === bef && tileStatus(s, i, now).kind === 'ready');
      if (t >= 0) {
        const r = letItStay(s, t, now, PACE, R);
        // G12: isStuck counts a friend's plot as a crop, so the build lets you befriend your last crop with 0 🪙 (stuck until a coin gift); the bot won't
        if (r.ok && !stuck(r.state, now)) { s = r.state; friendTile = t; gift = { start: now, roll: R(), petal: false }; run.befriendedAt = now; return true; }
      }
    }
    // 4. harvest
    const g = goal(s, now);
    // G7: honey toward the next level; notes toward the next level that needs notes (saved while honey is short)
    const gn = researchStatus(s, now).items.filter((i) => i.status === 'available' && RESEARCH[i.id].notes > 0).map((i) => RESEARCH[i.id]).sort((a, b) => a.notes - b.notes)[0];
    const open2 = researchStatus(s, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id].cost).sort((a, b) => a - b);
    const honeyNeed = g ? g.cost + (open2[1] ?? 0) - s.honey - queued(s) : 0, notesNeed = gn ? gn.notes - s.notes : 0; // stock for two levels ahead
    const pb = plotBuildStatus(s, now), ws = wellStatus(s, now);
    const nextBuild = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const reserve = nextBuild <= 300 ? nextBuild : 100; // G5: builds under 300 🪙 first, then notes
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
        if (!r.ok || (use !== 'sell' && stuck(r.state, now))) continue;
        s = r.state;
        if (use === 'sell') sold += def.sellPrice; else if (use === 'bees') run.bees++; else run.notesHarvests++;
        return true;
      }
    }
    // 5. research
    if (g && !s.research.current) {
      const r = startResearch(s, g.id, now);
      if (r.ok) { s = r.state; spentH += g.cost; spentN += g.notes; run.research.push({ id: g.id, t: now }); return true; }
    }
    // 6. the hive
    if (s.hive.buildStartedAt === null && !s.hive.built) {
      const r = buildHive(s, now);
      if (r.ok && !stuck(r.state, now)) { s = r.state; run.hiveAt = now; return true; }
    }
    // 7. plant (as tools/sim.ts's smart player: ready by the next check-in; flowers while honey is short and the hive has room)
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now);
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w.amount && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      const fits = CROPS.filter((id) => ok(id) && PLANTS[id].growMs <= horizon);
      const growingFlowers = s.plots.filter((p) => p && !p.friend && PLANTS[p.plant].honey !== undefined).length;
      const hiveRoom = s.hive.built ? hiveCapacity(s) - s.hive.queue.length - growingFlowers : 0;
      let pick: PlantId | undefined;
      const wantKind = bef !== 'never' && friendTile < 0 && unlocked(s) ? bef : s.harvested.pumpkin < 1 ? 'pumpkin' : undefined; // G6
      if (wantKind && ok(wantKind) && !s.plots.some((p) => p && p.plant === wantKind && !p.friend)) pick = wantKind;
      // G13 (2026-12-10, build since D62): the hive opens when the first sunflower blooms, so plant one until it has
      if (!pick && !s.hive.unlocked && ok('sunflower') && !s.plots.some((p) => p && p.plant === 'sunflower')) pick = 'sunflower';
      if (!pick && honeyNeed > 0 && s.hive.built && hiveRoom <= 0) run.hiveBlocks.push(now);
      if (!pick && honeyNeed > 0 && hiveRoom > 0) pick = fits.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
      if (!pick) {
        const per = w.amount / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per && !PLANTS[id].honey);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.filter((id) => !PLANTS[id].honey).sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      if (pick) { const r = buyAndPlant(s, free[0], pick, now, R); if (r.ok) { s = r.state; return true; } }
    }
    // 8. builds: a plot, then the well
    const up = unlockPlot(s, now); if (up.ok && !stuck(up.state, now)) { s = up.state; return true; }
    const wu = upgradeWell(s, now); if (wu.ok && !stuck(wu.state, now)) { s = wu.state; return true; }
    return false;
  };
  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((p, i) => { if (p && !p.friend) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    return ts.length ? Math.min(...ts) : Infinity;
  };
  const snap = (t: number) => {
    const st = settle(s, t);
    // care-rings-revised.ts: the currency furthest from its next spend at the end of this check-in (N1's shortfalls; null: none short)
    const g = goal(st, t), sf = (need: number, have: number) => (need > 0 ? Math.max(0, (need - have) / need) : 0);
    const pb = plotBuildStatus(st, t), ws = wellStatus(st, t);
    const build = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const sh = { notes: g ? sf(g.notes, st.notes) : 0, honey: g ? sf(g.cost, st.honey + queued(st)) : 0, coins: Number.isFinite(build) ? sf(build, st.coins) : 0 };
    const top = (['notes', 'honey', 'coins'] as Currency[]).sort((a, b) => sh[b] - sh[a])[0];
    run.loop.push({ t, coins: sold, honey: st.honey + spentH - giftH, notes: st.notes + spentN - giftN, plots: st.owned.filter(Boolean).length, short: sh[top] > 0 ? top : null });
  };
  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], run.loop.length ? run.loop[run.loop.length - 1].t : 0);
    const nextAt = times[k + 1] ?? now + 12 * HOUR, start = now;
    { const st = settle(s, now); const w = waterAt(st, now);
      run.arrivals.push({ t: now, full: w.amount >= w.capacity, water: w.amount, cap: w.capacity,
        plots: st.owned.filter((o, i) => o && !st.plots[i]?.friend).length, friends: st.plots.filter((p) => p?.friend).length,
        open: CROPS.filter((id) => seedUnlocked(st, id)), hiveCap: st.hive.built ? hiveCapacity(st) : 0 }); }
    while (now - start < CAP) {
      if (step(now, nextAt)) { now += THINK; continue; }
      const t = Math.max(now + 1_000, nextEvent(now)); // an event due now that changed nothing: move on a second
      if (t - now > IDLE) break;
      now = t;
    }
    snap(now);
    run.flow.push(flowPerH(s));
    run.hiveLeave.push(settle(s, now).hive.queue.length);
  }
  return run;
}

// ---------------------------------------------------------------- measures
const D = HOUR * 24;
/** Cumulative loop income by time t (last snapshot at or before t). */
export const loopAt = (r: Run, t: number) => [...r.loop].reverse().find((x) => x.t <= t) ?? { t: 0, coins: 0, honey: 0, notes: 0, plots: 1 };
export const giftsBy = (r: Run, t: number, cur: Currency) => r.gifts.filter((g) => g.t <= t && g.cur === cur).reduce((n, g) => n + g.amt, 0);
export const startedBy = (r: Run, id: ResearchId) => r.research.find((x) => x.id === id)?.t ?? null;
export { D, START, WELL_LEVELS, PLOT_UNLOCKS };

// ================================================================ runner (part A)
const SEEDS = Array.from({ length: 12 }, (_, i) => i + 1);
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const pc = (x: number) => (Number.isFinite(x) ? `${Math.round(100 * x)}%` : '—');
const loopWe = (x: { coins: number; honey: number; notes: number }) => x.coins / COINS_PER_WATER + x.honey + x.notes;
const nthAt = (r: Run, n: number) => r.research[n - 1]?.t ?? 14 * D; // not reached by day 14: counted as day 14 (a floor on the saving)
const cache = new Map<string, Run>();
const get = (v: Variant, p: Prof, bef: Befriend, rp: ResearchPol, seed: number) => {
  const k = `${bef === 'never' ? '-' : JSON.stringify(v)}|${p.name}|${bef}|${rp}|${seed}`;
  if (!cache.has(k)) cache.set(k, play(v, p, bef, rp, seed));
  return cache.get(k)!;
};
export interface Row { v: string; prof: string; firstH: number; firstWe: number; first12: number; locked: number; honey: number[]; notes: number[]; bees: number; notesH: number; save6: number; lv7: [number, number]; ratio: number; shrink: number }
export function partA(v: Variant, p: Prof, bef: Befriend = 'pumpkin', rp: ResearchPol = 'cheapest'): Row {
  const rows = SEEDS.map((sd) => {
    const n = get(v, p, 'never', rp, sd), b = get(v, p, bef, rp, sd);
    const g1 = b.gifts[0];
    const inc12 = g1 ? (loopWe(loopAt(n, g1.t)) - loopWe(loopAt(n, g1.t - 24 * HOUR))) / 2 : NaN; // G9: half the day before (12 h windows swing with one check-in)
    const share = (cur: 'honey' | 'notes', d: number) => { const g = giftsBy(b, d * D, cur), l = loopAt(b, d * D)[cur]; return g + l > 0 ? g / (g + l) : 0; };
    const g7 = b.gifts.filter((g) => g.t <= 7 * D);
    const giftWe7 = g7.reduce((s, g) => s + we(g.cur, g.amt), 0);
    // G10: befriend vs crop = her gifts per hour ÷ an average plot's loop income per hour (never-befriend run), from befriending to day 7
    const t0 = b.befriendedAt ?? 7 * D, win = n.loop.filter((x) => x.t > t0 && x.t <= 7 * D);
    const plotsAvg = win.length ? mean(win.map((x) => x.plots)) : 1;
    const lost = t0 < 7 * D ? (loopWe(loopAt(n, 7 * D)) - loopWe(loopAt(n, t0))) / plotsAvg : 0;
    const n7 = loopAt(n, 7 * D), b7 = loopAt(b, 7 * D);
    // never shrink: each gift's base size (before currency and petals) vs the one before
    let shrink = 0; for (let i = 1; i < b.gifts.length; i++) if (b.gifts[i].size < 0.999 * b.gifts[i - 1].size) shrink++;
    return {
      firstH: g1 ? g1.t / HOUR : NaN, firstWe: g1 ? we(g1.cur, g1.amt) : NaN, first12: g1 ? we(g1.cur, g1.amt) / inc12 : NaN,
      locked: g7.length ? g7.filter((g) => g.locked).length / g7.length : 0,
      honey: [1, 3, 7].map((d) => share('honey', d)), notes: [1, 3, 7].map((d) => share('notes', d)),
      bees: n.bees ? b.bees / n.bees : NaN, notesH: n.notesHarvests ? b.notesHarvests / n.notesHarvests : NaN,
      save6: (() => { const N = Math.min(b.research.length, n.research.length); let sb = 0, sn = 0; for (let k = 1; k <= N; k++) { sb += nthAt(b, k); sn += nthAt(n, k); } return N ? 1 - sb / sn : 0; })(), /* G11: levels start this much sooner, on average */ lv7: [n.research.filter((x) => x.t <= 7 * D).length, b.research.filter((x) => x.t <= 7 * D).length] as [number, number],
      ratio: lost > 0 ? giftWe7 / lost : Infinity, shrink: b.gifts.length > 1 ? shrink / (b.gifts.length - 1) : 0,
      _n7: n7, _b7: b7,
    };
  });
  const m = (f: (r: (typeof rows)[number]) => number) => mean(rows.map(f).filter(Number.isFinite));
  return {
    v: v.id, prof: p.name, firstH: m((r) => r.firstH), firstWe: m((r) => r.firstWe), first12: m((r) => r.first12), locked: m((r) => r.locked),
    honey: [0, 1, 2].map((i) => m((r) => r.honey[i])), notes: [0, 1, 2].map((i) => m((r) => r.notes[i])), bees: m((r) => r.bees), notesH: m((r) => r.notesH),
    save6: m((r) => r.save6), lv7: [m((r) => r.lv7[0]), m((r) => r.lv7[1])], ratio: rows.some((r) => !Number.isFinite(r.ratio)) ? Infinity : m((r) => r.ratio), shrink: m((r) => r.shrink),
  };
}
export const fmtRow = (r: Row) =>
  `| ${r.v} | ${r.prof} | ${r.firstH.toFixed(0)} h · ${r.firstWe.toFixed(0)} · ${pc(r.first12)} | ${pc(r.locked)} | ${r.honey.map(pc).join('/')} | ${r.notes.map(pc).join('/')} | ${pc(r.bees)} · ${pc(r.notesH)} | ${pc(r.save6)} | ${r.lv7[0].toFixed(1)}→${r.lv7[1].toFixed(1)} | ${Number.isFinite(r.ratio) ? r.ratio.toFixed(1) : '∞'} | ${pc(r.shrink)} |`;
export const HEAD = '| variant | profile | 1st gift: hour · 💧-eq · vs 12 h income (target 10–25%) | locked (d0–7) | 🍯 gift share d1/d3/d7 (≤⅓) | 📖 gift share d1/d3/d7 (≤⅓) | loop use d0–7 vs never: 🐝 · 📖 harvests | levels sooner, avg (≤20%) | levels by d7 never→friend | gift ÷ avg plot, to d7 | gift smaller than last |\n|---|---|---|---|---|---|---|---|---|---|---|';

if (process.argv[1]?.endsWith('bplus-giftsize.ts')) mainA();
function mainA() {
  const t0 = Date.now();
  console.log('# Part A: the built game, days 0–14 (real rules), 12 seeds, befriend the first pumpkin, research cheapest-first\n');
  console.log(HEAD);
  for (const v of VARIANTS) for (const p of PROFS) console.log(fmtRow(partA(v, p)));
  console.log('\n## Radish friend instead (kind spread): 1st gift 💧-eq, befriend vs crop d0–7');
  console.log('| variant | casual | regular | active |\n|---|---|---|---|');
  for (const v of VARIANTS) console.log(`| ${v.id} | ${PROFS.map((p) => { const r = partA(v, p, 'radish'); const q = partA(v, p); return `${r.firstWe.toFixed(0)} (pumpkin ${q.firstWe.toFixed(0)}) · ${Number.isFinite(r.ratio) ? r.ratio.toFixed(1) : '∞'}`; }).join(' | ')} |`);
  console.log('\n## Line 6: Water-first research vs cheapest-first (WC2-U1): levels by d7 and d14, gift 💧-eq by d14');
  const W = VARIANTS.find((v) => v.id === 'WC2-U1')!;
  for (const p of PROFS) {
    const lv = (bef: Befriend, rp: ResearchPol, d: number) => mean(SEEDS.map((sd) => get(W, p, bef, rp, sd).research.filter((x) => x.t <= d * D).length));
    const gw = (rp: ResearchPol) => mean(SEEDS.map((sd) => get(W, p, 'pumpkin', rp, sd).gifts.filter((g) => g.t <= 14 * D).reduce((s, g) => s + we(g.cur, g.amt), 0)));
    const lw = (bef: Befriend, rp: ResearchPol) => mean(SEEDS.map((sd) => loopWe(loopAt(get(W, p, bef, rp, sd), 14 * D))));
    console.log(`- ${p.name}: never ${lv('never', 'cheapest', 7).toFixed(1)}/${lv('never', 'cheapest', 14).toFixed(1)} cheapest vs ${lv('never', 'water', 7).toFixed(1)}/${lv('never', 'water', 14).toFixed(1)} water-first (loop 💧-eq d14 ${lw('never', 'cheapest').toFixed(0)} vs ${lw('never', 'water').toFixed(0)}); friend ${lv('pumpkin', 'cheapest', 7).toFixed(1)}/${lv('pumpkin', 'cheapest', 14).toFixed(1)} vs ${lv('pumpkin', 'water', 7).toFixed(1)}/${lv('pumpkin', 'water', 14).toFixed(1)}; gifts d14 ${gw('cheapest').toFixed(0)} vs ${gw('water').toFixed(0)} 💧-eq`);
  }
  console.log('\n## Sensitivity on WC2-U1 (±20%): hours of flow 1.12 / 1.68, 🪙 per 💧 9.6 / 14.4');
  console.log(HEAD);
  for (const [id, v] of [['WC2-U1 h×0.8', { ...W, size: well(1.12) }], ['WC2-U1 h×1.2', { ...W, size: well(1.68) }], ['WC2-U1 🪙×0.8', { ...W, coinsPerWater: 9.6 }], ['WC2-U1 🪙×1.2', { ...W, coinsPerWater: 14.4 }]] as [string, Variant][])
    for (const p of PROFS) console.log(fmtRow({ ...partA({ ...v, id }, p) }));
  // the build's own parity (fault 2): coins per water of a planting, and notes per water
  const par = CROPS.filter((id) => PLANTS[id].unlock === 'start' && !PLANTS[id].honey).map((id) => `${id} ${(PLANTS[id].sellPrice / PLANTS[id].waterCost).toFixed(1)}`);
  console.log(`\nBuild parity check, 🪙 per 💧 (start crops): ${par.join(', ')}; 📖 per 💧 = 1; 🍯 per 💧 (flowers): ${CROPS.filter((id) => PLANTS[id].honey).map((id) => `${id} ${(PLANTS[id].honey! / PLANTS[id].waterCost).toFixed(2)}`).join(', ')}`);
  console.log(`Runtime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
