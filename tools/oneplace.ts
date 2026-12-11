// One place (D225), modelled before it's built: the timing pass's run 0 and run 1 (D226; Desire's
// design/proposals/2026-12-11-timing-flow.md, "Numbers for Simon"). Plays the built rules on main for everything up to
// the pod's open (bees B4-1, the stowaway D216, the pod and two copies D221–D224, G1 offers), then models D225's cradle
// row in the sim (src/ isn't changed; recheck against Devin's build when it lands):
//   - the pod's pick plants the seed at once in the row (no beds, no tray cap); a stowaway takes the next place;
//   - sprout at MEADOW_START.childGrowMs, then name (a tap); the leaves come on their own (no tap, L1);
//   - the bloom is a tap once the flower time (from planting) is up; then the friend is in the Meadow and can pair;
//   - a pod can raise none (D228), used only by the choosy policy.
// Raise times by friends planted so far: RAISE=today (3 min, then 10; run 0), flat5 (5 min), early (3,3,3,3,5,10 min; D227).
// Deterministic: every roll comes from a seeded rng.
// Run: npx tsx tools/oneplace.ts                (run 0: milestones, row length, friends and near-twins to day 7; ~1 min)
//      RAISE=early npx tsx tools/oneplace.ts    (run 1)   BEES=5,15 (run 2: bee arrivals after these pairings)
//      GIFTS=1 GIFT=e1|e2|g1 RAISE=early DAYS=3 POLICIES=wander,one,chase,loyal npx tsx tools/oneplace.ts   (P7 gifts)
//      CORES=1 CORE=A|C|Cgen GIFT=e1 POLICIES=wander,chase,choosy,one npx tsx tools/oneplace.ts   (the rethink's cores)
//      D229=0 (bees as B4-1, not capped by bloomed friends)
//      P8=gen|max RAISE=early npx tsx tools/oneplace.ts   (Desire's P8: pollination time by generation; base = as built)   RUNS=10 (default 30)   TRACE=returner:chase (one run's log)
// Report: design/sim/2026-12-11-one-place-run0.md

import { FIRST_FRIEND, MEADOW_START, PATTERN_RING, PLAY_PACE, type PatternId } from '../src/game/content';
import type { Rng } from '../src/game/colour';
import { colourName } from '../src/game/colourNames';
import { isElder } from '../src/game/family';
import { newGift } from '../src/game/gifts';
import { changeMothers, newMother } from '../src/game/mothers';
import { meadowStart } from '../src/game/meadowStart';
import { freeBee, homeBees } from '../src/game/bees';
import { seedlingsIn } from '../src/game/nursery';
import { pairPartners, startPairing, type PairingRules } from '../src/game/pairing';
import { podPreview, shownKind, type Pattern, type PatternCopies } from '../src/game/patterns';
import { offeredElders, takeElderSeed } from '../src/game/elderSeeds';
import { openGame, stayInGame } from '../src/game/returns';
import { takeSeedling } from '../src/game/seedlings';
import { rollPod, type Seedling } from '../src/game/hatch';
import { seededRng } from '../src/game/seededRng';
import { settle } from '../src/game/settle';
import type { GameState, Result } from '../src/game/state';

const SEC = 1000, MIN = 60 * SEC, HOUR = 60 * MIN, DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 12, 8, 0); // first open d1 08:00; asleep 23:00–07:00
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const BEES: { start: number; after: readonly number[] } = process.env.BEES ? { start: MEADOW_START.bees.start, after: process.env.BEES.split(',').map(Number) } : MEADOW_START.bees;
const rules: PairingRules = { ladder: MEADOW_START.pairingLadderMs, bees: BEES, voices: FIRST_FRIEND.voices, spotsAt: FIRST_FRIEND.spotsAtPairing };
const RAISES: Record<string, number[]> = { today: [3, 10], flat5: [5], early: [3, 3, 3, 3, 5, 10], one: [1] };

/**
 * The rethink's cores (Desire, design/proposals/2026-12-11-rethink-from-play.md; no numbers given, so these are Simon's
 * [PLACEHOLDER] proposals): CORE=A, the slow clock: the bee ladder goes on into hours (10 s, 30 s, 1, 2, 5, 10, 30 min,
 * 1, 2, 4 h), raise A-early. CORE=C, the bloom clock: every pairing 10 s, raise 1 min, and after each pairing both
 * parents rest (elders too) by how many pairings they've had: 5 min, 30 min, 1 h, then 4 h. CORE=Cgen: the same, but the
 * rest is by the parent's generation (elders and gen 1: 5 min, gen 2: 30 min, gen 3: 1 h, gen 4+: 4 h; KC's "by
 * generation"). Unset: as built (today's numbers).
 */
const CORE = process.env.CORE ?? '';
const LADDERS: Record<string, number[]> = {
  A: [10 * SEC, 30 * SEC, MIN, 2 * MIN, 5 * MIN, 10 * MIN, 30 * MIN, HOUR, 2 * HOUR, 4 * HOUR],
  C: [10 * SEC], Cgen: [10 * SEC], Cbee: [10 * SEC],
};
if (LADDERS[CORE]) { const l = MEADOW_START.pairingLadderMs as number[]; l.length = 0; l.push(...LADDERS[CORE]); }
const REST_LADDER = [5 * MIN, 30 * MIN, HOUR, 4 * HOUR];
/**
 * FAST=1: KC's 1× opening note (first seed and sprout near-instant, first flower well under 2 min): the first pairing
 * rung and the sprout take 1 s, and the raise ladder's first rung 1 min. Leaves are already tapless here (D225).
 */
