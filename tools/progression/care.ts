// Is care a choice? (#46; design/proposals/2026-12-10-meadow-tweaks.md, "Runs for the simulator")
// Run: npx tsx tools/progression/care.ts        (~4 min; report: design/sim/2026-12-10-care.md)
//      SEEDS=12 npx tsx tools/progression/care.ts   (quicker, noisier)
//
// The built game through src/game/ (the gift-size bot, play() in bplus-giftsize.ts, WC0.8-U1 = the build's 0.8 h gift,
// research cheapest-first), one pumpkin friend on a plot, one watering per gift, days 0–30, measured at d14 and d30.
// Only the watering's numbers are varied here (cost, portions, 🍯 lean); src/ is untouched.
// Bots: never waters · always (first check-in it can) · need (only when 🍯 is the currency furthest from the next spend, N1).

import { FRIENDS, HOUR, PERSONALITIES } from '../../src/game/content';
import { giftLabel, oddsPercent } from '../../src/game/gifts';
import { PROFS, VARIANTS, play, we, D, type PetalOpts } from './bplus-giftsize';

type Run = ReturnType<typeof play>;
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!;
const NSEEDS = Number(process.env.SEEDS ?? 24);
const SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const DAYS = 30;
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const se = (xs: number[]) => { const m = mean(xs); return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, xs.length - 1) / xs.length); };
const f1 = (x: number) => (Number.isFinite(x) ? x.toFixed(1) : '—');
const pc = (x: number) => (Number.isFinite(x) ? `${x >= 0 ? '+' : ''}${Math.round(100 * x)}%` : '—');

interface Opt { id: string; run: 'ctrl' | 'C1' | 'C2'; p: PetalOpts }
const o = (id: string, run: Opt['run'], p: Partial<PetalOpts>): Opt => ({ id, run, p: { on: true, water: 2, portions: 0.5, lean: 20, ...p } });
const OPTS: Opt[] = [
  o('today 2💧 +½', 'ctrl', {}),
  o('flat 6💧 +1½', 'ctrl', { water: 6, portions: 1.5 }),
  ...[10, 20, 30].flatMap((m) => [1, 2].map((g) => o(`${m} min +${g}`, 'C1', { costMin: m, portions: g }))),
  ...[20, 40].flatMap((l) => [2, 4].map((c) => o(`0 · lean ${l} · ${c}💧`, 'C2', { water: c, portions: 0, lean: l }))),
];
const ONLY = process.env.ONLY; // e.g. ONLY='20 min +2'

// ---------------------------------------------------------------- 1. paper
const flowList = [20, 24, 30, 40];
const giftW = (f: number, portions: number) => (portions / FRIENDS.giftPortions) * FRIENDS.giftWellHours * f;
console.log(`== 1. Paper: one watering (💧-eq; gift ${FRIENDS.giftPortions} portions = ${FRIENDS.giftWellHours} h of flow) ==`);
console.log('option | ' + flowList.map((f) => `+${f}/h: cost · gain · gain÷cost`).join(' | '));
for (const x of OPTS) {
  console.log(`${x.id.padEnd(20)} | ` + flowList.map((f) => {
    const cost = x.p.costMin ? Math.max(1, Math.round((x.p.costMin / 60) * f)) : x.p.water;
    const gain = giftW(f, FRIENDS.giftPortions + x.p.portions) - giftW(f, FRIENDS.giftPortions);
    return `${cost} · ${gain.toFixed(2)} · ${(gain / cost).toFixed(2)}`;
  }).join(' | '));
}

