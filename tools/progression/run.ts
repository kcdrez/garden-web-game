// Runner for the progression economy model. Reproduce: npx tsx tools/progression/run.ts
// Prints markdown tables used in design/sim/2026-12-09-progression-pacing.md.
// Sections (default all): base | levers | rush | fixes | sens, e.g. `npx tsx tools/progression/run.ts levers`.

import { PLANTS as CONTENT } from '../../src/game/content';
import { PLANTS } from './data';
import { BUILD_FAVOURITES, POLICIES, PROFILES, RESEARCH_FAVOURITES, defaultConfig, days, run, type Config, type Result } from './model';

const t0 = Date.now();
const out: string[] = [];
const log = (s = '') => { out.push(s); console.log(s); };
const f1 = (x: number | null) => (x === null ? '—' : x.toFixed(1));
const f0 = (x: number | null) => (x === null ? '—' : Math.round(x).toString());
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const median = (xs: number[]) => { if (!xs.length) return NaN; const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };

// ---- 0. cross-check plant stats against the built game (content.ts wins)
const diffs: string[] = [];
for (const p of PLANTS) {
  const c = (CONTENT as Record<string, { growMs: number; waterCost: number; seedPrice: number; sellPrice: number; honey?: number; hiveMs?: number; regrowMs?: number }>)[p.id];
  if (!c) continue;
  const pairs: [string, number, number][] = [['grow', p.grow_s, c.growMs / 1000], ['water', p.water, c.waterCost], ['seed', p.seed, c.seedPrice], ['sell', p.sell, c.sellPrice]];
  if (p.honey) pairs.push(['honey', p.honey, c.honey ?? 0], ['hive', p.hive_s!, (c.hiveMs ?? 0) / 1000]);
  if (p.regrow_s) pairs.push(['regrow', p.regrow_s, (c.regrowMs ?? 0) / 1000]);
  for (const [k, a, b] of pairs) if (a !== b) diffs.push(`${p.id}.${k}: tree ${a} vs content ${b}`);
}
log(`content.ts cross-check: ${diffs.length ? diffs.join('; ') : 'all existing plant stats match'}`);

const idleShare = (r: Result, which: 'build' | 'research', a: number, b: number) => {
  const tot: Record<string, number> = {};
  for (let i = a; i < b && i < r.idle[which].length; i++) for (const [k, v] of Object.entries(r.idle[which][i])) tot[k] = (tot[k] ?? 0) + v;
  const span = (b - a) * 1440;
  return Object.entries(tot).filter(([, v]) => v > 0.005 * span).map(([k, v]) => `${k} ${Math.round((100 * v) / span)}%`).join(', ') || 'busy';
};
const section = process.argv[2] ?? 'all';
const want = (name: string) => section === 'all' || section === name;
const runs: Result[] = [];
const go = (cfg: Config) => { const r = run(cfg); runs.push(r); return r; };
const d = (_r: Result, t: number | null) => days(t);
const stepsBy = (r: Result, day: number) => { const ks = Object.keys(r.stepsAt).map(Number).filter((k) => k <= day); return ks.length ? r.stepsAt[Math.max(...ks)] : 0; };

