// B+ round 16 (currency timing): when do 🍯 and 📖 become useful and earnable, and can a player skip flowers by
// living on friends' honey? Built game, real rules in src/game/ (R15 is built: gifts = 0.8 h of well flow, L1 rates, U1).
// Question (designer, Round 16; KC L3 feedback #26 and #32): which unlock order / numbers make 📖 open only when it has a
// use, keep "no more than 2 new things per check-in", and make the no-flower path clearly slower?
// Reproduce: npm install, then npx tsx tools/progression/bplus-currency.ts (~4 min; report: design/sim/2026-12-09-bplus-currency-timing.md)
// Source: design/proposals/2026-12-09-plant-friends-bplus.md, Round 16 "Sim variants" (T0, TA1–TA5, TA2-H*).
// Unlock triggers that differ from the build (📖 and 💛 Let it stay) are gated by the bot; every variant's triggers come
// at or after the hive, which the build already requires. Number variants patch src/game/content.ts objects in memory for
// one run and restore them (nothing on disk changes). Deterministic (seeded). Assumptions C1.. are listed in the report.
// Since D29 slice 1 (v24) the old Bees 1–3 are mapped to 🐝 Busy wings 1–3 (the first three Bees levels; the bot also
// studies Rich comb, whose L1 costs the same 10 🍯 as Busy wings 1), and Roomy hive (Bees 2) is 📦 Boxes, a builder
// knob this bot never builds, so the hive holds `HIVE.capacity` throughout. Lavender and clover now come from going to
// seed, which the bot doesn't do. Results differ from the Round 16 report for these reasons, not a regression.

import { HIVE, HOUR, PERSONALITIES, PERSONALITY_IDS, PETALS, PLANTS, PLANT_IDS, RESEARCH, GIFT_PER_WATER, FRIENDS, type Currency, type PlantId, type ResearchId } from '../../src/game/content';
import { newGame, type GameState } from '../../src/game/state';
import { settle } from '../../src/game/settle';
import { tileStatus, buyAndPlant } from '../../src/game/plots';
import { harvest } from '../../src/game/harvest';
import { researchStatus, startResearch } from '../../src/game/research';
import { buildHive, hiveStatus, hiveCapacity } from '../../src/game/hive';
import { upgradeWell, waterAt, wellStatus } from '../../src/game/well';
import { plotBuildStatus, freePlots, unlockPlot } from '../../src/game/plotUnlocks';
import { seedUnlocked } from '../../src/game/seeds';
import { letItStay, collectGift } from '../../src/game/friends';
import { giftStatus } from '../../src/game/gifts';
import { fillPetal, fillPetalBlock } from '../../src/game/petals';
import { isStuck } from '../../src/game/stuck';

// ---------------------------------------------------------------- variants (Round 16 table)
type NotesAt = 'hive' | 'n1' | 'n2';
type FriendsAt = 'hive' | 'n1' | 'busyWings1';
interface V { id: string; notes: NotesAt; friends: FriendsAt; c2?: boolean; patch?: () => () => void }
const done1 = (s: GameState, ids: ResearchId[]) => ids.some((id) => s.research.done.includes(id));
const N1: ResearchId[] = ['soil1', 'water1'], N2: ResearchId[] = ['soil2', 'water2'];
const notesOpen = (v: V, s: GameState) => s.hive.built && (v.notes === 'hive' || done1(s, v.notes === 'n1' ? N1 : N2));
const friendsOpen = (v: V, s: GameState) => s.hive.built && (v.friends === 'hive' || done1(s, v.friends === 'n1' ? N1 : ['busyWings1']));

/** Set object fields for one run; returns the undo. */
function set<T extends object>(o: T, k: keyof T, val: unknown): () => void { const old = o[k]; (o as Record<keyof T, unknown>)[k] = val; return () => { (o as Record<keyof T, unknown>)[k] = old; }; }
const all = (...fs: (() => () => void)[]) => () => { const undo = fs.map((f) => f()); return () => undo.reverse().forEach((u) => u()); };
const sunflower = (h: number) => () => set(PLANTS.sunflower, 'honey', h);
/** H1b: the hive holds 7 (Round 16 also set Roomy to 14; Roomy is now 📦 Boxes, which this bot doesn't build). */
const hive7 = () => set(HIVE, 'capacity', 7);
const petal10 = () => set(PETALS.water, 'weight', 10);
const honeyHalf = () => set(GIFT_PER_WATER, 'honey', 0.5);
const noHoneyGifts = () => { const u = [...PERSONALITY_IDS.map((p) => set(PERSONALITIES[p].odds, 'honey', 0)), set(PETALS.water, 'tilts', 'notes')]; return () => u.reverse().forEach((f) => f()); };
const notesCost = (ids: ResearchId[], n: number) => () => { const u = ids.map((id) => set(RESEARCH[id], 'notes', n)); return () => u.reverse().forEach((f) => f()); };
const giftHours = (h: number) => () => set(FRIENDS, 'giftWellHours', h);

