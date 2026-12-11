// When do spots land? (first-friend slice, T2 / D207; brief design/briefs/2026-12-11-first-friend-slice.md, PM call 1)
// Question: at what play-minute does the 4th pairing's spotted seed open, per player profile, and what
// FIRST_FRIEND.spotsAtPairing would put it near the PM's 10-minute line?
// Plays the BUILT Meadow rules in src/game/ (the same calls the Meadow UI makes; pairing rules copied from src/mode.ts,
// which reads import.meta.env and can't be imported here). Deterministic: every roll comes from a seeded rng.
// Run: npx tsx tools/spots.ts              (all profiles × policies, spotsAt 4..10; under a second)
//      SPOTS_AT=4 npx tsx tools/spots.ts   (one count)   RUNS=50 (seeds per cell, default 30)
//      LADDER=0.8 / RAISE=1.2 SPOTS_AT=5 npx tsx tools/spots.ts   (±20% sensitivity)   TRACE=1 (every action)
// Report: design/sim/2026-12-11-spots-minute.md

import { FIRST_FRIEND, MEADOW_START, PLAY_PACE } from '../src/game/content';
import type { Rng } from '../src/game/colour';
import { isElder } from '../src/game/family';
import { growTime } from '../src/game/growth';
import { meadowStart } from '../src/game/meadowStart';
import { graduate } from '../src/game/mothers';
import { freeSpot } from '../src/game/nursery';
import { pairPartners, startPairing, type PairingRules } from '../src/game/pairing';
import { growLeaves, isUnnamedSprout, nameSprout, raiseStage } from '../src/game/raising';
import { offeredElders, takeElderSeed } from '../src/game/elderSeeds';
import { openGame, stayInGame } from '../src/game/returns';
import { plantSeedling, seedlingTrayFull, takeSeedling } from '../src/game/seedlings';
import { seededRng } from '../src/game/seededRng';
import { settle } from '../src/game/settle';
import type { GameState, Result } from '../src/game/state';
import { tankBatch, waterFor } from '../src/game/well';

// Sensitivity knobs (sim only; the content objects are scaled in memory, nothing is written): LADDER=1.2 scales every
// pairing-ladder step, RAISE=1.2 scales both raise speeds' leaves and flower times.
const scale = (x: number, k: number) => Math.round(x * k);
const LADDER = Number(process.env.LADDER ?? 1), RAISE = Number(process.env.RAISE ?? 1);
(MEADOW_START as { pairingLadderMs: number[] }).pairingLadderMs = MEADOW_START.pairingLadderMs.map((x) => scale(x, LADDER));
for (const r of [FIRST_FRIEND.raise.first, FIRST_FRIEND.raise.later]) { r.leavesMs = scale(r.leavesMs, RAISE); r.flowerMs = scale(r.flowerMs, RAISE); }
const SEC = 1000, MIN = 60 * SEC, HOUR = 60 * MIN;
const T0 = Date.UTC(2026, 11, 12, 8, 0); // a morning start
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const rulesFor = (spotsAt: number): PairingRules => ({
  ladder: MEADOW_START.pairingLadderMs, spots: MEADOW_START.nurserySpots, voices: FIRST_FRIEND.voices, spotsAt,
});

// ---------------------------------------------------------------- profiles (how fast and how present) and policies
interface Profile {
  id: string;
  /** Delay before acting on something that just became ready (ms), drawn per event. */
  react: (r: Rng) => number;
  /** Time per tap including reading its line. */
  tap: (r: Rng) => number;
  /** Time to type a name. */
  name: (r: Rng) => number;
  /** Step away (close the game) when the next thing is at least this far off; null: stay. */
  leaveIfWaitOver: number | null;
  /** How long a step-away lasts. */
  away: (r: Rng) => number;
  /** The first session ends at this wall time (then `away`); null: open until spots land. */
  firstSessionMs: number | null;
  /** Later sessions last this long. */
  sessionMs: number;
}
const between = (r: Rng, lo: number, hi: number) => lo + r() * (hi - lo);
const PROFILES: Profile[] = [
  { id: 'eager', react: () => 2 * SEC, tap: () => 1 * SEC, name: () => 8 * SEC, leaveIfWaitOver: null, away: () => 0, firstSessionMs: null, sessionMs: Infinity },
  {
    id: 'typical', react: (r) => between(r, 5, 20) * SEC, tap: (r) => between(r, 3, 8) * SEC, name: (r) => between(r, 15, 40) * SEC,
    leaveIfWaitOver: 3 * MIN, away: (r) => between(r, 5, 20) * MIN, firstSessionMs: null, sessionMs: Infinity,
  },
  {
    // Closes after a short first look, comes back every ~6 h while awake (the G1 path; nights ~8 h away).
    id: 'returner', react: (r) => between(r, 5, 20) * SEC, tap: (r) => between(r, 3, 8) * SEC, name: (r) => between(r, 15, 40) * SEC,
    leaveIfWaitOver: 1 * MIN, away: (r) => between(r, 4, 8) * HOUR, firstSessionMs: 5 * MIN, sessionMs: 5 * MIN,
  },
];
/** busy: pair whenever a friend of yours and a spot are free. one: one at a time (D192's reading): pair only when nothing is in the nursery, tray or being raised. */
type Policy = 'busy' | 'one';
const POLICIES: Policy[] = ['busy', 'one'];

