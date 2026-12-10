// D130's three reruns (design/proposals/2026-12-10-sim-followups.md §1–§3). Report: design/sim/2026-12-10-d130-reruns.md
// Run: npx tsx tools/progression/d130-reruns.ts [a] [b] [c]     (all three by default, ~1 min; SEEDS=12 for part C)
//
// A. Run 1 Part A again with D130's Bees steps (arithmetic on the built flowers): Busy wings −20% at L1 then −3% a level
//    (cap −60%, 15 levels); Rich comb +50% at L1 then +2% a level (cap +75%, max level 14); B2 (fraction kept, shown whole);
//    rounding to nearest (.5 up).
// B. The B+ water check (bplus-water.ts, D29 model, mothers drink inside the run, share ¼) at upkeep 2 💧/h vs 4, plus the
//    per-plant rule (a day's drinking ≤ half a day's gifts) and "rest them all" (no rooted plant drinks or gifts).
// C. S3 (pairing-leg.ts's check 3, built game backdrop) at 1× stages with Meadow gift shares ½ / ⅔ / ¾ / full, upkeep 2.

import { FRIENDS, HOUR, PLANTS, type PlantId } from '../../src/game/content';
import { BP12, PROFILES, baseline, simulate, type Base } from './bplus';
import { PROFS, VARIANTS, play } from './bplus-giftsize';

const ARG = process.argv.slice(2); const on = (k: string) => !ARG.length || ARG.includes(k);
const pc = (x: number) => `${Math.round(100 * x)}%`;
const med = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a[(a.length - 1) >> 1]; };
const D = 24 * HOUR;

// ================================================================ A. Bees per level
if (on('a')) {
  const rc = (L: number) => (L === 0 ? 0 : Math.min(75, 50 + 2 * (L - 1))); // max level 14
  const bw = (L: number) => (L === 0 ? 0 : Math.min(60, 20 + 3 * (L - 1)));
  const F = ['clover', 'sunflower', 'lavender'] as const;
  const r1 = (x: number) => Math.floor(x + 0.5);
  console.log('## A1. Per level: 🍯 label per flower (nearest) · B2 average · hive time (s, nearest) · what changed vs the level before');
  console.log('| L | Rich comb | 🍀 / 🌻 / 🪻 label | B2 avg | Busy wings | hive s 🍀 / 🌻 / 🪻 | new number? |');
  let prevLab = '', prevS = '';
  for (let L = 0; L <= 15; L++) {
    const p = rc(Math.min(L, 14)), q = bw(L);
    const lab = F.map((id) => r1(PLANTS[id].honey! * (1 + p / 100))).join(' / ');
    const avg = F.map((id) => (PLANTS[id].honey! * (1 + p / 100)).toFixed(2)).join(' / ');
    const sec = F.map((id) => r1((PLANTS[id].hiveMs! / 1000) * (1 - q / 100))).join(' / ');
    const ch: string[] = [];
    if (L > 0 && lab !== prevLab) ch.push('label');
    if (L > 0 && sec !== prevS) ch.push('hive s');
    console.log(`| ${L} | ${L > 14 ? '(max 14)' : `+${p}%`} | ${lab} | ${avg} | −${q}% | ${sec} | ${ch.join(', ') || (L ? 'none' : '')} |`);
    prevLab = lab; prevS = sec;
  }
  // Rich comb alone (Busy wings not levelled): which levels move a label? which move the bank by ≥1 🍯 a day?
  const labelLv = [], bankLv: string[] = [];
  for (let L = 1; L <= 14; L++) {
    const moved = F.filter((id) => r1(PLANTS[id].honey! * (1 + rc(L) / 100)) !== r1(PLANTS[id].honey! * (1 + rc(L - 1) / 100)));
    if (moved.length) labelLv.push(`L${L} (${moved.join(',')})`);
  }
  // bank: honey a day as built (sunflower-led bot, Run 1 B2 day 3): casual 20, regular 86, active 348
  for (const [n, h] of [['casual', 20], ['regular', 86], ['active', 348]] as const) {
    const steps = Array.from({ length: 13 }, (_, i) => h * (rc(i + 2) - rc(i + 1)) / 100);
    bankLv.push(`${n} +${steps[0].toFixed(1)} 🍯/day per level L2–L13 (L14 +${(h * (rc(14) - rc(13)) / 100).toFixed(1)})`);
  }
  console.log(`Rich comb levels that move a flower label: ${labelLv.join(' · ')}`);
  console.log(`Rich comb L2+ in the bank (B2): ${bankLv.join(' · ')}`);
  // D33 roles at every level pair (rc 0..14, bw 0..15), exact (B2) and as labelled
  let fails = 0, failsLab = 0; const ex: string[] = [];
  for (let a = 0; a <= 14; a++) for (let b = 0; b <= 15; b++) for (const lab of [false, true]) {
    const h = (id: typeof F[number]) => { const x = PLANTS[id].honey! * (1 + rc(a) / 100); return lab ? r1(x) : x; };
    const m = (id: typeof F[number]) => ((PLANTS[id].hiveMs! / 1000) * (1 - bw(b) / 100)) / 60;
    const perMin = (id: typeof F[number]) => h(id) / m(id), perW = (id: typeof F[number]) => h(id) / PLANTS[id].waterCost;
    const ok = perMin('clover') > perMin('sunflower') && perMin('clover') > perMin('lavender')
      && perW('sunflower') > perW('clover') && perW('sunflower') > perW('lavender')
      && h('lavender') > h('sunflower') && h('lavender') > h('clover');
    if (!ok) { lab ? failsLab++ : fails++; if (ex.length < 4) ex.push(`rc L${a} bw L${b}${lab ? ' (labels)' : ''}`); }
  }
  console.log(`D33 roles (clover best per hive-minute, sunflower best per 💧, lavender best per slot) fail at ${fails}/240 level pairs exact, ${failsLab}/240 as labelled${ex.length ? ': ' + ex.join(', ') : ''}`);
  const l1 = (id: typeof F[number], a: number, b: number) => r1(PLANTS[id].honey! * (1 + rc(a) / 100)) / (((PLANTS[id].hiveMs! / 1000) * (1 - bw(b) / 100)) / 60);
  console.log(`per min at L14/L15 (labels): 🍀 ${l1('clover', 14, 15).toFixed(1)} · 🌻 ${l1('sunflower', 14, 15).toFixed(1)} · 🪻 ${l1('lavender', 14, 15).toFixed(1)}; per 💧 🍀 ${r1(1.75)} · 🌻 ${r1(3.5)} · 🪻 ${(r1(5.25) / 2).toFixed(1)}`);
}