export const VARIANTS: V[] = [
  { id: 'T0', notes: 'hive', friends: 'hive' },
  { id: 'TA1', notes: 'n1', friends: 'hive' },
  { id: 'TA2', notes: 'n1', friends: 'n1' },
  { id: 'TA3', notes: 'n2', friends: 'n1', patch: notesCost(N2, 0) },
  { id: 'TA4', notes: 'n1', friends: 'busyWings1', c2: true },
  { id: 'TA5', notes: 'hive', friends: 'hive', patch: notesCost(N1, 5) },
  { id: 'TA2-H1a', notes: 'n1', friends: 'n1', patch: sunflower(2) },
  { id: 'TA2-H1b', notes: 'n1', friends: 'n1', patch: hive7 },
  { id: 'TA2-H2a', notes: 'n1', friends: 'n1', patch: petal10 },
  { id: 'TA2-H2b', notes: 'n1', friends: 'n1', patch: honeyHalf },
  { id: 'TA2-H1a+H2a', notes: 'n1', friends: 'n1', patch: all(sunflower(2), petal10) },
  { id: 'TA2-H3', notes: 'n1', friends: 'n1', patch: noHoneyGifts },
];
/** The proposal's fallback order if line 3 fails ("H1 larger (sunflower 3), then H2b"): run as extras (marked *). */
const levelOneTime = (ms: number) => () => { const u = N1.map((id) => set(RESEARCH[id], 'durationMs', ms)); return () => u.reverse().forEach((f) => f()); };
export const EXTRAS: V[] = [
  { id: 'TA2-L1 1h*', notes: 'n1', friends: 'n1', patch: levelOneTime(HOUR) }, // sim's extra: Soil 1 / Water 1 take 1 h (not 5 min), so N1 lands a check-in after the hive
  { id: 'TA2-H1a3*', notes: 'n1', friends: 'n1', patch: sunflower(3) },
  { id: 'TA2-H1a+H2b*', notes: 'n1', friends: 'n1', patch: all(sunflower(2), honeyHalf) },
  { id: 'TA2-H1a3+H2b*', notes: 'n1', friends: 'n1', patch: all(sunflower(3), honeyHalf) },
];
export const SENS: V[] = [ // ±20% on the gift size (FRIENDS.giftWellHours 0.8) for the recommended set
  { id: 'TA2-H1a g×0.8', notes: 'n1', friends: 'n1', patch: all(sunflower(2), giftHours(0.64)) },
  { id: 'TA2-H1a g×1.2', notes: 'n1', friends: 'n1', patch: all(sunflower(2), giftHours(0.96)) },
];

// ---------------------------------------------------------------- profiles (R15 G3) and bots
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
interface Prof { name: string; times: number[] } // check-in hours of the day (t = 0 is 07:00 on day 0); nights ~8 h+ away
export const PROFS: Prof[] = [
  { name: 'casual', times: [1, 13] },
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16] },
  { name: 'active', times: Array.from({ length: 17 }, (_, i) => i) },
];
function checkins(p: Prof, days: number, R: () => number): number[] {
  const out: number[] = [];
  for (let d = 0; d < days; d++) for (const h of p.times) out.push(Math.max(0, (d * 24 + h) * HOUR + (d || h ? (R() * 2 - 1) * 20 * 60_000 : 0)));
  return out.sort((a, b) => a - b);
}
/** flower: R15's bot (one pumpkin friend, flowers to the bees as needed). noflower: after friends open, never a flower to the
 *  bees again; befriends every ready radish/pumpkin up to half its plots. never: the flower bot without friends (baseline). */
export type Bot = 'flower' | 'noflower' | 'never';
export type ResPol = 'cheapest' | 'soilFirst';
const PACE = { friendStages: 1, gifts: 1, pairing: 1, motherUpkeep: 1 }; // design pace (not paced)
const THINK = 2_000, IDLE = 60_000, CAP = 30 * 60_000, D = 24 * HOUR;
const CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'fruit' && PLANTS[id].kind !== 'herb');
const DAYS = 14;

