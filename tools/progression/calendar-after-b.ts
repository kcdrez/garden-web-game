// D138 calendar rerun after option B part 1 (D167 item 7, D169 item 3b): with 🌿 Herbs off (one less 🍯 sink in the
// research order), do the kinds land earlier, and does day 1 pile back up?
// Report: design/sim/2026-12-10-calendar-after-b.md
// Run: npx tsx tools/progression/calendar-after-b.ts     (~2 min) · CB_SEEDS=5 · CB_PART=1|2 (default both)
//
// Part 2 (Desire's Bees / Boxes timing, design/proposals/2026-12-10-bees-boxes-timing.md), herbs off throughout:
// gates set through BEES_OPENS_AFTER.boxes (read at run time by boxes.ts) and, for the knobs, the first level's
// RESEARCH[...].after (content.ts copies BEES_OPENS_AFTER into it at load, so changing the record alone isn't enough).
// Each gate × Boxes not bought / bought (the bot's SC_BOXES=1 behaviour: Boxes as one more cheapest-first builder buy).
//
// The BUILT game through src/game/ via midgame-coins.ts's `play` bot (as spread-c-levers.ts), today's prices
// (Soil 2 = 5 🍯 + 4 📖, D146). The flags are SET EXPLICITLY per run, not read from content.ts:
//   before = HERBS.enabled true,  SEEDING_GIVES ['lavender', 'clover']  (the build before c5e89da, as far as the bot sees)
//   after  = HERBS.enabled false, SEEDING_GIVES ['lavender']            (c5e89da as shipped)
// The bot never goes to seed, so SEEDING_GIVES changes nothing it does; it's set for completeness. HERBS reaches the bot
// through researchStatus() (no Herbs levels on the shelf), so it never studies Herbs and never buys pots.
// Two research orders bracket real players (as spread-c-levers.ts): cheapest open level first, and kinds first.
// Targets: the kinds calendar of design/proposals/2026-12-10-intended-path.md §3, ±1 day in week 1, ±20% after.

export {};
process.env.MC_DAYS ??= '45';
const M = await import('./midgame-coins');
const { HOUR, RESEARCH, HERBS, SEEDING_GIVES, BEES_OPENS_AFTER } = await import('../../src/game/content');
const { hiveCapacity } = await import('../../src/game/hive');
const { almanacOpen } = await import('../../src/game/research');
const { boxesOpen } = await import('../../src/game/boxes');
type GameState = import('../../src/game/state').GameState;
type Prices = import('./midgame-coins').Prices;
type Prof = import('./midgame-coins').Prof;
type ResearchId = import('../../src/game/content').ResearchId;

const D = 24 * HOUR;
const seeds = Array.from({ length: Number(process.env.CB_SEEDS ?? 5) }, (_, i) => i + 1);
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const PROFS: Prof[] = [
  { name: 'active', times: every(60), firstTutorial: true },
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16], firstTutorial: true },
  { name: 'casual 2/day', times: [0, 13], firstTutorial: true },
  { name: 'once a day', times: [0], firstTutorial: true },
];
type Range = [number, number];
/** Intended path §3 [active, regular, casual 2/day]; once a day = by day 30. Herbs rows kept to show they're gone. */
const KINDS: { id: string; label: string; t: [Range, Range, Range] }[] = [
  { id: 'friend', label: 'Friend stays', t: [[1, 1], [1, 1], [2, 2]] },
  { id: 'soil2', label: 'Soil 2', t: [[1, 2], [2, 2], [3, 4]] },
  { id: 'soil3', label: 'Soil 3', t: [[2, 3], [3, 4], [5, 6]] },
  { id: 'water2', label: 'Water 2', t: [[3, 4], [5, 5], [8, 8]] },
  { id: 'herbs1', label: 'Herbs 1', t: [[5, 6], [7, 8], [12, 13]] },
  { id: 'soil4', label: 'Soil 4', t: [[7, 7], [9, 10], [15, 16]] },
  { id: 'herbs2', label: 'Herbs 2', t: [[8, 8], [10, 12], [17, 19]] },
  { id: 'water4', label: 'Water 4', t: [[11, 11], [14, 16], [24, 26]] },
];
const INFO = ['water3', 'soil5'];
const COUNTS = ['Plot 7', 'Plot 12', 'Well 6', 'Well 12', 'Bee lv 4', 'Bee lv 8', 'Bee lv 12'];
const ORDER: ResearchId[] = ['soil1', 'soil2', 'soil3', 'water1', 'water2', 'water3', 'herbs1', 'soil4', 'herbs2', 'water4', 'soil5', 'water5', 'herbs3'];
const POLICIES: [string, (p: Prices) => Prices][] = [
  ['cheapest', (p) => p],
  ['kinds first', (p) => ({ ...p, kindsFirst: ORDER })],
];
const FLAGS: [string, boolean, string[]][] = [
  ['before (herbs on)', true, ['lavender', 'clover']],
  ['after (herbs off)', false, ['lavender']],
];