// ---------------------------------------------------------------- 2. built game
const loopWe = (r: Run, t: number) => { const x = [...r.loop].reverse().find((l) => l.t <= t) ?? { coins: 0, honey: 0, notes: 0 }; return x.coins / 12 + x.honey + x.notes; };
const giftWe = (r: Run, t0: number, t: number) => r.gifts.filter((g) => g.t > t0 && g.t <= t).reduce((n, g) => n + we(g.cur, g.amt), 0);
const giftHoney = (r: Run, t: number) => r.gifts.filter((g) => g.t <= t && g.cur === 'honey').reduce((n, g) => n + g.amt, 0);
const loopHoney = (r: Run, t: number) => ([...r.loop].reverse().find((l) => l.t <= t)?.honey ?? 0);
/** Hours sooner (+) that research levels start than in `base`, averaged over the levels both started by `t`. */
const sooner = (r: Run, base: Run, t: number) => {
  const a = r.research.filter((x) => x.t <= t), b = base.research.filter((x) => x.t <= t), n = Math.min(a.length, b.length);
  if (!n) return 0;
  let d = 0; for (let k = 0; k < n; k++) d += b[k].t - a[k].t;
  return d / n / HOUR; // level-count difference is reported separately
};
const levels = (r: Run, t: number) => r.research.filter((x) => x.t <= t).length;

const NEVER: PetalOpts = { on: false, water: 2, portions: 0.5 };
const t0 = Date.now();
type Cell = { per: number; perSE: number; cost: number; n: number; tot: number; totSE: number; soon: number; lv: number; hShare: number };
const res: Record<string, Record<string, Record<'always' | 'need', Record<14 | 30, Cell>>>> = {};
const base: Record<string, { lv: Record<14 | 30, number>; hShare: Record<14 | 30, number>; plot: number }> = {};
const plotRatio: Record<string, Record<string, number>> = {};

for (const pr of PROFS) {
  const never = SEEDS.map((sd) => play(V, pr, 'pumpkin', 'cheapest', sd, DAYS, NEVER));
  const noFriend = SEEDS.map((sd) => play(V, pr, 'never', 'cheapest', sd, DAYS, NEVER));
  // Round 12's line (G10): her gifts per hour from befriending to d14 ÷ an average plot's loop income per hour (no-friend runs).
  const plotPerH = (i: number, r: Run) => {
    const n = noFriend[i], tb = r.befriendedAt ?? 14 * D, win = n.loop.filter((x) => x.t > tb && x.t <= 14 * D);
    const plots = mean(win.map((x) => x.plots)) || 1;
    return (loopWe(n, 14 * D) - loopWe(n, tb)) / plots / ((14 * D - tb) / HOUR);
  };
  const ratio = (r: Run, i: number) => { const tb = r.befriendedAt ?? 14 * D; return giftWe(r, tb, 14 * D) / ((14 * D - tb) / HOUR) / plotPerH(i, r); };
  base[pr.name] = {
    lv: { 14: mean(never.map((r) => levels(r, 14 * D))), 30: mean(never.map((r) => levels(r, 30 * D))) },
    hShare: { 14: mean(never.map((r) => giftHoney(r, 14 * D) / Math.max(1, giftHoney(r, 14 * D) + loopHoney(r, 14 * D)))), 30: mean(never.map((r) => giftHoney(r, 30 * D) / Math.max(1, giftHoney(r, 30 * D) + loopHoney(r, 30 * D)))) },
    plot: mean(never.map((r, i) => ratio(r, i)).filter(Number.isFinite)),
  };
  res[pr.name] = {}; plotRatio[pr.name] = {};
  for (const x of OPTS) {
    if (ONLY && x.id !== ONLY) continue;
    res[pr.name][x.id] = {} as never;
    for (const pol of ['always', 'need'] as const) {
      const on = SEEDS.map((sd) => play(V, pr, 'pumpkin', 'cheapest', sd, DAYS, { ...x.p, policy: pol }));
      if (pol === 'always') plotRatio[pr.name][x.id] = mean(on.map((r, i) => ratio(r, i)).filter(Number.isFinite));
      const cell = (d: 14 | 30): Cell => {
        const T = d * D;
        const ws = on.map((r) => r.waterings.filter((w) => w.t <= T));
        const n = mean(ws.map((w) => w.length));
        const deltas = on.map((r, i) => giftWe(r, 0, T) + loopWe(r, T) - giftWe(never[i], 0, T) - loopWe(never[i], T));
        const costs = ws.flat().map((w) => w.cost ?? x.p.water);
        return {
          per: n ? mean(deltas) / n : NaN, perSE: n ? se(deltas) / n : NaN, cost: mean(costs), n, tot: mean(deltas), totSE: se(deltas),
          soon: mean(on.map((r, i) => sooner(r, never[i], T))), lv: mean(on.map((r) => levels(r, T))),
          hShare: mean(on.map((r) => giftHoney(r, T) / Math.max(1, giftHoney(r, T) + loopHoney(r, T)))),
        };
      };
      res[pr.name][x.id][pol] = { 14: cell(14), 30: cell(30) };
    }
  }
}