export interface Run {
  sessions: [number, number][];
  t: Partial<Record<'pumpkin' | 'hive' | 'honey1' | 'learn1' | 'notesOpen' | 'notes1' | 'notesSpent' | 'friendsOpen' | 'friend1' | 'gift1', number>>;
  starts: { id: ResearchId; t: number }[];
  gifts: { t: number; cur: Currency; amt: number; locked: boolean }[];
  hiveHoney: { t: number; n: number }[]; // cumulative honey made by the hive
  loop: { t: number; we: number; plots: number }[]; // cumulative loop income (💧-eq) at each check-in end
  idleH: number; idlePeak: number; idleCoins: number; stuck: number; friendsMax: number;
}

/** quick: R15's bot exactly (leaves after 60 s with nothing due). patient: waits up to 5 min while its bees work (C7). */
export type Pat = 'quick' | 'patient';
export function play(v: V, prof: Prof, bot: Bot, seed: number, rpol: ResPol = 'cheapest', pat: Pat = 'quick'): Run {
  const undo = v.patch?.() ?? (() => {});
  try { return playInner(v, prof, bot, seed, rpol, pat); } finally { undo(); }
}

function playInner(v: V, prof: Prof, bot: Bot, seed: number, rpol: ResPol, pat: Pat): Run {
  const R = rng(seed * 7919 + prof.times.length * 31 + bot.length);
  let s: GameState = newGame(0);
  const run: Run = { sessions: [], t: {}, starts: [], gifts: [], hiveHoney: [], loop: [], idleH: 0, idlePeak: 0, idleCoins: 0, stuck: 0, friendsMax: 0 };
  let prevHoney = 0, hiveMade = 0, sold = 0, notesMade = 0, triedNotes = false, lastIdleT = 0;
  const times = checkins(prof, DAYS, R);
  const mark = (k: keyof Run['t'], t: number) => { if (run.t[k] === undefined) run.t[k] = t; };
  const friendTiles = () => s.plots.flatMap((p, i) => (p?.friend ? [i] : []));
  const avail = (st: GameState, now: number) => researchStatus(st, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id]);
  const notesUsable = (st: GameState, now: number) => avail(st, now).some((r) => r.notes > 0);
  const fOpen = () => bot !== 'never' && friendsOpen(v, s);
  const beesOk = () => !(bot === 'noflower' && friendsOpen(v, s)); // C5: the no-flower bot stops feeding bees once friends open
  const trigger: ResearchId[] = v.friends === 'busyWings1' ? ['busyWings1'] : v.friends === 'n1' ? N1 : [];
  const goal = (now: number) => {
    let open = avail(s, now);
    if (!open.length) return null;
    // C6: the no-flower bot heads for the friends trigger first; soilFirst breaks cost ties toward Soil/Water (sensitivity)
    if (bot === 'noflower' && !friendsOpen(v, s)) { const t = open.filter((r) => trigger.includes(r.id)); if (t.length) open = t; }
    const tie = (r: (typeof open)[number]) => (rpol === 'soilFirst' && (r.chapter === 'soil' || r.chapter === 'water') ? -0.5 : 0);
    return open.sort((a, b) => a.cost + a.notes + tie(a) - (b.cost + b.notes + tie(b)))[0];
  };
  const queued = () => s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const settleTo = (now: number) => {
    s = settle(s, now);
    if (s.honey > prevHoney) { hiveMade += s.honey - prevHoney; mark('honey1', now); run.hiveHoney.push({ t: now, n: hiveMade }); }
    prevHoney = s.honey;
    // idle 📖: held while no visible (available) level costs 📖
    const idle = s.notes > 0 && run.t.notesSpent === undefined && !notesUsable(s, now); // before 📖's first use
    if (idle) { run.idleH += (now - lastIdleT) / HOUR; run.idlePeak = Math.max(run.idlePeak, s.notes); }
    lastIdleT = now;
  };
  const after = (st: GameState) => { s = st; prevHoney = s.honey; };
  // C7: a player feeding the bees (flowers growing or in the hive) waits up to 5 minutes for them; otherwise leaves after 60 s idle
  const patience = () => (pat === 'patient' && s.hive.built && beesOk() && (s.hive.queue.length > 0 || s.plots.some((p) => p && !p.friend && PLANTS[p.plant].honey !== undefined)) ? 5 * 60_000 : IDLE);

  const step = (now: number, nextAt: number): boolean => {
    settleTo(now);
    if (s.harvested.pumpkin > 0) mark('pumpkin', now);
    const horizon = Math.max(10_000, nextAt - now);
    // 1. ripe gifts (C2 in TA4: 📖 weight 0 until notes open)
    for (const i of friendTiles()) {
      const f = s.plots[i]!.friend!;
      const c2 = v.c2 && !notesOpen(v, s) ? PERSONALITY_IDS.map((p) => set(PERSONALITIES[p].odds, 'notes', 0)) : [];
      try {
        const st = giftStatus(s, f, now);
        if (st.kind !== 'ripe') continue;
        const r = collectGift(s, i, now, PACE, R);
        if (!r.ok) continue;
        const locked = st.currency === 'notes' && !notesOpen(v, s);
        run.gifts.push({ t: now, cur: st.currency, amt: st.amount, locked });
        mark('gift1', now);
        if (st.currency === 'notes') mark('notes1', now);
        after(r.state);
        return true;
      } finally { c2.reverse().forEach((u) => u()); }
    }
    // 2. fill each friend's 💧 petal (C3)
    for (const i of friendTiles()) {
      if (fillPetalBlock(s, i, 'water', now)) continue;
      const r = fillPetal(s, i, 'water', now); if (r.ok) { after(r.state); return true; }
    }
    // 3. befriend
    if (fOpen()) {
      const nf = friendTiles().length, owned = s.owned.filter(Boolean).length;
      const want = bot === 'flower' ? nf < 1 && !run.t.friend1 : nf < Math.floor(owned / 2);
      const kinds: PlantId[] = bot === 'flower' ? ['pumpkin'] : ['radish', 'pumpkin'];
      if (want) {
        const t = s.plots.findIndex((p, i) => p && !p.friend && kinds.includes(p.plant) && tileStatus(s, i, now).kind === 'ready');
        if (t >= 0) {
          const r = letItStay(s, t, now, PACE, R);
          if (r.ok) { after(r.state); mark('friend1', now); run.friendsMax = Math.max(run.friendsMax, friendTiles().length); return true; }
        }
      }
    }
    // 4. harvest (R15 G7: honey toward the next two levels; notes toward the next level that needs notes)
    const g = goal(now);
    const nOpen = notesOpen(v, s);
    const gn = avail(s, now).filter((r) => r.notes > 0).sort((a, b) => a.notes - b.notes)[0];
    const costs = avail(s, now).map((r) => r.cost).sort((a, b) => a - b);
    const honeyNeed = g ? g.cost + (costs[1] ?? 0) - s.honey - queued() : 0, notesNeed = gn ? gn.notes - s.notes : 0;
    const pb = plotBuildStatus(s, now), ws = wellStatus(s, now);
    const nextBuild = Math.min(pb.kind === 'idle' && pb.next ? pb.next.cost : Infinity, ws.kind === 'idle' && ws.next ? ws.next.cost : Infinity);
    const reserve = nextBuild <= 300 ? nextBuild : 100; // R15 G5
    for (let i = 0; i < s.plots.length; i++) {
      const p = s.plots[i];
      if (!p || p.friend || tileStatus(s, i, now).kind !== 'ready') continue;
      const def = PLANTS[p.plant];
      const tries: ('bees' | 'notes' | 'sell')[] = [];
      if (def.honey !== undefined && honeyNeed > 0 && s.hive.built && beesOk()) tries.push('bees');
      const curious = nOpen && !triedNotes && def.honey === undefined; // C4: tries the new "to 📖" choice once
      if (nOpen && ((notesNeed > 0 && s.coins >= reserve) || curious)) tries.push('notes');
      tries.push('sell');
      for (const use of tries) {
        const r = harvest(s, i, now, use);
        if (!r.ok) continue;
        if (use === 'notes') {
          triedNotes = true; mark('notes1', now); notesMade += r.state.notes - s.notes;
          if (!notesUsable(s, now) && run.t.notesSpent === undefined) run.idleCoins += def.sellPrice;
        }
        if (use === 'sell') sold += def.sellPrice;
        after(r.state);
        return true;
      }
    }
    // 5. research
    if (g && !s.research.current) {
      const r = startResearch(s, g.id, now);
      if (r.ok) { if (g.notes > 0) mark('notesSpent', now); after(r.state); run.starts.push({ id: g.id, t: now }); return true; }
    }
    // 6. the hive
    if (s.hive.buildStartedAt === null && !s.hive.built) { const r = buildHive(s, now); if (r.ok) { after(r.state); mark('hive', now + HIVE.buildMs); return true; } }
    // 7. plant (R15: ready by the next check-in; flowers while honey is short and the hive has room)
    const free = freePlots(s);
    if (free.length) {
      const w = waterAt(s, now);
      const ok = (id: PlantId) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w.amount && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice);
      const fits = CROPS.filter((id) => ok(id) && PLANTS[id].growMs <= horizon);
      const growingFlowers = s.plots.filter((p) => p && !p.friend && PLANTS[p.plant].honey !== undefined).length;
      const hiveRoom = s.hive.built ? hiveCapacity(s) - s.hive.queue.length - growingFlowers : 0;
      let pick: PlantId | undefined;
      const nf = friendTiles().length, owned = s.owned.filter(Boolean).length;
      const wantFriend = fOpen() && (bot === 'flower' ? !run.t.friend1 : nf < Math.floor(owned / 2));
      const kind: PlantId | undefined = wantFriend ? (bot === 'flower' ? 'pumpkin' : 'radish') : s.harvested.pumpkin < 1 ? 'pumpkin' : undefined;
      if (kind && ok(kind) && !s.plots.some((p) => p && p.plant === kind && !p.friend)) pick = kind;
      if (!pick && honeyNeed > 0 && hiveRoom > 0 && beesOk()) pick = fits.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
      // C7 (patient): honey still short and the hive is only momentarily full (next honey within a minute): wait for it
      // instead of filling every plot with long crops and leaving (R15's bot did; results then swung on session timing).
      if (pat === 'patient' && !pick && honeyNeed > 0 && hiveRoom <= 0 && beesOk() && s.hive.built) { const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null && hs.nextHoneyInMs <= patience() && hs.queue.length) return false; }
      if (!pick) {
        const per = w.amount / free.length, profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
        const roomy = fits.filter((id) => PLANTS[id].waterCost <= per && !PLANTS[id].honey);
        pick = roomy.length ? roomy.sort((a, b) => profit(b) - profit(a))[0] : fits.filter((id) => !PLANTS[id].honey).sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
      }
      if (pick) { const r = buyAndPlant(s, free[0], pick, now, R); if (r.ok) { after(r.state); return true; } }
    }
    // 8. builds: a plot, then the well
    const up = unlockPlot(s, now); if (up.ok) { after(up.state); return true; }
    const wu = upgradeWell(s, now); if (wu.ok) { after(wu.state); return true; }
    return false;
  };
  const nextEvent = (now: number): number => {
    const ts: number[] = [];
    s.plots.forEach((p, i) => {
      if (p && !p.friend) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); }
      if (p?.friend) ts.push(p.friend.gift.startedAt + p.friend.gift.ms);
    });
    const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
    const hs = hiveStatus(s, now); if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs); if (hs.kind === 'building') ts.push(now + hs.remainingMs);
    const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
    const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
    const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
    return ts.filter((t) => t > now).length ? Math.min(...ts.filter((t) => t > now)) : Infinity;
  };
  for (let k = 0; k < times.length; k++) {
    let now = Math.max(times[k], run.sessions.length ? run.sessions[run.sessions.length - 1][1] : 0);
    const nextAt = times[k + 1] ?? now + 12 * HOUR, start = now;
    while (now - start < CAP) {
      if (step(now, nextAt)) { now += THINK; continue; }
      const t = Math.max(now + 1_000, nextEvent(now));
      if (t - now > patience()) break;
      now = t;
    }
    settleTo(now);
    run.sessions.push([start, now]);
    run.loop.push({ t: now, we: sold / 12 + hiveMade + notesMade, plots: s.owned.filter(Boolean).length });
    if (isStuck(s, now)) run.stuck++;
  }
  const u = unlocks(v, run);
  run.t.learn1 = u.learn1; run.t.notesOpen = u.notesOpen; run.t.friendsOpen = u.friendsOpen;
  return run;
}