const FAST = process.env.FAST === '1';
if (FAST) {
  const l = MEADOW_START.pairingLadderMs as number[];
  if (l.length === 1) l.unshift(SEC); else l[0] = SEC;
  (MEADOW_START as { childGrowMs: number }).childGrowMs = SEC;
}
const RESTS = CORE === 'C' || CORE === 'Cgen' || CORE === 'Cbee';
/**
 * CORE=Cbee: C plus a resting hive. After each flight (10 s, so the reveal stays in the visit) the bee rests on the same
 * ladder by its own flights (5 min, 30 min, 1 h, then 4 h). Bees are slots here, not individuals. [PLACEHOLDER: Simon]
 */
const beeRest: number[] = [], beeFlights: number[] = [];
/** The hive's rest by a bee's flights (minutes, BEE_REST=0,0,0,5,30,60,240 for a free opening); default the friends' ladder. */
const BEE_REST = process.env.BEE_REST ? process.env.BEE_REST.split(',').map((m: string) => Number(m) * MIN) : REST_LADDER;
function restBee(t: number) {
  if (CORE !== 'Cbee') return;
  let i = beeRest.findIndex((u) => u <= t);
  if (i < 0) { i = beeRest.length; beeRest.push(0); beeFlights.push(0); }
  beeRest[i] = t + BEE_REST[Math.min(beeFlights[i], BEE_REST.length - 1)];
  beeFlights[i]++;
}
/** A run stops early past this many friends (C as written can grow without bound). */
const FRIEND_GUARD = Number(process.env.GUARD ?? 400);
/** Per play-through: when each plant in the Meadow blooms again, and how many pairings it has had. */
const restUntil = new Map<number, number>(), pairingsOf = new Map<number, number>();
const rested = (i: number, t: number) => (restUntil.get(i) ?? 0) <= t;
function rest(s: GameState, i: number, t: number) {
  const n = pairingsOf.get(i) ?? 0;
  pairingsOf.set(i, n + 1);
  if (!RESTS) return;
  const step = CORE === 'Cgen' ? Math.max(0, generation(s, i) - 1) : n;
  restUntil.set(i, t + REST_LADDER[Math.min(step, REST_LADDER.length - 1)]);
}
const RAISE = process.env.RAISE ?? (CORE === 'A' ? 'early' : RESTS ? 'one' : 'today');
if (FAST) for (const l of Object.values(RAISES)) l[0] = Math.min(l[0], 1);
/** P8 (Desire's pod-build notes): pollination time by the seed's generation. base = the bee's rung (as built); gen = the
 * generation's rung; max = the longer of the two. A seed's generation is its deeper parent's + 1 (elders 0). */
const P8 = process.env.P8 ?? 'base';
const GEN_LADDER = [5 * SEC, 10 * SEC, 30 * SEC, 1 * MIN, 2 * MIN, 5 * MIN, 10 * MIN, 15 * MIN];
function generation(s: GameState, i: number, memo = new Map<number, number>()): number {
  const m = s.mothers![i];
  if (m.elder || !m.parents) return 0;
  if (!memo.has(i)) memo.set(i, 1 + Math.max(...m.parents.map((p) => generation(s, p, memo))));
  return memo.get(i)!;
}
const seedGeneration = (s: GameState, parents: readonly number[]) => 1 + Math.max(...parents.map((p) => generation(s, p)));
/** The pairing just placed at `at` takes its P8 time instead of the bee's rung (base: unchanged). */
function p8Time(s: GameState, at: number): GameState {
  if (P8 === 'base') return s;
  const nursery = s.nursery.map((n) => {
    const c = n.clearing;
    if (c?.stage !== 'pairing' || c.startedAt !== at) return n;
    const gen = GEN_LADDER[Math.min(seedGeneration(s, c.seedling.parents) - 1, GEN_LADDER.length - 1)];
    return { clearing: { ...c, ms: P8 === 'gen' ? gen : Math.max(gen, c.ms) } };
  });
  return { ...s, nursery };
}
const flowerMs = (plantedBefore: number) => { const l = RAISES[RAISE]; return l[Math.min(plantedBefore, l.length - 1)] * MIN; };

// ---------------------------------------------------------------- the cradle row (D225), sim-side
interface Cell { seedling: Seedling; plantedAt: number; flowerAt: number; name?: string }
interface World { s: GameState; row: Cell[]; planted: number }
const sproutAt = (c: Cell) => c.plantedAt + MEADOW_START.childGrowMs;

/** A look as the player reads it: colour name and the pattern worn. */
const lookKey = (m: { colour?: { hue: number; saturation: number; brightness: number }; pattern?: Pattern }) =>
  `${m.colour ? colourName(m.colour) : '?'}|${m.pattern?.kind ?? 'plain'}`;