const dayOf = (t: number) => (Number.isFinite(t) ? Math.floor((t + 7 * HOUR) / D) + 1 : Infinity);
function once(prices: Prices, prof: Prof, sd: number) {
  const at: Record<string, number> = {}, visitOf: Record<string, number> = {};
  const set = (k: string, t: number, v: number) => { if (at[k] === undefined) { at[k] = t; visitOf[k] = v + 1; } };
  let beeN = 0, lastCur: string | null = null;
  let held7: Record<string, number> = {};
  const hive = { fullLeave: [] as number[], visits: [] as number[] };
  let lastFull = false;
  const seen = new Set<string>(); const newAt: { visit: number; t: number; things: string[] }[] = [];
  const run = M.play(prices, prof, 'cheapest', sd, (s: GameState, now, k, ev) => {
    if (s.hive.buildStartedAt !== null) set('Hive', s.hive.buildStartedAt, k);
    const c = s.research.current;
    if (c && c.id !== lastCur) { set(c.id, c.startedAt, k); if (RESEARCH[c.id].knob) set(`Bee lv ${++beeN}`, c.startedAt, k); }
    lastCur = c?.id ?? null;
    if (s.plots.some((p) => p?.friend)) set('friend', now, k);
    if (ev === 'leave' && now < 7 * D) held7 = { honey: s.honey, notes: s.notes, coins: s.coins };
    // Q3: the hive at capacity at any moment of a visit (the bot plants and sends flowers up to the hive's room)
    if (s.hive.built && s.hive.queue.length >= hiveCapacity(s)) lastFull = true;
    if (s.hive.built && ev === 'leave') { hive.visits.push(now); if (lastFull) hive.fullLeave.push(now); lastFull = false; }
    if (ev === 'leave' && boxesOpen(s)) set('boxesOpen', now, k);
    if (ev === 'leave') {
      // New things on screen this visit (Q4): systems first seen, each knob's first level on the shelf, each kind learned.
      const feats: string[] = [];
      if (s.hive.unlocked) feats.push('Hive');
      if (almanacOpen(s)) feats.push('Almanac');
      for (const kn of ['busyWings1', 'richComb1'] as ResearchId[]) if (almanacOpen(s) && RESEARCH[kn].after.every((a) => s.research.done.includes(a))) feats.push(kn);
      if (boxesOpen(s)) feats.push('Boxes');
      if (s.plots.some((p) => p?.friend)) feats.push('friend');
      if (s.well.level > 1) feats.push('Well upgrade');
      for (const id of s.research.done) if (!RESEARCH[id].knob) feats.push(id);
      const fresh = feats.filter((x) => !seen.has(x)); fresh.forEach((x) => seen.add(x));
      if (fresh.length) newAt.push({ visit: k + 1, t: now, things: fresh });
    }
  });
  const plots = run.buys.filter((b) => b.sink === 'plot'), wells = run.buys.filter((b) => b.sink === 'well');
  plots.forEach((b, i) => (at[`Plot ${i + 2}`] = b.t));
  wells.forEach((b, i) => (at[`Well ${i + 2}`] = b.t));
  return { at, visitOf, held7, hive, newAt, pots: run.buys.filter((b) => b.sink === 'pot').length, boxes: run.buys.filter((b) => b.sink === 'boxes').map((b) => b.t) };
}

