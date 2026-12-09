// Runner for the progression economy model. Reproduce: npx tsx tools/progression/run.ts
// Prints markdown tables used in design/sim/2026-12-09-progression-pacing.md.
// Sections (default all): base | levers | rush | fixes | sens, e.g. `npx tsx tools/progression/run.ts levers`.
// 2026-12-09 rerun (design/sim/2026-12-09-pacing-rerun.md): `rerun` = q1 | q2 | q3 | q4 | q5 | best (each also alone).

import { PLANTS as CONTENT } from '../../src/game/content';
import { PLANTS } from './data';
import { AUDIT_MILESTONE_DAYS } from './data';
import { BUILD_FAVOURITES, POLICIES, PROFILES, RESEARCH_FAVOURITES, TAPER_PROFILES, defaultConfig, days, run, type Config, type Profile, type Result } from './model';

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
const RERUN = ['q1', 'q2', 'q3', 'q4', 'q5', 'best'];
const want = (name: string) => section === 'all' || section === name || (section === 'rerun' && RERUN.includes(name));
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


// ======================================================================= 2026-12-09 rerun
const RP: Profile[] = [...PROFILES, ...TAPER_PROFILES];
const short = (p: Profile) => p.name.replace('regular ', 'reg ').replace('active ', 'act ').replace('casual ', 'cas ');
const rr = (p: Profile, pk: string, over: Partial<Config>) => go({ ...defaultConfig(p, POLICIES[pk]), days: 120, idleFirst: true, ...over });
/** Same setting over jitter seeds 1-3 (the planner is noisy run to run); medians are taken per metric. */
const SEEDS = [1, 2, 3];
const rrM = (p: Profile, pk: string, over: Partial<Config>) => SEEDS.map((seed) => rr(p, pk, { seed, ...over }));
/** Median of 3 with "never" (null) ranked last. */
const med = (xs: (number | null)[]) => { const s = xs.map((x) => (x === null ? Infinity : x)).sort((a, b) => a - b); const m = s[Math.floor(s.length / 2)]; return m === Infinity ? null : m; };
const idlePct = (r: Result, which: 'build' | 'research', a: number, b: number) => {
  let tot = 0; for (let i = a; i < b && i < r.idle[which].length; i++) for (const [k, v] of Object.entries(r.idle[which][i])) if (k !== 'done') tot += v;
  return Math.round((100 * tot) / ((b - a) * 1440));
};
const levelsBy = (r: Result, day: number) => r.starts.filter((x) => d(r, x.t)! < day).length;
const dayToLevels = (r: Result, n: number) => (r.starts.length >= n ? d(r, [...r.starts].sort((a, b) => a.t - b.t)[n - 1].t) : null);
const MS5 = ['bushes_vines', 'water_plants', 'herb_pots', 'trees', 'wide_reach'];
const msAll = (r: Result) => (MS5.every((k) => r.milestones[k] !== null) ? Math.max(...MS5.map((k) => d(r, r.milestones[k])!)) : null);
const msRowM = (rs: Result[]) => MS5.map((k) => f0(med(rs.map((r) => d(r, r.milestones[k]))))).join('/');
const ratio = (a: number | null, b: number | null) => (a === null || b === null || b === 0 ? '—' : (a / b).toFixed(2));
const refOf = (p: Profile) => (p.taper ? TAPER_PROFILES[1] : PROFILES[1]);
const feel = (r: Result, a: number, b: number) => { const c = r.checkins.slice(a, b); const t = sum(c.map((x) => x.total)) || 1; return `${Math.round((100 * sum(c.map((x) => x.allThree))) / t)}%`; };
const newPlantDays = (r: Result, n: number) => { const s = new Set(r.unlockTimes.map((t) => Math.floor(d(r, t)!))); let k = 0; for (let i = 0; i < n; i++) if (s.has(i)) k++; return k; };
/** Spread vs the regular reference (3/day, or regular taper for taper profiles), same policy and settings, as speed
 *  ratios (ref day / profile day): to start 150 of the 310 levels, and to finish the seed track. */
