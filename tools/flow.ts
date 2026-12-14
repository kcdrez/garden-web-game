// Timing and flow pass (K22; Desmond + Simon, backlog Now item 3). Plays the BUILT Meadow rules on main (bees, B4-1;
// the stowaway, D216) in real time, the calls the Meadow UI makes (rules from src/mode.ts's NURSERY and
// SEEDLING_PLANTING, copied: mode.ts reads import.meta.env). Questions, per profile and policy:
//   1. when the first spotted friend can pair (stowaway taken, raised, flowered);
//   2. when the next pattern (stripes) opens;
//   3. what day 1 of returns looks like: sessions, what waits at each open, idle minutes, the long dead waits.
// POD=1 swaps in a sketch of Desmond's option C + D1 (the pod is the Punnett square, plain hides patterns; KC pick
// pending), sim-side only: each friend's two copies ride on its pattern object.
// Since 7867e07 the pod is built: on main, run with POD=1 (the chase policy's scoring reads two copies only then); the
// default mode's numbers in the report are from 9061f91. The one-place model (D225) is tools/oneplace.ts.
// Deterministic: every roll comes from a seeded rng.
// Run: npx tsx tools/flow.ts                 (milestones + day 1, all profiles × policies; a few seconds)
//      POD=1 npx tsx tools/flow.ts           (the pod sensitivity case)
//      LEVERS=1 npx tsx tools/flow.ts        (each timer moved, one at a time; ~20 s; ONLY=ladder filters rows)
//      TWINS=1 npx tsx tools/flow.ts         (#102: friends kept and near-twins at days 1, 3, 7; Arthur's row size, days 2–7; ~1 min)
//      TRACE=typical:chase npx tsx tools/flow.ts   (day-1 session log of one run)   RUNS=50 (default 30)
// Report: design/sim/2026-12-11-timing-flow.md

import { FIRST_FRIEND, MEADOW_START, PATTERN_RING, PLAY_PACE, type PatternId } from '../src/game/content';
import type { Rng } from '../src/game/colour';
import { familyMembers, isElder, type Member } from '../src/game/family';
import { colourName } from '../src/game/colourNames';
import { growTime } from '../src/game/growth';
import { meadowStart } from '../src/game/meadowStart';
import { graduate } from '../src/game/mothers';
import { freeBee, homeBees } from '../src/game/bees';
import { seedlingsIn, seedPlace } from '../src/game/nursery';
import { pairPartners, startPairing, type PairingRules } from '../src/game/pairing';
import type { Pattern } from '../src/game/patterns';
import { growLeaves, isUnnamedSprout, nameSprout, raiseStage } from '../src/game/raising';
import { offeredElders, takeElderSeed } from '../src/game/elderSeeds';
import { openGame, stayInGame } from '../src/game/returns';
import { plantSeedling, seedlingTrayFull, takeSeedling } from '../src/game/seedlings';
import { seededRng } from '../src/game/seededRng';
import { settle } from '../src/game/settle';
import type { GameState, Result } from '../src/game/state';

const SEC = 1000, MIN = 60 * SEC, HOUR = 60 * MIN;
const T0 = Date.UTC(2026, 11, 12, 8, 0); // first open 08:00; asleep 23:00–07:00
const DAY1_END = T0 + 15 * HOUR;
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const rules: PairingRules = { ladder: CORES.slow.pairingLadderMs, bees: MEADOW_START.bees, voices: FIRST_FRIEND.voices, spotsAt: FIRST_FRIEND.spotsAtPairing };
const PLANTING = { baseGrowMs: MEADOW_START.childGrowMs, free: true }; // mode.ts SEEDLING_PLANTING (D211)
const POD = process.env.POD === '1';