const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length * 2 > xs.length ? a[Math.floor((a.length - 1) / 2)] : Infinity; };
const f = (x: number, d = 0) => (Number.isFinite(x) ? x.toFixed(d) : '—');
const inRange = (day: number, [lo, hi]: Range) => Number.isFinite(day) && (lo <= 8 ? day >= lo - 1 && day <= hi + 1 : day >= lo * 0.8 && day <= hi * 1.2);

const PART = process.env.CB_PART;
if (PART !== '2') for (const [pname, pol] of POLICIES) for (const [fname, herbs, gives] of FLAGS) {
  HERBS.enabled = herbs;
  SEEDING_GIVES.splice(0, SEEDING_GIVES.length, ...(gives as typeof SEEDING_GIVES));
  const prices = pol({ ...M.BASE, study: {}, research: {} });
  const R = PROFS.map((p) => seeds.map((sd) => once(prices, p, sd)));
  const T = (k: string) => R.map((runs) => med(runs.map((r) => r.at[k] ?? Infinity)));
  console.log(`\n######## ${pname} · ${fname} · ${seeds.length} seeds`);
  let pass = 0, total = 0;
  for (const k of KINDS) {
    if (!herbs && k.id.startsWith('herbs')) continue;
    const cells = T(k.id).map(dayOf).map((d, pi) => {
      const ok = pi === 3 ? d <= 30 : inRange(d, k.t[pi]);
      total++; if (ok) pass++;
      return `d${f(d)}${ok ? '' : '✗'}`;
    });
    console.log(`${k.label.padEnd(13)} | ${cells.join(' | ')}`);
  }
  for (const k of INFO) console.log(`${(k + ' (info)').padEnd(13)} | ${T(k).map((t) => `d${f(dayOf(t))}`).join(' | ')}`);
  console.log(`kinds pass ${pass}/${total}`);
  for (const c of COUNTS) {
    const t = T(c), reg = t[1];
    console.log(`${c.padEnd(13)} | ${t.map((x, pi) => (pi === 1 ? `d${f(dayOf(x))}` : `d${f(dayOf(x))} (${f(reg / x, 2)}×)`)).join(' | ')}`);
  }
  // Pile-up: new kinds + bee levels started on day 1 and day 2, and the visit # on day 1 for each kind
  const kindIds = ['friend', 'soil1', 'water1', 'soil2', 'soil3', 'water2', 'herbs1'];
  PROFS.forEach((p, pi) => {
    const perDay = (day: number, keys: (r: (typeof R)[0][0]) => string[]) => med(R[pi].map((r) => keys(r).filter((k) => dayOf(r.at[k]) === day).length));
    const kinds = (r: (typeof R)[0][0]) => kindIds;
    const bees = (r: (typeof R)[0][0]) => Object.keys(r.at).filter((k) => k.startsWith('Bee lv'));
    const d1v = kindIds.map((k) => `${k} v${f(med(R[pi].map((r) => (dayOf(r.at[k]) === 1 ? r.visitOf[k] : Infinity))))}`).filter((x) => !x.endsWith('v—'));
    const h = (cur: string) => med(R[pi].map((r) => r.held7[cur] ?? NaN));
    console.log(`  ${p.name.padEnd(12)} day1: ${perDay(1, kinds)} kinds + ${perDay(1, bees)} bee lv · day2: ${perDay(2, kinds)} + ${perDay(2, bees)} · d1 visits: ${d1v.join(', ')} · pots ${med(R[pi].map((r) => r.pots))} · held d7 ${f(h('honey'))}🍯 ${f(h('notes'))}📖 ${f(h('coins'))}🪙`);
  });
}

