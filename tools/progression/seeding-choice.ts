// Is going to seed ever the wrong choice? (KC, 2026-12-10; D29 slice 1, D76). Report: design/sim/2026-12-10-seeding-choice.md
// Question: what does each seeding (🌻 → 🪻 lavender, 🫛 → 🍀 clover) cost and pay back, does "seed at the first chance"
// dominate "seed only when a plot is spare" and "never", and is it a decision at all?
// Run: npx tsx tools/progression/seeding-choice.ts          (~2 min; SEEDS=12 by default, STAY=5 minutes a check-in)
//      STAY=2 / STAY=10 for the stay sensitivity, QUICK=1 for the as-built table only, TRACE=1 to print every action.
//
// Plays the BUILT game (src/game/ read-only: plots, harvest, hive, Boxes, research, well, plot builds, goToSeed/settle's
// seed heads) for 14 days. Only the player is scripted here. Variants patch RELATIVES' head times in memory (nothing on
// disk changes). Deterministic: check-in jitter and planting rng are seeded, and every policy sees the same check-ins.
// Assumptions (A1..) are listed in the report.

import { HOUR, PLANTS, PLANT_IDS, RELATIVES, RESEARCH, type PlantId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest } from '../../src/game/harvest';
import { researchStatus, startResearch, notesOpen } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity, hiveHasRoom, hiveMsFor } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot } from '../../src/game/plotUnlocks';
import { startBoxes, boxesStatus } from '../../src/game/boxes';
import { seedUnlocked } from '../../src/game/seeds';
import { goToSeed, seedOffer } from '../../src/game/seeding';
import { isStuck } from '../../src/game/stuck';
import { seededRng as mulberry } from '../../src/game/seededRng';

const MINUTE = 60_000;
const D = 24 * HOUR;
const DAYS = 14;
const NSEEDS = Number(process.env.SEEDS ?? 12), SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const STAY = Number(process.env.STAY ?? 5) * MINUTE; // A2
const FIRST_STAY = 20 * MINUTE; // A2: the very first session (tutorial, hive)
const CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind === 'veggie' || PLANTS[id].kind === 'flower');
const COIN_PER_HONEY = 12; // A6: the build's parity (GIFT_PER_WATER: 12 🪙 = 1 🍯)

export type Policy = 'first' | 'spare' | 'never';
/** A8: which learned flowers the player uses. sun: sunflowers only. lav: lavender for hive slots that run after you leave.
 *  mix: that, plus clover for slots that finish while you're still there (D33's roles). */
export type FlowerPol = 'sun' | 'lav' | 'mix';
interface Prof { name: string; times: number[] } // hours after 07:00 on each day
export const PROFS: Prof[] = [
  { name: 'casual', times: [1, 13] }, // 08:00, 20:00
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16] }, // 07:00, 12:20, 17:40, 23:00
  { name: 'active', times: Array.from({ length: 17 }, (_, i) => i) }, // hourly 07:00–23:00 (8 h asleep)
];

interface Seeding { plant: PlantId; t: number; tile: number; forgoneCoins: number; forgoneHoney: number; freedAt: number; replantedAt: number | null }
interface Run {
  firstHoney: number | null;
  learned: Partial<Record<PlantId, number>>;
  seedings: Seeding[];
  snaps: { t: number; honey: number; notes: number; coins: number; levels: number; plots: number; boxes: number; well: number }[];
  uses: Record<'sunflower' | 'lavender' | 'clover', number>; // flowers given to the bees
  extraPeas: { coins: number; water: number }; // peas or sunflowers planted only to seed them (first)
  /** The garden can never plant again at the end (A9). */
  stuck?: boolean;
}

function checkins(p: Prof, R: () => number): number[] {
  const out: number[] = [];
  for (let d = 0; d < DAYS; d++) for (const h of p.times) out.push(Math.max(0, (d * 24 + h) * HOUR + (d || h ? (R() * 2 - 1) * 20 * MINUTE : 0)));
  return out.sort((a, b) => a - b);
}

