// B+ round 14b confirm run: the designer's final set V5b, plus the casual fallbacks (7.5 portions, then a shorter Friend stage).
// Question: does V5b pass the restated solved-pick line S1, the layout target (judged while Grown; casuals from ~18 plots),
// and the casual cost line (>= -10% over the whole stay, averaged over days 45-75)? Is any layout mandatory? +-20% effects.
// Reproduce: npx tsx tools/progression/bplus-v5b.ts  (~4 min; fallbacks: add 'V5b+7.5' 'V5b+7.5+short')  (report: design/sim/2026-12-09-bplus-personalities.md, "Round 14b")
// KC 2026-12-09, Generous x1.15 confirm: npx tsx tools/progression/bplus-v5b.ts V5b-G115 'V5b-G115 x0.8' 'V5b-G115 x1.2' V5b --picks
//   (--picks adds the planner's pick share per profile, pooled d30/60/120, next to each family's plot share; ~+2 min per run)
// Source: design/proposals/2026-12-09-plant-friends-bplus.md, Round 14b §1 (S1, V5b), §2 (casual targets, fallbacks).
// Model: ./bplus-personalities.ts on ./bplus-layout.ts (assumptions L1..L11, P1..P6 there). New ones marked Q1.. here.
// Deterministic (seeded draws).

import { PROFILES } from './bplus';
import { PERS, bestOn, contexts, d29, withEager, type Ctx, type Fx, type Pers, type Route } from './bplus-layout';
import { V4, evalCtx, scale } from './bplus-personalities';

const V5b: Fx = { ...V4, eager: 0.85, base: 7 }; // Gen x1.10 all · Sweet/Curious/Thrifty-coin x1.30 · Eager x0.85 · base 7
const GROWN = 2 / 3, SHORT = 16 / 21; // pumpkin Friend stage 7 of 21 days; fallback: 5 of 21 (Q1: same share for all kinds)
const DEFAULT = ['V5b', 'V5b x0.8', 'V5b x1.2']; // fallbacks (7.5 portions, shorter Friend stage) only if named: casual line passed
const RUNS: [string, Fx, number][] = [
  ['V5b', V5b, GROWN],
  ['V5b x0.8', scale(V5b, 0.8), GROWN],
  ['V5b x1.2', scale(V5b, 1.2), GROWN],
  ['V5b+7.5', { ...V5b, base: 7.5 }, GROWN],
  ['V5b-G115', { ...V5b, generous: 1.15 }, GROWN], // KC 2026-12-09: V5b with Generous x1.15 instead of x1.10
  ['V5b-G115 x0.8', scale({ ...V5b, generous: 1.15 }, 0.8), GROWN],
  ['V5b-G115 x1.2', scale({ ...V5b, generous: 1.15 }, 1.2), GROWN],
  ['V5b+7.5+short', { ...V5b, base: 7.5 }, SHORT],
];
const TIE = 0.02; // S1: within 2 points = "both good there"
const SPEC: Record<number, Pers> = { 0: 'Thrifty', 1: 'Sweet', 2: 'Curious' };
const FAM = ['🪙', '🍯', '📖'];
const pc = (x: number) => `${x >= 0 ? '+' : ''}${Math.round(100 * x)}`;
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

/** S1 for one context: per family, each personality's gain on one touched plot (crop picked). Q2: Generous's "mixed bed" =
 * one neighbour of each family present, value-weighted. */
function s1(c0: Ctx, fx: Fx) {
  const c = withEager(c0, c0.A, fx.eager), fams = ([0, 1, 2] as Route[]).filter((r) => c.counts[r] > 0);
  const crowns: Pers[] = [], cells: string[] = []; let ok = true;
  const gapTo: Record<string, number> = { Generous: -1, Eager: -1 }, where: Record<string, string> = { Generous: '', Eager: '' };
  for (const r of fams) {
    const b = bestOn(c, r, 'none', fx).v, g = PERS.map((q) => ({ q, g: bestOn(c, r, q, fx).v / b - 1 })).sort((a, z) => z.g - a.g);
    const top = g[0], spec = g.find((x) => x.q === SPEC[r])!;
    if (spec.g < top.g - TIE) ok = false;
    const clear = top.g - g[1].g > TIE; if (clear) crowns.push(top.q);
    const near = g.filter((x) => x.g >= top.g - TIE).map((x) => x.q).join('=');
    cells.push(`${FAM[r]} ${near} ${pc(top.g)} (2nd ${g[1].q} ${pc(g[1].g)})`);
    for (const q of ['Generous', 'Eager']) { const d = g.find((x) => x.q === q)!.g - top.g; if (d > gapTo[q]) { gapTo[q] = d; where[q] = FAM[r]; } }
  }
  const tot = fams.reduce<number>((s, r) => s + bestOn(c, r, 'none', fx).v, 0);
  const bed = PERS.map((q) => ({ q, g: fams.reduce<number>((s, r) => s + bestOn(c, r, q, fx).v, 0) / tot - 1 })).sort((a, z) => z.g - a.g);
  const gBed = bed.find((x) => x.q === 'Generous')!.g - bed[0].g; if (gBed > gapTo.Generous) { gapTo.Generous = gBed; where.Generous = 'mixed bed'; }
  // Q2b: the most Generous-friendly bed of 4 neighbours (any mix of the families present; each neighbour its family's best crop)
  let best4 = { gap: -1, mix: '' };
  for (const a of fams) for (const b of fams) for (const d of fams) for (const e of fams) {
    if (!(a <= b && b <= d && d <= e)) continue; const m = [a, b, d, e] as Route[], t = m.reduce<number>((s, r) => s + bestOn(c, r, 'none', fx).v, 0);
    const gs = PERS.map((q) => ({ q, g: m.reduce<number>((s, r) => s + bestOn(c, r, q, fx).v, 0) / t - 1 }));
    const gen = gs.find((x) => x.q === 'Generous')!.g, other = Math.max(...gs.filter((x) => x.q !== 'Generous').map((x) => x.g));
    if (gen - other > best4.gap) best4 = { gap: gen - other, mix: m.map((r) => FAM[r]).join('') };
  }
  if (best4.gap > gapTo.Generous) { gapTo.Generous = best4.gap; where.Generous = `bed ${best4.mix}`; }
  const multi = PERS.filter((q) => crowns.filter((x) => x === q).length > 1);
  return { ok: ok && !multi.length, cells, multi, gen: gapTo.Generous, genAt: where.Generous, eag: gapTo.Eager, eagAt: where.Eager, bed: `${bed[0].q} ${pc(bed[0].g)}, Gen ${pc(bed.find((x) => x.q === 'Generous')!.g)}` };
}