const spreadCells = (over: Partial<Config>, pk: string, profs: Profile[]) => {
  const cache = new Map<string, Result[]>();
  const get = (p: Profile) => { if (!cache.has(p.name)) cache.set(p.name, rrM(p, pk, over)); return cache.get(p.name)!; };
  const lv = (rs: Result[]) => med(rs.map((r) => dayToLevels(r, 150))), sd = (rs: Result[]) => med(rs.map((r) => d(r, r.seedDone)));
  return profs.map((p) => { const r = get(p), ref = get(refOf(p)); return `${ratio(lv(ref), lv(r))} · ${ratio(sd(ref), sd(r))}`; });
};
const SPREAD_P = [PROFILES[0], PROFILES[3], TAPER_PROFILES[0], TAPER_PROFILES[2]];

if (want('q1')) {
  log('\n## Q1 queue: slot idle % of all time, builder | research, wk1 (d0-6) / mo2 (d30-59); levels started by d60. Numbers as drafted.');
  log('| profile · policy | none b | none r | A b | A r | C b | C r | levels d60 none/A/C |'); log('|---|---|---|---|---|---|---|---|');
  for (const p of RP) for (const pk of ['planner', 'racer']) {
    const rs = (['none', 'slot', 'pin'] as const).map((q) => rr(p, pk, { queue: q }));
    log(`| ${short(p)} · ${pk} | ${rs.map((r) => `${idlePct(r, 'build', 0, 7)}/${idlePct(r, 'build', 30, 60)} | ${idlePct(r, 'research', 0, 7)}/${idlePct(r, 'research', 30, 60)}`).join(' | ')} | ${rs.map((r) => levelsBy(r, 60)).join('/')} |`);
  }
  log('\nSpread vs regular (speed: day to 150 levels · seed track; ref/profile). Band: casual ~0.6, active 1.3-1.5.');
  log(`| queue | policy | ${SPREAD_P.map(short).join(' | ')} |`); log(`|---|---|${SPREAD_P.map(() => '---').join('|')}|`);
  for (const q of ['none', 'slot', 'pin'] as const) for (const pk of ['planner', 'racer']) log(`| ${q} | ${pk} | ${spreadCells({ queue: q }, pk, SPREAD_P).join(' | ')} |`);
}

const NEW: Partial<Config> = { seedAtHive: true, herbPotsCost: 60 };
if (want('q2')) {
  log(`\n## Q2 milestones with seeding at the hive + Herb pots 60/60. Median of 3 seeds: days Bushes/Water/Herb pots/Trees/Wide reach (target ${MS5.map((k) => AUDIT_MILESTONE_DAYS[k]).join('/')}); first Relative (h after start); days in month 1 with a new plant; visits with something done + new + to start (wk1, mo2; "new" = a seed step or milestone)`);
  log('| setting | profile · policy | milestones | 1st Rel h | new-plant days /30 | feel wk1 | feel mo2 |'); log('|---|---|---|---|---|---|---|');
  const settings: [string, Partial<Config>][] = [['drafted', {}], ['hive+hp60 x1', { ...NEW }], ['x0.6 +C', { ...NEW, milestoneMult: 0.6, queue: 'pin' }], ['x0.5 +C', { ...NEW, milestoneMult: 0.5, queue: 'pin' }], ['x0.6 no queue', { ...NEW, milestoneMult: 0.6 }], ['x0.6 +C hive 3min', { ...NEW, milestoneMult: 0.6, queue: 'pin', hiveMin: 3 }]];
  for (const [name, over] of settings) for (const p of RP) for (const pk of ['planner', 'racer']) {
    if (name.startsWith('x0.6 no queue') && p !== PROFILES[1]) continue;
    if (name.endsWith('hive 3min') && p.taper) continue;
    const rs = rrM(p, pk, over), r = rs[0];
    const rel = r.firstReturn.firstRelative; const relH = rel === null ? '—' : ((rel - 7 * 60) / 60).toFixed(1);
    log(`| ${name} | ${short(p)} · ${pk} | ${msRowM(rs)} | ${relH} | ${newPlantDays(r, 30)} | ${feel(r, 0, 7)} | ${feel(r, 30, 60)} |`);
  }
}