export function play(prof: Prof, pol: Policy, fp: FlowerPol, seed: number, extraHoneyCost = 0, guard: 'built' | 'fixed' = 'fixed'): Run {
  const R = mulberry(seed * 7919 + prof.times.length * 31);
  const times = checkins(prof, R);
  const PR = mulberry(seed * 104729); // planting rng (colours), same for every policy
  let s: GameState = newGame(0);
  let sold = 0, honeySpent = 0, notesSpent = 0;
  const run: Run = { firstHoney: null, learned: {}, seedings: [], snaps: [], uses: { sunflower: 0, lavender: 0, clover: 0 }, extraPeas: { coins: 0, water: 0 } };
  // A9: the build's isStuck counts a seed head as a crop, but a head pays nothing. 'fixed' (default) doesn't count heads,
  // as a fix would; 'built' plays the build's guard as it is.
  const noHeads = (st: GameState): GameState => ({ ...st, plots: st.plots.map((p) => (p?.seeding ? null : p)) });
  const stuck = (st: GameState, now: number) => isStuck(guard === 'built' ? st : noHeads(st), now);
  const available = (st: GameState, now: number) => researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
  const queuedHoney = (st: GameState) => st.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  // A4: honey wanted = enough for the two cheapest open levels (the earlier bots' rule)
  const honeyNeed = (st: GameState, now: number) => {
    const c = available(st, now).map((r) => r.cost).sort((a, b) => a - b);
    return (c[0] ?? 0) + (c[1] ?? 0) - st.honey - queuedHoney(st);
  };
  const notesNeed = (st: GameState, now: number) => {
    const n = available(st, now).filter((r) => r.notes > 0).sort((a, b) => a.notes - b.notes)[0];
    return n ? n.notes - st.notes : 0;
  };
  const nextBuildCost = (st: GameState, now: number) => {
    const pb = plotBuildStatus(st, now), ws = wellStatus(st, now);
    return Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
  };
  const flowersInGround = (st: GameState) => st.plots.filter((p) => p && !p.seeding && PLANTS[p.plant].honey !== undefined).length;
  const drainMs = (st: GameState, now: number) => st.hive.queue.reduce((n, q) => n + hiveMsFor(st, q), 0) - (st.hive.queue.length ? now - st.hive.since : 0);

  const seedIt = (i: number, now: number): boolean => {
    const p = s.plots[i]!;
    const r = goToSeed(s, i, now);
    if (!r.ok || stuck(r.state, now)) return false;
    const st = { ...r.state, honey: r.state.honey - extraHoneyCost };
    if (st.honey < 0) return false;
    // what the harvest would have been (A5): a flower to the bees if they had room and honey was wanted, else sold
    const toBees = PLANTS[p.plant].honey !== undefined && s.hive.built && hiveHasRoom(s) && honeyNeed(s, now) > 0;
    run.seedings.push({ plant: p.plant, t: now, tile: i, forgoneCoins: toBees ? 0 : PLANTS[p.plant].sellPrice, forgoneHoney: toBees ? PLANTS[p.plant].honey! : 0, freedAt: now + RELATIVES[p.plant]!.headMs, replantedAt: null });
    s = st;
    honeySpent += extraHoneyCost;
    return true;
  };

  const step = (now: number, leaveAt: number, nextAt: number): boolean => {
    s = settle(s, now);
    if (run.firstHoney === null && s.hive.madeHoney) run.firstHoney = now;
    for (const id of s.relatives) if (run.learned[id] === undefined) run.learned[id] = now;
    // 1. going to seed
    if (pol !== 'never') for (let i = 0; i < s.plots.length; i++) {
      if (!seedOffer(s, i, now)) continue;
      const plant = s.plots[i]!.plant;
      const spare = PLANTS[plant].honey !== undefined
        ? !(s.hive.built && hiveHasRoom(s) && honeyNeed(s, now) > 0) // A3: the bees can't take it now
        : waterAt(s, now).amount < PLANTS[plant].waterCost; // A3: the well can't refill this plot now
      if ((pol === 'first' || spare) && seedIt(i, now)) return true;
    }
    // 2. harvest
    for (let i = 0; i < s.plots.length; i++) {
      const p = s.plots[i];
      if (!p || tileStatus(s, i, now).kind !== 'ready') continue;
      const def = PLANTS[p.plant];
      const tries: ('bees' | 'notes' | 'sell')[] = [];
      if (def.honey !== undefined && s.hive.built && honeyNeed(s, now) > 0) tries.push('bees');
      if (def.honey === undefined && notesOpen(s) && notesNeed(s, now) > 0 && s.coins >= Math.min(100, nextBuildCost(s, now))) tries.push('notes');
      tries.push('sell');
      for (const use of tries) {
        const r = harvest(s, i, now, use);
        if (!r.ok || (use !== 'sell' && stuck(r.state, now))) continue;
        s = r.state;
        if (use === 'sell') sold += def.sellPrice;
        if (use === 'bees' && p.plant in run.uses) run.uses[p.plant as keyof Run['uses']]++;
        return true;
      }
    }
    // 3. research: the cheapest open level you can start
    if (!s.research.current) {
      const g = available(s, now).filter((r) => r.cost <= s.honey && r.notes <= s.notes).sort((a, b) => a.cost + a.notes - (b.cost + b.notes))[0];
      if (g) { const r = startResearch(s, g.id, now); if (r.ok) { s = r.state; honeySpent += g.cost; notesSpent += g.notes; return true; } }
    }
    // 4. the hive
    if (s.hive.unlocked && !s.hive.built && s.hive.buildStartedAt === null) {
      const r = buildHive(s, now);
      if (r.ok && !stuck(r.state, now)) { s = r.state; return true; }
    }
    // 5. plant
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now).amount;
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      const horizon = Math.max(10_000, nextAt - now);
      let pick: PlantId | undefined;
      const has = (id: PlantId) => s.plots.some((p) => p?.plant === id);
      if (s.harvested.pumpkin < 1 && ok('pumpkin') && !has('pumpkin')) pick = 'pumpkin'; // tutorial
      if (!pick && !s.hive.unlocked && ok('sunflower') && !has('sunflower')) pick = 'sunflower'; // the hive opens on a bloom
      // A3: "first" plants a parent to seed as soon as its child can be learned
      for (const [parent, child] of [['peas', 'clover'], ['sunflower', 'lavender']] as [PlantId, PlantId][]) {
        if (!pick && pol === 'first' && s.hive.madeHoney && !s.relatives.includes(child) && !has(parent) && ok(parent)) {
          pick = parent; run.extraPeas.coins += PLANTS[parent].seedPrice; run.extraPeas.water += PLANTS[parent].waterCost;
        }
      }
      const wantFlowers = s.hive.built && honeyNeed(s, now) > 0 ? hiveCapacity(s) - s.hive.queue.length - flowersInGround(s) : 0;
      if (!pick && wantFlowers > 0) {
        // A8, D33's roles: a flower whose hive turn ends before you leave is a "here" slot (clover, if used and learned);
        // one whose turn runs after you leave is an "away" slot (lavender, if used and learned). Otherwise sunflower.
        const turnEnds = (id: PlantId) => now + Math.max(PLANTS[id].growMs, Math.max(0, drainMs(s, now))) + hiveMsFor(s, id);
        const order: PlantId[] = fp === 'sun' ? ['sunflower']
          : fp === 'mix' && ok('clover') && turnEnds('clover') <= leaveAt ? ['clover', 'sunflower']
          : turnEnds('sunflower') <= leaveAt ? ['sunflower'] : ['lavender', 'sunflower'];
        pick = order.find(ok);
      }
      if (!pick) {
        const fits = CROPS.filter((id) => ok(id) && !PLANTS[id].honey && PLANTS[id].growMs <= horizon);
        const per = w / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      if (pick) {
        const r = buyAndPlant(s, free[0], pick, now, PR);
        if (r.ok) {
          s = r.state;
          const sd = run.seedings.find((x) => x.tile === free[0] && x.replantedAt === null && x.freedAt <= now);
          if (sd) sd.replantedAt = now;
          return true;
        }
      }
    }
    // 6. builds: a plot, Boxes, then the well (A7)
    for (const b of [unlockPlot, startBoxes, upgradeWell]) {
      const r = b(s, now);
      if (r.ok && !stuck(r.state, now)) { s = r.state; return true; }
    }
    return false;
  };

  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((_, i) => { const st = tileStatus(s, i, now); if (st.kind === 'growing' || st.kind === 'seeding') ts.push(now + Math.max(1, st.remainingMs)); });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const bx = boxesStatus(s, now); if (bx.kind === 'building') ts.push(now + bx.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    return ts.length ? Math.min(...ts) : Infinity;
  };

  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], run.snaps.length ? run.snaps[run.snaps.length - 1].t : 0);
    const leaveAt = now + (k === 0 ? FIRST_STAY : STAY);
    const nextAt = times[k + 1] ?? now + 12 * HOUR;
    while (now <= leaveAt) {
      if (step(now, leaveAt, nextAt)) {
        if (process.env.TRACE) console.log(`${(now / HOUR).toFixed(3)} h · 🪙 ${s.coins} · 💧 ${waterAt(s, now).amount} · ${s.plots.map((p, i) => (p ? `${i}:${p.plant}${p.seeding ? '(seed)' : ''}` : '')).filter(Boolean).join(' ')} · build ${!!s.plotBuild}/${s.well.upgradeStartedAt !== null}/${s.hive.boxesStartedAt !== null} · ${s.research.current?.id ?? ''}`);
        now += 2_000; continue;
      } // A2: 2 s a tap
      const t = Math.max(now + 1_000, nextEvent(now));
      if (t > leaveAt) break;
      now = t;
    }
    const st = settle(s, now);
    run.snaps.push({ t: now, honey: st.honey + honeySpent, notes: st.notes + notesSpent, coins: sold, levels: st.research.done.length + (st.research.current ? 1 : 0), plots: st.owned.filter(Boolean).length, boxes: st.hive.boxes, well: st.well.level });
  }
  // a seeding plot that was never replanted: count to the end
  for (const sd of run.seedings) if (sd.replantedAt === null) sd.replantedAt = DAYS * D;
  run.stuck = isStuck(settle(s, DAYS * D), DAYS * D);
  return run;
}