// ---------------------------------------------------------------- the pod sketch (option C + D1), sim-side only
type Copies = [PatternId, PatternId];
const rank = (k: PatternId) => PATTERN_RING.indexOf(k);
const copiesOf = (p?: Pattern): Copies => (p as Pattern & { copies?: Copies })?.copies ?? [p?.kind ?? 'plain', p?.kind ?? 'plain'];
/** D1: plain hides patterns; between two patterns the newer on the ring shows. */
const shown = ([a, b]: Copies): PatternId => (a === 'plain' || b === 'plain' ? 'plain' : rank(a) >= rank(b) ? a : b);
/** Desmond's pod: the square's four cells; four alike and not plain → one is the next pattern, two copies of it. */
function pod(a: Copies, b: Copies): Copies[] {
  const cells: Copies[] = [[a[0], b[0]], [a[0], b[1]], [a[1], b[0]], [a[1], b[1]]];
  const s = shown(cells[0]);
  if (s !== 'plain' && cells.every((c) => shown(c) === s)) {
    const next = PATTERN_RING[Math.min(rank(s) + 1, PATTERN_RING.length - 1)];
    cells[3] = [next, next];
  }
  return cells;
}
/** How much a chasing player wants a cell: a new pattern, then shown spots, then a carrier, then plain. */
const cellValue = (c: Copies): number => 10 * rank(shown(c)) + c.filter((k) => k !== 'plain').length;

/** After a pairing is placed: replace its planned child with the pod cell the player will pick. */
function podPick(prev: GameState, next: GameState, policy: Policy, r: Rng): GameState {
  const i = seedPlace(prev);
  const c = next.nursery[i]?.clearing;
  if (!c || c.stage !== 'pairing') return next;
  const [pa, pb] = c.seedling.parents.map((p) => next.mothers![p]);
  const cells = pod(copiesOf(pa.pattern), copiesOf(pb.pattern));
  const pick = policy === 'chase' ? cells.reduce((x, y) => (cellValue(y) > cellValue(x) ? y : x)) : cells[Math.floor(r() * 4)];
  const kind = shown(pick);
  const colour = pa.pattern?.colour ?? pb.pattern?.colour ?? pa.colour;
  const pattern = { kind, ...(kind === 'plain' ? {} : { colour }), copies: pick } as Pattern;
  const nursery = next.nursery.slice();
  nursery[i] = { clearing: { ...c, seedling: { ...c.seedling, pattern } } };
  return { ...next, nursery };
}

// ---------------------------------------------------------------- profiles and policies
interface Profile {
  id: string;
  react: (r: Rng) => number; tap: (r: Rng) => number; name: (r: Rng) => number;
  /** Sit with the game open when the next thing is at most this far off. */
  sitIfWithin: number;
  /** Else, if the next thing is within this and the sitting isn't over, step away for `stepAway`. */
  stepIfWithin: number; stepAway: (r: Rng, wait: number) => number;
  /** A sitting (one stretch of play, step-aways included) lasts at most this; then away for `longAway`. */
  sittingMs: number; firstSittingMs: number; longAway: (r: Rng) => number;
}
/** The returner's visit length in minutes (sensitivity: RETURNER_MIN=10). */
const RETURNER_MIN = Number(process.env.RETURNER_MIN ?? 5);
const between = (r: Rng, lo: number, hi: number) => lo + r() * (hi - lo);
const human = { react: (r: Rng) => between(r, 5, 20) * SEC, tap: (r: Rng) => between(r, 3, 8) * SEC, name: (r: Rng) => between(r, 15, 40) * SEC };
const PROFILES: Profile[] = [
  // Keeps it open through any wait up to 15 min for the first 2 h; then back every 1–2 h for up to 20 min.
  // Longer waits (under an hour) in the first 2 h: steps away and comes back 0–5 min after it's ready (a timer-watcher).
  { id: 'eager', react: () => 2 * SEC, tap: () => 1 * SEC, name: () => 8 * SEC, sitIfWithin: 15 * MIN, stepIfWithin: 60 * MIN, stepAway: (r, wait) => wait + between(r, 0, 5) * MIN,
    sittingMs: 20 * MIN, firstSittingMs: 2 * HOUR, longAway: (r) => between(r, 1, 2) * HOUR },
  // Sits through waits under 3 min, steps away 5–20 min for waits under 20; a sitting is up to 45 min, then 2–4 h away.
  { id: 'typical', ...human, sitIfWithin: 3 * MIN, stepIfWithin: 20 * MIN, stepAway: (r) => between(r, 5, 20) * MIN,
    sittingMs: 45 * MIN, firstSittingMs: 45 * MIN, longAway: (r) => between(r, 2, 4) * HOUR },
  // The G1 path: a 5-min look, back every 4–8 h for 5 min; sits only through waits under 1 min.
  { id: 'returner', ...human, sitIfWithin: 1 * MIN, stepIfWithin: 0, stepAway: () => 0,
    sittingMs: RETURNER_MIN * MIN, firstSittingMs: RETURNER_MIN * MIN, longAway: (r) => between(r, 4, 8) * HOUR },
];
/**
 * wander: keep every bee busy, random partners, plant the oldest seed first (spots.ts's "busy").
 * chase: wants the next pattern. Busy until the stowaway; then plants patterned seeds first and starts only pairings
 * that move toward two spotted friends (one plan in flight at a time); spare bees stay home.
 */