const rank = (k: PatternId) => PATTERN_RING.indexOf(k);
const copiesOf = (m: { pattern?: Pattern; copies?: PatternCopies }): PatternCopies => m.copies ?? [m.pattern ?? { kind: 'plain' }, m.pattern ?? { kind: 'plain' }];
/** How much a chasing player wants a seed: the newest pattern worn, then how many pattern copies it holds. */
const seedValue = (x: { pattern?: Pattern; copies?: PatternCopies }) =>
  10 * rank(x.pattern?.kind ?? 'plain') + copiesOf(x).filter((c) => c.kind !== 'plain').length;

// ---------------------------------------------------------------- profiles and policies (as tools/flow.ts)
interface Profile {
  id: string; react: (r: Rng) => number; tap: (r: Rng) => number; name: (r: Rng) => number;
  sitIfWithin: number; stepIfWithin: number; stepAway: (r: Rng, wait: number) => number;
  sittingMs: number; firstSittingMs: number; longAway: (r: Rng) => number;
}
const between = (r: Rng, lo: number, hi: number) => lo + r() * (hi - lo);
const human = { react: (r: Rng) => between(r, 5, 20) * SEC, tap: (r: Rng) => between(r, 3, 8) * SEC, name: (r: Rng) => between(r, 15, 40) * SEC };
const PROFILES: Profile[] = [
  { id: 'eager', react: () => 2 * SEC, tap: () => 1 * SEC, name: () => 8 * SEC, sitIfWithin: 15 * MIN, stepIfWithin: 60 * MIN,
    stepAway: (r, wait) => wait + between(r, 0, 5) * MIN, sittingMs: 20 * MIN, firstSittingMs: 2 * HOUR, longAway: (r) => between(r, 1, 2) * HOUR },
  { id: 'typical', ...human, sitIfWithin: 3 * MIN, stepIfWithin: 20 * MIN, stepAway: (r) => between(r, 5, 20) * MIN,
    sittingMs: 45 * MIN, firstSittingMs: 45 * MIN, longAway: (r) => between(r, 2, 4) * HOUR },
  { id: 'returner', ...human, sitIfWithin: 1 * MIN, stepIfWithin: 0, stepAway: () => 0,
    sittingMs: 5 * MIN, firstSittingMs: 5 * MIN, longAway: (r) => between(r, 4, 8) * HOUR },
];
/**
 * wander: every bee busy, random partners, takes the pod's default seed (D224: the newest pattern).
 * chase: climbs the pattern ring: a pairing whose pod holds a new pattern always goes; otherwise one plan in flight at a
 *   time, the free pair whose best seed is most wanted; picks the most wanted seed. Spare bees stay home.
 * choosy (Desire): pairs like wander, but raises only a seed whose look (colour name + pattern worn) no friend of yours
 *   has yet (Meadow or row; the elders don't count, or the first pick would drift), the newest pattern first; else lets the whole pod drift (D228).
 */
type Policy = 'wander' | 'chase' | 'choosy' | 'one' | 'loyal';
/** one: one at a time (pairs only when no bee is out, no pod waits and the row is empty). loyal: pairs your friends only
 * with each other or the elder you picked (a dead-end check for the earned gifts). Both pair like wander otherwise. */
const POLICIES: Policy[] = (process.env.POLICIES?.split(',') as Policy[]) ?? ['wander', 'chase', 'choosy'];

/** D229: bees fly only up to the number of your bloomed friends (at least one, for the first pick). D229=0: off. */
const D229 = process.env.D229 !== '0';
const usableBees = (s: GameState, t: number) => {
  const bloomed = (s.mothers ?? []).filter((m) => !m.elder).length;
  const out = s.nursery.filter((n) => n.clearing?.stage === 'pairing').length;
  const schedule = BEES.start + BEES.after.filter((n) => (s.pairings ?? 0) >= n).length;
  const cap = D229 ? Math.min(schedule, Math.max(1, bloomed)) : schedule;
  return out + (CORE === 'Cbee' ? beeRest.filter((u) => u > t).length : 0) < cap;
};

/** The elders' gift (P7, D238): g1 = as built (an offer on a 4 h return, through a bee); e1 = a child of that elder
 * blooms; e2 = a grandchild of that elder blooms. An earned gift opens straight into the row (D232): no bee, no pairing. */
const GIFT = process.env.GIFT ?? 'g1';
function earnedGifts(s: GameState, bloomed: number): number[] {
  const given = s.gardener?.given ?? [];
  const parents: readonly number[] = s.mothers![bloomed].parents ?? [];
  return (s.mothers ?? []).flatMap((m, e) => {
    if (!m.elder || given.includes(e)) return [];
    const child = (i: number) => !!s.mothers![i].parents?.includes(e);
    const hit = GIFT === 'e1' ? parents.includes(e) : parents.some((q) => !s.mothers![q].elder && child(q));
    return hit ? [e] : [];
  });
}

const yoursFree = (s: GameState, t: number): number[] => (s.mothers ?? []).flatMap((m, i) => (!isElder(m) && !m.pairing && rested(i, t) ? [i] : []));
const partnersOf = (s: GameState, me: number, t: number) => pairPartners(s, me, t).filter((q) => rested(q, t));
const podOf = (c: { seedling: Seedling; pod?: Seedling[] }): Seedling[] => c.pod ?? [c.seedling];