// ---------------------------------------------------------------- measures
const at = (r: Run, t: number) => [...r.snaps].reverse().find((x) => x.t <= t) ?? r.snaps[0];
/** Median counting Infinity (never) as a value. */
const medInf = (xs: number[]) => xs.slice().sort((x, y) => x - y)[(xs.length - 1) >> 1];
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[(a.length - 1) >> 1] : NaN; };
const fmtT = (ms: number) => (Number.isFinite(ms) ? `d${Math.floor(ms / D)} ${String(Math.floor((ms % D) / HOUR + 7) % 24).padStart(2, '0')}:${String(Math.floor((ms % HOUR) / MINUTE)).padStart(2, '0')}` : '—');
const fmtDur = (ms: number) => (!Number.isFinite(ms) ? '—' : ms < HOUR ? `${Math.round(ms / MINUTE)} m` : `${(ms / HOUR).toFixed(1)} h`);
const value = (x: { honey: number; notes: number; coins: number }, rate = COIN_PER_HONEY) => (x.honey + x.notes) * rate + x.coins;

const LINES: [Policy, FlowerPol][] = [['never', 'sun'], ['first', 'sun'], ['first', 'lav'], ['first', 'mix'], ['spare', 'sun'], ['spare', 'lav'], ['spare', 'mix']];
function compare(label: string, lines = LINES, extraHoneyCost = 0) {
  console.log(`\n## ${label}`);
  console.log('| profile | seeding · flowers used | 🪻 learned | 🍀 learned | plot out of use 🌻 / 🫛 | given up 🍯 / 🪙 (incl. seeds planted to seed) | 🍯 made d3 / d7 / d14 | 🪙 earned d3 / d7 / d14 | levels d7 / d14 | 🪻 / 🍀 / 🌻 to bees by d14 | vs never d14: 🍯 · 📖 · 🪙 · all as 🪙 (🍯📖 @12 / @5) | stays ahead of never from | stuck runs |');
  console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const p of PROFS) {
    const never = SEEDS.map((sd) => play(p, 'never', 'sun', sd, extraHoneyCost));
    for (const [pol, fp] of lines) {
      const runs = pol === 'never' ? never : SEEDS.map((sd) => play(p, pol, fp, sd, extraHoneyCost));
      // median over all runs (a run that never learns it counts as never), with how many runs learned it
      const learned = (id: PlantId) => {
        const ts = runs.map((r) => r.learned[id] ?? Infinity).sort((x, y) => x - y);
        return `${fmtT(ts[(ts.length - 1) >> 1])} (${ts.filter(Number.isFinite).length}/${ts.length})`;
      };
      const gap = (id: PlantId) => med(runs.flatMap((r) => r.seedings.filter((x) => x.plant === id).map((x) => x.replantedAt! - x.t)));
      const gaveH = med(runs.map((r) => r.seedings.reduce((n, x) => n + x.forgoneHoney, 0)));
      const gaveC = med(runs.map((r) => r.seedings.reduce((n, x) => n + x.forgoneCoins, 0) + r.extraPeas.coins));
      const m = (d: number, f: (x: Run['snaps'][number]) => number) => med(runs.map((r) => f(at(r, d * D))));
      const dd = (f: (x: Run['snaps'][number]) => number) => med(runs.map((r, i) => f(at(r, DAYS * D)) - f(at(never[i], DAYS * D))));
      const sg = (x: number) => (x >= 0 ? '+' : '') + x.toFixed(0);
      // payback: the first check-in from which this run's 🪙-eq stays at or above never's (same seed, same check-ins)
      const ahead = medInf(runs.map((r, i) => {
        let from = Infinity;
        for (let k = r.snaps.length - 1; k >= 0; k--) { if (value(r.snaps[k]) >= value(never[i].snaps[k])) from = r.snaps[k].t; else break; }
        return from;
      }));
      const uses = (id: keyof Run['uses']) => med(runs.map((r) => r.uses[id]));
      const vs = pol === 'never' ? '—' : `${sg(dd((x) => x.honey))} · ${sg(dd((x) => x.notes))} · ${sg(dd((x) => x.coins))} · ${sg(dd((x) => value(x)))} / ${sg(dd((x) => value(x, 5)))}`;
      console.log(`| ${p.name} | ${pol} · ${fp} | ${learned('lavender')} | ${learned('clover')} | ${fmtDur(gap('sunflower'))} / ${fmtDur(gap('peas'))} | ${gaveH} / ${gaveC} | ${[3, 7, 14].map((d) => m(d, (x) => x.honey).toFixed(0)).join(' / ')} | ${[3, 7, 14].map((d) => m(d, (x) => x.coins).toFixed(0)).join(' / ')} | ${m(7, (x) => x.levels)} / ${m(14, (x) => x.levels)} | ${uses('lavender')} / ${uses('clover')} / ${uses('sunflower')} | ${vs} | ${pol === 'never' ? '—' : fmtT(ahead)} | ${runs.filter((r) => r.stuck).length}/${runs.length} |`);
    }
    console.log(`| ${p.name} | (first honey: seeding opens) | ${fmtT(med(never.map((r) => r.firstHoney ?? Infinity)))} | | | | | | | | | | |`);
  }
}