type Policy = 'wander' | 'chase';
const POLICIES: Policy[] = ['wander', 'chase'];

// ---------------------------------------------------------------- reading the state
const yours = (s: GameState): number[] => (s.mothers ?? []).flatMap((m, i) => (!isElder(m) && !m.pairing ? [i] : []));
const kindOf = (p?: Pattern): PatternId => p?.kind ?? 'plain';
const familyPatterned = (s: GameState): boolean =>
  (s.mothers ?? []).some((m) => !m.elder && kindOf(m.pattern) !== 'plain') || s.plots.some((p) => p?.hatch && kindOf(p.pattern) !== 'plain')
  || s.seedlings.some((x) => x.sport) || s.nursery.some((n) => n.clearing && seedlingsIn(n.clearing).some((x) => x.sport));
const ownedBeds = (s: GameState): number[] => s.owned.flatMap((o, i) => (o ? [i] : []));

/** Things waiting on the player now (for "what's waiting at each open"). */
function waiting(s: GameState, t: number): Record<string, number> {
  const w: Record<string, number> = {};
  const add = (k: string, n = 1) => { if (n) w[k] = (w[k] ?? 0) + n; };
  for (const n of s.nursery) if (n.clearing?.stage === 'hatched') add('seed', seedlingsIn(n.clearing).length);
  for (const i of ownedBeds(s)) {
    const plot = s.plots[i];
    if (!plot) { if (s.seedlings.length || w.seed) add('emptyBed'); continue; }
    if (isUnnamedSprout(s, i, t)) add('sprout');
    const raise = plot.friend?.raise;
    if (raise) { const k = raiseStage(raise, t).kind; if (k === 'leavesDue') add('leaves'); if (k === 'flowerDue') add('flower'); }
  }
  if (s.gardener?.offer !== undefined) add('offer');
  const idleBees = homeBees(s, rules).length;
  if (idleBees && yours(s).some((m) => pairPartners(s, m, t).length)) add('bee', idleBees);
  return w;
}

/** When the next thing becomes ready, and what it is. */
function nextEvent(s: GameState, t: number): [number, string] | null {
  const ev: [number, string][] = [];
  for (const n of s.nursery) if (n.clearing?.stage === 'pairing') ev.push([n.clearing.startedAt + n.clearing.ms, 'seed opens']);
  for (const plot of s.plots) {
    if (!plot?.hatch) continue;
    if (!plot.friend) ev.push([plot.plantedAt + growTime(plot), 'sprout']);
    else if (plot.friend.raise) ev.push(plot.friend.raise.leavesTapped === undefined ? [plot.friend.raise.leavesAt, 'leaves'] : [plot.friend.raise.flowerAt, 'flower']);
  }
  const later = ev.filter(([x]) => x > t).sort((a, b) => a[0] - b[0]);
  return later[0] ?? null;
}

// ---------------------------------------------------------------- the player's next action
const patternValue = (p?: Pattern): number => (POD ? cellValue(copiesOf(p)) : 10 * rank(kindOf(p)));