const BEST_MS: Partial<Config> = { ...NEW, milestoneMult: 0.6, queue: 'pin' };
if (want('q3')) {
  log('\n## Q3 racer brakes on top of hive+hp60, x0.6, queue C: seed-track done / all plants (median of 3 seeds, days; — = not by day 120)');
  log(`| brake | ${RP.map(short).join(' | ')} |`); log(`|---|${RP.map(() => '---').join('|')}|`);
  const brakes: [string, Partial<Config>][] = [['none', {}], ['heir+tree x1.5', { heirHeadMult: 1.5, treeHeadMult: 1.5 }], ['heir+tree x2', { heirHeadMult: 2, treeHeadMult: 2 }], ['tree only x2', { treeHeadMult: 2 }], ['heir only x2', { heirHeadMult: 2 }]];
  for (const [name, over] of brakes) for (const pk of ['racer', 'planner']) {
    log(`| ${name} · ${pk} | ${RP.map((p) => { const rs = rrM(p, pk, { ...BEST_MS, ...over }); return `${f1(med(rs.map((r) => d(r, r.seedDone))))} / ${f0(med(rs.map((r) => d(r, r.allPlants))))}`; }).join(' | ')} |`);
  }
}

if (want('q4')) {
  log('\n## Q4 mixed level lengths (chunks): builder | research idle % wk1/mo2, levels by d30 and d60. Numbers as drafted.');
  log('| profile · policy | plain b | plain r | chunks b | chunks r | C b | C r | chunks+C b | chunks+C r | levels d30/d60 plain · chunks · C · both |'); log('|---|---|---|---|---|---|---|---|---|---|');
  const sets: Partial<Config>[] = [{}, { chunks: true }, { queue: 'pin' }, { chunks: true, queue: 'pin' }];
  for (const p of RP) for (const pk of ['planner']) {
    const rs = sets.map((o) => rr(p, pk, o));
    log(`| ${short(p)} · ${pk} | ${rs.map((r) => `${idlePct(r, 'build', 0, 7)}/${idlePct(r, 'build', 30, 60)} | ${idlePct(r, 'research', 0, 7)}/${idlePct(r, 'research', 30, 60)}`).join(' | ')} | ${rs.map((r) => `${levelsBy(r, 30)}/${levelsBy(r, 60)}`).join(' · ')} |`);
  }
  log('\nSpread with chunks (speed: day to 150 levels · seed track):');
  log(`| setting | policy | ${SPREAD_P.map(short).join(' | ')} |`); log(`|---|---|${SPREAD_P.map(() => '---').join('|')}|`);
  for (const [name, o] of [['chunks', { chunks: true }], ['chunks+C', { chunks: true, queue: 'pin' as const }]] as [string, Partial<Config>][]) for (const pk of ['planner', 'racer']) log(`| ${name} | ${pk} | ${spreadCells(o, pk, SPREAD_P).join(' | ')} |`);
}

const BEST: Partial<Config> = { ...BEST_MS, heirHeadMult: 2, treeHeadMult: 2, hiveMin: 3 };
if (want('q5')) {
  log('\n## Q5 placeholder pulls (best setting): share of harvests routed coins/honey/notes by month 1-4 (pulls off -> on); sink buys d14-120 🪙/🍯/📖; stock at d90');
  log('| profile · policy | off m1 | off m2 | off m3 | on m1 | on m2 | on m3 | on m4 | buys | stock d90 on (🪙/🍯/📖) |'); log('|---|---|---|---|---|---|---|---|---|---|');
  const share = (r: Result, a: number, b: number) => { const s = r.daily.slice(a, b); const c = sum(s.map((x) => x.routeCoins)), h = sum(s.map((x) => x.routeHoney)), n = sum(s.map((x) => x.routeNotes)); const t = c + h + n || 1; return [c, h, n].map((x) => Math.round((100 * x) / t)).join('/'); };
  for (const p of RP) for (const pk of ['planner', 'racer']) {
    const off = rr(p, pk, BEST), on = rr(p, pk, { ...BEST, pulls: true });
    const buys = ['sinkCoins', 'sinkHoney', 'sinkNotes'].map((k) => sum(on.daily.map((x) => x[k as 'sinkCoins']))).join('/');
    const st = on.daily[90]; const stock = st ? `${f0(st.coins / 1000)}k/${f0(st.honey)}/${f0(st.notes)}` : '—';
    log(`| ${short(p)} · ${pk} | ${share(off, 0, 30)} | ${share(off, 30, 60)} | ${share(off, 60, 90)} | ${share(on, 0, 30)} | ${share(on, 30, 60)} | ${share(on, 60, 90)} | ${share(on, 90, 120)} | ${buys} | ${stock} |`);
  }
}