// ================================================================ B. rooted upkeep 2 💧/h (D29 model, share ¼)
if (on('b')) {
  const P = ['casual', 'regular', 'active'];
  console.log('\n## B. Rooted upkeep, D29 model, mothers\' share ¼, befriend a quarter of plots, planner (bplus-water.ts method)');
  console.log('| upkeep | profile | well /hr d14·30·60·120 | rooted (drinking) d30·60·120 | active-style crop lost d30–60 / d30–120 | gift share d30/60/120 | value ×never: awake / rest all |');
  const rows: string[] = [], rule: string[] = [];
  for (const u of [4, 2]) for (let i = 0; i < 3; i++) {
    const b0: Base = baseline(PROFILES[i]);
    const m0 = simulate(b0, PROFILES[i], 'quarter', BP12, 1);
    const mbd = m0.mothersByDay;
    const b2 = baseline(PROFILES[i], 'planner', { mothers: { count: (d) => mbd[Math.min(d, mbd.length - 1)] ?? 0, upkeep: u, guard: 0.75 } });
    const drink = b2.r.daily.map((x) => x.drinking);
    const o = simulate(b2, PROFILES[i], 'quarter', BP12, 1, {}, drink);
    const rest = simulate(b0, PROFILES[i], 'quarter', BP12, 1, {}, drink.map(() => 0)); // every rooted plant resting
    const s = (b: Base, a: number, z: number) => b.cropWe.slice(a, z + 1).reduce((x, y) => x + y, 0);
    const D4 = [30, 60, 119];
    rows.push(`| ${u} | ${P[i]} | ${[14, 30, 60, 119].map((d) => b2.rate[d]).join('·')} | ${D4.map((d) => `${mbd[d]} (${drink[d] ?? 0})`).join(' · ')} | ${pc(1 - s(b2, 30, 60) / s(b0, 30, 60))} / ${pc(1 - s(b2, 30, 119) / s(b0, 30, 119))} | ${D4.map((d) => pc(o.giftShare[d])).join('/')} | ${o.incomeVsNever.toFixed(2)} / ${rest.incomeVsNever.toFixed(2)} |`);
    if (u === 2) {
      // per awake rooted plant, a day: drinking 24u 💧 vs gifts. Build's gift: 0.8 h of flow every 12 h. BP12: 2 × 6 portions.
      const cells = [7, 14, 30, 60, 119].map((d) => {
        const flow = b2.rate[d], built = 2 * FRIENDS.giftWellHours * flow;
        const bp = 2 * BP12.basePortions * (b0.cropWe[d] / 24 / b0.plots[d]) * BP12.friendRatio * BP12.giftEveryH / BP12.basePortions;
        return `d${d} flow ${flow}: drink ${24 * u} vs gifts ${Math.round(built)} (build) / ${Math.round(bp)} (BP12) → ${pc(24 * u / built)} / ${pc(24 * u / bp)}`;
      });
      rule.push(`${P[i]}: ${cells.join(' · ')}`);
    }
  }
  rows.forEach((r) => console.log(r));
  console.log('\nPer awake rooted plant at 2 💧/h, a day (drinking ÷ gifts; rule ≤ 50%, net positive < 100%):');
  rule.forEach((r) => console.log('- ' + r));
}