function choosePair(s: GameState, t: number, policy: Policy, r: Rng): [number, number] | null {
  if (policy === 'wander' || !familyPatterned(s)) {
    for (const me of yours(s)) {
      const partners = pairPartners(s, me, t);
      if (partners.length) return [me, partners[Math.floor(r() * partners.length)]];
    }
    return null;
  }
  // chase: one plan at a time, toward two spotted (two-copy, with POD) friends in the Meadow.
  const inFlight = s.nursery.some((n) => n.clearing?.stage === 'pairing' && n.clearing.seedling.parents.some((p) => patternValue(s.mothers![p].pattern) > 0));
  const pipeline = [...s.seedlings.map((x) => x.pattern), ...s.plots.flatMap((p) => (p?.hatch ? [p.pattern] : [])),
    ...s.nursery.flatMap((n) => (n.clearing?.stage === 'hatched' ? seedlingsIn(n.clearing).map((x) => x.pattern) : []))];
  const spotted = 10 * rank('spots');
  let best: [number, number] | null = null, bestScore = 0;
  for (const me of yours(s)) {
    for (const partner of pairPartners(s, me, t)) {
      const [a, b] = [s.mothers![me].pattern, s.mothers![partner].pattern];
      let score: number;
      if (POD) {
        const cells = pod(copiesOf(a), copiesOf(b));
        score = Math.max(...cells.map(cellValue));
      } else {
        score = kindOf(a) === 'spots' && kindOf(b) === 'spots' ? 20 : patternValue(a) + patternValue(b) > 0 ? 9 : 0; // S×p: 50% spots
      }
      if (score > bestScore) { best = [me, partner]; bestScore = score; }
    }
  }
  if (!best) return null;
  if (bestScore >= 20) return best; // the next pattern: always go
  if (inFlight) return null;
  // Something at least as good is already growing: wait for it.
  if (pipeline.some((p) => patternValue(p) >= Math.min(bestScore, spotted))) return null;
  return best;
}

/** One action the player would take now: [new state, ms it takes, what], or null. */
function act(s: GameState, t: number, p: Profile, policy: Policy, r: Rng): [GameState, number, string] | null {
  const okOr = (res: Result) => { if (!res.ok) throw new Error(res.error); return res.state; };
  const placed = (prev: GameState, next: GameState) => (POD ? podPick(prev, next, policy, r) : next);
  if (s.gardener && s.gardener.given.length === 0) return [placed(s, okOr(takeElderSeed(s, 0, t, pace, r, rules))), p.tap(r) + 5 * SEC, 'first pick'];
  // Open presents into the tray (patterned first when chasing).
  const order = s.nursery.map((_, i) => i).filter((i) => s.nursery[i].clearing?.stage === 'hatched');
  if (policy === 'chase') order.sort((a, b) => patternValue(s.nursery[b].clearing!.seedling.pattern) - patternValue(s.nursery[a].clearing!.seedling.pattern));
  if (order.length && !seedlingTrayFull(s)) return [okOr(takeSeedling(s, t, order[0])), p.tap(r), 'take seed'];
  for (const tile of ownedBeds(s)) {
    const plot = s.plots[tile];
    if (!plot) continue;
    if (isUnnamedSprout(s, tile, t)) return [okOr(nameSprout(s, tile, t, pace, 'Fern', r)), p.name(r), 'name'];
    const raise = plot.friend?.raise;
    if (!raise) continue;
    const stage = raiseStage(raise, t).kind;
    if (stage === 'leavesDue') return [okOr(growLeaves(s, tile, t)), p.tap(r), 'leaves'];
    if (stage === 'flowerDue') return [okOr(graduate(s, tile, t, pace)), p.tap(r), kindOf(plot.pattern) === 'spots' ? 'flower (spotted)' : 'flower'];
  }
  const bed = ownedBeds(s).find((i) => !s.plots[i]);
  if (bed !== undefined && s.seedlings.length) {
    let pick = 0;
    if (policy === 'chase') s.seedlings.forEach((x, i) => { if (patternValue(x.pattern) > patternValue(s.seedlings[pick].pattern)) pick = i; });
    return [okOr(plantSeedling(s, bed, pick, t, PLANTING)), p.tap(r), 'plant'];
  }
  for (const elder of offeredElders(s)) {
    if (freeBee(s, rules) !== null) return [placed(s, okOr(takeElderSeed(s, elder, t, pace, r, rules))), p.tap(r) + 5 * SEC, 'G1 offer'];
  }
  if (freeBee(s, rules) === null) return null;
  const pair = choosePair(s, t, policy, r);
  if (pair) return [placed(s, okOr(startPairing(s, pair[0], pair[1], t, pace, r, rules))), 2 * p.tap(r), 'pair'];
  return null;
}

// ---------------------------------------------------------------- near-twins (#102): same colour name and shown pattern
const TWINS = process.env.TWINS === '1';
const TWIN_DAYS = TWINS ? [1, 3, 7] : [];
/** How many of these share their colour name and shown pattern with at least one other. */
function twinCount(ms: Member[]): number {
  const groups = new Map<string, number>();
  for (const m of ms) { const k = `${m.colour ? colourName(m.colour) : '?'}|${kindOf(m.pattern)}`; groups.set(k, (groups.get(k) ?? 0) + 1); }
  return [...groups.values()].filter((n) => n > 1).reduce((a, n) => a + n, 0);
}
const MID_START = T0 + 23 * HOUR; // day 2, 07:00
/** Arthur's row: seeds in the nursery (pairing or ready, a present's stowaway counted), seedlings in the tray, friends on beds. */
const rowCount = (s: GameState): number =>
  s.nursery.reduce((a, n) => a + (n.clearing ? seedlingsIn(n.clearing).length : 0), 0) + s.seedlings.length + s.plots.filter((p) => p?.hatch).length;