if (process.argv[1]?.endsWith('seeding-choice.ts')) main();
function main() {
  const t0 = Date.now();
  const HEADS0 = { sunflower: RELATIVES.sunflower!.headMs, peas: RELATIVES.peas!.headMs };
  console.log(`# Seeding choice, built game, ${DAYS} days, ${NSEEDS} seeds (medians), stay ${STAY / MINUTE} min a check-in`);
  compare('As built (🌻 head 4 m, 🫛 head 2 m, no cost)');
  console.log('\n## The build\'s own stuck guard (A9): runs that end unable to plant again, as built');
  console.log('| profile | first · sun | first · lav | spare · sun | never |\n|---|---|---|---|---|');
  for (const p of PROFS) {
    const n = (pol: Policy, fp: FlowerPol) => `${SEEDS.filter((sd) => play(p, pol, fp, sd, 0, 'built').stuck).length}/${NSEEDS}`;
    console.log(`| ${p.name} | ${n('first', 'sun')} | ${n('first', 'lav')} | ${n('spare', 'sun')} | ${n('never', 'sun')} |`);
  }
  if (!process.env.QUICK) {
    const SHORT: [Policy, FlowerPol][] = [['never', 'sun'], ['first', 'sun'], ['first', 'lav'], ['spare', 'lav']];
    for (const h of [1, 4, 12]) {
      RELATIVES.sunflower!.headMs = h * HOUR; RELATIVES.peas!.headMs = h * HOUR;
      compare(`Variant: both heads ${h} h (no cost)`, SHORT);
    }
    RELATIVES.sunflower!.headMs = HEADS0.sunflower; RELATIVES.peas!.headMs = HEADS0.peas;
    for (const c of [10, 40]) compare(`Variant: heads as built, ${c} 🍯 to go to seed`, SHORT, c);
  }
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