function choosePair(w: World, t: number, policy: Policy, r: Rng): [number, number] | null {
  const s = w.s;
  if (policy === 'one' && (w.row.length || s.nursery.some((n) => n.clearing))) return null;
  if (policy !== 'chase' || !hasPattern(w)) {
    const picked = s.gardener?.given[0];
    for (const me of yoursFree(s, t)) {
      const partners = partnersOf(s, me, t).filter((q) => policy !== 'loyal' || !s.mothers![q].elder || q === picked);
      if (partners.length) return [me, partners[Math.floor(r() * partners.length)]];
    }
    return null;
  }
  const newest = Math.max(...familyLooks(w).map((m) => rank(m.pattern?.kind ?? 'plain')));
  let best: [number, number] | null = null, bestScore = 0, steps = false;
  for (const me of yoursFree(s, t)) {
    for (const partner of partnersOf(s, me, t)) {
      const preview = podPreview(copiesOf(s.mothers![me]), copiesOf(s.mothers![partner]));
      const isNew = preview.includes('new') && rank(shownKind(copiesOf(s.mothers![me]))) + 1 > newest;
      const score = isNew ? 1000 : Math.max(...preview.map((c) => (c === 'new' ? 0 : seedValue({ pattern: { kind: shownKind(c) }, copies: c }))));
      if (score > bestScore) { best = [me, partner]; bestScore = score; steps = isNew; }
    }
  }
  if (!best || steps) return best;
  const inFlight = s.nursery.some((n) => n.clearing?.stage === 'pairing' && n.clearing.seedling.parents.some((p) => seedValue(s.mothers![p]) > 0));
  const growing = w.row.some((c) => seedValue(c.seedling) >= bestScore);
  return inFlight || growing ? null : best;
}

/** Your family's looks: the Meadow (elders left out) and the row. */
const familyLooks = (w: World) => [...(w.s.mothers ?? []).filter((m) => !m.elder), ...w.row.map((c) => c.seedling)];
const hasPattern = (w: World) => familyLooks(w).some((m) => copiesOf(m).some((c) => c.kind !== 'plain'));

/** Which seed to raise from a pod (index into podOf), or null to let them all drift (choosy only). */
function pickSeed(w: World, seeds: Seedling[], policy: Policy): number | null {
  if (policy !== 'chase' && policy !== 'choosy') return seeds.indexOf(seeds.reduce((a, b) => (rank(b.pattern?.kind ?? 'plain') > rank(a.pattern?.kind ?? 'plain') ? b : a)));
  if (policy === 'chase') return seeds.indexOf(seeds.reduce((a, b) => (seedValue(b) > seedValue(a) ? b : a)));
  const have = new Set(familyLooks(w).map(lookKey)); // your friends (Meadow + row); the elders don't count
  const fresh = seeds.filter((x) => !have.has(lookKey(x)));
  if (!fresh.length) return null;
  return seeds.indexOf(fresh.reduce((a, b) => (seedValue(b) > seedValue(a) ? b : a)));
}

/**
 * The build's stowaway check (sport.ts familyHasPattern) can't see the sim's row, so a stowaway it adds while a friend in
 * the row already wears or carries a pattern is taken back here (D216/D224: one stowaway, while the family has none).
 */
function noSecondStowaway(w: World, s: GameState): GameState {
  if (!w.row.some((c) => copiesOf(c.seedling).some((x) => x.kind !== 'plain'))) return s;
  const nursery = s.nursery.map((n) => {
    const c = n.clearing;
    if (!c?.extras?.some((x) => x.sport)) return n;
    const extras = c.extras.filter((x) => !x.sport);
    const { extras: _, ...rest } = c;
    return { clearing: extras.length ? { ...rest, extras } : rest };
  });
  return { ...s, nursery };
}

