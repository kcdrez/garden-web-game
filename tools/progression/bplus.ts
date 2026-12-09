// B+ "plant friends" economy model, pre-build (design/proposals/2026-12-09-plant-friends-bplus.md).
// Reproduce: npx tsx tools/progression/bplus.ts   (report: design/sim/2026-12-09-bplus-mechanics.md)
// Layered on the D29 progression model (./model.ts): each profile's crop income, plots, well flow, spilled
// water, plantings and Heirloom times come from one baseline run; B+ (friends, mothers, gifts, seeds) runs on
// top at hourly steps with the same check-in pattern. All B+ numbers are the proposal's [PLACEHOLDER]s; every
// number the proposal doesn't give is marked ASSUMPTION (A1..) and listed in the report. Deterministic seeds.

import { PLANTS } from './data';
import { POLICIES, defaultConfig, run, type Config, type Profile, type Result } from './model';

// ---------------------------------------------------------------- B+ numbers (proposal placeholders)
export interface BP {
  upkeep: number; // water/hr per drinking mother (proposal: 30)
  guard: number; // share of flow kept for planting (proposal: 0.5); 0 = no guard
  giftEveryH: number; // A1: a gift ripens every 6 h of plot (friend) or drinking (mother) time
  friendRatio: number; // D19 0.6x: a no-petal friend's gift value per hour = 0.6 x that plot's crop value per hour
  portionScaled: boolean; // A2: portion value tracks the player's own crop value (true) or is fixed at the regular's day 7-21 value
  timeline: { fast: number; medium: number; slow: number }; // days friend -> mother (proposal ~1 wk, 2-4 wk, 1-3 mo; A3 midpoints)
  petal: number; // +20 weight per filled petal
  seedBase: number; seedPerPetal: number; rack: number; pouch: number; // free seed drops (round 10)
  floor: number; // base-weight floor (0 = none)
  basePortions: number; // portions in a no-petal gift (6 h gifts: 3; round 12: 12 h gifts at 6, +1 per petal = half a 6 h portion)
}
export const BP0: BP = {
  upkeep: 30, guard: 0.5, giftEveryH: 6, friendRatio: 0.6, portionScaled: true,
  timeline: { fast: 7, medium: 21, slow: 60 }, petal: 20, seedBase: 1 / 8, seedPerPetal: 1 / 20, rack: 1, pouch: 5, floor: 0, basePortions: 3,
};
/** KC round 12 (proposal, Gifts and petals): a gift every 12 h, 6 + 1 per filled petal; portions keep scaling with crop value. */
export const BP12: BP = { ...BP0, giftEveryH: 12, basePortions: 6 };
export const SEED_FULL = { seedBase: 1 / 4, rack: 3 }; // A7: 3 Seed saving steps take 1/8 -> 1/6 -> 1/5 -> 1/4; rack at 3

type Cur = 0 | 1 | 2; // coins, honey, notes
export const PERS: Record<string, [number, number, number]> = {
  Eager: [50, 40, 10], Generous: [34, 33, 33], Thrifty: [70, 20, 10], Sweet: [15, 70, 15], Curious: [10, 10, 80], Sunny: [30, 30, 40],
};
const PNAMES = Object.keys(PERS);
const PETAL_CUR: Cur[] = [1, 0, 2]; // drink -> honey, soil -> coins, company -> notes
/** Gift odds for a personality with petals filled (bit 0 drink, 1 soil, 2 company). */
export function odds(p: string, petals: number, bp: BP = BP0): number[] {
  const w = PERS[p].map((x) => Math.max(x, bp.floor));
  for (let i = 0; i < 3; i++) if (petals & (1 << i)) w[PETAL_CUR[i]] += bp.petal;
  const s = w[0] + w[1] + w[2];
  return w.map((x) => x / s);
}
const nPetals = (m: number) => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);

// A3: kind classes. Listed kinds as in the proposal; others by grow time (<= 1 min fast, <= 4 h medium, else slow).
const LISTED: Record<string, 'fast' | 'medium' | 'slow'> = {
  radish: 'fast', lettuce: 'fast', sunflower: 'fast', clover: 'fast', pumpkin: 'medium', rose: 'medium', strawberry: 'medium',
  giantPumpkin: 'slow', nightJasmine: 'slow', cherry: 'slow', apple: 'slow', lemon: 'slow',
};
export const kindClass = (id: string) => {
  if (LISTED[id]) return LISTED[id];
  const p = PLANTS.find((x) => x.id === id)!;
  if (p.kind === 'herb' || p.category === 'tree') return 'slow';
  return p.grow_s <= 60 ? 'fast' : p.grow_s <= 4 * 3600 ? 'medium' : 'slow';
};