// unlock times from a run (independent of patches: durations don't change)
const doneAt = (r: Run, id: ResearchId) => { const x = r.starts.find((q) => q.id === id); return x ? x.t + RESEARCH[id].durationMs : Infinity; };
export function unlocks(v: V, r: Run) {
  const hiveT = r.t.hive ?? Infinity;
  const n1 = Math.min(doneAt(r, 'soil1'), doneAt(r, 'water1')), n2 = Math.min(doneAt(r, 'soil2'), doneAt(r, 'water2')), b1 = doneAt(r, 'busyWings1');
  return {
    hive: hiveT,
    learn1: Math.min(...r.starts.map((q) => q.t + RESEARCH[q.id].durationMs)),
    notesOpen: v.notes === 'hive' ? hiveT : v.notes === 'n1' ? n1 : n2,
    friendsOpen: v.friends === 'hive' ? hiveT : v.friends === 'n1' ? n1 : b1,
  };
}

// ================================================================ measures and runner
const SEEDS = Array.from({ length: 12 }, (_, i) => i + 1);
const mean = (xs: number[]) => { const f = xs.filter(Number.isFinite); return f.length ? f.reduce((a, b) => a + b, 0) / f.length : NaN; };
const median = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN; };
const hrs = (ms: number) => (Number.isFinite(ms) ? ms / HOUR : Infinity);
const fh = (h: number) => (!Number.isFinite(h) ? '>14d' : h < 48 ? `${h.toFixed(h < 10 ? 1 : 0)}h` : `${(h / 24).toFixed(1)}d`);
const pc = (x: number) => (Number.isFinite(x) ? `${Math.round(100 * x)}%` : '—');
const cache = new Map<string, Run>();
let PAT: Pat = 'quick';
const get = (v: V, p: Prof, bot: Bot, seed: number, rp: ResPol = 'cheapest') => {
  const k = `${v.id}|${p.name}|${bot}|${seed}|${rp}|${PAT}`;
  if (!cache.has(k)) cache.set(k, play(v, p, bot, seed, rp, PAT));
  return cache.get(k)!;
};
const sessionOf = (r: Run, t: number) => { const i = r.sessions.findIndex(([, e]) => e >= t); return i < 0 ? Infinity : i; };
const startOf = (r: Run, id: ResearchId) => r.starts.find((x) => x.id === id)?.t ?? Infinity;
const honeyBy = (r: Run, t: number) => ([...r.hiveHoney].reverse().find((x) => x.t <= t)?.n ?? 0) + r.gifts.filter((g) => g.t <= t && g.cur === 'honey').reduce((n, g) => n + g.amt, 0);
const giftHoneyBy = (r: Run, t: number) => r.gifts.filter((g) => g.t <= t && g.cur === 'honey').reduce((n, g) => n + g.amt, 0);
const loopAt = (r: Run, t: number) => [...r.loop].reverse().find((x) => x.t <= t) ?? { t: 0, we: 0, plots: 1 };
const giftWe = (g: Run['gifts'][number]) => (g.cur === 'coins' ? g.amt / 12 : g.amt);