/** One action now: [world after, ms, what], or null. */
function act(w: World, t: number, p: Profile, policy: Policy, r: Rng): [World, number, string] | null {
  const okOr = (res: Result) => { if (!res.ok) throw new Error(res.error); return res.state; };
  const s = w.s;
  if (s.gardener && s.gardener.given.length === 0) return [{ ...w, s: p8Time(okOr(takeElderSeed(s, 0, t, pace, r, rules)), t) }, p.tap(r) + 5 * SEC, 'first pick'];
  // Open a pod: the pick plants it in the row (or the whole pod drifts).
  for (let i = 0; i < s.nursery.length; i++) {
    const c = s.nursery[i].clearing;
    if (c?.stage !== 'hatched') continue;
    const seeds = podOf(c);
    const pick = pickSeed(w, seeds, policy);
    const taken = okOr(takeSeedling(s, t, i, pick ?? undefined));
    const seedling = taken.seedlings[taken.seedlings.length - 1];
    const next = { ...taken, seedlings: taken.seedlings.slice(0, -1) };
    if (pick === null) return [{ ...w, s: next }, p.tap(r) + 2 * SEC, 'drift'];
    const cell: Cell = { seedling, plantedAt: t, flowerAt: t + flowerMs(w.planted) };
    return [{ s: next, row: [...w.row, cell], planted: w.planted + 1 }, p.tap(r) + (seeds.length > 1 ? 3 * SEC : 0), seedling.sport ? 'plant stowaway' : 'plant'];
  }
  for (let i = 0; i < w.row.length; i++) {
    const c = w.row[i];
    if (!c.name && t >= sproutAt(c)) {
      const row = w.row.slice(); row[i] = { ...c, name: 'Fern' };
      return [{ ...w, row }, p.name(r), 'name'];
    }
    if (c.name && t >= c.flowerAt) {
      const x = c.seedling;
      const mother = newMother({ name: c.name, personality: x.personality, plant: x.plant, colour: x.colour, pattern: x.pattern, copies: x.copies, parents: x.parents, since: c.plantedAt }, newGift(t, pace, r), t, pace);
      let row = w.row.filter((_, j) => j !== i), planted = w.planted;
      let next = changeMothers(s, t, [...(s.mothers ?? []), mother]);
      const gifts = GIFT === 'g1' ? [] : earnedGifts(next, next.mothers!.length - 1);
      for (const e of gifts) {
        const seedling = rollPod(next.mothers!, [e, e], r, rules.voices)[0];
        row = [...row, { seedling, plantedAt: t, flowerAt: t + flowerMs(planted) }];
        planted++;
        next = { ...next, gardener: { given: [...next.gardener!.given, e] } };
      }
      const what = x.pattern?.kind === 'spots' ? 'bloom (spotted)' : 'bloom';
      return [{ ...w, row, planted, s: next }, p.tap(r), gifts.length ? `${what} +gift×${gifts.length}` : what];
    }
  }
  if (!usableBees(s, t)) return null;
  if (GIFT === 'g1') for (const elder of offeredElders(s)) return [{ ...w, s: p8Time(noSecondStowaway(w, okOr(takeElderSeed(s, elder, t, pace, r, rules))), t) }, p.tap(r) + 5 * SEC, 'G1 offer'];
  const pair = choosePair(w, t, policy, r);
  if (pair) { rest(s, pair[0], t); rest(s, pair[1], t); restBee(t); }
  if (pair) return [{ ...w, s: p8Time(noSecondStowaway(w, okOr(startPairing(s, pair[0], pair[1], t, pace, r, rules))), t) }, 2 * p.tap(r), 'pair'];
  return null;
}

function nextEvent(w: World, t: number): number | null {
  const ev: number[] = [];
  for (const n of w.s.nursery) if (n.clearing?.stage === 'pairing') ev.push(n.clearing.startedAt + n.clearing.ms);
  for (const c of w.row) ev.push(c.name ? c.flowerAt : sproutAt(c));
  // A friend's rest ending is news only when a bee could fly (Cbee); a bee's rest ending always is.
  for (const until of [...(CORE !== 'Cbee' || usableBees(w.s, t) ? restUntil.values() : []), ...beeRest]) ev.push(until);
  const later = ev.filter((x) => x > t);
  return later.length ? Math.min(...later) : null;
}

/** Row cells: pods waiting to open, friends growing, plus a ghost cell per bee in flight. */
const rowCells = (w: World) => ({
  cells: w.s.nursery.filter((n) => n.clearing?.stage === 'hatched').length + w.row.length,
  ghosts: w.s.nursery.filter((n) => n.clearing?.stage === 'pairing').length,
});
function waiting(w: World, t: number): string {
  const pods = w.s.nursery.filter((n) => n.clearing?.stage === 'hatched').length;
  const toName = w.row.filter((c) => !c.name && t >= sproutAt(c)).length, toBloom = w.row.filter((c) => c.name && t >= c.flowerAt).length;
  const bees = homeBees(w.s, rules).length;
  return [pods && `${pods} pod`, toName && `${toName} name`, toBloom && `${toBloom} bloom`, w.s.gardener?.offer !== undefined && 'offer', bees && `${bees} bee home`].filter(Boolean).join(', ') || '-';
}

/** How many of these share their look with at least one other. */
function twinCount(looks: string[]): number {
  const g = new Map<string, number>();
  for (const k of looks) g.set(k, (g.get(k) ?? 0) + 1);
  return [...g.values()].filter((n) => n > 1).reduce((a, n) => a + n, 0);
}

// ---------------------------------------------------------------- one play-through
const MILESTONES = ['stowaway', 'spottedBlooms', 'stripes', 'rings', 'patches'] as const;
type Milestone = (typeof MILESTONES)[number];
interface Run {
  at: Partial<Record<Milestone, number>>; playAt: Partial<Record<Milestone, number>>;
  friends: number[]; twins: number[]; looks: number[]; drifted: number[]; // at 23:00 on days 1, 3, 7
  rowSamples: number[]; rowAtOpens: number[]; ghostPeak: number; gifts: { at: number; play: number; visit: number; sitting: number }[]; pairsD3: number;
  /** Per visit (days 1–7): pods opened; pairings whose pod opened in the visit they were made; visits with nothing to do. */
  idle10: number; capped: boolean; visitReveals: number[]; sameVisit: number; podsOpened: number; emptyVisits: number; visits: number; shallowD3: number; deepestD7: number; opensDay1: number; playDay1: number; idleDay1: number;
}
const SNAP_DAYS = [1, 3, 7];

