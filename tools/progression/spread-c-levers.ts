// Option C's checks (D138, design/proposals/2026-12-10-player-spread.md) on today's build, then two number levers:
//   Lever 1: Soil 2 priced below the bee levels (3 price points).
//   Lever 2: the later kinds' cost mix moved from 🍯 toward 📖 and 🪙 (2 mixes, on top of a lever-1 point).
// Report: design/sim/2026-12-10-spread-c-levers.md
// Run: npx tsx tools/progression/spread-c-levers.ts       (~3 min) · SC_SEEDS=5 · SC_ONLY=<variant id> · SC_L1=l1a|l1b|l1c · SC_BOXES=1
//
// The BUILT game through src/game/ via midgame-coins.ts's `play` bot (as visit-shortfall.ts / unlock-timing.ts).
// Every price change is a sim-only override applied in this process (content.ts untouched). The Well keeps today's
// table (KC: Well held). Boxes not bought (as the earlier runs). Clock: t = 0 is 07:00 on day 1. Medians over seeds.
//
// Targets (all [PLACEHOLDER] in the source docs):
//   kinds calendar: design/proposals/2026-12-10-intended-path.md §3 (racer / active / regular / casual 2/day columns);
//   tolerance ±1 day when the target starts in week 1 (lo ≤ 8), ±20% after; once a day: every kind by day 30;
//   active ≤ 2 days ahead of regular on week-1 kinds; racer ≤ 2 days ahead of active.
//   counts band (regular's elapsed ÷ profile's): active 1.2–2.0, racer ≤ 2.0, casual 2/day 0.5–0.8, once a day ≥ 0.3;
//   gated only where regular starts the count on day 7 or later (assumption C3 in the report).
//   day 1: tutorial, plot 3, Hive, first Soil/Water study by each profile's 2nd visit.

export {};
process.env.MC_DAYS ??= '45';
const M = await import('./midgame-coins');
const { HOUR, RESEARCH } = await import('../../src/game/content');
type GameState = import('../../src/game/state').GameState;
type Prices = import('./midgame-coins').Prices;
type Prof = import('./midgame-coins').Prof;
type ResearchId = import('../../src/game/content').ResearchId;

const D = 24 * HOUR;
const NSEEDS = Number(process.env.SC_SEEDS ?? 5);
const seeds = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const PROFS: Prof[] = [
  { name: 'racer', times: every(5), jitterMin: 0, firstTutorial: true },
  { name: 'active', times: every(60), firstTutorial: true },
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16], firstTutorial: true },
  { name: 'casual 2/day', times: [0, 13], firstTutorial: true },
  { name: 'once a day', times: [0], firstTutorial: true },
];
const REG = 2;

// ---------------------------------------------------------------- targets (intended path §3)
type Range = [number, number];
/** [racer, active, regular, casual 2/day]; once a day = by day 30. */
const KINDS: { id: string; label: string; t: [Range, Range, Range, Range] }[] = [
  { id: 'friend', label: 'First friend stays', t: [[1, 1], [1, 1], [1, 1], [2, 2]] },
  { id: 'soil2', label: 'Soil 2 (fence)', t: [[1, 1], [1, 2], [2, 2], [3, 4]] },
  { id: 'soil3', label: 'Soil 3 (blueberry)', t: [[2, 2], [2, 3], [3, 4], [5, 6]] },
  { id: 'water2', label: 'Water 2 (lily)', t: [[3, 3], [3, 4], [5, 5], [8, 8]] },
  { id: 'herbs1', label: 'Herbs 1 (pots)', t: [[4, 5], [5, 6], [7, 8], [12, 13]] },
  { id: 'soil4', label: 'Soil 4 (grapes)', t: [[6, 6], [7, 7], [9, 10], [15, 16]] },
  { id: 'herbs2', label: 'Herbs 2 (chives)', t: [[7, 7], [8, 8], [10, 12], [17, 19]] },
  { id: 'water4', label: 'Water 4 (lemon)', t: [[10, 10], [11, 11], [14, 16], [24, 26]] },
];
const INFO = ['water3', 'soil5']; // reported, not gated (Water 3 isn't on C's kinds list; Soil 5's D80 coin price isn't built)
const COUNTS = ['Plot 5', 'Plot 6', 'Plot 7', 'Plot 8', 'Plot 9', 'Plot 10', 'Plot 11', 'Plot 12', 'Well 2', 'Well 4', 'Well 6', 'Well 8', 'Well 10', 'Well 12', 'Pot 2', 'Pot 3', 'Pot 4', 'Bee lv 4', 'Bee lv 8', 'Bee lv 12'];
const BAND: [number, number][] = [[0, 2.0], [1.2, 2.0], [1, 1], [0.5, 0.8], [0.3, Infinity]];