/** 1. timeline + "new things per check-in" + check-ins from 📖 open to first 📖 spent. */
function timeline(v: V, p: Prof, bot: Bot = 'flower', rp: ResPol = 'cheapest') {
  const rs = SEEDS.map((sd) => get(v, p, bot, sd, rp));
  const med = (f: (r: Run) => number) => fh(median(rs.map((r) => hrs(f(r)))));
  const newMax = rs.map((r) => {
    const n = new Map<number, number>();
    for (const [t, k] of [[r.t.hive, 2], [r.t.notesOpen, 1], [r.t.friendsOpen, 1]] as [number | undefined, number][]) {
      if (t === undefined || !Number.isFinite(t)) continue; const i = sessionOf(r, t); n.set(i, (n.get(i) ?? 0) + k);
    }
    return Math.max(0, ...n.values());
  });
  const gap = rs.map((r) => sessionOf(r, r.t.notesSpent ?? Infinity) - sessionOf(r, r.t.notesOpen ?? Infinity));
  return {
    common: `pumpkin ${med((r) => r.t.pumpkin ?? Infinity)} · hive ${med((r) => r.t.hive ?? Infinity)} · 1st 🍯 ${med((r) => r.t.honey1 ?? Infinity)} · 1st level ${med((r) => r.t.learn1 ?? Infinity)}`,
    row: [med((r) => r.t.notesOpen ?? Infinity), med((r) => r.t.notes1 ?? Infinity), med((r) => r.t.notesSpent ?? Infinity), med((r) => r.t.friendsOpen ?? Infinity),
      med((r) => r.t.friend1 ?? Infinity), med((r) => r.t.gift1 ?? Infinity), med((r) => startOf(r, 'soil2')), med((r) => startOf(r, 'herbs1')),
      `${Math.max(...newMax)} (${pc(newMax.filter((x) => x > 2).length / rs.length)} >2)`, `${median(gap)} (${pc(gap.filter((x) => x <= 2).length / rs.length)} ≤2)`],
    gift1: median(rs.map((r) => hrs(r.t.gift1 ?? Infinity))),
  };
}
/** 2. idle 📖 (flower bot and no-flower bot). */
function idle(v: V, p: Prof, bot: Bot) {
  const rs = SEEDS.map((sd) => get(v, p, bot, sd));
  return { h: mean(rs.map((r) => r.idleH)), peak: mean(rs.map((r) => r.idlePeak)), coins: mean(rs.map((r) => r.idleCoins)), locked: mean(rs.map((r) => r.gifts.filter((g) => g.t <= 7 * D && g.locked).length)) };
}
/** 3. flowers vs none. */
const LV: ResearchId[] = ['busyWings2', 'soil2', 'herbs1'];
function flowersVsNone(v: V, p: Prof) {
  const F = SEEDS.map((sd) => get(v, p, 'flower', sd)), N = SEEDS.map((sd) => get(v, p, 'noflower', sd));
  const h = (rs: Run[], d: number) => mean(rs.map((r) => honeyBy(r, d * D)));
  const t = (rs: Run[], id: ResearchId) => median(rs.map((r) => hrs(startOf(r, id))));
  const ratios = LV.map((id) => { const f = t(F, id), n = t(N, id); return !Number.isFinite(n) && Number.isFinite(f) ? Infinity : n / f; });
  const h7 = h(N, 7) / h(F, 7);
  return { hF: [h(F, 3), h(F, 7)], hN: [h(N, 3), h(N, 7)], tF: LV.map((id) => t(F, id)), tN: LV.map((id) => t(N, id)), ratios, h7,
    lv714: mean(N.map((r) => r.starts.filter((x) => x.t > 7 * D).length)),
    pass: ratios.every((x) => x >= 1.5) || h7 <= 0.6, stuck: N.reduce((n, r) => n + r.stuck, 0) + F.reduce((n, r) => n + r.stuck, 0), friends: mean(N.map((r) => r.friendsMax)) };
}
/** 4. R15 lines for the flower bot: 🍯 gift share d7, befriend vs plot to d7, first gift hour. */
function r15(v: V, p: Prof) {
  const rows = SEEDS.map((sd) => {
    const b = get(v, p, 'flower', sd), n = get(v, p, 'never', sd);
    const gh = giftHoneyBy(b, 7 * D), all = honeyBy(b, 7 * D);
    const t0 = b.t.friend1 ?? 7 * D, win = n.loop.filter((x) => x.t > t0 && x.t <= 7 * D);
    const plots = win.length ? mean(win.map((x) => x.plots)) : 1;
    const lost = t0 < 7 * D ? (loopAt(n, 7 * D).we - loopAt(n, t0).we) / plots : 0;
    const gw = b.gifts.filter((g) => g.t <= 7 * D).reduce((s, g) => s + giftWe(g), 0);
    return { share: all > 0 ? gh / all : 0, ratio: lost > 0 ? gw / lost : NaN };
  });
  return { share: mean(rows.map((r) => r.share)), ratio: mean(rows.map((r) => r.ratio)) };
}
/** 5. hours to 🍯-gated levels (flower bot), median. */
const PACED: ResearchId[] = ['busyWings1', 'soil1', 'water1', 'busyWings2', 'soil2', 'water2', 'busyWings3', 'herbs1'];
const levelTimes = (v: V, p: Prof) => PACED.map((id) => median(SEEDS.map((sd) => hrs(startOf(get(v, p, 'flower', sd), id)))));