function play(p: Profile, policy: Policy, seed: number, trace = false): Run {
  const r = seededRng(seed);
  restUntil.clear(); pairingsOf.clear(); beeRest.length = 0; beeFlights.length = 0;
  let w: World = { s: meadowStart(T0, pace, r), row: [], planted: 0 };
  let visit = 1, sitting = 1, fresh = false;
  const madeIn = new Map<number, number>(); // pod's opening time → the visit its pairing was made in
  let t = T0, playMs = 0, openedAt = T0, sittingStart = T0, sittingMs = p.firstSittingMs, drifted = 0, rowT = T0 + 23 * HOUR;
  const run: Run = { at: {}, playAt: {}, friends: [], twins: [], looks: [], drifted: [], rowSamples: [], rowAtOpens: [], ghostPeak: 0, gifts: [], idle10: 0, capped: false, visitReveals: [0], sameVisit: 0, podsOpened: 0, emptyVisits: 0, visits: 1, pairsD3: 0, shallowD3: 0, deepestD7: 0, opensDay1: 1, playDay1: 0, idleDay1: 0 };
  const snaps = SNAP_DAYS.map((d) => T0 + (d - 1) * DAY + 15 * HOUR);
  const log = (msg: string) => { if (trace) console.log(`  d${Math.floor((t - T0 + 8 * HOUR) / DAY) + 1} ${new Date(t).toISOString().slice(11, 16)} ${msg}`); };
  const mark = (k: Milestone) => { if (run.at[k] === undefined) { run.at[k] = t - T0; run.playAt[k] = playMs + t - openedAt; log(`** ${k}`); } };
  const sampleTo = (to: number) => {
    for (; rowT <= to && rowT < T0 + 6 * DAY + 15 * HOUR; rowT += 10 * MIN) {
      const ww = { ...w, s: settle(w.s, rowT) };
      const { cells, ghosts } = rowCells(ww);
      run.rowSamples.push(cells + ghosts);
      run.ghostPeak = Math.max(run.ghostPeak, ghosts);
    }
    while (snaps.length && snaps[0] <= to) {
      snaps.shift();
      const looks = familyLooks(w).map(lookKey);
      run.deepestD7 = Math.max(0, ...(w.s.mothers ?? []).map((_, i) => generation(w.s, i)), ...w.row.map((c) => seedGeneration(w.s, c.seedling.parents)));
      run.friends.push(looks.length); run.twins.push(twinCount(looks)); run.looks.push(new Set(looks).size); run.drifted.push(drifted);
    }
  };
  const away = (ms: number) => {
    playMs += t - openedAt;
    if (t < T0 + 15 * HOUR) run.playDay1 += Math.min(t, T0 + 15 * HOUR) - openedAt;
    let back = t + ms;
    const d = new Date(back), h = d.getUTCHours();
    if (h >= 23 || h < 7) back = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + (h >= 23 ? 1 : 0), 7) + r() * 60 * MIN;
    sampleTo(back);
    t = back; openedAt = t;
    w = { ...w, s: openGame(settle(w.s, t), t, r) };
    visit++; run.visits++; run.visitReveals.push(0); fresh = true;
    if (t < T0 + 15 * HOUR) run.opensDay1++;
    if (t >= T0 + 23 * HOUR && t < T0 + 6 * DAY + 15 * HOUR) { const { cells, ghosts } = rowCells(w); run.rowAtOpens.push(cells + ghosts); }
    log(`open: ${waiting(w, t)}`);
  };
  for (let steps = 0; steps < 500000 && t < T0 + (process.env.DAYS ? Number(process.env.DAYS) - 1 : 6) * DAY + 15 * HOUR; steps++) {
    w = { ...w, s: settle(w.s, t) };
    for (const n of w.s.nursery) {
      if (n.clearing?.stage !== 'hatched') continue;
      for (const x of [...podOf(n.clearing), ...seedlingsIn(n.clearing).slice(1)]) {
        if (x.sport) mark('stowaway');
        const k = rank(x.pattern?.kind ?? 'plain');
        if (k >= rank('stripes')) mark('stripes');
        if (k >= rank('rings')) mark('rings');
        if (k >= rank('patches')) mark('patches');
      }
    }
    if ((w.s.mothers?.length ?? 0) > FRIEND_GUARD) {
      run.capped = true;
      const looks = familyLooks(w).map(lookKey); // the remaining snapshots read as lower bounds
      while (run.friends.length < SNAP_DAYS.length) { run.friends.push(looks.length); run.twins.push(twinCount(looks)); run.looks.push(new Set(looks).size); run.drifted.push(drifted); }
      break;
    }
    const did = act(w, t, p, policy, r);
    if (fresh && !did) run.emptyVisits++;
    fresh = false;
    if (did) {
      const [next, ms, what] = did;
      if (what === 'pair' || what === 'first pick') {
        const c = next.s.nursery.find((n) => n.clearing?.stage === 'pairing' && n.clearing.startedAt === t)?.clearing;
        if (c?.stage === 'pairing') madeIn.set(c.startedAt + c.ms, visit);
      }
      if (what === 'plant' || what === 'drift') {
        const opened = w.s.nursery.map((n) => n.clearing).find((c) => c?.stage === 'hatched');
        run.visitReveals[run.visitReveals.length - 1]++; run.podsOpened++;
        if (opened?.stage === 'hatched' && madeIn.get(opened.hatchedAt) === visit) run.sameVisit++;
      }
      if (what.startsWith('bloom (spotted)')) mark('spottedBlooms');
      const g1 = what === 'G1 offer', earned = /gift×(\d)/.exec(what);
      for (let k = 0; k < (g1 ? 1 : earned ? Number(earned[1]) : 0); k++) run.gifts.push({ at: t - T0, play: playMs + t - openedAt, visit, sitting });
      if (what === 'drift') drifted++;
      if (what === 'pair' && t < T0 + 2 * DAY + 15 * HOUR) {
        const c = next.s.nursery.find((n) => n.clearing?.stage === 'pairing' && n.clearing.startedAt === t)!.clearing!;
        run.pairsD3++;
        if (c.seedling.parents.some((q) => generation(next.s, q) <= 1)) run.shallowD3++;
      }
      log(what);
      sampleTo(t + ms);
      w = { ...next, s: stayInGame(next.s, t + ms, ms, r) };
      t += ms;
      continue;
    }
    const ev = nextEvent(w, t);
    const wait = ev === null ? Infinity : ev - t;
    const over = t - sittingStart >= sittingMs;
    if (wait <= p.sitIfWithin && !over) {
      const pause = wait + p.react(r);
      if (t < T0 + 15 * HOUR) run.idleDay1 += pause;
      const played = playMs + t - openedAt;
      if (played < 10 * MIN) run.idle10 += Math.min(pause, 10 * MIN - played);
      sampleTo(t + pause);
      w = { ...w, s: stayInGame(w.s, t + pause, pause, r) };
      t += pause;
      continue;
    }
    if (wait <= p.stepIfWithin && !over) { log('step away'); away(p.stepAway(r, wait)); continue; }
    log(`leave (next in ${wait === Infinity ? '-' : Math.round(wait / MIN) + 'm'})`);
    away(p.longAway(r));
    sittingStart = t; sittingMs = p.sittingMs; sitting++;
  }
  sampleTo(T0 + 7 * DAY);
  return run;
}