/** Kept: rooted friends and friends on beds. All: every seed made so far too (as if each were raised). */
function twinsAt(s: GameState, _t: number): Twins {
  const kept: Member[] = [...(s.mothers ?? []).filter((m) => !m.elder), ...s.plots.flatMap((p) => (p?.hatch ? [{ colour: p.colour, pattern: p.pattern }] : []))];
  const all = familyMembers(s);
  return { kept: kept.length, keptTwins: twinCount(kept), all: all.length, allTwins: twinCount(all) };
}

// ---------------------------------------------------------------- one play-through
interface Session { start: number; end: number; waiting: Record<string, number>; actions: number; idleMs: number; longestMs: number }
interface Run {
  stowawaySeen: number | null; spottedCanPair: number | null; stripesSeen: number | null; // wall ms since first open
  playAt: Record<string, number>; // play ms at each milestone
  sessions: Session[]; // day 1
  idleByCause: Record<string, number>; // day 1, present and waiting, by what was next
  bedWaitMs: number; beeIdleMs: number; // day 1, minute samples: a bed waiting on the player; a bee home with a pairing possible
  raisedDay1: number; pairingsDay1: number;
  /** TWINS=1: at 23:00 on days 1, 3 and 7. */
  twins: Twins[];
  /** TWINS=1, days 2–7: everything not yet in the Meadow (nursery seeds + tray + beds), every 10 min and at each open. */
  rowSamples: number[]; rowAtOpens: number[];
}
interface Twins { kept: number; keptTwins: number; all: number; allTwins: number }

