// B+ water follow-up: one shared well, mothers drink a flat upkeep from its flow, newest nap when short.
// Question (KC, 2026-12-09): is it just a matter of tweaking upkeep / guard / well numbers, or does that mess up the rest?
// Reproduce: npx tsx tools/progression/bplus-water.ts   (report: design/sim/2026-12-09-bplus-water.md)
// Two passes per variant: (1) the D29 model with no mothers gives plots and, via the B+ layer, how many mothers exist;
// (2) the D29 model reruns with those mothers drinking from the well's flow (model.ts `mothers`), so lost planting water
// shows up in crop income, builds, milestones and the seed track. The B+ layer then runs on pass 2 for gift share.
// Gifts use KC's round-12 numbers (BP12). Deterministic (seed 1).

import { BP12, PROFILES, baseline, simulate, type Base, type Befriend } from './bplus';
import { days, type Config } from './model';

const D = [30, 60, 119];
const pc = (x: number) => `${Math.round(100 * x)}%`;
const f0 = (x: number | null) => (x === null ? '—' : Math.round(x).toString());
const sum = (a: number[], from: number, to: number) => a.slice(from, to + 1).reduce((x, y) => x + y, 0);
const t0 = Date.now();

interface V { name: string; upkeep: number; guard: number | 'yesterday'; boost?: Config['wellBoost'] }
interface Row {
  v: V; prof: number; mothers: number[]; drinking: number[]; shortDays: number; shortDays0: number; cropLoss: number; cropLoss60: number;
  giftShare: number[]; incomeVsNever: number; ms: (number | null)[]; seedDone: number | null; heir1: number | null; rate: number[]; shaftAt: number[];
}
const pass1 = new Map<string, Base>();
const base1 = (i: number, boost?: Config['wellBoost'], policy = 'planner', rush?: Config['rush']) => {
  const k = `${i}|${JSON.stringify(boost)}|${policy}|${JSON.stringify(rush)}`;
  if (!pass1.has(k)) pass1.set(k, baseline(PROFILES[i], policy, { wellBoost: boost, rush }));
  return pass1.get(k)!;
};
const MS = ['bushes_vines', 'water_plants', 'herb_pots', 'trees', 'wide_reach'];
const shortShare = (b: Base) => b.r.daily.slice(30, 120).filter((x) => x.waterShortVisits > 0).length / 90;

function evalV(v: V, i: number, pol: Befriend = 'quarter', policy = 'planner', rush?: Config['rush']): Row {
  const b0 = base1(i, v.boost, policy, rush);
  const m0 = simulate(b0, PROFILES[i], pol, BP12, 1);
  const mbd = m0.mothersByDay;
  const b2 = baseline(PROFILES[i], policy, { wellBoost: v.boost, rush, mothers: { count: (d) => mbd[Math.min(d, mbd.length - 1)] ?? 0, upkeep: v.upkeep, guard: v.guard } });
  const drink = b2.r.daily.map((x) => x.drinking);
  const o = simulate(b2, PROFILES[i], pol, BP12, 1, {}, drink);
  return {
    v, prof: i, mothers: D.map((d) => mbd[d]), drinking: D.map((d) => drink[d] ?? 0),
    shortDays: shortShare(b2), shortDays0: shortShare(b0),
    cropLoss: 1 - sum(b2.cropWe, 30, 119) / sum(b0.cropWe, 30, 119), cropLoss60: 1 - sum(b2.cropWe, 30, 60) / sum(b0.cropWe, 30, 60),
    giftShare: D.map((d) => o.giftShare[d]), incomeVsNever: o.incomeVsNever,
    ms: MS.map((m) => days(b2.r.milestones[m] ?? null)), seedDone: days(b2.r.seedDone), heir1: b2.r.heirloomLog.length ? days(b2.r.heirloomLog[0].t) : null,
    rate: [14, 30, 60, 119].map((d) => b2.rate[d]), shaftAt: [14, 30, 60].map((d) => b2.r.starts.filter((s) => s.id === 'deep_shaft' && days(s.t)! <= d).length),
  };
}
const P = ['casual', 'regular', 'active'];
const ARG = process.argv.slice(2); const on = (k: string) => !ARG.length || ARG.includes(k);
const line = (r: Row) => `| ${r.v.name} | ${P[r.prof]} | ${r.mothers.join('·')} | ${r.drinking.join('·')} | ${pc(r.shortDays0)} → ${pc(r.shortDays)} | ${pc(r.cropLoss60)} / ${pc(r.cropLoss)} | ${r.giftShare.map(pc).join('/')} | ${r.incomeVsNever.toFixed(2)} |`;
const HEAD = '| variant | profile | mothers d30·60·120 | drinking | short days d30–120 (no mothers → with) | crop lost d30–60 / d30–120 | gift share d30/60/120 | income ×never |\n|---|---|---|---|---|---|---|---|';