// ---------------------------------------------------------------- part 2: Bees / Boxes gates (herbs off)
const GATES: [string, Record<'busyWings' | 'richComb' | 'boxes', ResearchId[]>][] = [
  ["today (no gates)", { busyWings: [], richComb: [], boxes: [] }],
  ['A: boxes soil3, richComb soil4', { busyWings: [], richComb: ['soil4'], boxes: ['soil3'] }],
  ["A': boxes soil3+water2, richComb soil4", { busyWings: [], richComb: ['soil4'], boxes: ['soil3', 'water2'] }],
  ['B: boxes + richComb soil3', { busyWings: [], richComb: ['soil3'], boxes: ['soil3'] }],
];
const setGate = (g: (typeof GATES)[0][1]) => {
  BEES_OPENS_AFTER.boxes.splice(0, BEES_OPENS_AFTER.boxes.length, ...g.boxes);
  RESEARCH.busyWings1.after = [...g.busyWings];
  RESEARCH.richComb1.after = [...g.richComb];
};
if (PART !== '1') for (const [pname, pol] of POLICIES) for (const bx of [false, true]) for (const [gname, gate] of GATES) {
  HERBS.enabled = false;
  SEEDING_GIVES.splice(0, SEEDING_GIVES.length, 'lavender');
  setGate(gate);
  const prices = pol({ ...M.BASE, study: {}, research: {}, boxes: bx });
  const R = PROFS.map((p) => seeds.map((sd) => once(prices, p, sd)));
  const T = (k: string) => R.map((runs) => med(runs.map((r) => r.at[k] ?? Infinity)));
  console.log(`\n######## P2 ${pname} · Boxes ${bx ? 'bought' : 'not bought'} · ${gname} · ${seeds.length} seeds`);
  let pass = 0, total = 0;
  for (const k of KINDS) {
    if (k.id.startsWith('herbs')) continue;
    const cells = T(k.id).map(dayOf).map((d, pi) => { const ok = pi === 3 ? d <= 30 : inRange(d, k.t[pi]); total++; if (ok) pass++; return `d${f(d)}${ok ? '' : '✗'}`; });
    console.log(`${k.label.padEnd(13)} | ${cells.join(' | ')}`);
  }
  for (const k of ['water3', 'soil5', 'busyWings1', 'richComb1', 'Bee lv 4']) console.log(`${k.padEnd(13)} | ${T(k).map((t) => `d${f(dayOf(t))}`).join(' | ')}`);
  console.log(`kinds pass ${pass}/${total}`);
  PROFS.forEach((p, pi) => {
    const rs = R[pi];
    const soil3 = (r: (typeof rs)[0]) => r.at.soil3 ?? Infinity;
    const firstFull = med(rs.map((r) => r.hive.fullLeave[0] ?? Infinity));
        const shareFull = med(rs.map((r) => { const v = r.hive.visits.filter((t) => t < soil3(r)); return v.length ? (100 * r.hive.fullLeave.filter((t) => t < soil3(r)).length) / v.length : NaN; }));
    const box1 = med(rs.map((r) => r.boxes[0] ?? Infinity)), nbox14 = med(rs.map((r) => r.boxes.filter((t) => t < 14 * D).length));
    // Q4: new things per visit on day 1 (median over seeds, per visit index); and Soil 2's visit
    const d1 = new Map<number, number[]>();
    for (const r of rs) for (const e of r.newAt) if (dayOf(e.t) === 1) (d1.get(e.visit) ?? d1.set(e.visit, []).get(e.visit)!).push(e.things.length);
    const perVisit = [...d1.entries()].sort((a, b) => a[0] - b[0]).map(([v, xs]) => `v${v}:${med([...xs, ...Array(rs.length - xs.length).fill(0)])}`).join(' ');
    const ex = rs[0].newAt.filter((e) => dayOf(e.t) <= 2).map((e) => `d${dayOf(e.t)}v${e.visit}[${e.things.join(',')}]`).join(' ');
    console.log(`  ${p.name.padEnd(12)} hive at capacity in a visit: first d${f(dayOf(firstFull))}, ${f(shareFull)}% of visits before Soil 3 starts · Boxes open d${f(dayOf(med(rs.map((r) => r.at.boxesOpen ?? Infinity))))} (v${f(med(rs.map((r) => r.visitOf.boxesOpen ?? Infinity)))}) · box 1 d${f(dayOf(box1))}, boxes by d14 ${f(nbox14)}`);
    console.log(`  ${''.padEnd(12)} day-1 new things per visit: ${perVisit} · seed 1, d1–2: ${ex}`);
  });
}