const t0 = Date.now(), PICKS = process.argv.includes('--picks'), want = process.argv.slice(2).filter((a) => a !== '--picks');
const bases = PROFILES.map((_, i) => d29(i));
const checks = PROFILES.map((_, i) => contexts(i, [30, 60, 120], bases[i]));
const win = PROFILES.map((_, i) => contexts(i, range(45, 75), bases[i])); // casual cost line window (Q3: every day, one context per day)
const sizeDays = [6, 9, 12, 15, 18].map((n) => bases[0].plots.findIndex((x) => x >= n));
const bySize = contexts(0, sizeDays, bases[0]);
const short = (s: string) => s.split(' ')[0];

for (const [id, fx, gs] of RUNS) {
  if (!(want.length ? want : DEFAULT).includes(id)) continue;
  console.log(`\n## ${id}: Gen x${+fx.generous.toFixed(3)} · Sweet x${+fx.sweet.toFixed(3)} · Curious x${+fx.curious.toFixed(3)} · Thrifty 🪙 x${+(fx.thriftyCoin ?? 1).toFixed(3)} · Eager x${+fx.eager.toFixed(3)} · base ${fx.base} · Grown share ${gs.toFixed(2)}`);
  console.log('| ctx | plots | whole / Grown (min..max) | S1 | per family: top (2nd) | Generous gap (where) | Eager gap (where) | mixed bed |');
  console.log('|---|---|---|---|---|---|---|---|');
  let s1all = true; let mand = -1;
  const pooled = PROFILES.map(() => new Map<string, number>(PERS.map((q) => [q, 0]))), share = PROFILES.map(() => [0, 0, 0]);
  for (const [i, cs] of checks.entries()) for (const c of cs) {
    const e = evalCtx(c, fx, gs, PICKS), s = s1(c, fx); s1all &&= s.ok; mand = Math.max(mand, e.whole);
    for (const [q, x] of e.pk) pooled[i].set(q, pooled[i].get(q)! + x);
    c.counts.forEach((x, r) => (share[i][r] += x / cs.length));
    console.log(`| ${c.label} | ${c.n} | ${pc(e.whole)} / ${pc(e.grown)} (${pc(e.gMin)}..${pc(e.gMax)}) | ${s.ok ? 'pass' : 'FAIL' + (s.multi.length ? ' ' + s.multi.join(',') + ' >1 family' : '')} | ${s.cells.join(' · ')} | ${pc(s.gen)} (${s.genAt}) | ${pc(s.eag)} (${s.eagAt}) | ${s.bed}${PICKS ? ' · picks ' + [...e.pk].filter(([, x]) => x > 0).sort((a, b) => b[1] - a[1]).map(([q, x]) => `${q} ${+x.toFixed(1)}`).join(' ') : ''} |`);
  }
  if (PICKS) console.log('planner pick share pooled d30/60/120 [family plot share 🪙/🍯/📖]: ' + pooled.map((m, i) => {
    const tot = [...m.values()].reduce((a, b) => a + b, 0), xs = [...m].filter(([, x]) => x > 0).sort((a, b) => b[1] - a[1]);
    return `${short(PROFILES[i].name)} ${xs.map(([q, x]) => `${q} ${Math.round((100 * x) / tot)}`).join(' ')} [${share[i].map((x) => Math.round(100 * x)).join('/')}]`;
  }).join(' | '));
  console.log(`S1 all profiles/checkpoints: ${s1all ? 'PASS' : 'FAIL'} · max planner whole-stay mean ${pc(mand)}% (mandatory if > +20)`);
  const line = win.map((cs, i) => {
    const xs = cs.map((c) => evalCtx(c, fx, gs, false));
    const w = xs.map((x) => x.whole);
    return `${short(PROFILES[i].name)} ${pc(avg(w))}% (min ${pc(Math.min(...w))}, max ${pc(Math.max(...w))}; Grown avg ${pc(avg(xs.map((x) => x.grown)))})`;
  });
  console.log(`whole stay averaged d45-75 (cost line >= -10): ${line.join(' | ')}`);
  console.log('casual by size (whole / Grown): ' + bySize.map((c) => { const e = evalCtx(c, fx, gs, false); return `${c.n} plots d${c.day} ${pc(e.whole)}/${pc(e.grown)}`; }).join(' · '));
}
console.error(`done in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