// ---------------------------------------------------------------- variants
const LATE = (x: number, s = x): Config['wellBoost'] => ({ from: 10, shaft: x, store: s });
const GRID: V[] = [{ name: '30/hr, guard ½ (drafted)', upkeep: 30, guard: 0.5 }];
for (const u of [5, 8, 12]) for (const g of [0.5, 0.75, 0]) GRID.push({ name: `${u}/hr, mothers' share ${g === 0.5 ? '½' : g ? '¼' : 'all (no guard)'}`, upkeep: u, guard: g });
for (const u of [3, 4]) GRID.push({ name: `${u}/hr, mothers' share ¼`, upkeep: u, guard: 0.75 });
GRID.push({ name: `4/hr, mothers' share ⅕`, upkeep: 4, guard: 0.8 }, { name: `6/hr, mothers' share ⅓`, upkeep: 6, guard: 2 / 3 });
for (const u of [8, 12]) GRID.push({ name: `${u}/hr, spare-of-yesterday`, upkeep: u, guard: 'yesterday' });
const WELL: V[] = [];
for (const [bn, bo] of [['late shaft ×1.5', LATE(1.5, 1)], ['late shaft ×2', LATE(2, 1)]] as const)
  for (const [u, g] of [[8, 0.5], [12, 0.5], [4, 0.75], [6, 0.75]] as const) WELL.push({ name: `${u}/hr, mothers' share ${g === 0.5 ? '½' : '¼'}, ${bn}`, upkeep: u, guard: g, boost: bo });
WELL.push({ name: `8/hr, spare-of-yesterday, late shaft ×2`, upkeep: 8, guard: 'yesterday', boost: LATE(2, 1) }, { name: `8/hr, no guard, late shaft ×2`, upkeep: 8, guard: 0, boost: LATE(2, 1) },
  { name: `4/hr, mothers' share ¼, late shaft+store ×2`, upkeep: 4, guard: 0.75, boost: LATE(2) });

if (on('grid')) {
console.log('## A. Upkeep x guard (drafted well; befriend a quarter of plots; planner)'); console.log(HEAD);
for (const v of GRID) for (let i = 0; i < 3; i++) { const r = evalV(v, i); console.log(line(r)); }
}
if (on('well')) {
console.log('\n## B. Stronger well, later levels only (deep shaft / wide mouth levels 11+)'); console.log(HEAD);
for (const v of WELL) for (let i = 0; i < 3; i++) { const r = evalV(v, i); console.log(line(r)); }
}