// ================================================================ C. S3 at 1×, gift share sweep (built game backdrop)
if (on('c')) {
  const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!;
  const NSEEDS = Number(process.env.SEEDS ?? 12), SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
  const CPW = 12, U = 2;
  type Run = ReturnType<typeof play>;
  const backs: Record<string, Run[]> = {};
  for (const p of PROFS) backs[p.name] = SEEDS.map((sd) => play(V, p, 'never', 'cheapest', sd, 61, { on: false, water: 2, portions: 0.5 }));
  // ---- copied from pairing-leg.ts (one plot's marginal worth, best fill knapsack)
  interface C { id: string; grow: number; water: number; net: number }
  const veg = (id: PlantId): C => ({ id, grow: PLANTS[id].growMs, water: PLANTS[id].waterCost, net: PLANTS[id].sellPrice - PLANTS[id].seedPrice });
  const FULL = (Object.keys(PLANTS) as PlantId[]).filter((id) => PLANTS[id].kind === 'veggie' && id !== 'hybrid' && PLANTS[id].growMs <= D).map(veg);
  function best(crops: C[], P: number, W: number, gap: number): number {
    const cs = crops.filter((c) => c.grow <= gap), w = Math.min(W, 3000);
    let dp = new Float64Array(w + 1);
    for (let p = 1; p <= P; p++) {
      const nx = new Float64Array(w + 1);
      for (let x = 0; x <= w; x++) { let b = dp[x]; for (const c of cs) if (c.water <= x) { const v = dp[x - c.water] + c.net; if (v > b) b = v; } nx[x] = b; }
      dp = nx;
    }
    return dp[w];
  }
  interface Pt { t: number; gap: number; W: number; P: number; open: PlantId[] }
  const points = (r: Run, from: number, to: number): Pt[] =>
    r.arrivals.flatMap((a, k) => (a.t >= from && a.t < to && r.arrivals[k + 1] ? [{ t: a.t, gap: r.arrivals[k + 1].t - a.t, W: a.water, P: a.plots, open: a.open }] : []));
  const plotValue = (x: Pt) => { const cr = FULL.filter((c) => x.open.includes(c.id as PlantId)); return (best(cr, x.P, x.W, x.gap) - best(cr, x.P - 1, x.W, x.gap)) / CPW; };
  const flowAt = (r: Run, t: number) => { let k = r.arrivals.findIndex((a) => a.t > t) - 1; if (k < 0) k = r.arrivals.length - 1; return r.flow[Math.max(0, k)]; };
  const ST = FRIENDS.stages;
  /** 1× stages both ways, so both root at s + ready: upkeep is the same on both routes and cancels. Meadow gives f gifts until rooted. */
  function routes(r: Run, kind: 'radish' | 'pumpkin', s: number, f: number, plotMult: number) {
    const end = 60 * D, root = s + ST[kind]!.readyMs;
    const gifts = (a: number, b: number, m = 1) => { let v = 0; for (let t = a + FRIENDS.giftMs; t <= Math.min(b, end); t += FRIENDS.giftMs) v += m * FRIENDS.giftWellHours * flowAt(r, t); return v; };
    const upkeep = Math.max(0, end - root) / HOUR * U;
    let plotCost = 0; for (const x of points(r, s, Math.min(root, end))) plotCost += plotValue(x);
    const plot = gifts(s, end) - plotMult * plotCost - upkeep;
    const meadow = gifts(s, Math.min(root, end), f) + gifts(root, end) - upkeep;
    return { plot, meadow, plotCost, young: gifts(s, Math.min(root, end)) };
  }
  const FR: [string, number][] = [['½', 0.5], ['⅔', 2 / 3], ['¾', 0.75], ['full', 1]];
  const STARTS: ['radish' | 'pumpkin', number][] = [['radish', 8], ['pumpkin', 22], ['pumpkin', 30]];
  for (const pm of [1, 2, 3]) {
    console.log(`\n## C. S3 at 1×, upkeep ${U} 💧/h, plot's worth ×${pm}: value by day 60 (💧-eq, median) · Meadow − plot, median · plot wins n/${NSEEDS} (each Meadow gift share)`);
    console.log(`| profile | seedling | gifts while growing (plot route) | plot's worth | ${FR.map(([n]) => `Meadow ${n}`).join(' | ')} |`);
    for (const p of PROFS) for (const [kind, sd] of STARTS) {
      const cells = FR.map(([, f]) => {
        const X = backs[p.name].map((r) => routes(r, kind, sd * D, f, pm));
        return `${Math.round(med(X.map((x) => x.meadow - x.plot)))} · plot ${X.filter((x) => x.plot > x.meadow).length}/${X.length}`;
      });
      const X = backs[p.name].map((r) => routes(r, kind, sd * D, 1, pm));
      console.log(`| ${p.name} | ${kind} d${sd} | ${Math.round(med(X.map((x) => x.young)))} | ${Math.round(med(X.map((x) => pm * x.plotCost)))} | ${cells.join(' | ')} |`);
    }
  }
}
