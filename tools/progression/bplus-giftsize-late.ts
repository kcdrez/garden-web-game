// B+ round 15 (gift size), part B: days 30 / 60 / 120 on the D29 paper model (the built game's content ends in ~2 weeks).
// Reproduce: npx tsx tools/progression/bplus-giftsize.ts && npx tsx tools/progression/bplus-giftsize-late.ts
// Source: design/proposals/2026-12-09-plant-friends-bplus.md, Round 15. Crop, honey and notes income, plots and well flow per
// day come from one D29 baseline run per profile (./bplus.ts `baseline`, planner, best settings). Friends, mothers and gifts
// are layered on top at hourly steps (as ./bplus.ts), sized per variant with the same formulas as part A. Deterministic.
// Assumptions G13..G17 are listed in the report.

import { PERSONALITIES } from '../../src/game/content';
import { PROFILES, baseline, type Base } from './bplus';
import { BASE_PORTIONS, PETAL_PORTIONS, VARIANTS, giftAmount, we, type Variant } from './bplus-giftsize';
import type { Profile } from './model';

const UPKEEP = 4; // G13: water/hr per drinking mother (design's 4/hr; the build's test value is 1)
const PLANTING = 0.75; // round 13: ¾ of flow kept for planting, so seats = floor(¼ × flow ÷ upkeep)
const STAY_D = 21; // pumpkin: Friend → ready in 21 days (FRIENDS.stages)
const DAYS = 121;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Visit hours as ./bplus.ts (07:00–23:00, jittered, 8 h night). */
function visits(p: Profile, seed: number): Set<number> {
  const r = rng(seed * 7919 + p.perDay); const out = new Set<number>([7]);
  for (let d = 0; d < DAYS; d++) {
    let n = p.perDay; if (p.taper) { for (const [from, v] of p.taper) if (d >= from) n = v; n = Math.floor(n * (d + 1)) - Math.floor(n * d); }
    for (let i = 0; i < n; i++) {
      const tod = n === 1 ? 19 * 60 : 7 * 60 + (i * 16 * 60) / (n - 1);
      out.add(Math.floor((d * 1440 + Math.min(23 * 60, Math.max(7 * 60, tod + (r() * 2 - 1) * 20))) / 60));
    }
  }
  return out;
}

interface G { mother: boolean; born: number; prog: number; ripe: boolean; odds: number[] }
export interface Late { share: Record<number, { honey: number; notes: number; all: number; mothers: number }>; ratio: number; mothers: number }