// ---------------------------------------------------------------- baseline (D29 model)
export const PROFILES: Profile[] = [
  { name: 'casual 1-2/day', perDay: 2, taper: [[0, 1.5]] }, { name: 'regular 4/day', perDay: 4 }, { name: 'active 16/day', perDay: 16 },
];
// The pacing rerun's "best" settings + placeholder pulls (design/sim/2026-12-09-pacing-rerun.md), planner policy.
const BEST: Partial<Config> = { seedAtHive: true, herbPotsCost: 60, milestoneMult: 0.6, queue: 'pin', heirHeadMult: 2, treeHeadMult: 2, hiveMin: 3, pulls: true, idleFirst: true, days: 121 };
export interface Base { r: Result; cropWe: number[]; spill: number[]; plant: number[]; seedCoins: number[]; rate: number[]; plots: number[]; scoops: number[] }
const smooth = (xs: number[], w = 7) => xs.map((_, i) => { const s = xs.slice(Math.max(0, i - w + 1), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; });
/** A4 (D27 rates): 1 water's harvest = 4 coins = 1 note = 0.8 honey (sell/notes/honey per water in data.ts). "we" = water-equivalent. */
export const WE = [1 / 4, 1 / 0.8, 1];
export function baseline(p: Profile, policy = 'planner', extra: Partial<Config> = {}): Base {
  const r = run({ ...defaultConfig(p, POLICIES[policy]), ...BEST, ...extra });
  const D = r.daily.slice(0, 121);
  return {
    r, cropWe: smooth(D.map((x) => x.earnedCoins * WE[0] + x.earnedNotes * WE[2] + (x.honeyFlowers + x.honeyVerge) * WE[1])),
    spill: smooth(D.map((x) => x.spilled)), plant: smooth(D.map((x) => x.plantings)), seedCoins: smooth(D.map((x) => x.seedCoins)),
    rate: D.map((x) => x.wellRate || 20), plots: D.map((x) => Math.max(1, x.plots)), scoops: D.map((x) => x.scoops),
  };
}

// ---------------------------------------------------------------- B+ layer
export type Befriend = 'never' | 'eachKind' | 'twoFast' | 'quarter' | 'toWater';
export const BEFRIEND: Record<Befriend, string> = {
  never: 'never befriend', eachKind: 'one of each kind, 2 at a time', twoFast: '2 friend plots, fastest kind',
  quarter: 'a quarter of plots, fastest kind', toWater: 'only while a mother could drink',
};
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Visit hours: same pattern as model.ts (07:00-23:00, jittered, 8 h night). */
function visitHours(p: Profile, days: number, seed: number): Set<number> {
  const r = rng(seed * 7919 + p.perDay); const out = new Set<number>([7]);
  for (let d = 0; d < days; d++) {
    let n = p.perDay; if (p.taper) { for (const [from, v] of p.taper) if (d >= from) n = v; n = Math.floor(n * (d + 1)) - Math.floor(n * d); }
    for (let i = 0; i < n; i++) {
      const tod = n === 1 ? 19 * 60 : 7 * 60 + (i * 16 * 60) / (n - 1);
      out.add(Math.floor((d * 1440 + Math.min(23 * 60, Math.max(7 * 60, tod + (r() * 2 - 1) * 20))) / 60));
    }
  }
  return out;
}

interface Plantf { id: number; kind: string; pers: string; born: number; mother: boolean; since: number; prog: number; ripe: boolean; petals: number; pouch: number; demand: number }
export interface Out {
  motherDay: (number | null)[]; // day of the 1st, 5th, 10th mother
  mothersAt: Record<number, [number, number, number]>; // day -> [mothers, drinking (guard), drinking if no guard]
  giftShare: Record<number, number>; // day -> share of income from gifts (30-day window, after upkeep cost)
  cropLossUpkeep: Record<number, number>; // day -> crop value lost to upkeep water, % of crops
  shortDays: [number, number]; // share of days (30-120) with planting water short: [guard, no guard]
  portions: [number, number, number]; gifts: number; giftsByCur: [number, number, number];
  droughtDays: [number, number, number]; // longest garden-wide run (days 14-120) without a gift of each currency
  seeds: { dropped: number; blocked: number; added: number; used: number; fullShare: number; coinsSaved: number; seedSpend: number; perDay: number; plantPerDay: number };
  friendPlotDays: number; incomeVsNever: number;
  friendGiftWe: number; motherGiftWe: number; displacedWe: number;
  mothersByDay: number[]; // mothers that exist at the end of each day (water-independent: graduation is by time) // realised friend ratio = friendGiftWe / displacedWe // total value (crops + gifts) vs the never-befriend baseline
}

/** drinkByDay: drinking mothers per day from a D29 run that already charged upkeep to the well (bplus-water); then no A9 loss is charged here. */
export function simulate(b: Base, prof: Profile, pol: Befriend, bp: BP = BP0, seed = 1, seedCtl: Partial<BP> = {}, drinkByDay?: number[]): Out {
  const q = { ...bp, ...seedCtl };
  const R = rng(seed * 104729 + prof.perDay * 31 + pol.length);
  const days = 120, H = days * 24;
  const visits = visitHours(prof, days, seed);
  const startKinds = PLANTS.filter((x) => x.from === 'start').map((x) => x.id);
  const unlockDay = new Map<string, number>(startKinds.map((k) => [k, 0]));
  for (const u of b.r.unlockLog) if (!unlockDay.has(u.id)) unlockDay.set(u.id, (u.t - 420) / 1440);
  const heirDay = new Map<string, number>(); for (const h of b.r.heirloomLog) if (!heirDay.has(h.id)) heirDay.set(h.id, (h.t - 420) / 1440);
  const tl = (k: string) => q.timeline[kindClass(k)];
  // portion value (we): 0.6 x crop value per plot-hour x gift interval / 3 portions
  const cpph = (d: number) => b.cropWe[d] / 24 / b.plots[d];
  const ref = (() => { let s = 0; for (let d = 7; d <= 21; d++) s += cpph(d); return s / 15; })(); // regular-independent: own profile; fixed uses REF_FIXED
  const portion = (d: number) => (q.portionScaled ? cpph(d) : REF_FIXED ?? ref) * q.friendRatio * q.giftEveryH / q.basePortions;
  const plants: Plantf[] = []; let nid = 0; const befriended = new Set<string>();
  const o: Out = { motherDay: [null, null, null], mothersAt: {}, giftShare: {}, cropLossUpkeep: {}, shortDays: [0, 0], portions: [0, 0, 0], gifts: 0, giftsByCur: [0, 0, 0],
    droughtDays: [0, 0, 0], seeds: { dropped: 0, blocked: 0, added: 0, used: 0, fullShare: 0, coinsSaved: 0, seedSpend: 0, perDay: 0, plantPerDay: 0 }, friendPlotDays: 0, incomeVsNever: 0, friendGiftWe: 0, motherGiftWe: 0, displacedWe: 0, mothersByDay: [] };
  const cropDay = new Array(days).fill(0), giftDay = new Array(days).fill(0), lossDay = new Array(days).fill(0), baseDay = new Array(days).fill(0);
  const lastCur = [0, 0, 0]; let pouchFullH = 0, pouchH = 0, mothersN = 0;
  const drinkCap = (d: number, guard: number) => (drinkByDay ? drinkByDay[d] : Math.floor((b.rate[d] * (1 - guard)) / q.upkeep));
  for (let h = 0; h < H; h++) {
    const d = Math.floor(h / 24);
    const friends = plants.filter((x) => !x.mother), mothers = plants.filter((x) => x.mother);
    const cap = drinkCap(d, q.guard);
    const drinking = mothers.slice(0, cap); // oldest drink, newest nap first
    // timers
    for (const f of friends) if (!f.ripe && (f.prog += 1) >= q.giftEveryH) f.ripe = true;
    for (const m of drinking) if (!m.ripe && (m.prog += 1) >= q.giftEveryH) m.ripe = true;
    // crops this hour: baseline income on the plots not holding friends
    const plotsN = b.plots[d];
    const fp = Math.min(friends.length, plotsN);
    cropDay[d] += (b.cropWe[d] / 24) * (1 - fp / plotsN); baseDay[d] += b.cropWe[d] / 24;
    o.displacedWe += (b.cropWe[d] / 24) * (fp / plotsN);
    o.friendPlotDays += fp / 24;
    // seed demand per line (A8: plantings spread over min(kinds unlocked, 6) kinds; lines of one kind share it)
    const kindsOpen = [...unlockDay.values()].filter((x) => x <= d).length;
    for (const x of plants) {
      const same = plants.filter((y) => y.kind === x.kind).length;
      x.demand += b.plant[d] / 24 / Math.min(6, kindsOpen) / same;
      pouchH++; if (x.pouch >= q.pouch) pouchFullH++;
    }
    if (h % 24 === 23) { // daily: upkeep water against spilled water
      const used = b.rate[d] * 24 - b.spill[d];
      const wePerWater = used > 0 ? b.cropWe[d] / used : 0;
      const drinkW = drinking.length * q.upkeep * 24;
      lossDay[d] = drinkByDay ? 0 : Math.max(0, drinkW - b.spill[d]) * wePerWater;
      o.mothersByDay[d] = mothers.length;
      if (d >= 30) {
        if (drinkW > b.spill[d]) o.shortDays[0]++;
        if (Math.min(mothers.length, drinkCap(d, 0)) * q.upkeep * 24 > b.spill[d]) o.shortDays[1]++;
      }
    }
    if (!visits.has(h)) continue;
    // ---- a check-in: collect gifts, fill petals for the next one, plant line seeds, befriend
    const smile = friends.length >= 2 || friends.some((x) => x.pers === 'Sunny'); // A5: 2+ friends sit next to each other
    for (const x of plants) {
      if (x.ripe) {
        const pet = x.mother ? 0 : x.petals;
        const od = odds(x.pers, pet, q);
        const u = R(); const c: Cur = u < od[0] ? 0 : u < od[0] + od[1] ? 1 : 2;
        const portions = q.basePortions + nPetals(pet);
        o.gifts++; o.giftsByCur[c]++; o.portions[c] += portions; giftDay[d] += portions * portion(d); if (x.mother) o.motherGiftWe += portions * portion(d); else o.friendGiftWe += portions * portion(d);
        if (d >= 14) { o.droughtDays[c] = Math.max(o.droughtDays[c], h / 24 - lastCur[c]); }
        lastCur[c] = h / 24;
        const chance = q.seedBase + q.seedPerPetal * nPetals(pet);
        if (R() < chance) { o.seeds.dropped++; if (x.pouch >= q.pouch) o.seeds.blocked++; else { const a = Math.min(q.pouch - x.pouch, q.rack + (x.pers === 'Generous' ? 1 : 0)); x.pouch += a; o.seeds.added += a; } }
        x.ripe = false; x.prog = 0;
      }
      if (!x.mother) x.petals = 1 | (b.scoops[d] >= 1 ? 2 : 0) | (smile ? 4 : 0); // A5: water always (it spills), soil if a heap exists
      const use = Math.min(x.pouch, Math.floor(x.demand)); x.pouch -= use; x.demand -= Math.floor(x.demand);
      o.seeds.used += use; o.seeds.coinsSaved += use * (heirDay.has(x.kind) && heirDay.get(x.kind)! <= d ? 0 : b.plant[d] ? b.seedCoins[d] / b.plant[d] : 0);
    }
    // graduate
    for (const f of friends) if (h / 24 - f.born >= tl(f.kind)) {
      f.mother = true; f.since = h; f.prog = 0; f.ripe = false; f.petals = 0; mothersN++;
      for (const [i, n] of [[0, 1], [1, 5], [2, 10]]) if (mothersN === n && o.motherDay[i] === null) o.motherDay[i] = h / 24;
    }
    // befriend
    const open = [...unlockDay.entries()].filter(([, t]) => t <= d).map(([k]) => k).sort((a, c) => tl(a) - tl(c));
    const nF = () => plants.filter((x) => !x.mother).length;
    const add = (k: string) => { plants.push({ id: nid++, kind: k, pers: PNAMES[Math.floor(R() * 6)], born: h / 24, mother: false, since: 0, prog: 0, ripe: false, petals: 1, pouch: 0, demand: 0 }); befriended.add(k); };
    const want = pol === 'twoFast' ? 2 : pol === 'quarter' ? Math.max(1, Math.floor(plotsN / 4)) : pol === 'eachKind' ? 2 : pol === 'toWater' ? 1 : 0;
    while (nF() < Math.min(want, plotsN - 1)) {
      if (pol === 'eachKind') { const k = open.find((x) => !befriended.has(x)); if (!k) break; add(k); }
      else if (pol === 'toWater') { if (plants.length >= cap) break; add(open[0]); }
      else add(open[0]);
    }
    if (d === 30 || d === 60 || d === 119) {
      const ms = plants.filter((x) => x.mother).length;
      o.mothersAt[d] = [ms, Math.min(ms, cap), Math.min(ms, drinkCap(d, 0))];
    }
  }
  for (const d of [30, 60, 119]) {
    const s = (a: number[]) => a.slice(d - 29, d + 1).reduce((x, y) => x + y, 0);
    const crops = s(cropDay) - s(lossDay), gifts = s(giftDay);
    o.giftShare[d] = gifts / Math.max(1e-9, crops + gifts); o.cropLossUpkeep[d] = s(lossDay) / Math.max(1e-9, s(cropDay));
  }
  const tot = (a: number[]) => a.reduce((x, y) => x + y, 0);
  o.incomeVsNever = (tot(cropDay) - tot(lossDay) + tot(giftDay)) / tot(baseDay);
  o.shortDays = [o.shortDays[0] / 90, o.shortDays[1] / 90];
  o.seeds.fullShare = pouchH ? pouchFullH / pouchH : 0;
  o.seeds.seedSpend = tot(b.seedCoins.slice(0, 120));
  o.seeds.perDay = o.seeds.added / 120; o.seeds.plantPerDay = tot(b.plant.slice(0, 120)) / 120;
  return o;
}
let REF_FIXED: number | null = null;
/** Fixed-portion variant: everyone's portion = the regular profile's day 7-21 value. */
export const setFixedRef = (regular: Base) => { let s = 0; for (let d = 7; d <= 21; d++) s += regular.cropWe[d] / 24 / regular.plots[d]; REF_FIXED = s / 15; };

// ---------------------------------------------------------------- Q4: befriend payback in plot-days (static)
/** A friend holds a plot for D days earning f of a crop plot; as a drinking mother she earns m plot-equivalents a day. */
export const payback = (D: number, petals: number, bp: BP = BP0) => {
  const f = bp.friendRatio * (3 + petals) / 3, m = bp.friendRatio;
  return { f, costPlotDays: (1 - f) * D, paybackDays: f >= 1 ? 0 : ((1 - f) * D) / m };
};

// ---------------------------------------------------------------- Q5: layout (grid, brute force)
/** Garden of n plots, 4 wide. F Grown friends; each crop touching >= 1 friend gets +bonus; a friend touching a friend fills company (+1 portion). */
export function layout(n: number, F: number, bonus: number, bp: BP = BP0) {
  const nb = (i: number) => [i - 4, i + 4, i % 4 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1].filter((j) => j >= 0 && j < n);
  const N = nb as (i: number) => number[];
  const val = (S: number[]) => {
    const set = new Set(S); let v = 0;
    for (let i = 0; i < n; i++) {
      if (set.has(i)) v += bp.friendRatio * (3 + 1 + (b2(N(i).some((j) => set.has(j))))) / 3; // water petal always; company if touching
      else v += 1 + (N(i).some((j) => set.has(j)) ? bonus : 0);
    }
    return v;
  };
  const b2 = (x: boolean) => (x ? 1 : 0);
  let best = -1, sum = 0, cnt = 0, worst = Infinity;
  const rec = (start: number, S: number[]) => {
    if (S.length === F) { const v = val(S); best = Math.max(best, v); worst = Math.min(worst, v); sum += v; cnt++; return; }
    for (let i = start; i < n; i++) rec(i + 1, [...S, i]);
  };
  rec(0, []);
  return { allCrops: n, best, avg: sum / cnt, worst };
}

// ---------------------------------------------------------------- Q6: gift odds (static + Monte Carlo)
export function drought(p: number, gifts: number, trials: number, seed: number) {
  const R = rng(seed); let longest = 0, atLeast10 = 0;
  for (let t = 0; t < trials; t++) {
    let run = 0, mx = 0;
    for (let g = 0; g < gifts; g++) { if (R() < p) run = 0; else { run++; mx = Math.max(mx, run); } }
    longest += mx; if (mx >= 10) atLeast10++;
  }
  return { meanLongest: longest / trials, pRun10: atLeast10 / trials };
}
export { PNAMES, nPetals };

// ================================================================ runner
if (process.argv[1]?.endsWith('bplus.ts')) main();
function main() {
const t0 = Date.now();
const f0 = (x: number | null) => (x === null ? '—' : Math.round(x).toString());
const f1 = (x: number | null) => (x === null ? '—' : x.toFixed(1));
const pc = (x: number) => `${Math.round(100 * x)}%`;
const bases = PROFILES.map((p) => baseline(p));
setFixedRef(bases[1]);
const POLS: Befriend[] = ['eachKind', 'twoFast', 'quarter', 'toWater'];
const SEEDS = [1, 2, 3];
const med = (xs: (number | null)[]) => { const v = xs.filter((x): x is number => x !== null).sort((a, b) => a - b); return v.length * 2 > xs.length ? v[Math.floor(v.length / 2)] : null; };
const sims = (i: number, pol: Befriend, bp: BP = BP0, ctl: Partial<BP> = {}) => SEEDS.map((s) => simulate(bases[i], PROFILES[i], pol, bp, s, ctl));

console.log('## Baseline (D29 model, planner, best settings + pulls): day 30 / 60 / 119');
console.log('| profile | plots | well /hr | spilled % of flow | crop we/day | plantings/day | 1st Heirloom day |'); console.log('|---|---|---|---|---|---|---|');
bases.forEach((b, i) => {
  const at = (f: (d: number) => string) => [30, 60, 119].map(f).join(' / ');
  const h = b.r.heirloomLog.length ? f1((b.r.heirloomLog[0].t - 420) / 1440) : '—';
  console.log(`| ${PROFILES[i].name} | ${at((d) => `${b.plots[d]}`)} | ${at((d) => `${b.rate[d]}`)} | ${at((d) => pc(b.spill[d] / (24 * b.rate[d])))} | ${at((d) => f0(b.cropWe[d]))} | ${at((d) => f0(b.plant[d]))} | ${h} (${b.r.heirloomLog.length} kinds by 120) |`);
});

console.log('\n## Q1 mother timelines (median of 3 seeds): day of 1st / 5th / 10th mother; mothers (drinking) at d30 · d60 · d120');
console.log('| profile | policy | 1st / 5th / 10th | d30 | d60 | d120 |'); console.log('|---|---|---|---|---|---|');
for (let i = 0; i < 3; i++) for (const pol of POLS) {
  const os = sims(i, pol);
  const md = [0, 1, 2].map((k) => f0(med(os.map((o) => o.motherDay[k]))));
  const at = (d: number) => `${f0(med(os.map((o) => o.mothersAt[d]?.[0] ?? 0)))} (${f0(med(os.map((o) => o.mothersAt[d]?.[1] ?? 0)))})`;
  console.log(`| ${PROFILES[i].name} | ${BEFRIEND[pol]} | ${md.join(' / ')} | ${at(30)} | ${at(60)} | ${at(119)} |`);
}

console.log('\n## Q2 gift share of income (30-day window, after upkeep cost) d30/d60/d120 · crop value lost to upkeep d60 · total income vs never-befriend');
console.log('| profile | policy | share (portions scale) | share (portions fixed) | upkeep loss d60 | income vs never (scale / fixed) |'); console.log('|---|---|---|---|---|---|');
for (let i = 0; i < 3; i++) for (const pol of POLS) {
  const a = sims(i, pol)[0], b = sims(i, pol, { ...BP0, portionScaled: false })[0];
  const sh = (o: Out) => [30, 60, 119].map((d) => pc(o.giftShare[d])).join(' / ');
  console.log(`| ${PROFILES[i].name} | ${BEFRIEND[pol]} | ${sh(a)} | ${sh(b)} | ${pc(a.cropLossUpkeep[60])} | ${a.incomeVsNever.toFixed(2)} / ${b.incomeVsNever.toFixed(2)} |`);
}
// what-if: water not a limit (how far gifts could run with every mother drinking)
console.log('\nWhat-if no water cap (upkeep 0, guard 0), a quarter of plots, portions scale: gift share d30/d60/d120');
for (let i = 0; i < 3; i++) { const o = sims(i, 'quarter', { ...BP0, upkeep: 0.001, guard: 0 })[0]; console.log(`- ${PROFILES[i].name}: ${[30, 60, 119].map((d) => pc(o.giftShare[d])).join(' / ')}; income vs never ${o.incomeVsNever.toFixed(2)}`); }

console.log('\nMother vs friend gifts, and realised friend ratio (gift value / crop value its plot would have made), a quarter of plots:');
for (let i = 0; i < 3; i++) { const o = sims(i, 'quarter')[0]; console.log(`- ${PROFILES[i].name}: mothers give ${pc(o.motherGiftWe / (o.motherGiftWe + o.friendGiftWe))} of gift value; realised friend ratio ${(o.friendGiftWe / o.displacedWe).toFixed(2)} (with petals; D19 target 0.6)`); }
console.log('Gift interval (same value per hour; one gift held): realised friend ratio 6 h vs 12 h vs 24 h:', [0, 1, 2].map((i) => `${PROFILES[i].name} ` + [6, 12, 24].map((g) => { const o = simulate(bases[i], PROFILES[i], 'quarter', { ...BP0, giftEveryH: g }, 1); return (o.friendGiftWe / o.displacedWe).toFixed(2); }).join(' / ')).join('; '));
console.log('\nUpkeep sweep (a quarter of plots, guard 0.5, portions scale): drinking d60/d120 · gift share d120 · income vs never');
for (const u of [30, 15, 10, 8, 5]) console.log(`- upkeep ${u}/hr: ` + [1, 2].map((i) => { const o = simulate(bases[i], PROFILES[i], 'quarter', { ...BP0, upkeep: u }, 1); return `${PROFILES[i].name} ${o.mothersAt[60][1]}/${o.mothersAt[119][1]} · ${pc(o.giftShare[119])} · ${o.incomeVsNever.toFixed(2)} (upkeep loss d120 ${pc(o.cropLossUpkeep[119])})`; }).join('; '));
console.log('\n## Q3 capacity: drinking mothers allowed by the well (flow/hr -> guard / no guard), and planting-water short days (d30-120)');
console.log('| profile | well /hr d30 · d60 · d120 | drinking cap guard | no guard | short days: guard / no guard (2 plots fastest) | (quarter) |'); console.log('|---|---|---|---|---|---|');
for (let i = 0; i < 3; i++) {
  const b = bases[i]; const ds = [30, 60, 119];
  const a = sims(i, 'twoFast')[0], c = sims(i, 'quarter')[0];
  console.log(`| ${PROFILES[i].name} | ${ds.map((d) => b.rate[d]).join(' · ')} | ${ds.map((d) => Math.floor(b.rate[d] * 0.5 / 30)).join(' · ')} | ${ds.map((d) => Math.floor(b.rate[d] / 30)).join(' · ')} | ${pc(a.shortDays[0])} / ${pc(a.shortDays[1])} | ${pc(c.shortDays[0])} / ${pc(c.shortDays[1])} |`);
}
console.log('Spare water (spilled) per hour d60 = mothers it could feed at 30/hr:', bases.map((b, i) => `${PROFILES[i].name} ${f0(b.spill[60] / 24)}/hr = ${Math.floor(b.spill[60] / 24 / 30)}`).join('; '));
console.log('Upkeep for N drinking mothers under the guard at 80/hr / 130/hr: N=5 ->', (40 / 5).toFixed(0), '/', (65 / 5).toFixed(0), '; N=10 ->', (40 / 10).toFixed(0), '/', (65 / 10).toFixed(1));

console.log('\n## Q4 befriend vs crop: plot-days a friend costs (1 - f) x D, and days as a drinking mother to pay it back (f = 0.6 x (3+petals)/3)');
console.log('| petals | f | fast 7d: cost / payback | medium 21d | slow 60d |'); console.log('|---|---|---|---|---|');
for (const k of [0, 1, 2, 3]) { const c = [7, 21, 60].map((D) => { const p = payback(D, k); return `${f1(p.costPlotDays)} / ${f1(p.paybackDays)}`; }); console.log(`| ${k} | ${payback(7, k).f.toFixed(2)} | ${c.join(' | ')} |`); }

console.log('\n## Q5 layout: garden value in crop-plot units (Grown friends, water petal always; company if touching a friend)');
console.log('| plots | friends | bonus | all crops | best layout | random avg | worst | best vs random | best vs all crops |'); console.log('|---|---|---|---|---|---|---|---|---|');
for (const n of [8, 18]) for (const F of [1, 2, 3]) for (const bo of [0.1, 0.2, 0.25]) {
  const L = layout(n, F, bo);
  console.log(`| ${n} | ${F} | +${pc(bo)} | ${n} | ${L.best.toFixed(2)} | ${L.avg.toFixed(2)} | ${L.worst.toFixed(2)} | +${pc(L.best / L.avg - 1)} | ${pc(L.best / n - 1)} |`);
}

console.log('\n## Q6 gift odds: coins / honey / notes % (portions) per personality x petals (D=drink, S=soil, C=company)');
const MASKS: [string, number][] = [['none', 0], ['D', 1], ['S', 2], ['C', 4], ['D+S', 3], ['all', 7]];
console.log(`| personality | ${MASKS.map((m) => m[0]).join(' | ')} | lowest odds | P(10+ gifts w/o it) in 30 |`); console.log(`|---|${MASKS.map(() => '---').join('|')}|---|---|`);
for (const p of PNAMES) {
  let lo = 1;
  const cells = MASKS.map(([, m]) => { const o = odds(p, m); lo = Math.min(lo, ...o); return `${o.map((x) => Math.round(100 * x)).join('/')} (${3 + nPetals(m)})`; });
  const dr = drought(lo, 30, 4000, 7);
  console.log(`| ${p} | ${cells.join(' | ')} | ${pc(lo)} | ${pc(dr.pRun10)} |`);
}
// dominance: among same petal count, expected portions per currency; Pareto check
let dom = 0; const combos = PNAMES.flatMap((p) => [0, 1, 2, 3, 4, 5, 6, 7].map((m) => ({ p, m, e: odds(p, m).map((x) => x * (3 + nPetals(m))) })));
const domPairs: string[] = [];
for (const a of combos) for (const c of combos) if (a !== c && nPetals(a.m) === nPetals(c.m) && a.e.every((x, k) => x >= c.e[k] - 1e-9) && a.e.some((x, k) => x > c.e[k] + 1e-9)) { dom++; if (domPairs.length < 4) domPairs.push(`${a.p}+${a.m} > ${c.p}+${c.m}`); }
console.log(`Pareto dominance at equal petal count: ${dom} pairs ${domPairs.join(', ')}`);
console.log('Floors (lowest odds across combos, P(10+ gift drought in 30)):');
for (const [name, bp] of [['none', BP0], ['base floor 10', { ...BP0, floor: 10 }], ['base floor 20', { ...BP0, floor: 20 }], ['base floor 25', { ...BP0, floor: 25 }]] as [string, BP][]) {
  let lo = 1; for (const p of PNAMES) for (let m = 0; m < 8; m++) lo = Math.min(lo, ...odds(p, m, bp));
  console.log(`- ${name}: lowest ${pc(lo)}, P(run>=10 in 30) ${pc(drought(lo, 30, 4000, 7).pRun10)}, mean longest ${drought(lo, 30, 4000, 7).meanLongest.toFixed(1)} gifts`);
}
console.log('Garden-wide (a quarter of plots; random personalities): gift currency shares, longest days without a currency (d14-120)');
for (let i = 0; i < 3; i++) { const o = sims(i, 'quarter')[0]; const t = o.portions[0] + o.portions[1] + o.portions[2]; console.log(`- ${PROFILES[i].name}: ${o.gifts} gifts, portions 🪙${pc(o.portions[0] / t)} 🍯${pc(o.portions[1] / t)} 📖${pc(o.portions[2] / t)}; longest gap days ${o.droughtDays.map((x) => x.toFixed(1)).join(' / ')}`); }

console.log('\n## Q8 seed flow (a quarter of plots / 2 fastest): low = base 1/8, rack 1 · full = 1/4, rack 3');
console.log('| profile | policy | controls | free seeds/day | plantings/day | share of plantings | drops blocked (pouch full) | time pouches full | coins saved vs seed spend |'); console.log('|---|---|---|---|---|---|---|---|---|');
for (let i = 0; i < 3; i++) for (const pol of ['quarter', 'twoFast'] as Befriend[]) for (const [cn, ctl] of [['low', {}], ['full', SEED_FULL]] as [string, Partial<BP>][]) {
  const o = sims(i, pol, BP0, ctl)[0];
  console.log(`| ${PROFILES[i].name} | ${BEFRIEND[pol]} | ${cn} | ${f1(o.seeds.perDay)} | ${f0(o.seeds.plantPerDay)} | ${pc(o.seeds.used / 120 / o.seeds.plantPerDay)} | ${pc(o.seeds.blocked / Math.max(1, o.seeds.dropped))} | ${pc(o.seeds.fullShare)} | ${pc(o.seeds.coinsSaved / Math.max(1, o.seeds.seedSpend))} |`);
}

console.log('Seed spend falls under 5% of its peak (Heirloom makes seeds free):', bases.map((b, i) => { const pk = Math.max(...b.seedCoins.slice(0, 120)); const d = b.seedCoins.findIndex((x, j) => j > 7 && x < 0.05 * pk); return `${PROFILES[i].name} day ${d}`; }).join('; '));
console.log('Days for an unused line\'s pouch (5) to fill: drinking mother 4 gifts/day low ' + (5 / (4 * 1 / 8)).toFixed(0) + ' d, full ' + (5 / (4 * 0.25 * 3)).toFixed(1) + ' d; friend with 3 petals low ' + (5 / (4 * (1 / 8 + 0.15))).toFixed(1) + ' d, full ' + (5 / (4 * (0.25 + 0.15) * 3)).toFixed(1) + ' d');
console.log('\n## Sensitivity (regular, a quarter of plots): mothers d60 (drinking) · gift share d60 · income vs never · pouch full');
const sens: [string, BP][] = [['as drafted', BP0], ['upkeep 24', { ...BP0, upkeep: 24 }], ['upkeep 36', { ...BP0, upkeep: 36 }], ['gift every 4.8h', { ...BP0, giftEveryH: 4.8 }], ['gift every 7.2h', { ...BP0, giftEveryH: 7.2 }],
  ['ratio 0.48', { ...BP0, friendRatio: 0.48 }], ['ratio 0.72', { ...BP0, friendRatio: 0.72 }], ['timelines x0.8', { ...BP0, timeline: { fast: 5.6, medium: 16.8, slow: 48 } }], ['timelines x1.2', { ...BP0, timeline: { fast: 8.4, medium: 25.2, slow: 72 } }],
  ['guard 0.4', { ...BP0, guard: 0.4 }], ['guard 0.6', { ...BP0, guard: 0.6 }], ['seed base 1/10', { ...BP0, seedBase: 0.1 }], ['seed base 3/20', { ...BP0, seedBase: 0.15 }]];
console.log('| setting | mothers d60 (drinking) | gift share d60 | income vs never | pouch full |'); console.log('|---|---|---|---|---|');
for (const [n, bp] of sens) { const o = simulate(bases[1], PROFILES[1], 'quarter', bp, 1); console.log(`| ${n} | ${o.mothersAt[60][0]} (${o.mothersAt[60][1]}) | ${pc(o.giftShare[60])} | ${o.incomeVsNever.toFixed(2)} | ${pc(o.seeds.fullShare)} |`); }
console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
