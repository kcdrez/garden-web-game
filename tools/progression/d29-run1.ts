// D77's Run 1 (D29 slice 1: Bees level 1 felt, and whether Boxes' 5-flower hold binds). Report: design/sim/2026-12-10-d29-run1.md
// Source: design/proposals/2026-12-10-d29-slice-1.md §4 and "Runs for the simulator"; D76, D77 (PM additions).
// Run: npx tsx tools/progression/d29-run1.ts        (~10 s; SEEDS=12 by default)
//
// Part A is arithmetic on the numbers as drafted (tech tree §5 and the proposal's B1). Part B uses the BUILT game's
// first days (src/game/ via bplus-giftsize.ts's bot, no friends) for honey income and check-in times, then schedules
// slice 1's Almanac on top (one research slot; Soil 1 / Water 1 as built, Bees L1 as drafted). Part C plays the built
// game with the hive's hold fixed (no Roomy: Boxes is a builder knob in slice 1) and counts when the hold stops a flower.
// Assumptions (R1..) are listed in the report.

import { HOUR, PLANTS, RESEARCH } from '../../src/game/content';
import { PROFS, VARIANTS, play } from './bplus-giftsize';

const D = 24 * HOUR;
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!;
const NSEEDS = Number(process.env.SEEDS ?? 12), SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const NOPETAL = { on: false, water: 2, portions: 0.5 };
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[(a.length - 1) >> 1] : Infinity; };
const pc = (x: number) => `${Math.round(100 * x)}%`;

// ---------------------------------------------------------------- A. the visible step at each level
type Scheme = { id: string; pct: (L: number) => number };
const capped = (l1: number, per: number, cap: number) => (L: number) => (L === 0 ? 0 : Math.sign(cap) * Math.min(Math.abs(cap), Math.abs(l1 + per * (L - 1))));
const RC: Scheme[] = [
  { id: 'flat +5% (as drafted)', pct: capped(5, 5, 75) },
  { id: 'B1 +50% then +5%', pct: capped(50, 5, 75) },
  { id: 'fallback +34% then +5%', pct: capped(34, 5, 75) },
];
const BW: Scheme[] = [{ id: 'flat −4% (as drafted)', pct: capped(-4, -4, -60) }, { id: 'B1 −20% then −4%', pct: capped(-20, -4, -60) }];
const LV = [0, 1, 2, 3, 4, 5, 6, 8, 10, 15];
console.log('## A1. Rich comb: 🍯 per flower shown at each level (nearest / down / B2 = kept with its fraction, shown whole; B2 shows the average per flower)');
for (const s of RC) for (const h of [1, 2, 3]) {
  const cells = LV.map((L) => { const x = h * (1 + s.pct(L) / 100); return `${Math.round(x)}/${Math.floor(x)}/${x.toFixed(2)}`; });
  console.log(`${s.id} | ${h} 🍯 | ${cells.join(' | ')}`);
}
const lastUseful = (s: Scheme) => { let L = 1; while (L < 15 && s.pct(L + 1) !== s.pct(L)) L++; return L; };
console.log('levels that still change the %: ' + [...RC, ...BW].map((s) => `${s.id}: L1–L${lastUseful(s)}`).join(' · '));
console.log('\n## A2. Busy wings: hive time shown at each level (seconds, rounded)');
for (const s of BW) for (const id of ['clover', 'sunflower', 'lavender'] as const) {
  console.log(`${s.id} | ${id} ${PLANTS[id].hiveMs! / 1000}s | ${LV.map((L) => `${Math.round((PLANTS[id].hiveMs! / 1000) * (1 + s.pct(L) / 100))}s`).join(' | ')}`);
}
// A3. D33's roles at L1 (clover = stay and watch, sunflower = all-round, lavender = queued as you leave)
console.log('\n## A3. D33 roles at L1 (🍯 rounded to nearest): per hive-minute (watching) · per 💧 · per hive slot (the queue you leave)');
const ROLE = [
  { id: 'as built', rc: 0, bw: 0 }, { id: 'B1 Rich comb L1', rc: 50, bw: 0 }, { id: 'B1 both L1', rc: 50, bw: -20 },
  { id: '+34% Rich comb L1', rc: 34, bw: 0 }, { id: '+34% and Busy wings L1', rc: 34, bw: -20 },
];
for (const r of ROLE) {
  const cells = (['clover', 'sunflower', 'lavender'] as const).map((id) => {
    const p = PLANTS[id], h = Math.round(p.honey! * (1 + r.rc / 100)), min = (p.hiveMs! * (1 + r.bw / 100)) / 60000;
    return `${p.emoji} ${h}🍯: ${(h / min).toFixed(1)}/min · ${(h / p.waterCost).toFixed(1)}/💧 · ${h}/slot`;
  });
  console.log(`${r.id} | ${cells.join(' | ')}`);
}