/** G14: KC's path at scale: a quarter of plots hold pumpkin friends (befriended as plots open); each graduates after 21 days. */
export function late(b: Base, p: Profile, v: Variant, seed = 1): Late {
  const R = rng(seed * 104729 + p.perDay * 31);
  const vis = visits(p, seed);
  const gs: G[] = [];
  const H = DAYS * 24, hr = (n: number) => new Array(DAYS).fill(0).map(() => n);
  const gH = hr(0), gN = hr(0), gW = hr(0), gM = hr(0), lH = hr(0), lN = hr(0), lW = hr(0);
  let friendGiftWe = 0, displacedWe = 0;
  const D = b.r.daily;
  for (let h = 0; h < H; h++) {
    const d = Math.floor(h / 24), x = D[Math.min(d, D.length - 1)];
    const plots = b.plots[d], rate = b.rate[d];
    const friends = gs.filter((g) => !g.mother), mothers = gs.filter((g) => g.mother);
    const seats = Math.floor(((1 - PLANTING) * rate) / UPKEEP);
    for (const f of friends) if (!f.ripe && ++f.prog >= 12) f.ripe = true;
    mothers.slice(0, seats).forEach((m) => { if (!m.ripe && ++m.prog >= 12) m.ripe = true; }); // oldest drink; the rest nap
    const keep = 1 - Math.min(friends.length, plots) / plots; // G15: loops lose the friend plots' average share
    const cropWe = x.earnedCoins / 12 + x.honeyFlowers + x.honeyVerge + x.earnedNotes;
    lH[d] += ((x.honeyFlowers + x.honeyVerge) * keep) / 24; lN[d] += (x.earnedNotes * keep) / 24; lW[d] += (cropWe * keep) / 24;
    displacedWe += (cropWe / 24) * (Math.min(friends.length, plots) / plots);
    if (!vis.has(h)) continue;
    for (const g of gs) {
      if (!g.ripe) continue;
      const u = R(), cur = u < g.odds[0] ? 'coins' : u < g.odds[0] + g.odds[1] ? 'honey' : 'notes';
      const amt = giftAmount(v, 'pumpkin', BASE_PORTIONS + (g.mother ? 0 : PETAL_PORTIONS), rate, cur);
      const w = we(cur, amt);
      if (cur === 'honey') gH[d] += amt; if (cur === 'notes') gN[d] += amt;
      gW[d] += w; if (g.mother) gM[d] += w; else friendGiftWe += w;
      g.ripe = false; g.prog = 0;
    }
    for (const f of friends) if (h / 24 - f.born >= STAY_D) { f.mother = true; f.prog = 0; f.ripe = false; f.odds = oddsOf(f.odds[3], false); }
    while (gs.filter((g) => !g.mother).length < Math.max(1, Math.floor(plots / 4))) gs.push({ mother: false, born: h / 24, prog: 0, ripe: false, odds: oddsOf(R() < 0.5 ? 0 : 1, true) });
  }
  const win = (a: number[], d: number) => a.slice(d - 6, d + 1).reduce((s, y) => s + y, 0); // G16: 7-day window ending on the checkpoint
  const share: Late['share'] = {};
  for (const d of [30, 60, 120]) {
    share[d] = {
      honey: win(gH, d) / (win(gH, d) + win(lH, d)), notes: win(gN, d) / (win(gN, d) + win(lN, d)),
      all: win(gW, d) / (win(gW, d) + win(lW, d)), mothers: win(gM, d) / (win(gW, d) + win(lW, d)),
    };
  }
  return { share, ratio: friendGiftWe / displacedWe, mothers: gs.filter((g) => g.mother).length };
}
/** Build odds (Eager 50/40/10, Generous 34/33/33), +20 🍯 for the filled 💧 petal (friends only); [3] keeps the personality. */
function oddsOf(pers: number, petal: boolean): number[] {
  const o = pers === 0 ? PERSONALITIES.eager.odds : PERSONALITIES.generous.odds;
  const w = [o.coins, o.honey + (petal ? 20 : 0), o.notes], t = w[0] + w[1] + w[2];
  return [w[0] / t, w[1] / t, w[2] / t, pers];
}

if (process.argv[1]?.endsWith('bplus-giftsize-late.ts')) {
  const t0 = Date.now();
  const pc = (x: number) => `${Math.round(100 * x)}%`;
  const profs = PROFILES; // casual 2/day tapering to 1.5, regular 4/day, active 16/day (as the B+ models)
  const bases = profs.map((p) => baseline(p));
  console.log('# Part B: D29 paper model, a quarter of plots hold pumpkin friends, mothers drink (upkeep 4/hr, ¼ of flow), seed 1\n');
  console.log('Baseline well flow /hr d30/60/120: ' + bases.map((b, i) => `${profs[i].name} ${[30, 60, 120].map((d) => b.rate[d]).join('/')}`).join('; '));
  console.log('Baseline loop 🍯/day and 📖/day d30/60/120: ' + bases.map((b, i) => `${profs[i].name} ${[30, 60, 120].map((d) => { const x = b.r.daily[d]; return `${Math.round(x.honeyFlowers + x.honeyVerge)}·${Math.round(x.earnedNotes)}`; }).join('/')}`).join('; '));
  console.log('\n| variant | profile | 🍯 gift share d30/60/120 (≤⅓) | 📖 gift share (≤⅓) | gifts / all income (mothers part) d120 | friend gift ÷ her plot, whole stay | mothers d120 |\n|---|---|---|---|---|---|---|');
  const W = VARIANTS.find((v) => v.id === 'WC2-U1')!;
  const runs: Variant[] = [...VARIANTS.filter((v) => !v.id.startsWith('ctrl') && !v.id.startsWith('WC0')), { ...W, id: 'WC2-U1 h×0.8', size: { kind: 'well', hours: 1.12 } }, { ...W, id: 'WC2-U1 h×1.2', size: { kind: 'well', hours: 1.68 } }, ...VARIANTS.filter((v) => v.id.startsWith('WC0'))];
  for (const v of runs) profs.forEach((p, i) => {
    const o = late(bases[i], p, v);
    const s = (k: 'honey' | 'notes') => [30, 60, 120].map((d) => pc(o.share[d][k])).join('/');
    console.log(`| ${v.id} | ${p.name} | ${s('honey')} | ${s('notes')} | ${pc(o.share[120].all)} (${pc(o.share[120].mothers)}) | ${o.ratio.toFixed(2)} | ${o.mothers} |`);
  });
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