if (want('best')) {
  log('\n## Best combined (seed at hive, hive 3 min, Herb pots 60/60, milestones x0.6, queue C, Heirloom+tree heads x2): per profile, median of 3 seeds (levels/idle/feel: seed 1)');
  log('| profile · policy | milestones | all ms | all plants | seed done | levels d30/d60 | idle b/r mo2 | feel wk1 / mo2 |'); log('|---|---|---|---|---|---|---|---|');
  for (const p of RP) for (const pk of ['planner', 'racer']) {
    const rs = rrM(p, pk, BEST), r = rs[0];
    log(`| ${short(p)} · ${pk} | ${msRowM(rs)} | ${f0(med(rs.map(msAll)))} | ${f0(med(rs.map((x) => d(x, x.allPlants))))} | ${f1(med(rs.map((x) => d(x, x.seedDone))))} | ${levelsBy(r, 30)}/${levelsBy(r, 60)} | ${idlePct(r, 'build', 30, 60)}/${idlePct(r, 'research', 30, 60)} | ${feel(r, 0, 7)} / ${feel(r, 30, 60)} |`);
  }
  log('\nSpread at best (speed: day to 150 levels · seed track):');
  log(`| policy | ${SPREAD_P.map(short).join(' | ')} |`); log(`|---|${SPREAD_P.map(() => '---').join('|')}|`);
  for (const pk of ['planner', 'racer']) log(`| ${pk} | ${spreadCells(BEST, pk, SPREAD_P).join(' | ')} |`);
  log('\n## Sensitivity of best: all-milestones day / seed done, for cas 1/day planner · cas racer · reg 3/day planner · reg racer · act 12/day racer (seed 1)');
  const sp: [string, Partial<Config>][] = [['best', {}], ['milestones x0.72 (+20%)', { milestoneMult: 0.72 }], ['milestones x0.48 (-20%)', { milestoneMult: 0.48 }], ['brake x1.6 (-20%)', { heirHeadMult: 1.6, treeHeadMult: 1.6 }], ['brake x2.4 (+20%)', { heirHeadMult: 2.4, treeHeadMult: 2.4 }],
    ['all heads x1.2', { seedHeadMult: 1.2 }], ['queue A', { queue: 'slot' }], ['no queue', { queue: 'none' }], ['+ chunks', { chunks: true }], ['hive 10 min (drafted)', { hiveMin: null }], ['herb pots 300/300', { herbPotsCost: null }], ['jitter seed 2', { seed: 2 }], ['jitter seed 3', { seed: 3 }], ['2-min visits', { sessionMin: 2 }], ['level times x1.2', { timeMult: 1.2 }], ['no field 12-17', { field17: false }], ['verge jar 24h (casual fix?)', { vergeJarHours: 24 }], ['verge 24h + chunks', { vergeJarHours: 24, chunks: true }]];
  log('| case | cas planner | cas racer | reg planner | reg racer | act racer |'); log('|---|---|---|---|---|---|');
  for (const [name, o] of sp) {
    const cells = ([[PROFILES[0], 'planner'], [PROFILES[0], 'racer'], [PROFILES[1], 'planner'], [PROFILES[1], 'racer'], [PROFILES[3], 'racer']] as [Profile, string][]).map(([p, pk]) => { const r = rr(p, pk, { ...BEST, ...o }); return `${f0(msAll(r))} / ${f1(d(r, r.seedDone))}`; });
    log(`| ${name} | ${cells.join(' | ')} |`);
  }
}

const total = Date.now() - t0;
log(`\n[${section}] ${runs.length} runs (90 days; rerun sections 120) in ${(total / 1000).toFixed(1)} s (median run ${median(runs.map((r) => r.ms))} ms, slowest ${Math.max(...runs.map((r) => r.ms))} ms)`);