// ---------------------------------------------------------------- D29 knock-ons (no mothers): does the stronger well change the D29 game?
if (on('d29')) {
console.log('\n## C. D29 knock-ons with no mothers: well /hr d14·30·60·120 · milestones B/W/H/T/Wide · seed track done · 1st Heirloom · crop we d30–60');
console.log('| well | profile | well /hr | milestones | seed track | 1st Heirloom | short days | crop d30–60 vs drafted |'); console.log('|---|---|---|---|---|---|---|---|');
for (const [bn, bo] of [['drafted', undefined], ['late shaft ×1.5', LATE(1.5, 1)], ['late shaft ×2', LATE(2, 1)], ['late shaft+store ×2', LATE(2)]] as const)
  for (let i = 0; i < 3; i++) {
    const b = base1(i, bo), ref = base1(i, undefined);
    console.log(`| ${bn} | ${P[i]} | ${[14, 30, 60, 119].map((d) => b.rate[d]).join('·')} | ${MS.map((m) => f0(days(b.r.milestones[m] ?? null))).join('/')} | ${f0(days(b.r.seedDone))} | ${f0(b.r.heirloomLog.length ? days(b.r.heirloomLog[0].t) : null)} | ${pc(shortShare(b))} | ${(sum(b.cropWe, 30, 60) / sum(ref.cropWe, 30, 60)).toFixed(2)} |`);
  }

}
// ---------------------------------------------------------------- with mothers: knock-ons for the candidates, two befriend policies, two build policies
const CAND: V[] = [
  { name: 'A 4/hr, share ¼', upkeep: 4, guard: 0.75 },
  { name: 'B 4/hr, share ¼, late shaft ×2', upkeep: 4, guard: 0.75, boost: LATE(2, 1) },
  { name: 'C 8/hr, spare-of-yesterday, late shaft ×2', upkeep: 8, guard: 'yesterday', boost: LATE(2, 1) },
];
const NOGUARD: V = { name: 'no guard 8/hr, late shaft ×2', upkeep: 8, guard: 0, boost: LATE(2, 1) };
if (on('cand')) {
console.log('\n## D. Candidates: milestones and seed track with mothers drinking (vs drafted, no mothers), befriend quarter / 2 plots, planner / cheapest');
console.log('| candidate | profile | befriend · build | drinking d30·60·120 | crop lost d30–120 | gift share d120 | milestones | seed track | ref (no mothers) |'); console.log('|---|---|---|---|---|---|---|---|---|');
for (const v of CAND) for (let i = 0; i < 3; i++) for (const [pol, policy] of [['quarter', 'planner'], ['twoFast', 'planner'], ['quarter', 'cheapest']] as [Befriend, string][]) {
  const r = evalV(v, i, pol, policy), ref = base1(i, undefined, policy);
  console.log(`| ${v.name} | ${P[i]} | ${pol} · ${policy} | ${r.drinking.join('·')} | ${pc(r.cropLoss)} | ${pc(r.giftShare[2])} | ${r.ms.map(f0).join('/')} | ${f0(r.seedDone)} | ${MS.map((m) => f0(days(ref.r.milestones[m] ?? null))).join('/')} · ${f0(days(ref.r.seedDone))} |`);
}

}
// ---------------------------------------------------------------- solved first buy? rush one build (bought if within 3x the cheapest) under each candidate
if (on('rush')) {
console.log('\n## E. Solved pick check: total value d0–120 (crops + gifts, we) when rushing one build, ×no rush (quarter, planner)');
const RUSH = ['deep_shaft', 'wide_mouth', 'field', 'boxes'];
console.log(`| candidate | profile | ${RUSH.join(' | ')} |`); console.log(`|---|---|${RUSH.map(() => '---').join('|')}|`);
for (const v of [{ name: 'no mothers, drafted well', upkeep: 1e9, guard: 0.5 } as V, ...CAND, NOGUARD]) for (let i = 0; i < 3; i++) {
  const tot = (rush?: Config['rush']) => {
    const b0 = base1(i, v.boost, 'planner', rush), m0 = simulate(b0, PROFILES[i], 'quarter', BP12, 1);
    const b2 = baseline(PROFILES[i], 'planner', { wellBoost: v.boost, rush, mothers: { count: (d) => m0.mothersByDay[d] ?? 0, upkeep: v.upkeep, guard: v.guard } });
    const o = simulate(b2, PROFILES[i], 'quarter', BP12, 1, {}, b2.r.daily.map((x) => x.drinking));
    return o.incomeVsNever * sum(b2.cropWe, 0, 119); // crops (after friend plots) + gifts, days 0-120
  };
  const none = tot();
  console.log(`| ${v.name} | ${P[i]} | ${RUSH.map((id) => (tot({ kind: 'build', id }) / none).toFixed(2)).join(' | ')} |`);
}

}
// ---------------------------------------------------------------- sensitivity +-20% on the candidates (regular, active)
if (on('sens')) {
console.log('\n## F. Sensitivity ±20% (quarter, planner): drinking d60·d120 · crop lost d30–120 · gift share d120');
for (const v of CAND.slice(0, 2)) for (const [n, w] of [['as is', v], ['upkeep −20%', { ...v, upkeep: v.upkeep * 0.8 }], ['upkeep +20%', { ...v, upkeep: v.upkeep * 1.2 }],
  ['share 0.2', { ...v, guard: 0.8 }], ['share 0.3', { ...v, guard: 0.7 }], ...(v.boost ? [['boost ×1.6', { ...v, boost: LATE(1.6, 1) }], ['boost ×2.4', { ...v, boost: LATE(2.4, 1) }]] : [])] as [string, V][]) {
  console.log(`- ${v.name} · ${n}: ` + [0, 1, 2].map((i) => { const r = evalV(w, i); return `${P[i]} ${r.drinking[1]}·${r.drinking[2]} · ${pc(r.cropLoss)} · ${pc(r.giftShare[2])}`; }).join('; '));
}
}
console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