// ---------------------------------------------------------------- report
const RUNS = Number(process.env.RUNS ?? 30);
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
const med = (xs: number[]) => (xs.length ? sorted(xs)[Math.floor(xs.length / 2)] : NaN);
const pct = (xs: number[], q: number) => sorted(xs)[Math.min(xs.length - 1, Math.floor(q * xs.length))];
const when = (ms: number) => { const d = new Date(T0 + ms); return `d${Math.floor((ms + 8 * HOUR) / DAY) + 1} ${d.toISOString().slice(11, 16)}`; };
const dur = (ms: number) => (ms >= 2 * HOUR ? `${(ms / HOUR).toFixed(1)}h` : `${Math.round(ms / MIN)}m`);

function report() {
  console.log(`One place (D225, sim-side) + pod (main); P8 ${P8}; bees ${BEES.start} + after ${BEES.after.join(',')}; raise ${RAISE} (${RAISES[RAISE].join(',')} min); ${RUNS} runs per cell; first open d1 08:00`);
  console.log(`profile/policy   | ${MILESTONES.join(' | ')}   (median wall [play-min], 'k/N' = runs that got there by d7)`);
  const all: [string, Run[]][] = [];
  for (const p of PROFILES) for (const policy of POLICIES) {
    const runs = Array.from({ length: RUNS }, (_, i) => play(p, policy, 1000 + i));
    all.push([`${p.id}/${policy}`, runs]);
    const cells = MILESTONES.map((k) => {
      const got = runs.filter((x) => x.at[k] !== undefined);
      if (!got.length) return 'none';
      const m = med(got.map((x) => x.at[k]!));
      return `${dur(m)} ${when(m)} [${Math.round(med(got.map((x) => x.playAt[k]!)) / MIN)}]${got.length < runs.length ? ` ${got.length}/${runs.length}` : ''}`;
    });
    console.log(`${`${p.id}/${policy}`.padEnd(16)} | ${cells.join(' | ')}`);
  }
  console.log('\nRow (cells: pods waiting + growing + bee ghosts), d2 07:00–d7 23:00 | friends (near-twins) [distinct looks] at d1/d3/d7 | pods drifted d7 | day 1: opens, play min, idle min | shallow pairings by d3 (elder or gen-1 parent) | deepest gen d7');
  for (const [key, runs] of all) {
    const rs = runs.flatMap((x) => x.rowSamples), ro = runs.flatMap((x) => x.rowAtOpens);
    const snap = (i: number) => `${med(runs.map((x) => x.friends[i]))} (${med(runs.map((x) => x.twins[i]))}) [${med(runs.map((x) => x.looks[i]))}]`;
    console.log(`${key.padEnd(16)} | med ${med(rs)}, p90 ${pct(rs, 0.9)}, peak ${Math.max(...rs)}; at opens med ${med(ro)}, peak ${Math.max(...ro)}`
      + ` | ${SNAP_DAYS.map((_, i) => snap(i)).join(' / ')} | ${med(runs.map((x) => x.drifted[2]))}`
      + ` | ${med(runs.map((x) => x.opensDay1))}, ${Math.round(med(runs.map((x) => x.playDay1)) / MIN)}, ${Math.round(med(runs.map((x) => x.idleDay1)) / MIN)}`
      + ` | ${Math.round((100 * runs.reduce((a, x) => a + x.shallowD3, 0)) / Math.max(1, runs.reduce((a, x) => a + x.pairsD3, 0)))}% of ${med(runs.map((x) => x.pairsD3))} | ${med(runs.map((x) => x.deepestD7))}`);
  }
}