function play(p: Profile, policy: Policy, seed: number, trace = false): Run {
  const r = seededRng(seed);
  let s = meadowStart(T0, pace, r);
  let t = T0, playMs = 0, openedAt = T0, sittingStart = T0, sittingMs = p.firstSittingMs;
  const run: Run = { stowawaySeen: null, spottedCanPair: null, stripesSeen: null, playAt: {}, sessions: [], idleByCause: {}, bedWaitMs: 0, beeIdleMs: 0, raisedDay1: 0, pairingsDay1: 0, twins: [], rowSamples: [], rowAtOpens: [] };
  let session: Session = { start: T0, end: T0, waiting: {}, actions: 0, idleMs: 0, longestMs: 0 };
  const log = (msg: string) => { if (trace) console.log(`  ${new Date(t).toISOString().slice(11, 16)} ${msg}`); };
  // Minute samples of a stretch with no player action: beds waiting on the player, idle bees (day 1 only).
  const sample = (from: number, to: number) => {
    for (let m = Math.ceil((from - T0) / MIN) * MIN + T0; m < Math.min(to, DAY1_END); m += MIN) {
      const w = waiting(settle(s, m), m);
      run.bedWaitMs += MIN * ((w.sprout ?? 0) + (w.leaves ?? 0) + (w.flower ?? 0) + (w.emptyBed ?? 0));
      run.beeIdleMs += MIN * (w.bee ?? 0);
    }
  };
  const close = () => {
    playMs += t - openedAt;
    session.end = t;
    if (session.start < DAY1_END) run.sessions.push(session);
  };
  const open = (at: number) => {
    sample(t, at);
    t = at;
    openedAt = t;
    s = openGame(settle(s, t), t, r);
    session = { start: t, end: t, waiting: waiting(s, t), actions: 0, idleMs: 0, longestMs: 0 };
    if (TWINS && t >= MID_START) run.rowAtOpens.push(rowCount(s));
    log(`open: ${JSON.stringify(session.waiting)}`);
  };
  const awayUntil = (ms: number) => {
    let back = t + ms;
    const d = new Date(back), h = d.getUTCHours();
    if (h >= 23 || h < 7) back = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + (h >= 23 ? 1 : 0), 7) + r() * 60 * MIN;
    return back;
  };
  const milestone = (key: 'stowawaySeen' | 'spottedCanPair' | 'stripesSeen') => {
    if (run[key] === null) { run[key] = t - T0; run.playAt[key] = playMs + (t - openedAt); log(`** ${key}`); }
  };
  let rowT = T0;
  const snaps = TWIN_DAYS.map((d) => T0 + (d - 1) * 24 * HOUR + 15 * HOUR);
  for (let steps = 0; steps < 200000 && t - T0 < (TWINS ? 7 : 4) * 24 * HOUR; steps++) {
    while (snaps.length && t >= snaps[0]) run.twins.push(twinsAt(settle(s, snaps[0]), snaps.shift()!));
    for (; TWINS && rowT <= t; rowT += 10 * MIN) if (rowT >= MID_START) run.rowSamples.push(rowCount(settle(s, rowT)));
    s = settle(s, t);
    for (const n of s.nursery) {
      if (n.clearing?.stage !== 'hatched') continue;
      if (seedlingsIn(n.clearing).some((x) => x.sport)) milestone('stowawaySeen');
      if (seedlingsIn(n.clearing).some((x) => rank(kindOf(x.pattern)) >= rank('stripes'))) milestone('stripesSeen');
    }
    if (!TWINS && run.stripesSeen !== null && t >= DAY1_END) break;
    const did = act(s, t, p, policy, r);
    if (did) {
      const [next, ms, what] = did;
      if (what === 'flower (spotted)') milestone('spottedCanPair');
      if (t < DAY1_END) { if (what.startsWith('flower')) run.raisedDay1++; if (what === 'pair' || what.includes('pick') || what === 'G1 offer') run.pairingsDay1++; }
      log(`${what}`);
      session.actions++;
      s = stayInGame(next, t + ms, ms, r);
      t += ms;
      continue;
    }
    const ev = nextEvent(s, t);
    const wait = ev ? ev[0] - t : Infinity;
    const sittingOver = t - sittingStart >= sittingMs;
    if (wait <= p.sitIfWithin && !sittingOver) {
      const w = wait + p.react(r);
      if (t < DAY1_END) { session.idleMs += w; session.longestMs = Math.max(session.longestMs, w); run.idleByCause[ev![1]] = (run.idleByCause[ev![1]] ?? 0) + w; }
      sample(t, t + w);
      s = stayInGame(s, t + w, w, r);
      t += w;
      continue;
    }
    close();
    if (wait <= p.stepIfWithin && !sittingOver) { log(`step away (${ev![1]} in ${(wait / MIN).toFixed(0)}m)`); open(awayUntil(p.stepAway(r, wait))); continue; }
    log(`leave (next: ${ev ? `${ev[1]} in ${(wait / MIN).toFixed(0)}m` : 'nothing'})`);
    open(awayUntil(p.longAway(r)));
    sittingStart = t;
    sittingMs = p.sittingMs;
  }
  return run;
}

// ---------------------------------------------------------------- report
const RUNS = Number(process.env.RUNS ?? 30);
const med = (xs: number[]) => (xs.length ? [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] : NaN);
const pct = (xs: number[], q: number) => [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(q * xs.length))];
const clock = (ms: number) => { const d = new Date(T0 + ms); const day = Math.floor((d.getTime() - Date.UTC(2026, 11, 12)) / (24 * HOUR)) + 1; return `d${day} ${d.toISOString().slice(11, 16)}`; };
const wall = (ms: number) => (ms >= 2 * HOUR ? `${(ms / HOUR).toFixed(1)}h` : `${Math.round(ms / MIN)}m`);
const runsFor = (p: Profile, policy: Policy) => Array.from({ length: RUNS }, (_, i) => play(p, policy, 1000 + i));
const KEYS = ['stowawaySeen', 'spottedCanPair', 'stripesSeen'] as const;

function milestoneCell(runs: Run[], key: (typeof KEYS)[number]): string {
  const got = runs.filter((x) => x[key] !== null);
  if (!got.length) return 'none by d4';
  const w = got.map((x) => x[key]!), pl = got.map((x) => x.playAt[key]);
  const miss = got.length < runs.length ? ` [${runs.length - got.length} miss]` : '';
  return `${wall(med(w))} (${wall(pct(w, 0.1))}–${wall(pct(w, 0.9))}) ${clock(med(w))}, play ${Math.round(med(pl) / MIN)}m${miss}`;
}