// ---------------------------------------------------------------- one play-through
interface Run { landedAt: number; seenAt: number; playMs: number; pairings: number; offersTaken: number; waterBlockedFirst: number | null }

/** Every refusal the player met (so a stall is reported, not hidden). */
const blocked = new Set<string>();
/** Water the last refused planting needed (the Meadow builds still spend 💧 on planting), or 0. */
let waterWait = 0;
/** When the well holds `need` 💧 again. */
function waterReadyAt(s: GameState, t: number, need: number): number {
  let at = t;
  for (let i = 0; i < 10_000; i++) {
    const info = waterFor(s.water, s.well, at, tankBatch(s));
    if (info.amount >= need || info.nextInMs === null) return at;
    at += info.nextInMs;
  }
  return at;
}
const ownedFreeBed = (s: GameState): number => s.owned.findIndex((o, i) => o && !s.plots[i]);
const yours = (s: GameState): number[] => (s.mothers ?? []).flatMap((m, i) => (!isElder(m) ? [i] : []));
const nothingPending = (s: GameState): boolean =>
  s.nursery.every((n) => !n.clearing) && s.seedlings.length === 0 && !s.plots.some((p) => p?.hatch);

/** One action the player would take now, or null: [new state, ms it takes]. */
function act(s: GameState, t: number, p: Profile, policy: Policy, r: Rng, rules: PairingRules): [GameState, number] | null {
  const okOr = (res: Result) => (res.ok ? res.state : null);
  // The first choice: pick an elder (red; the colour doesn't change timing).
  if (s.gardener && s.gardener.given.length === 0) return [okOr(takeElderSeed(s, 0, t, pace, r, rules))!, p.tap(r) + 5 * SEC];
  // Open seeds to the tray, then plant.
  for (let i = 0; i < s.nursery.length; i++) {
    if (s.nursery[i].clearing?.stage === 'hatched' && !seedlingTrayFull(s)) {
      const next = okOr(takeSeedling(s, t, i));
      if (next) return [next, p.tap(r)];
    }
  }
  const bed = ownedFreeBed(s);
  if (bed >= 0 && s.seedlings.length) {
    const res = plantSeedling(s, bed, 0, t, { baseGrowMs: MEADOW_START.childGrowMs });
    if (res.ok) return [res.state, p.tap(r)];
    blocked.add(res.error);
    const need = /Need (\d+)/.exec(res.error);
    if (need) waterWait = Number(need[1]);
  }
  for (let tile = 0; tile < s.plots.length; tile++) {
    const plot = s.plots[tile];
    if (!plot) continue;
    if (isUnnamedSprout(s, tile, t)) return [okOr(nameSprout(s, tile, t, pace, 'Fern', r))!, p.name(r)];
    const raise = plot.friend?.raise;
    if (!raise) continue;
    const stage = raiseStage(raise, t).kind;
    if (stage === 'leavesDue') return [okOr(growLeaves(s, tile, t))!, p.tap(r)];
    if (stage === 'flowerDue') return [okOr(graduate(s, tile, t, pace))!, p.tap(r)];
  }
  // A G1 offer, when a spot is free.
  for (const elder of offeredElders(s)) {
    if (s.gardener!.given.length > 0 && freeSpot(s, rules) !== null) {
      const next = okOr(takeElderSeed(s, elder, t, pace, r, rules));
      if (next) return [next, p.tap(r) + 5 * SEC];
    }
  }
  // Pair one of yours.
  if (policy === 'one' && !nothingPending(s)) return null;
  for (const me of yours(s)) {
    const partners = pairPartners(s, me, t);
    if (!partners.length) continue;
    const partner = partners[Math.floor(r() * partners.length)];
    const next = okOr(startPairing(s, me, partner, t, pace, r, rules));
    if (next) return [next, 2 * p.tap(r)];
  }
  return null;
}

/** When something next becomes ready (a seed opens, a sprout, leaves, a flower), or null. */
function nextEvent(s: GameState, t: number): number | null {
  const times: number[] = [];
  for (const n of s.nursery) if (n.clearing?.stage === 'pairing') times.push(n.clearing.startedAt + n.clearing.ms);
  for (const plot of s.plots) {
    if (!plot?.hatch) continue;
    if (!plot.friend) times.push(plot.plantedAt + growTime(plot));
    else if (plot.friend.raise) times.push(plot.friend.raise.leavesTapped === undefined ? plot.friend.raise.leavesAt : plot.friend.raise.flowerAt);
  }
  const later = times.filter((x) => x > t);
  return later.length ? Math.min(...later) : null;
}

/** When the spotted seed opened, or null. */
const spottedOpen = (s: GameState): number | null => {
  for (const n of s.nursery) if (n.clearing?.stage === 'hatched' && n.clearing.seedling.sport) return n.clearing.hatchedAt;
  for (const x of s.seedlings) if (x.sport) return -1;
  return null;
};

