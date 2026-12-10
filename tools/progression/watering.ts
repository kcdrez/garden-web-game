// Is watering a friend worth its water? (#36; designer's balance note in design/proposals/2026-12-11-friends-words.md)
// Run: npx tsx tools/progression/watering.ts      (~30 s; report: design/sim/2026-12-11-watering-worth.md)
//
// 1. Paper: what one watering adds to a gift (the build's giftWater: portions/7 × 0.8 h × the well's flow) vs what it costs.
// 2. Built game, days 0–14 (tools/progression/bplus-giftsize.ts play(): the real rules, friends sized like the build,
//    WC0.8-U1): how often the watering's 💧 was really spent (the well did NOT fill before the next check-in) and the
//    paired change in crop-loop income and gifts, watering on vs off, for the designer's options.
// 3. The gift label's "Mixed" edge, through the real giftLabel/oddsPercent.

import { FRIENDS, GIFT_PER_WATER, PERSONALITIES, WELL_BATCHES, HOUR } from '../../src/game/content';
import { giftLabel, oddsPercent } from '../../src/game/gifts';
import { PROFS, VARIANTS, play, we, D, type PetalOpts } from './bplus-giftsize';

const flow = (b: { everyMs: number; amount: number }) => (b.amount * HOUR) / b.everyMs;
const giftW = (f: number, portions: number) => (portions / FRIENDS.giftPortions) * FRIENDS.giftWellHours * f;

console.log('== 1. Paper: one watering, by well level (💧-eq; 1 💧 = 1 🍯 = 1 📖 = 12 🪙) ==');
console.log('flow/h | gift | +½ portion | +1 portion | gain ÷ cost at 5💧 (½/1) | at 2💧 (½/1)');
for (const b of WELL_BATCHES) {
  const f = flow(b), g = giftW(f, 7), h = giftW(f, 7.5) - g, one = giftW(f, 8) - g;
  console.log(`${String(f).padStart(5)} | ${g.toFixed(1)} (${Math.round(g * GIFT_PER_WATER.coins)}🪙) | +${h.toFixed(2)} | +${one.toFixed(2)} | ${(h / 5).toFixed(2)} / ${(one / 5).toFixed(2)} | ${(h / 2).toFixed(2)} / ${(one / 2).toFixed(2)}`);
}

console.log('\n== 2. Built game d0–14 (12 seeds, pumpkin friend, WC0.8-U1) ==');
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!;
const SEEDS = Array.from({ length: 12 }, (_, i) => i + 1);
const OPTS: [string, PetalOpts][] = [
  ['5💧 ½ (built)', { on: true, water: 5, portions: 0.5 }],
  ['2💧 ½', { on: true, water: 2, portions: 0.5 }],
  ['5💧 1', { on: true, water: 5, portions: 1 }],
  ['2💧 1', { on: true, water: 2, portions: 1 }],
];
const OFF: PetalOpts = { on: false, water: 5, portions: 0.5 };
const loopWe = (r: ReturnType<typeof play>, t: number) => { const x = [...r.loop].reverse().find((l) => l.t <= t)!; return x.coins / 12 + x.honey + x.notes; };
const giftWe = (r: ReturnType<typeof play>, t: number) => r.gifts.filter((g) => g.t <= t).reduce((n, g) => n + we(g.cur, g.amt), 0);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
for (const p of PROFS) {
  const off = SEEDS.map((s) => play(V, p, 'pumpkin', 'cheapest', s, 14, OFF));
  const offLoop = mean(off.map((r) => loopWe(r, 14 * D))), offGift = mean(off.map((r) => giftWe(r, 14 * D)));
  console.log(`-- ${p.name}: no watering: loop ${offLoop.toFixed(0)} 💧-eq, gifts ${offGift.toFixed(0)} by d14 (${mean(off.map((r) => r.gifts.length)).toFixed(1)} gifts)`);
  for (const [name, o] of OPTS) {
    const on = SEEDS.map((s) => play(V, p, 'pumpkin', 'cheapest', s, 14, o));
    const ws = on.flatMap((r) => r.waterings.map((w) => {
      const next = r.arrivals.find((a) => a.t > w.t);
      return { ...w, free: next?.full ?? false };
    }));
    const n = ws.length / SEEDS.length;
    const free = ws.filter((w) => w.free).length / Math.max(1, ws.length);
    const dLoop = mean(on.map((r) => loopWe(r, 14 * D))) - offLoop, dGift = mean(on.map((r) => giftWe(r, 14 * D))) - offGift;
    const flows = [...new Set(ws.map((w) => w.flow))].sort((a, b) => a - b).map((f) => `${f}/h×${ws.filter((w) => w.flow === f).length}`).join(' ');
    console.log(`  ${name.padEnd(14)} waterings ${n.toFixed(1)} · well spilled anyway ${Math.round(100 * free)}% · per watering: Δgift ${(dGift / Math.max(n, 1e-9)).toFixed(2)}, Δloop ${(dLoop / Math.max(n, 1e-9)).toFixed(2)} · total Δ ${(dGift + dLoop).toFixed(0)} (${((dGift + dLoop) / (offLoop + offGift) * 100).toFixed(1)}%) · flows ${flows}`);
  }
}

console.log('\n== 3. Gift label edge (real giftLabel) ==');
for (const pid of Object.keys(PERSONALITIES) as (keyof typeof PERSONALITIES)[]) {
  const base = PERSONALITIES[pid].odds;
  const row: string[] = [];
  for (const w of [0, 10, 15, 18, 19, 20, 22, 25, 30]) {
    const pc = oddsPercent({ ...base, honey: base.honey + w });
    row.push(`+${w}: ${pc.coins}/${pc.honey}/${pc.notes} "${giftLabel(pc)}"`);
  }
  console.log(`${pid}: ${row.join(' · ')}`);
}