/** P7: when the two gifts land, on which visit and sitting; spots and stripes timing (GIFTS=1). */
function giftReport() {
  console.log(`Gifts: ${GIFT}; raise ${RAISE}; D229 ${D229 ? 'on' : 'off'}; ${RUNS} runs; medians. gift n: clock [play-min] visit/sitting, 'inFirst' = runs with it in the first sitting`);
  for (const p of PROFILES) for (const policy of POLICIES) {
    const runs = Array.from({ length: RUNS }, (_, i) => play(p, policy, 1000 + i));
    const gift = (n: number) => {
      const got = runs.filter((x) => x.gifts.length > n).map((x) => x.gifts[n]);
      if (!got.length) return 'never'.padEnd(34);
      const m = med(got.map((g) => g.at));
      return `${when(m)} [${Math.round(med(got.map((g) => g.play)) / MIN)}] v${med(got.map((g) => g.visit))}/s${med(got.map((g) => g.sitting))} inFirst ${got.filter((g) => g.sitting === 1).length}/${runs.length}${got.length < runs.length ? ` got ${got.length}` : ''}`;
    };
    const ms = (k: Milestone) => { const got = runs.filter((x) => x.at[k] !== undefined); return got.length ? `${dur(med(got.map((x) => x.at[k]!)))}${got.length < runs.length ? ` (${got.length}/${runs.length})` : ''}` : 'none'; };
    console.log(`${`${p.id}/${policy}`.padEnd(16)} | gift1 ${gift(0)} | gift2 ${gift(1)} | stowaway ${ms('stowaway')} spotted ${ms('spottedBlooms')} stripes ${ms('stripes')}`);
  }
}

/** The rethink: core A vs C (CORES=1 CORE=A|C|Cgen GIFT=e1). */
function coreReport() {
  console.log(`Core ${CORE || 'as built'}${FAST ? ' + fast opening' : ''}; raise ${RAISES[RAISE].join(',')} min; ladder ${MEADOW_START.pairingLadderMs.map((x) => (x >= HOUR ? x / HOUR + 'h' : x >= MIN ? x / MIN + 'm' : x / SEC + 's')).join(',')}; rest ${RESTS ? (CORE === 'Cgen' ? 'by generation' : 'by pairings') : 'none'}; gift ${GIFT}; D229 ${D229 ? 'on' : 'off'}; ${RUNS} runs, medians`);
  console.log('profile/policy | idle of first 10 play-min | spots blooms | stripes | rings | visits/day (d1, d2–7) | reveals/visit med (p90) | pods opened same visit as pairing | empty visits | idle open min d1 | play min d1 | row med/peak | friends (twins) d1/d3/d7');
  for (const p of PROFILES) for (const policy of POLICIES) {
    const runs = Array.from({ length: RUNS }, (_, i) => play(p, policy, 1000 + i));
    const ms = (k: Milestone) => { const got = runs.filter((x) => x.at[k] !== undefined); return got.length ? `${dur(med(got.map((x) => x.at[k]!)))}${got.length < runs.length ? ` (${got.length}/${runs.length})` : ''}` : 'none'; };
    const rv = runs.flatMap((x) => x.visitReveals), rs = runs.flatMap((x) => x.rowSamples);
    const sum = (f: (x: Run) => number) => runs.reduce((a, x) => a + f(x), 0);
    const snap = (i: number) => `${med(runs.map((x) => x.friends[i]))} (${med(runs.map((x) => x.twins[i]))})`;
    console.log(`${`${p.id}/${policy}`.padEnd(16)} | ${(med(runs.map((x) => x.idle10)) / MIN).toFixed(1)}m | ${ms('spottedBlooms')} | ${ms('stripes')} | ${ms('rings')}`
      + ` | ${med(runs.map((x) => x.opensDay1))}, ${(med(runs.map((x) => x.visits - x.opensDay1)) / 6).toFixed(1)}`
      + ` | ${med(rv)} (${pct(rv, 0.9)}) | ${Math.round((100 * sum((x) => x.sameVisit)) / Math.max(1, sum((x) => x.podsOpened)))}%`
      + ` | ${Math.round((100 * sum((x) => x.emptyVisits)) / sum((x) => x.visits))}% | ${Math.round(med(runs.map((x) => x.idleDay1)) / MIN)} | ${Math.round(med(runs.map((x) => x.playDay1)) / MIN)}`
      + ` | ${med(rs)}/${Math.max(...rs)} | ${[0, 1, 2].map(snap).join(' / ')}${runs.some((x) => x.capped) ? ` | ${runs.filter((x) => x.capped).length} runs stopped past ${FRIEND_GUARD} friends` : ''}`);
  }
}

const traceArg = process.env.TRACE;
if (traceArg) {
  const [id, policy] = traceArg.split(':');
  play(PROFILES.find((x) => x.id === id)!, (policy ?? 'chase') as Policy, Number(process.env.SEED ?? 1000), true);
} else if (process.env.GIFTS === '1') giftReport();
else if (process.env.CORES === '1') coreReport();
else report();