console.log(`\n== 2. Built game, ${NSEEDS} seeds, days 0–30 (pumpkin friend, WC0.8-U1, research cheapest-first) ==`);
for (const d of [14, 30] as const) {
  console.log(`\n--- by day ${d}: per watering net 💧-eq (± s.e.) and as a share of its cost · waterings · total vs never · research hours sooner than never · levels`);
  for (const pr of PROFS) {
    const b = base[pr.name];
    console.log(`-- ${pr.name} (never: ${f1(b.lv[d])} levels, 🍯 from the friend ${pc(b.hShare[d])})`);
    for (const x of OPTS) {
      const c = res[pr.name][x.id]; if (!c) continue;
      const s = (pol: 'always' | 'need') => { const z = c[pol][d]; return `${f1(z.per)}±${f1(z.perSE)} (${pc(z.per / z.cost)} of ${f1(z.cost)}💧) ×${f1(z.n)} · tot ${z.tot.toFixed(0)}±${z.totSE.toFixed(0)} · ${f1(z.soon)} h sooner · ${f1(z.lv)} lv · 🍯 friend ${pc(z.hShare)}`; };
      console.log(`  ${x.id.padEnd(20)} ALWAYS ${s('always')}\n  ${''.padEnd(20)} NEED   ${s('need')}`);
    }
  }
}

console.log('\n== 3. Friend vs plot, d0–14, always-water (round 12: never over 1.0×, flag over 0.9×) ==');
console.log('option | ' + PROFS.map((p) => p.name).join(' | '));
console.log(`never water | ${PROFS.map((p) => base[p.name].plot.toFixed(2)).join(' | ')}`);
for (const x of OPTS) if (plotRatio.casual[x.id] !== undefined) console.log(`${x.id} | ${PROFS.map((p) => { const r = plotRatio[p.name][x.id]; return `${r.toFixed(2)}${r > 1 ? ' OVER' : r > 0.9 ? ' FLAG' : ''}`; }).join(' | ')}`);

console.log('\n== 4. Gift label by 🍯 lean (real giftLabel) ==');
for (const pid of Object.keys(PERSONALITIES) as (keyof typeof PERSONALITIES)[]) {
  const b = PERSONALITIES[pid].odds;
  console.log(`${pid}: ` + [0, 20, 40].map((w) => { const p = oddsPercent({ ...b, honey: b.honey + w }); return `+${w}: ${p.coins}/${p.honey}/${p.notes} "${giftLabel(p)}"`; }).join(' · '));
}

console.log('\n== 5. Pass test (d14; and d30 in brackets): net per watering in [−25%, +10%] of cost for every profile; need sooner than never; always total not above need by more than 2 s.e. ==');
for (const x of OPTS) {
  if (!res.casual[x.id]) continue;
  const judge = (d: 14 | 30) => {
    const band = PROFS.every((p) => { const z = res[p.name][x.id].always[d]; const r = z.per / z.cost; return r >= -0.25 && r <= 0.10; });
    const soon = PROFS.every((p) => res[p.name][x.id].need[d].soon > 0);
    const notBeat = PROFS.every((p) => { const a = res[p.name][x.id].always[d], n = res[p.name][x.id].need[d]; return a.tot - n.tot <= 2 * Math.hypot(a.totSE, n.totSE); });
    return `${band ? 'band ok' : 'band FAIL'} · ${soon ? 'need sooner' : 'need NOT sooner'} · ${notBeat ? 'always ≤ need' : 'always BEATS need'}${band && soon && notBeat ? ' → PASS' : ''}`;
  };
  console.log(`${x.id.padEnd(20)} d14: ${judge(14)}  [d30: ${judge(30)}]`);
}
console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