if (want('base')) {
// ---- 1+2. baseline grid
log('\n## Baseline: profiles x policies (days from start)');
log('| profile | policy | hive | 1st Relative | steps d1/d7/d14/d30 | bushes | water | herb pots | trees | all plants | seed done | builds done | research done | ms |');
log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
const base: Record<string, Result> = {};
for (const prof of PROFILES) for (const pk of Object.keys(POLICIES)) {
  const r = go(defaultConfig(prof, POLICIES[pk]));
  base[`${prof.perDay}:${pk}`] = r;
  const m = r.milestones;
  const hoursSince = (t: number | null) => (t === null ? '—' : `${((t - 7 * 60) / 60).toFixed(1)}h`);
  log(`| ${prof.name} | ${pk} | ${hoursSince(r.firstReturn.hive)} | ${hoursSince(r.firstReturn.firstRelative)} | ${[1, 7, 14, 30].map((x) => stepsBy(r, x)).join('/')} | ${f1(d(r, m.bushes_vines))} | ${f1(d(r, m.water_plants))} | ${f1(d(r, m.herb_pots))} | ${f1(d(r, m.trees))} | ${f1(d(r, r.allPlants))} | ${f1(d(r, r.seedDone))} | ${f1(d(r, r.buildsDone))} | ${f1(d(r, r.researchDone))} | ${r.ms} |`);
}

// ---- week-1 timers
log('\n## Level lengths started on days 6-8 (median / max, hours)');
log('| profile | policy | build | research | plots d1 / d7 |');
log('|---|---|---|---|---|');
for (const [k, r] of Object.entries(base)) {
  const w = r.starts.filter((s) => { const x = d(r, s.t)!; return x >= 6 && x < 8; });
  const b = w.filter((s) => s.slot === 'build').map((s) => s.dur / 60), q = w.filter((s) => s.slot === 'research').map((s) => s.dur / 60);
  log(`| ${k} | | ${b.length ? `${median(b).toFixed(1)} / ${Math.max(...b).toFixed(1)}` : '—'} | ${q.length ? `${median(q).toFixed(1)} / ${Math.max(...q).toFixed(1)}` : '—'} | ${r.daily[1]?.plots} / ${r.daily[7]?.plots} |`);
}

// ---- levels done and empty plots
log('\n## Levels done by day 90, and share of plot-time left empty (wk1 / wk2 / mo2)');
log('| profile:policy | build levels | research levels | empty plots |');
log('|---|---|---|---|');
for (const [k, r] of Object.entries(base)) {
  const bLv = r.starts.filter((s) => s.slot === 'build').length, rLv = r.starts.filter((s) => s.slot === 'research').length;
  const empty = [[0, 7], [7, 14], [30, 60]].map(([a, b]) => { const s = r.daily.slice(a, b); return `${Math.round((100 * sum(s.map((x) => x.emptyPlotMin))) / Math.max(1, sum(s.map((x) => x.plotMin))))}%`; }).join(' / ');
  log(`| ${k} | ${bLv}/149 | ${rLv}/161 | ${empty} |`);
}

// ---- Q3 idle
log('\n## Slot idle time by reason (share of all time) — week 1 (d0-6) vs month 2 (d30-59)');
log('| profile:policy | builder wk1 | builder mo2 | research wk1 | research mo2 |');
log('|---|---|---|---|---|');
for (const [k, r] of Object.entries(base)) log(`| ${k} | ${idleShare(r, 'build', 0, 7)} | ${idleShare(r, 'build', 30, 60)} | ${idleShare(r, 'research', 0, 7)} | ${idleShare(r, 'research', 30, 60)} |`);

// check-ins with nothing to do / nothing affordable
log('\n## Check-ins: nothing to do / a slot free but unaffordable (% of visits)');
log('| profile:policy | wk1 nothing | wk1 unaffordable | mo2 nothing | mo2 unaffordable |');
log('|---|---|---|---|---|');
for (const [k, r] of Object.entries(base)) {
  const agg = (a: number, b: number) => { const c = r.checkins.slice(a, b); const t = sum(c.map((x) => x.total)) || 1; return [sum(c.map((x) => x.nothing)) / t, sum(c.map((x) => x.slotFreeUnaffordable)) / t].map((x) => `${Math.round(100 * x)}%`); };
  const [a1, b1] = agg(0, 7), [a2, b2] = agg(30, 60);
  log(`| ${k} | ${a1} | ${b1} | ${a2} | ${b2} |`);
}

// ---- Q4 honey/notes
log('\n## Honey and notes (stock at day 7/30/60/85; honey from verge share; flower plantings for honey per day)');
log('| profile:policy | honey stock | notes stock | coins stock | verge share wk1/mo1/mo2/mo3 | flower plantings/day wk1/mo2/mo3 |');
log('|---|---|---|---|---|---|');
for (const [k, r] of Object.entries(base)) {
  const st = (key: 'honey' | 'notes' | 'coins') => [7, 30, 60, 85].map((x) => f0(r.daily[x]?.[key] ?? null)).join(' / ');
  const vs = [[0, 7], [7, 30], [30, 60], [60, 90]].map(([a, b]) => { const s = r.daily.slice(a, b); const v = sum(s.map((x) => x.honeyVerge)), fl = sum(s.map((x) => x.honeyFlowers)); return v + fl ? `${Math.round((100 * v) / (v + fl))}%` : '—'; }).join(' / ');
  const fp = [[0, 7], [30, 60], [60, 90]].map(([a, b]) => (sum(r.daily.slice(a, b).map((x) => x.flowerPlantings)) / (b - a)).toFixed(1)).join(' / ');
  log(`| ${k} | ${st('honey')} | ${st('notes')} | ${st('coins')} | ${vs} | ${fp} |`);
}

// ---- runaway
log('\n## Runaway check: coins earned per day (d7/d30/d60/d85) and the last 10 builds in hours of income');
log('| profile:policy | coins/day | last-10 builds: median hours of income | last-10 research: median hours of honey income |');
log('|---|---|---|---|');
for (const [k, r] of Object.entries(base)) {
  const perDay = (x: number) => { const s = r.daily.slice(Math.max(0, x - 3), x); return s.length ? sum(s.map((y) => y.earnedCoins)) / s.length : 0; };
  const honeyDay = (x: number) => { const s = r.daily.slice(Math.max(0, x - 3), x); return s.length ? sum(s.map((y) => y.honeyFlowers + y.honeyVerge)) / s.length : 0; };
  const bs = r.starts.filter((s) => s.slot === 'build').slice(-10).map((s) => (24 * s.coins) / Math.max(1, perDay(Math.floor(d(r, s.t)!))));
  const rs = r.starts.filter((s) => s.slot === 'research').slice(-10).map((s) => (24 * s.honey) / Math.max(1, honeyDay(Math.floor(d(r, s.t)!))));
  log(`| ${k} | ${[7, 30, 60, 85].map((x) => f0(perDay(x))).join(' / ')} | ${median(bs).toFixed(1)} | ${median(rs).toFixed(1)} |`);
}

}