// ---------------------------------------------------------------- B. when the first Bees study starts, and honey per day
const backs = Object.fromEntries(PROFS.map((p) => [p.name, SEEDS.map((sd) => play(V, p, 'never', 'cheapest', sd, 4, NOPETAL))]));
type Run = ReturnType<typeof play>;
interface Study { id: string; honey: number; ms: number }
const SOIL1: Study = { id: 'Soil 1', honey: RESEARCH.soil1.cost, ms: RESEARCH.soil1.durationMs };
const WATER1: Study = { id: 'Water 1', honey: RESEARCH.water1.cost, ms: RESEARCH.water1.durationMs };
const bees = (h: number): Study => ({ id: 'Bees L1', honey: h, ms: 15 * 60_000 }); // tech tree: l1_time 15 min
/** One research slot, studied in this order at check-in ends, from the honey the built game earned (R2). */
function schedule(r: Run, order: Study[]) {
  let spent = 0, free = 0, i = 0; const at: Record<string, number> = {};
  const hiveT = r.hiveAt ?? Infinity;
  for (const l of r.loop) {
    while (i < order.length && l.t >= Math.max(free, hiveT) && l.honey - spent >= order[i].honey) {
      const st = Math.max(l.t, free); at[order[i].id] = st; spent += order[i].honey; free = st + order[i].ms; i++;
    }
  }
  return at;
}
const fmt = (t: number) => { if (!Number.isFinite(t)) return '—'; const m = Math.round((t + 7 * HOUR) / 60_000); return `d${Math.floor(m / 1440)} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
console.log('\n## B1. First Bees study: when it starts (median), by order and L1 price · Hive built · first honey');
for (const p of PROFS) {
  const R = backs[p.name];
  const firstHoney = med(R.map((r) => r.loop.find((l) => l.honey > 0)?.t ?? Infinity));
  const cells: string[] = [];
  for (const h of [5, 10]) {
    const after = R.map((r) => schedule(r, [SOIL1, WATER1, bees(h)]));
    const first = R.map((r) => schedule(r, [bees(h), SOIL1, WATER1]));
    cells.push(`L1 ${h}🍯: after S1+W1 ${fmt(med(after.map((a) => a['Bees L1'] ?? Infinity)))} (S1 ${fmt(med(after.map((a) => a['Soil 1'] ?? Infinity)))}) · Bees first ${fmt(med(first.map((a) => a['Bees L1'] ?? Infinity)))} (S1 then ${fmt(med(first.map((a) => a['Soil 1'] ?? Infinity)))})`);
  }
  console.log(`${p.name} | hive ${fmt(med(R.map((r) => r.hiveAt ?? Infinity)))} · 1st 🍯 ${fmt(firstHoney)} | ${cells.join(' | ')}`);
}
console.log('\n## B2. 🍯 earned per day (median; built bot, sunflower-led) · with B1 Rich comb L1 from when it is learned (×1.5 on sunflower: 2 → 3) · flat +5% (rounds to 2: ×1)');
for (const p of PROFS) {
  const R = backs[p.name];
  const day = (r: Run, d: number) => { const at = (t: number) => [...r.loop].reverse().find((l) => l.t <= t)?.honey ?? 0; return at((d + 1) * D) - at(d * D); };
  const withB1 = (r: Run, d: number) => {
    const learned = (schedule(r, [SOIL1, WATER1, bees(10)])['Bees L1'] ?? Infinity) + 15 * 60_000;
    const at = (t: number) => [...r.loop].reverse().find((l) => l.t <= t)?.honey ?? 0;
    const a = d * D, b = (d + 1) * D, cut = Math.min(Math.max(learned, a), b);
    return at(cut) - at(a) + 1.5 * (at(b) - at(cut));
  };
  console.log(`${p.name} | day 1: ${med(R.map((r) => day(r, 1)))} → B1 ${med(R.map((r) => withB1(r, 1)))} | day 3: ${med(R.map((r) => day(r, 3)))} → B1 ${med(R.map((r) => withB1(r, 3)))}`);
}

// ---------------------------------------------------------------- C. does the hold bind?
// The built bot can't answer it: it plants only as many flowers as the hold has room for, and stays until the queue is
// empty. So, by hand (R5): the hive keeps working while you're away, so the hold only limits what you can queue as you
// leave. A check-in can take `hold + stay ÷ hive time` flowers; the rest wait in their plots (or are sold). Flowers ready
// at a check-in = the flower plots planted last time: all plots (honey-first) or half (mixed), plots owned per the built game.
console.log("\n## C. The hold: check-ins (after the Hive) where the flowers ready exceed what the hive takes (median plots owned in brackets)");
const absorb = (hold: number, stayMin: number, hiveS: number) => hold + Math.floor((stayMin * 60) / hiveS);
const long = Object.fromEntries(PROFS.map((p) => [p.name, SEEDS.map((sd) => play(V, p, 'never', 'cheapest', sd, 15, NOPETAL))]));
const CASES = [
  { id: 'hold 5 · stay 1 min · sunflower', hold: 5, stay: 1, s: 60 },
  { id: 'hold 5 · stay 5 min · sunflower', hold: 5, stay: 5, s: 60 },
  { id: 'hold 5 · stay 5 min · sunflower, Busy wings L1 (48 s)', hold: 5, stay: 5, s: 48 },
  { id: 'hold 5 · stay 1 min · lavender', hold: 5, stay: 1, s: 240 },
  { id: 'hold 3 · stay 1 min · sunflower', hold: 3, stay: 1, s: 60 },
];
for (const c of CASES) for (const share of [1, 0.5]) {
  const cells = PROFS.map((p) => [[0, 3], [3, 14]].map(([a, b]) => {
    let n = 0, bind = 0; const plots: number[] = [];
    for (const r of long[p.name]) r.arrivals.forEach((x) => {
      if (x.t < a * D || x.t >= b * D || !r.hiveAt || x.t < r.hiveAt) return;
      n++; plots.push(x.plots);
      if (Math.floor(share * x.plots) > absorb(c.hold, c.stay, c.s)) bind++;
    });
    return `${pc(bind / n)} (${med(plots)})`;
  }).join(' / '));
  console.log(`${c.id} | ${share === 1 ? 'honey-first' : 'mixed ½'} | ${PROFS.map((p, i) => `${p.name} d0–3 / d3–14: ${cells[i]}`).join(' | ')}`);
}