function play(p: Profile, policy: Policy, spotsAt: number, seed: number): Run {
  const r = seededRng(seed);
  const rules = rulesFor(spotsAt);
  let s = meadowStart(T0, pace, r);
  let waterBlockedFirst: number | null = null;
  let t = T0, playMs = 0, sessionStart = T0, offersTaken = 0, landedAt = -1;
  let sessionEnd = p.firstSessionMs === null ? Infinity : T0 + p.firstSessionMs;
  const goAway = () => {
    playMs += t - sessionStart;
    let back = t + p.away(r);
    const hour = new Date(back).getUTCHours(); // asleep 23:00–07:00: back at 07:00 plus a little
    if (hour >= 23 || hour < 7) back = Date.UTC(new Date(back).getUTCFullYear(), new Date(back).getUTCMonth(), new Date(back).getUTCDate() + (hour >= 23 ? 1 : 0), 7) + r() * 30 * MIN;
    t = back;
    sessionStart = t;
    sessionEnd = t + p.sessionMs;
    s = openGame(settle(s, t), t, r);
  };
  for (let steps = 0; steps < 5000 && t - T0 < 30 * 24 * HOUR; steps++) {
    s = settle(s, t);
    const opened = spottedOpen(s);
    if (opened !== null) {
      landedAt = opened < 0 ? t : opened;
      playMs += t - sessionStart;
      return { landedAt: landedAt - T0, seenAt: t - T0, playMs, pairings: s.pairings ?? 0, offersTaken, waterBlockedFirst };
    }
    if (t >= sessionEnd) { goAway(); continue; }
    const given = s.gardener?.given.length ?? 0;
    const did = act(s, t, p, policy, r, rules);
    if (did) {
      const [next, ms] = did;
      if (process.env.TRACE === '1') console.log(`${((t - T0) / MIN).toFixed(2)}m p=${next.pairings ?? 0} spots=${JSON.stringify(next.nursery.map((n) => n.clearing?.stage ?? '-'))} tray=${next.seedlings.length} beds=${next.plots.map((x, i) => (next.owned[i] ? (x ? (x.friend ? (x.friend.raise ? raiseStage(x.friend.raise, t).kind : 'f') : 'seed') : 'free') : '')).filter(Boolean).join(',')} yours=${yours(next).length} pat=${JSON.stringify(next.seedlings.map((x) => x.pattern?.kind))}`);
      if ((next.gardener?.given.length ?? 0) > given && given > 0) offersTaken++;
      s = stayInGame(next, t + ms, ms, r);
      t += ms;
      continue;
    }
    const due = nextEvent(s, t);
    const wet = waterWait ? waterReadyAt(s, t, waterWait) : null;
    if (waterWait) { waterBlockedFirst ??= t - T0; waterWait = 0; }
    const ev = due === null ? wet : wet === null ? due : Math.min(due, wet);
    if (ev === null) { goAway(); continue; } // nothing will happen until a return (only an offer can unstick it)
    if (p.leaveIfWaitOver !== null && ev - t >= p.leaveIfWaitOver) { goAway(); continue; }
    const wait = ev - t + p.react(r);
    s = stayInGame(s, t + wait, wait, r);
    t += wait;
  }
  throw new Error(`${p.id}/${policy}/${spotsAt}: spots never landed (refusals: ${[...blocked].join("; ")})`);
}

// ---------------------------------------------------------------- report
const RUNS = Number(process.env.RUNS ?? 30);
const counts = process.env.SPOTS_AT ? [Number(process.env.SPOTS_AT)] : [4, 5, 6, 7, 8, 10];
const fmt = (ms: number) => (ms >= 2 * HOUR ? `${(ms / HOUR).toFixed(1)} h` : `${(ms / MIN).toFixed(1)} m`);
const pct = (xs: number[], q: number) => [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(q * xs.length))];

console.log(`spotsAt | profile  | policy | play-min med (p10–p90) | wall-clock to seen med | pairings when seen | G1 taken | runs short of 💧 (first, med)`);
for (const n of counts) {
  for (const p of PROFILES) {
    for (const policy of POLICIES) {
      const runs = Array.from({ length: p.id === 'eager' ? 1 : RUNS }, (_, i) => play(p, policy, n, 1000 + i));
      const play_ = runs.map((x) => x.playMs), wall = runs.map((x) => x.seenAt);
      console.log(
        `${String(n).padStart(7)} | ${p.id.padEnd(8)} | ${policy.padEnd(6)} | ${fmt(pct(play_, 0.5)).padStart(7)} (${fmt(pct(play_, 0.1))}–${fmt(pct(play_, 0.9))})`
        + ` | ${fmt(pct(wall, 0.5)).padStart(8)} | ${pct(runs.map((x) => x.pairings), 0.5)} | ${pct(runs.map((x) => x.offersTaken), 0.5)}`
        + ` | ${(() => { const w = runs.flatMap((x) => (x.waterBlockedFirst === null ? [] : [x.waterBlockedFirst])); return w.length ? `${w.length}/${runs.length} at ${fmt(pct(w, 0.5))}` : '-'; })()}`,
      );
    }
  }
}