if (process.argv[1]?.endsWith('bplus-currency.ts')) main();
function main() {
  const t0 = Date.now();
  for (const pat of ['quick', 'patient'] as Pat[]) { PAT = pat; console.log(`\n\n# ===== flower-bot patience: ${pat} =====\n`); report(); }
  console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
function report() {
  const T0 = VARIANTS[0];
  const ORDER = VARIANTS.slice(0, 6);
  console.log(`# Round 16 currency timing: built game, days 0–${DAYS}, ${SEEDS.length} seeds, design pace\n`);
  console.log('## 1. Timeline, flower bot (median real hours from the first check-in)\n');
  for (const p of PROFS) {
    console.log(`**${p.name}** (T0): ${timeline(T0, p).common}\n`);
    console.log('| variant | 📖 open | 1st 📖 made | 1st 📖 spent | 💛 open | 1st friend | 1st gift | Soil 2 | Herbs 1 | most new things in a check-in (runs >2) | check-ins 📖 open→spent (runs ≤2) |\n|---|---|---|---|---|---|---|---|---|---|---|');
    for (const v of ORDER) console.log(`| ${v.id} | ${timeline(v, p).row.join(' | ')} |`);
    console.log(`| TA2 soilFirst | ${timeline(VARIANTS[2], p, 'flower', 'soilFirst').row.join(' | ')} |`);
    console.log(`| ${EXTRAS[0].id} | ${timeline(EXTRAS[0], p).row.join(' | ')} |`);
    console.log(`| TA2 no-flower bot | ${timeline(VARIANTS[2], p, 'noflower').row.join(' | ')} |`);
    console.log('');
  }
  console.log('## 2. Idle 📖 (d0–14): hours held with no 📖 level visible · peak held · 🪙 of crops turned to 📖 before a use · locked 📖 gifts by d7\n');
  console.log('| variant | flower: casual / regular / active | no-flower: casual / regular / active |\n|---|---|---|');
  const fi = (x: ReturnType<typeof idle>) => `${x.h.toFixed(0)}h·${x.peak.toFixed(0)}·${x.coins.toFixed(0)}🪙·${x.locked.toFixed(1)}`;
  for (const v of ORDER) console.log(`| ${v.id} | ${PROFS.map((p) => fi(idle(v, p, 'flower'))).join(' / ')} | ${PROFS.map((p) => fi(idle(v, p, 'noflower'))).join(' / ')} |`);
  console.log('\n## 3. Flowers vs none: 🍯 earned d3/d7 (flower → no-flower) · hours to Busy wings 2 / Soil 2 / Herbs 1 started, no-flower ÷ flower · pass\n');
  console.log('| variant | profile | 🍯 d3 | 🍯 d7 (N÷F) | flower: BW2 / S2 / H1 | ratio BW2 / S2 / H1 | pass (≥1.5× all, or ≤60% 🍯) | friends · levels d7–14 (no-flower) | stuck |\n|---|---|---|---|---|---|---|---|---|');
  for (const v of [...VARIANTS, ...EXTRAS, ...SENS]) for (const p of PROFS) {
    const x = flowersVsNone(v, p);
    console.log(`| ${v.id} | ${p.name} | ${x.hF[0].toFixed(0)}→${x.hN[0].toFixed(0)} | ${x.hF[1].toFixed(0)}→${x.hN[1].toFixed(0)} (${pc(x.h7)}) | ${x.tF.map(fh).join(' / ')} | ${x.ratios.map((r) => (Number.isFinite(r) ? r.toFixed(2) : '∞')).join(' / ')} | ${x.pass ? 'pass' : 'FAIL'} | ${x.friends.toFixed(1)} · ${x.lv714.toFixed(1)} | ${x.stuck} |`);
  }
  console.log('\n## 4. R15 lines, flower bot: 🍯 gift share d7 (≤⅓) · gift ÷ a plot to d7 (0.5–1.0) · 1st gift (vs T0)\n');
  console.log('| variant | casual | regular | active |\n|---|---|---|---|');
  const g0 = PROFS.map((p) => timeline(T0, p).gift1);
  for (const v of [...VARIANTS, ...EXTRAS]) console.log(`| ${v.id} | ${PROFS.map((p, i) => { const x = r15(v, p), g = timeline(v, p).gift1; return `${pc(x.share)} · ${x.ratio.toFixed(2)} · ${fh(g)} (${Number.isFinite(g - g0[i]) ? (g - g0[i] >= 0 ? '+' : '') + (g - g0[i]).toFixed(0) + 'h' : '—'})`; }).join(' | ')} |`);
  console.log(`\n## 5. Pacing, flower bot: median hours to start ${PACED.join(' / ')}; % sooner than T0 (flag >25%)\n`);
  const base = PROFS.map((p) => levelTimes(T0, p));
  const base2 = PROFS.map((p) => levelTimes(VARIANTS[2], p));
  const cmp = (v: V, b: number[][]) => PROFS.map((p, i) => `${p.name} ${levelTimes(v, p).map((t, k) => { const s = 1 - t / b[i][k]; return Number.isFinite(s) ? `${Math.round(100 * s)}${s > 0.25 ? '!' : ''}` : (Number.isFinite(t) ? 'new' : '–'); }).join('/')}`).join(' · ');
  for (const v of [...VARIANTS, ...EXTRAS]) console.log(`- ${v.id} vs T0: ${cmp(v, base)}${v.id.startsWith('TA2-') ? `\n  - vs TA2: ${cmp(v, base2)}` : ''}`);
  console.log(`- T0 hours: ${PROFS.map((p, i) => `${p.name} ${base[i].map(fh).join('/')}`).join(' · ')}`);
  console.log('\n## 7. No-flower bot at d14 (for the paper line): 🍯/day from gifts over d7–14, friends, well flow/h');
  for (const v of [VARIANTS[2], VARIANTS[6], EXTRAS[1]]) for (const p of PROFS) {
    const rs = SEEDS.map((sd) => get(v, p, 'noflower', sd));
    console.log(`- ${v.id} ${p.name}: ${mean(rs.map((r) => (giftHoneyBy(r, 14 * D) - giftHoneyBy(r, 7 * D)) / 7)).toFixed(1)} 🍯/day, ${mean(rs.map((r) => r.friendsMax)).toFixed(1)} friends; flower bot ${mean(SEEDS.map((sd) => { const r = get(v, p, 'flower', sd); return (honeyBy(r, 14 * D) - honeyBy(r, 7 * D)) / 7; })).toFixed(1)} 🍯/day`);
  }
}