if (want('levers')) {
// ---- Q1 levers
log('\n## Q1 levers: seed-track done day (and trees day) for longer heads vs a honey cost per seeding');
const levers: [string, Partial<Config>][] = [['as drafted', {}], ['heads x1.5', { seedHeadMult: 1.5 }], ['heads x2', { seedHeadMult: 2 }], ['heads x3', { seedHeadMult: 3 }],
  ['5 honey/seeding', { seedHoneyCost: 5 }], ['15 honey/seeding', { seedHoneyCost: 15 }], ['40 honey/seeding', { seedHoneyCost: 40 }],
  ['heads x0.8', { seedHeadMult: 0.8 }], ['heads x1.2', { seedHeadMult: 1.2 }],
  ['max 4 heads at once (new rule)', { maxHeads: 4 }], ['max 2 heads at once (new rule)', { maxHeads: 2 }]];
log(`| lever | ${PROFILES.map((p) => p.name).join(' | ')} | research done (reg 3/day racer) |`);
log(`|---|${PROFILES.map(() => '---').join('|')}|---|`);
for (const [name, over] of levers) {
  const cells = PROFILES.map((p) => { const r = go({ ...defaultConfig(p, POLICIES.racer), ...over }); return `${f1(d(r, r.seedDone))} (all plants ${f1(d(r, r.allPlants))})`; });
  const reg = go({ ...defaultConfig(PROFILES[1], POLICIES.racer), ...over });
  log(`| ${name} | ${cells.join(' | ')} | ${f1(d(reg, reg.researchDone))} |`);
}
log('\nSame levers, regular 3/day under cheapest and planner (seed done day):');
log('| lever | cheapest | planner |'); log('|---|---|---|');
for (const [name, over] of levers.slice(0, 7)) {
  const a = go({ ...defaultConfig(PROFILES[1], POLICIES.cheapest), ...over }), b = go({ ...defaultConfig(PROFILES[1], POLICIES.planner), ...over });
  log(`| ${name} | ${f1(d(a, a.seedDone))} | ${f1(d(b, b.seedDone))} |`);
}

}