// ---------------------------------------------------------------- variants (sim-only overrides)
type Mix = Partial<Record<ResearchId, { honey?: number; notes?: number }>>;
const L1: Record<string, { label: string; soil2: { honey: number; notes: number } }> = {
  l1a: { label: 'Soil 2 = 5🍯 + 4📖 (9: below every bee level)', soil2: { honey: 5, notes: 4 } },
  l1b: { label: 'Soil 2 = 8🍯 + 5📖 (13: after Busy wings 1 / Rich comb 1)', soil2: { honey: 8, notes: 5 } },
  l1c: { label: 'Soil 2 = 10🍯 + 9📖 (19: after the 4 bee levels at 10–14)', soil2: { honey: 10, notes: 9 } },
};
// Lever 2: honey down to a token; the removed 🍯 moves to 📖 1:1 (M1) or half to 📖 1:1 and half to 🪙 at 12 per 🍯 (M2).
// Parity = GIFT_PER_WATER (12 🪙 = 1 🍯 = 1 📖 per 💧), the game's own exchange rate.
const SHIFT: [ResearchId, number][] = [['water2', 5], ['soil3', 10], ['water3', 10], ['herbs1', 10], ['soil4', 20], ['herbs2', 20], ['water4', 20]];
/** M1 ×k (probe): M1's 📖 cost times k, to see what scale puts the kinds back on the calendar. */
function mix(kind: 'm1' | 'm2', k = 1): { research: Mix; study: Partial<Record<ResearchId, number>> } {
  const research: Mix = {}, study: Partial<Record<ResearchId, number>> = {};
  for (const [id, token] of SHIFT) {
    const h = RESEARCH[id].cost, n = RESEARCH[id].notes, moved = h - token;
    if (kind === 'm1') research[id] = { honey: token, notes: Math.round(k * (n + moved)) };
    else { research[id] = { honey: token, notes: n + Math.ceil(moved / 2) }; study[id] = 12 * Math.floor(moved / 2); }
  }
  return { research, study };
}
const L1PICK = process.env.SC_L1 ?? 'l1a';
function variant(id: string): Prices {
  const p: Prices = { ...M.BASE, study: {}, research: {}, boxes: !!process.env.SC_BOXES }; // SC_BOXES=1: the bot also buys 📦 Boxes (sensitivity)
  if (id === 'base') return p;
  const l1 = L1[id] ?? L1[L1PICK];
  p.research = { soil2: l1.soil2 };
  if (id.startsWith('m')) { const m = id.startsWith('m1x') ? mix('m1', Number(id.slice(3))) : mix(id as 'm1' | 'm2'); p.research = { ...m.research, soil2: l1.soil2 }; p.study = m.study; }
  return p;
}
const VARIANTS: [string, string][] = [
  ['base', "today's build"],
  ...Object.entries(L1).map(([k, v]) => [k, `lever 1: ${v.label}`] as [string, string]),
  ['m1', `lever 2 M1 (📖-heavy) on ${L1PICK}`],
  ['m2', `lever 2 M2 (📖 + 🪙) on ${L1PICK}`],
  ['m1x2', `probe: M1 with 📖 ×2, on ${L1PICK}`],
  ['m1x3', `probe: M1 with 📖 ×3, on ${L1PICK}`],
];
const ORDER: ResearchId[] = ['soil1', 'soil2', 'soil3', 'water1', 'water2', 'water3', 'herbs1', 'soil4', 'herbs2', 'water4', 'soil5', 'water5', 'herbs3'];
const POLICIES: [string, (p: Prices) => Prices][] = [
  ['cheapest', (p) => p],
  ['kinds first', (p) => ({ ...p, kindsFirst: ORDER })],
];