function report() {
  console.log(`Rules: ${POD ? 'POD sketch (C + D1)' : "today's (main)"}; ${RUNS} runs per cell; first open d1 08:00`);
  console.log('profile  | policy | stowaway seen | spotted friend can pair | stripes seed opens');
  const all: Record<string, Run[]> = {};
  for (const p of PROFILES) for (const policy of POLICIES) {
    const runs = (all[`${p.id}:${policy}`] = runsFor(p, policy));
    console.log(`${p.id.padEnd(8)} | ${policy.padEnd(6)} | ${KEYS.map((k) => milestoneCell(runs, k)).join(' | ')}`);
  }
  console.log('\nDay 1 (08:00–23:00), medians: opens | play min | idle-present min (share) | longest present wait | bed-h waiting on player | bee-h idle | friends raised | pairings | idle by cause');
  for (const [key, runs] of Object.entries(all)) {
    const play_ = runs.map((x) => x.sessions.reduce((a, q) => a + q.end - q.start, 0));
    const idle = runs.map((x) => x.sessions.reduce((a, q) => a + q.idleMs, 0));
    const causes: Record<string, number> = {};
    for (const x of runs) for (const [c, ms] of Object.entries(x.idleByCause)) causes[c] = (causes[c] ?? 0) + ms / runs.length;
    console.log(`${key.padEnd(16)} | ${med(runs.map((x) => x.sessions.length))} | ${Math.round(med(play_) / MIN)} | ${Math.round(med(idle) / MIN)} (${Math.round((100 * med(idle)) / med(play_))}%)`
      + ` | ${Math.round(med(runs.map((x) => Math.max(0, ...x.sessions.map((q) => q.longestMs)))) / MIN)}m`
      + ` | ${(med(runs.map((x) => x.bedWaitMs)) / HOUR).toFixed(1)} | ${(med(runs.map((x) => x.beeIdleMs)) / HOUR).toFixed(1)}`
      + ` | ${med(runs.map((x) => x.raisedDay1))} | ${med(runs.map((x) => x.pairingsDay1))}`
      + ` | ${Object.entries(causes).sort((a, b) => b[1] - a[1]).map(([c, ms]) => `${c} ${Math.round(ms / MIN)}m`).join(', ')}`);
  }
  // What waits at each open, for the returner (the G1 path): the first five opens of run 1000.
  for (const id of ['returner', 'typical']) {
    const one = play(PROFILES.find((x) => x.id === id)!, 'chase', 1000);
    console.log(`\n${id}/chase, run 1000, day-1 opens: ` + one.sessions.map((q) => `${clock(q.start - T0).slice(3)} ${Math.round((q.end - q.start) / MIN)}m ${JSON.stringify(q.waiting)}`).join(' · '));
  }
}