if (want('rush')) {
// ---- Q5 solved order: rush one knob (buy it whenever it costs <= 3x the cheapest option)
log('\n## Q5 build rushes (policy cheapest + one rushed knob): coins earned by day 30 (k) / builds-done day, per profile');
const score = (r: Result) => sum(r.daily.slice(0, 30).map((x) => x.earnedCoins)) / 1000;
log(`| rush | ${PROFILES.map((p) => p.name).join(' | ')} |`); log(`|---|${PROFILES.map(() => '---').join('|')}|`);
const rows: { name: string; s: number[] }[] = [];
for (const id of ['none', ...BUILD_FAVOURITES]) {
  const s: number[] = []; const cells: string[] = [];
  for (const p of PROFILES) { const r = go({ ...defaultConfig(p, POLICIES.cheapest), rush: id === 'none' ? undefined : { kind: 'build', id } }); s.push(score(r)); cells.push(`${score(r).toFixed(0)}k / ${f1(d(r, r.buildsDone))}`); }
  rows.push({ name: `build:${id}`, s }); log(`| build: ${id} | ${cells.join(' | ')} |`);
}
log('\nResearch rushes under the racer policy: seed-track done day / trees day / research levels by day 90');
log(`| rush | ${PROFILES.map((p) => p.name).join(' | ')} |`); log(`|---|${PROFILES.map(() => '---').join('|')}|`);
for (const id of ['none', ...RESEARCH_FAVOURITES]) {
  const cells: string[] = [];
  for (const p of PROFILES) { const r = go({ ...defaultConfig(p, POLICIES.racer), rush: id === 'none' ? undefined : { kind: 'research', id } }); cells.push(`${f1(d(r, r.seedDone))} / ${f1(d(r, r.milestones.trees))} / ${r.starts.filter((x) => x.slot === 'research').length}`); }
  log(`| research: ${id} | ${cells.join(' | ')} |`);
}
log('\nBest rush per profile (coins by day 30): ' + PROFILES.map((p, i) => { const b = [...rows].sort((x, y) => y.s[i] - x.s[i]); return `${p.name}: ${b[0].name} (${b[0].s[i].toFixed(0)}k), 2nd ${b[1].name} (${b[1].s[i].toFixed(0)}k)`; }).join('; '));

}

if (want('fixes')) {
// ---- Q2/Q3 structural levers (planner policy)
log('\n## Q2/Q3 levers (planner and racer): milestones (bushes/water/herb pots/trees), wk1 level hours (build/research median), builder idle wk1, builds/research/seed done');
const fixes: [string, Partial<Config>][] = [['as drafted', {}], ['level times x4', { timeMult: 4 }], ['milestones+gates x0.5', { milestoneMult: 0.5 }], ['both', { timeMult: 4, milestoneMult: 0.5 }]];
log('| profile | policy | lever | milestones d | wk1 h b/r | builder idle wk1 | builds / research / seed done |'); log('|---|---|---|---|---|---|---|');
for (const p of PROFILES) for (const pk of ['planner', 'racer']) for (const [name, over] of fixes) {
  const r = go({ ...defaultConfig(p, POLICIES[pk]), ...over });
  const w = r.starts.filter((x) => { const y = d(r, x.t)!; return y >= 6 && y < 8; });
  const mb = median(w.filter((x) => x.slot === 'build').map((x) => x.dur / 60)), mr = median(w.filter((x) => x.slot === 'research').map((x) => x.dur / 60));
  const m = r.milestones;
  log(`| ${p.name} | ${pk} | ${name} | ${[m.bushes_vines, m.water_plants, m.herb_pots, m.trees].map((x) => f0(d(r, x))).join(' / ')} | ${isNaN(mb) ? '—' : mb.toFixed(1)} / ${isNaN(mr) ? '—' : mr.toFixed(1)} | ${idleShare(r, 'build', 0, 7)} | ${f1(d(r, r.buildsDone))} / ${f1(d(r, r.researchDone))} / ${f1(d(r, r.seedDone))} |`);
}

}

if (want('sens')) {
// ---- sensitivity
log('\n## Sensitivity (regular 3/day, racer and cheapest): seed done / builds done / research done');
const sens: [string, Partial<Config>][] = [['as drafted', {}], ['no field 12-17', { field17: false }], ['jitter seed 2', { seed: 2 }], ['jitter seed 3', { seed: 3 }], ['10-min visits', { sessionMin: 10 }], ['2-min visits', { sessionMin: 2 }], ['build coins x10', { buildCostMult: 10 }], ['build coins x0.8', { buildCostMult: 0.8 }], ['level times x1.2', { timeMult: 1.2 }]];
log('| case | racer | cheapest |'); log('|---|---|---|');
for (const [name, over] of sens) {
  const cells = ['racer', 'cheapest'].map((pk) => { const r = go({ ...defaultConfig(PROFILES[1], POLICIES[pk]), ...over }); return `${f1(d(r, r.seedDone))} / ${f1(d(r, r.buildsDone))} / ${f1(d(r, r.researchDone))}`; });
  log(`| ${name} | ${cells.join(' | ')} |`);
}

}

const total = Date.now() - t0;
log(`\n[${section}] ${runs.length} runs of 90 days in ${(total / 1000).toFixed(1)} s (median run ${median(runs.map((r) => r.ms))} ms, slowest ${Math.max(...runs.map((r) => r.ms))} ms)`);