// ---------------------------------------------------------------- one run
const dayOf = (t: number) => (Number.isFinite(t) ? Math.floor((t + 7 * HOUR) / D) + 1 : Infinity);
const WIN: [number, number][] = [[0, 7], [7, 14], [14, 28]];
function once(prices: Prices, prof: Prof, sd: number) {
  const at: Record<string, number> = {}, visitOf: Record<string, number> = {};
  const set = (k: string, t: number, v: number) => { if (at[k] === undefined) { at[k] = t; visitOf[k] = v + 1; } };
  let prev: GameState | null = null, beeN = 0, lastCur: string | null = null;
  const earned = { honey: WIN.map(() => 0), notes: WIN.map(() => 0), coins: WIN.map(() => 0) };
  const held: Record<string, number>[] = [];
  const blocks: Record<string, number> = {}; let blockVisits = 0;
  const win = (t: number) => WIN.findIndex(([a, b]) => t >= a * D && t < b * D);
  const run = M.play(prices, prof, 'cheapest', sd, (s, now, k, ev) => {
    if (s.hive.buildStartedAt !== null) set('Hive', s.hive.buildStartedAt, k);
    const c = s.research.current;
    if (c && c.id !== lastCur) {
      set(c.id, c.startedAt, k);
      if (RESEARCH[c.id].knob) { beeN++; set(`Bee lv ${beeN}`, c.startedAt, k); }
      if (c.id === 'soil1' || c.id === 'water1') set('first study', c.startedAt, k);
    }
    lastCur = c?.id ?? null;
    if (s.plots.some((p) => p?.friend)) set('friend', now, k);
    // income: positive changes between observations, plus the 🍯/📖 a study start spent (so spending doesn't hide earning)
    const w = win(now);
    if (prev && w >= 0) {
      const started = c && prev.research.current?.id !== c.id ? RESEARCH[c.id] : null;
      earned.honey[w] += Math.max(0, s.honey - prev.honey + (started?.cost ?? 0));
      earned.notes[w] += Math.max(0, s.notes - prev.notes + (started?.notes ?? 0));
      earned.coins[w] += Math.max(0, s.coins - prev.coins);
    }
    prev = s;
    if (ev === 'leave') {
      for (const d of [7, 14]) if (now < d * D) held[d] = { honey: s.honey, notes: s.notes, coins: s.coins };
      // what holds the next kind (calendar order) at the end of each visit, days 1–14
      if (now < 14 * D && s.hive.built) {
        const next = ORDER.slice(0, ORDER.indexOf('water4') + 1).find((id) => !s.research.done.includes(id));
        if (next && c?.id !== next) {
          const r = RESEARCH[next];
          const locked = !r.after.every((a) => s.research.done.includes(a));
          const why = locked ? 'earlier level studying' : [c ? 'slot busy' : '', s.honey < r.cost ? '🍯' : '', s.notes < r.notes ? '📖' : '', s.coins < (prices.study[next] ?? 0) ? '🪙' : ''].filter(Boolean).join(' + ') || 'not taken';
          blocks[why] = (blocks[why] ?? 0) + 1; blockVisits++;
        }
      }
    }
  });
  const plots = run.buys.filter((b) => b.sink === 'plot'), wells = run.buys.filter((b) => b.sink === 'well'), pots = run.buys.filter((b) => b.sink === 'pot');
  plots.forEach((b, i) => (at[`Plot ${i + 2}`] = b.t));
  visitOf['Plot 3'] = plots[1] ? run.visits.findIndex((v) => v.t > plots[1].t) : NaN;
  wells.forEach((b, i) => (at[`Well ${i + 2}`] = b.t));
  pots.forEach((b, i) => (at[`Pot ${i + 2}`] = b.t));
  return { at, visitOf, earned, held, blocks, blockVisits };
}
type One = ReturnType<typeof once>;

// ---------------------------------------------------------------- print
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length * 2 > xs.length ? a[Math.floor((a.length - 1) / 2)] : Infinity; };
const f = (x: number, d = 0) => (Number.isFinite(x) ? x.toFixed(d) : '—');
function inRange(day: number, [lo, hi]: Range) {
  if (!Number.isFinite(day)) return false;
  return lo <= 8 ? day >= lo - 1 && day <= hi + 1 : day >= lo * 0.8 && day <= hi * 1.2;
}