// ---------------------------------------------------------------- levers: one timer at a time
type Lever = { name: string; set: () => () => void };
/** Changes an array in place (the pairing rules hold a reference to it). */
const scaleArr = (obj: Record<string, unknown>, key: string, f: (x: number) => number) => { const arr = obj[key] as number[]; const old = arr.slice(); arr.forEach((x, i) => { arr[i] = f(x); }); return () => { old.forEach((x, i) => { arr[i] = x; }); }; };
const setNum = (obj: Record<string, unknown>, key: string, v: number) => { const old = obj[key]; obj[key] = v; return () => { obj[key] = old; }; };
const later = FIRST_FRIEND.raise.later as unknown as Record<string, unknown>;
const first = FIRST_FRIEND.raise.first as unknown as Record<string, unknown>;
const LEVERS: Lever[] = [
  { name: 'as built', set: () => () => {} },
  { name: 'later flower 10→5 min', set: () => setNum(later, 'flowerMs', 5 * MIN) },
  { name: 'later flower 10→20 min', set: () => setNum(later, 'flowerMs', 20 * MIN) },
  { name: 'later flower 10→60 min', set: () => setNum(later, 'flowerMs', 60 * MIN) },
  { name: 'later flower 10→3 min', set: () => setNum(later, 'flowerMs', 3 * MIN) },
  { name: 'later = first (1, 3 min)', set: () => { const a = setNum(later, 'leavesMs', 1 * MIN), b = setNum(later, 'flowerMs', 3 * MIN); return () => { a(); b(); }; } },
  { name: 'leaves 2→5 min', set: () => setNum(later, 'leavesMs', 5 * MIN) },
  { name: 'first friend 3→5 min', set: () => { const a = setNum(first, 'flowerMs', 5 * MIN); return a; } },
  { name: 'ladder ×0.5', set: () => scaleArr(MEADOW_START as unknown as Record<string, unknown>, 'pairingLadderMs', (x) => Math.round(x / 2)) },
  { name: 'ladder ×2', set: () => scaleArr(MEADOW_START as unknown as Record<string, unknown>, 'pairingLadderMs', (x) => x * 2) },
  { name: 'ladder top 15→60 min', set: () => scaleArr(MEADOW_START as unknown as Record<string, unknown>, 'pairingLadderMs', (x) => (x === 15 * MIN ? 60 * MIN : x)) },
  { name: 'G1 return 4h→2h', set: () => setNum(FIRST_FRIEND as unknown as Record<string, unknown>, 'returnMs', 2 * HOUR) },
  { name: 'G1 return 4h→1h', set: () => setNum(FIRST_FRIEND as unknown as Record<string, unknown>, 'returnMs', 1 * HOUR) },
  { name: 'beds 2→3', set: () => setNum(MEADOW_START as unknown as Record<string, unknown>, 'plots', 3) },
];
function levers() {
  console.log(`Rules: ${POD ? 'POD sketch' : "today's"}; chase policy; ${RUNS} runs. Medians: stripes wall (play) | spotted can pair wall | day-1 idle-present min | day-1 bed-h waiting | day-1 friends raised`);
  for (const lever of LEVERS.filter((l) => !process.env.ONLY || l.name.includes(process.env.ONLY))) {
    const undo = lever.set();
    const cells = PROFILES.map((p) => {
      const runs = runsFor(p, 'chase');
      const st = runs.filter((x) => x.stripesSeen !== null);
      const idle = med(runs.map((x) => x.sessions.reduce((a, q) => a + q.idleMs, 0)));
      return `${p.id}: ${st.length ? `${wall(med(st.map((x) => x.stripesSeen!)))} (${Math.round(med(st.map((x) => x.playAt.stripesSeen)) / MIN)}m)` : 'none'}`
        + ` sp ${wall(med(runs.flatMap((x) => (x.spottedCanPair === null ? [] : [x.spottedCanPair]))))} idle ${Math.round(idle / MIN)}m`
        + ` bed ${(med(runs.map((x) => x.bedWaitMs)) / HOUR).toFixed(1)}h raised ${med(runs.map((x) => x.raisedDay1))}`;
    });
    console.log(`${lever.name.padEnd(24)} | ${cells.join(' | ')}`);
    undo();
  }
}

const traceArg = process.env.TRACE;
if (traceArg) {
  const [id, policy] = traceArg.split(':');
  if (process.env.LEVER) LEVERS.find((l) => l.name.includes(process.env.LEVER!))!.set();
  play(PROFILES.find((x) => x.id === id)!, (policy ?? 'chase') as Policy, Number(process.env.SEED ?? 1000), true);
} else if (process.env.LEVERS === '1') levers();
else if (TWINS) {
  console.log(`Near-twins (#102; same colour name + shown pattern), ${POD ? 'POD' : "today's"} rules, ${RUNS} runs, medians at 23:00.`);
  console.log('kept = rooted + on beds (2 beds raise what they can); all = every seed made, as if each were raised');
  for (const p of PROFILES) for (const policy of POLICIES) {
    const runs = runsFor(p, policy);
    const cell = (i: number) => `${med(runs.map((x) => x.twins[i].kept))} kept/${med(runs.map((x) => x.twins[i].keptTwins))} twins; ${med(runs.map((x) => x.twins[i].all))} all/${med(runs.map((x) => x.twins[i].allTwins))} twins`;
    const all = runs.flatMap((x) => x.rowSamples), opens = runs.flatMap((x) => x.rowAtOpens);
    console.log(`${p.id.padEnd(8)} ${policy.padEnd(6)} | ${TWIN_DAYS.map((d, i) => `d${d}: ${cell(i)}`).join(' | ')}`
      + ` | row d2–7: med ${med(all)}, p90 ${pct(all, 0.9)}, peak ${Math.max(...all)}; at opens med ${med(opens)}, p90 ${pct(opens, 0.9)}, peak ${Math.max(...opens)}`);
  }
}
else report();