const only = process.env.SC_ONLY;
for (const [pname, pol] of POLICIES) for (const [vid, vlabel] of VARIANTS) {
  if (only && only !== vid) continue;
  const prices = pol(variant(vid));
  const R: One[][] = PROFS.map((p) => seeds.map((sd) => once(prices, p, sd)));
  const T = (k: string) => R.map((runs) => med(runs.map((r) => r.at[k] ?? Infinity)));
  console.log(`\n######## ${pname} · ${vid}: ${vlabel} · ${NSEEDS} seeds`);
  // kinds
  let pass = 0, total = 0; const fails: string[] = [];
  console.log(`KINDS (calendar day; ✗ = off target)  | ${PROFS.map((p) => p.name).join(' | ')} | a−reg gap | r−a gap`);
  for (const k of KINDS) {
    const days = T(k.id).map(dayOf);
    const cells = days.map((d, pi) => {
      const ok = pi === 4 ? d <= 30 : inRange(d, k.t[pi]);
      total++; if (ok) pass++; else fails.push(`${k.label}/${PROFS[pi].name}`);
      return `d${f(d)}${ok ? '' : '✗'}`;
    });
    const gapAR = days[REG] - days[1], gapRA = days[1] - days[0];
    const wk1 = k.t[REG][0] <= 8;
    const gOk = !wk1 || gapAR <= 2, rOk = !wk1 || gapRA <= 2;
    total += 2; pass += (gOk ? 1 : 0) + (rOk ? 1 : 0);
    if (!gOk) fails.push(`${k.label}/active ${f(gapAR)}d ahead`);
    if (!rOk) fails.push(`${k.label}/racer ${f(gapRA)}d ahead of active`);
    console.log(`${k.label.padEnd(20)} | ${cells.join(' | ')} | ${f(gapAR)}${gOk ? '' : '✗'} | ${f(gapRA)}${rOk ? '' : '✗'}`);
  }
  for (const k of INFO) console.log(`${(k + ' (info)').padEnd(20)} | ${T(k).map((t) => `d${f(dayOf(t))}`).join(' | ')}`);
  console.log(`kinds pass ${pass}/${total}; fails: ${fails.join(', ') || 'none'}`);
  // counts
  const cf: string[] = []; let cp = 0, ct = 0;
  const crow: string[] = [];
  for (const c of COUNTS) {
    const t = T(c), reg = t[REG];
    const gated = dayOf(reg) >= 7;
    const ratios = t.map((x) => (Number.isFinite(x) && Number.isFinite(reg) && x > 0 ? reg / x : NaN));
    const marks = ratios.map((r, pi) => {
      if (pi === REG) return `d${f(dayOf(reg))}`;
      const [lo, hi] = BAND[pi];
      const ok = Number.isFinite(r) ? r >= lo && r <= hi : pi === 4; // once a day not reaching it within 45 d: reported, not failed
      if (gated) { ct++; if (ok) cp++; else cf.push(`${c}/${PROFS[pi].name} ${f(r, 2)}`); }
      return `${f(r, 2)}${gated && !ok ? '✗' : ''}`;
    });
    crow.push(`${c.padEnd(9)}${gated ? '*' : ' '} | ${marks.join(' | ')}`);
  }
  console.log(`COUNTS (regular's elapsed ÷ profile's; * = gated, regular starts it day ≥ 7)`);
  crow.forEach((l) => console.log(l));
  console.log(`counts pass ${cp}/${ct}; fails: ${cf.join(', ') || 'none'}`);
  // day 1 in visits
  const v = (k: string) => R.map((runs) => med(runs.map((r) => r.visitOf[k] ?? Infinity)));
  const d1 = ['Hive', 'Plot 3', 'first study'].map((k) => `${k}: ${v(k).map((x) => `v${f(x)}${x <= 2 ? '' : '✗'}`).join(' / ')}`);
  console.log(`DAY 1 (visit # by profile): ${d1.join(' · ')}`);
  // income
  console.log('INCOME per day (median): 🍯 / 📖 / 🪙 in days 1–7 · 8–14 · 15–28; held at end of day 7 and 14');
  PROFS.forEach((p, pi) => {
    const e = (cur: 'honey' | 'notes' | 'coins', w: number) => med(R[pi].map((r) => r.earned[cur][w] / (WIN[w][1] - WIN[w][0])));
    const h = (d: number, cur: string) => med(R[pi].map((r) => r.held[d]?.[cur] ?? NaN));
    console.log(`  ${p.name.padEnd(12)} ${WIN.map((_, w) => `${f(e('honey', w))}/${f(e('notes', w))}/${f(e('coins', w))}`).join(' · ')}  | held d7 ${f(h(7, 'honey'))}🍯 ${f(h(7, 'notes'))}📖 ${f(h(7, 'coins'))}🪙 · d14 ${f(h(14, 'honey'))}🍯 ${f(h(14, 'notes'))}📖 ${f(h(14, 'coins'))}🪙`);
  });
  console.log('NEXT KIND held by (share of visit ends, days 1–14, hive built):');
  PROFS.forEach((p, pi) => {
    const tally: Record<string, number> = {}; let n = 0;
    for (const r of R[pi]) { n += r.blockVisits; for (const [k, c] of Object.entries(r.blocks)) tally[k] = (tally[k] ?? 0) + c; }
    console.log(`  ${p.name.padEnd(12)} ${Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, c]) => `${k} ${Math.round((100 * c) / n)}%`).join(' · ')} (${n})`);
  });
}
