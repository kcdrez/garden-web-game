// Do Desmond's first-session timelines hit their pacing targets? (#109, #110; brief design/briefs/2026-12-11-first-session-and-care.md)
// A MODEL of the design, not the built game: nothing from src/ (those rules are about to change).
// Source of every number: design/proposals/2026-12-11-first-session-and-care.md (§3 skeleton; options A, B, C).
// Assumptions are marked [ASSUMPTION Sx] and listed in the report.
// Run: npx tsx tools/progression/firstSession.ts            (all tables, ~25 s; T3 tending + day 1 last; RUNS_DAY=10)
//      TRACE=B:typical npx tsx tools/progression/firstSession.ts   (one run's event log; variant:profile)
// Reports: design/sim/2026-12-11-first-session.md, design/sim/2026-12-11-pest-tending.md (T3 + helper)
// Deterministic: every draw comes from a seeded rng (seed = run index).

let TPS = 10; // ticks per second: 0.1 s for the first session; 1 s for day-long runs
const T = (sec: number) => Math.round(sec * TPS);
const sec = (ticks: number) => ticks / TPS;

// ------------------------------------------------------------------ the design's numbers (proposal §3)
/** Seed → sprout, sprout → leaves, leaves → bud, bud → bloom, by friend number (2, 3, 4). Friend 1 is special. */
const LADDER: Record<number, [number, number, number, number]> = {
  2: [10, 20, 30, 40],
  3: [15, 30, 45, 60],
  4: [20, 45, 60, 90],
};
/** [ASSUMPTION S1] friend 5+: "the core's ladder (D240)" has no stage split yet; friend 4's ladder ×1.5. Only touches 5–10 min. */
const LADDER_5: [number, number, number, number] = [30, 68, 90, 135];
/** [ASSUMPTION S9] day-1 runs only: friend n ≥ 5 grows up in friend 4's 3:35 × 1.6^(n−4), capped at 3 h, split in friend 4's
 *  proportions; flights after 3 min climb the slow core's rungs (5, 10, 15, 30 min, 1, 2, 4 h). One bee all day. */
const dayLadder = (n: number): [number, number, number, number] => {
  const total = Math.min(3 * 3600, 215 * 1.6 ** (n - 4));
  return [20, 45, 60, 90].map((x) => (x / 215) * total) as [number, number, number, number];
};
const DAY_FLIGHTS = [10, 150, 180, 300, 600, 900, 1800, 3600, 7200, 14400];
const FIRST_SPROUT = 3; // friend 1: the elder's seed opens at once, sprouts in 3 s
const FIRST_BLOOM_AFTER_NAME = 6; // Desmond; KC's was 4 s after the sprout
/** Flights of the one bee: 10 s, 2:30, 3 min, then [ASSUMPTION S2] the slow core's next rungs (5, 10 min). */
const FLIGHTS = [10, 150, 180, 300, 600];
const PEST_AFTER = 10; // B, C: s into the leaves stage
/** [ASSUMPTION S8] each pest lands 10 s into its stage (Desmond gives the leaves' 10 s only); 'late' = tapped 30 s after it lands. */
const PEST2_AFTER = Number(process.env.THIRST_AT ?? 10), LATE = 30;
/** Desmond's slowdown by pests on at once (cap 3) [PLACEHOLDER: Simon]; the coordinator's first placeholder for comparison. */
const DESIRE_SLOW = [0, 0.10, 0.22, 0.36], STEEP_SLOW = [0, 0.10, 0.25, 0.45];
const WISH_AFTER = 15; // B: s into the bud stage
/** [ASSUMPTION S3] the Meadow butterfly "now and then": first 30 s after the 2nd bloom (Desmond's 2:40), then every 2 min, stays 15 s. */
const BUTTERFLY_FIRST = 30, BUTTERFLY_EVERY = 120, BUTTERFLY_STAYS = 15;
/** [ASSUMPTION S4] the elders' greeting plays during the naming (no time of its own); a watcher's two lines add 2 s to
 *  the stage moment they come with, or (variant talkMid) arrive mid-stage and stay readable 10 s. */
const TALK = 2, LINE_STAYS = 10;
const ELDERS = ['Old Rowan', 'Old Linden', 'Old Yew'];
const PICKED = 'Old Yew'; // Desmond's table: the player picks Old Yew; Rowan and Linden keep bundles (D243)
const VISIT_ORDER = ['Old Rowan', 'Old Linden', 'Old Yew']; // Desmond's table order, then repeating
const NAMES = ['Fern', 'Plum', 'Bramble', 'Moss', 'Sorrel', 'Wren', 'Clover', 'Tansy'];

// ------------------------------------------------------------------ variants
interface Variant {
  id: string;
  pest: boolean; pestPauses: boolean; wish: boolean; butterfly: boolean;
  watchers: 'none' | 'elder' | 'friend';
  firstBloom: 'name6' | 'sprout4';
  flights: number[];
  scale: number; // stage ladder ×
  talkMid: boolean; // C: the watcher's lines halfway through leaves and bud (a proposal), not at the stage change
  ladder: Record<number, [number, number, number, number]>; // per-friend overrides of LADDER (proposals)
  wishAfter: number;
  /** KC 2026-12-11: an untended pest SLOWS growth (no pause). Desmond's "Pests that slow, not pause": at most one pest per
   *  stage from friend 2 on (1 = leaves; 2 = leaves + bud, the slice; 3 = sprout + leaves + bud); the slowdown by how
   *  many are on at once, read as speed (10% slower = grows at 90%) or time (+10%); when the player taps; and Desmond's
   *  guard: pests land only while the game is open (one due while away doesn't land). */
  pests: number; slow: number[]; slowAs: 'speed' | 'time'; tend: 'now' | 'late' | 'never'; openOnly: boolean;
  /** Desmond's "Tending that isn't a chore" (T3 with T1's helper): pests by stage on friend 2+ (every stage, or every
   *  second stage the garden reaches), early in it, any time (open or closed), cap 3 per friend; tapping sends a helper,
   *  busy max(tendBase, tendFrac × the stage) per pest; untended at the bloom → a mark; all pests leave at the bloom.
   *  helpers: 1, or a 2nd at the first spots (the 4th pairing's seed, FIRST_FRIEND.spotsAtPairing). */
  t3: false | { every: number; tendBase: number; tendFrac: number; secondHelperAtSpots: boolean; tendAll: boolean; leavesWithStage?: boolean; markIfSeen?: boolean; tendFirst?: boolean };
  dayLadder: boolean; // [ASSUMPTION S9] friends 5+ and flights lengthen toward hours (day-1 runs)
}
const base: Variant = { id: 'A', pest: false, pestPauses: false, wish: false, butterfly: false, watchers: 'none', firstBloom: 'name6', flights: FLIGHTS, scale: 1, talkMid: false, ladder: {}, wishAfter: WISH_AFTER, pests: 1, slow: [], slowAs: 'speed', tend: 'now', openOnly: false, t3: false, dayLadder: false };
const V = (id: string, o: Partial<Variant>): Variant => ({ ...base, ...o, id });
const MAIN: Variant[] = [
  V('A', {}),
  V('B', { pest: true, wish: true, butterfly: true }),
  V('B slice', { pest: true }),
  V('B (b)', { pest: true, wish: true, butterfly: true, pestPauses: true }),
  V('C elders', { pest: true, watchers: 'elder' }),
  V('C friends', { pest: true, watchers: 'friend' }),
];

// ------------------------------------------------------------------ profiles
interface Profile {
  id: string;
  react: [number, number]; name: [number, number]; choice: [number, number]; see: [number, number]; // seconds
  away?: { idleBefore: [number, number]; gone: [number, number]; stayAtLeast: number };
  schedule?: [number, number][]; // check-ins [start s, length s]; present only inside them
}
const PROFILES: Profile[] = [
  { id: 'eager', react: [0.3, 0.8], name: [3, 5], choice: [1, 2], see: [1.5, 2.5] },
  { id: 'typical', react: [1, 2.5], name: [6, 10], choice: [2, 4], see: [2.5, 4] },
  { id: 'returner', react: [1, 3], name: [7, 12], choice: [3, 5], see: [3, 4], away: { idleBefore: [4, 8], gone: [60, 120], stayAtLeast: 45 } },
];

function rngOf(seed: number) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ the model
type Stage = 'seed' | 'sprout' | 'leaves' | 'bud' | 'bloom';
interface Friend {
  n: number; name: string; parent: string | null; stage: Stage; stageAt: number;
  named: boolean; nameAt: number; shaped: boolean;
  pestAt: number; pestOn: boolean; pestTapped: boolean; pestsOn: number; pestsSeen: number; pestDue: number[]; prog: number; wishAt: number; wished: boolean;
  watcher: string | null; watching: Friend | null; wantsVisit: boolean;
  at: Partial<Record<Stage, number>>; budDue: number; stall: number; talkAt: number; marks: number;
}
type Kind = 'name' | 'shape' | 'pest' | 'wish' | 'visit' | 'watcher' | 'see';
interface Task { pest?: { on: boolean }; kind: Kind; what: string; at: number; friend?: Friend; expires?: number; valid?: () => boolean; extra?: number }

export interface RunResult {
  named: Record<number, number>; bloomed: Record<number, number>;
  idleLongest: number; idleTotal: number; idleLongestAt: number; stretches: [number, number][];
  felt: Record<string, number>; plumLongest: number; beeWaits: number;
  maxSeeds: number; maxSeeds5: number; backQueue: number; maxQueue: number; window: { tasks: number; busy: number; maxQueue: number }; burst10: number;
  missed: Record<string, number>; stall: number; log: string[]; bloomAt: number[]; nameAt: number[]; growUp: number[]; pestsSeen: number;
  t3: { landed: number; tended: number; marks: number; marked10: number; markedEnd: number; grownEnd: number; marks10: [number, number];
        returns: { waiting: number; clear: number }[]; markedLater: number; grownLater: number; waitToTend: number[]; maxWaiting: number; helperBusy: number; landGapsHere: number[]; tapsHere: number; presentSec: number };
}

function run(v: Variant, p: Profile, seed: number, end = T(600)): RunResult {
  const rnd = rngOf(seed + 1);
  const draw = ([lo, hi]: [number, number]) => T(lo + (hi - lo) * rnd());
  const log: string[] = [];
  const say = (t: number, s: string) => log.push(`${fmt(t)}  ${s}`);
  const friends: Friend[] = [];
  const lateTasks: Task[] = [];
  const tasks: Task[] = [];
  const bee = { landAt: -1, flights: 0, visitor: null as Friend | null, target: '' };
  const gifts = new Set<string>(); // given
  let visits = 0, butterflyAt = -1, bundlesShown = false;
  const missed: Record<string, number> = {};
  interface Pest { on: boolean; tending: boolean; friend: Friend; at: number; seen: boolean }
  const pests: Pest[] = [];
  const helpers: { busyUntil: number; pest: Pest | null }[] = [{ busyUntil: -1, pest: null }];
  let stageCount = 0, landed = 0, tended = 0, marks10: [number, number] = [0, 0], tapsHere = 0, helperBusy = 0, maxWaiting = 0, presentTicks = 0;
  const waitToTend: number[] = [], landHere: number[] = [], returns: { waiting: number; clear: number; at: number }[] = [];
  const backAt = (t: number) => { if (v.t3) returns.push({ waiting: untended().length, clear: pests.every((x) => !x.on) ? 0 : -1, at: t }); };
  const untended = () => pests.filter((x) => x.on && !x.tending);
  const freeHelper = (t: number) => helpers.find((h) => !h.pest);
  const markShare = (): [number, number] => { const g = grown().filter((f) => f.n >= 2); return [g.filter((f) => f.marks > 0).length, g.length]; };
  /** T3: a stage may bring one pest, early in it (min(10 s, a quarter of the stage)) [ASSUMPTION S10]. */
  const t3Stage = (t: number, f: Friend, len: number) => {
    if (!v.t3 || f.n < 2) return;
    stageCount++;
    if (stageCount % v.t3.every !== 0) return;
    f.pestDue.push(t + Math.min(T(10), Math.round(len / 4)));
  };
  /** At the bloom (Desmond), or at the end of the pest's stage (proposal): untended → a mark; being tended → counts as tended. */
  function pestsLeave(f: Friend) {
    for (const x of pests) if (x.friend === f && x.on) {
      if (!x.tending && (!(v.t3 && v.t3.markIfSeen) || x.seen)) f.marks++;
      x.on = false;
      for (const h of helpers) if (h.pest === x) { h.pest = null; tended++; }
    }
    f.pestsOn = 0;
  }
  const ladder = (n: number) => (v.ladder[n] ?? LADDER[n] ?? (v.dayLadder ? dayLadder(n) : LADDER_5)).map((x) => T(x * v.scale));

  const newFriend = (t: number, parent: string | null): Friend => {
    const f: Friend = {
      n: friends.length + 1, name: NAMES[friends.length] ?? `F${friends.length + 1}`, parent, stage: 'seed', stageAt: t,
      named: false, nameAt: -1, shaped: false, pestAt: -1, pestOn: false, pestTapped: false, pestsOn: 0, pestsSeen: 0, pestDue: [], prog: 0, wishAt: -1, wished: false,
      watcher: null, watching: null, wantsVisit: false, at: { seed: t }, budDue: -1, stall: 0, talkAt: -1, marks: 0,
    };
    friends.push(f);
    if (f.n > 1) {
      tasks.push({ kind: 'see', what: `${f.name}'s seed opens (${parent ?? 'gift'})`, at: t, friend: f, valid: () => f.stage === 'seed' });
      if (v.watchers !== 'none') tasks.push({ kind: 'watcher', what: `who watches ${f.name}?`, at: t, friend: f, valid: () => !f.watcher && f.stage !== 'bloom' });
    }
    say(t, `seed ${f.name}`);
    return f;
  };
  /** A stage moment; with a watcher (C) and talk at the stage change, their two lines add TALK s to it. */
  const moment = (k: Task) => { if (k.friend?.watcher && !v.talkMid) k.extra = T(TALK); tasks.push(k); };
  const talkMid = (t: number, f: Friend, len: number) => { if (v.talkMid && v.watchers !== 'none') f.talkAt = t + Math.round(len / 2); };
  const enter = (t: number, f: Friend, s: Stage) => { if (v.t3 && v.t3.leavesWithStage) pestsLeave(f); f.prog = 0; f.stage = s; f.stageAt = t; f.at[s] = t; say(t, `${f.name} → ${s}`); };

  const grown = () => friends.filter((f) => f.stage === 'bloom');
  const free = (f: Friend) => !f.watching && bee.visitor !== f;
  const eligibleVisitor = () => {
    const g = grown().filter((f) => !f.watching);
    return g.find((f) => f.wantsVisit) ?? g[0] ?? null;
  };
  const beeFree = (t: number) => bee.landAt < 0 || t >= bee.landAt;

  // first friend: the pick is at t = 0 (the clock starts at the pick, as in Desmond's tables)
  const fern = newFriend(0, PICKED);

  const apply = (t: number, k: Task) => {
    const f = k.friend;
    switch (k.kind) {
      case 'name': f!.named = true; f!.nameAt = t; say(t, `named ${f!.name}`); break;
      case 'shape': f!.shaped = true; break;
      case 'pest': if (v.t3) {
        const h = freeHelper(t), x = untended()[0];
        if (!h || !x) break;
        const st = x.friend.stage, L = ladder(x.friend.n);
        const len = st === 'sprout' ? L[1] : st === 'leaves' ? L[2] : L[3];
        h.pest = x; x.tending = true; h.busyUntil = t + Math.max(T(v.t3.tendBase), Math.round(len * v.t3.tendFrac));
        waitToTend.push(sec(t - x.at)); if (present) tapsHere++;
        say(t, `helper goes to ${x.friend.name} until ${fmt(h.busyUntil)}`);
        break;
      } else if (k.pest?.on) { k.pest.on = false; f!.pestsOn--; } f!.pestTapped = true; say(t, `ladybug stays on ${f!.name}`); break;
      case 'wish': f!.wished = true; break;
      case 'watcher': {
        let w: string | null = null;
        if (v.watchers === 'friend') {
          const cand = grown().filter((g) => free(g) && g !== f).sort((a, b) => b.n - a.n)[0];
          if (cand) { cand.watching = f!; w = cand.name; }
        }
        f!.watcher = w ?? ELDERS[(f!.n) % 3];
        say(t, `${f!.watcher} watches ${f!.name}`);
        break;
      }
      case 'visit': {
        const who = eligibleVisitor();
        if (!who || !beeFree(t)) break;
        const fl = v.flights[Math.min(bee.flights, v.flights.length - 1)];
        bee.flights++; bee.visitor = who; who.wantsVisit = false;
        bee.target = VISIT_ORDER[visits++ % VISIT_ORDER.length];
        bee.landAt = t + T(fl);
        say(t, `${who.name} visits ${bee.target} (${fl} s)`);
        if (!bundlesShown) { bundlesShown = true; tasks.push({ kind: 'see', what: 'bundles appear by Rowan and Linden', at: t }); }
        break;
      }
      default: break;
    }
  };

  // player
  let present = true, busyUntil = -1, current: Task | null = null, returnAt = -1, lastReturn = 0, leaveAfter = draw(p.away?.idleBefore ?? [0, 0]);
  let idleRun = 0, idleStart = -1;
  const idle = new Uint8Array(end + 1), busyArr = new Uint8Array(end + 1), queueAt = new Uint16Array(end + 1);
  const stretches: [number, number][] = [];
  const arrivals: number[] = [];
  let maxSeeds = 0, maxSeeds5 = 0, backQueue = 0, justBack = false;
  const counts = { named: {} as Record<number, number>, bloomed: {} as Record<number, number> };
  const miss = (k: Task) => {
    if (k.kind === 'visit') return;
    const key = k.kind !== 'see' ? k.kind : k.what.startsWith('talk') ? 'talk' : k.what.includes('love') ? 'love' : k.what.includes('butterfly') ? 'butterfly' : '';
    if (key) missed[key] = (missed[key] ?? 0) + 1;
  };
  const closeStretch = (t: number) => { if (idleStart >= 0) stretches.push([idleStart, t]); idleStart = -1; idleRun = 0; };
  const isValid = (k: Task, t: number) => {
    if (k.expires !== undefined && t >= k.expires) return false;
    const f = k.friend;
    switch (k.kind) {
      case 'name': return !f!.named;
      case 'shape': return !f!.shaped && f!.stage !== 'bloom';
      case 'pest': return v.t3 ? !!freeHelper(t) && untended().length > 0 : !!k.pest?.on && (v.pestPauses || f!.stage !== 'bloom');
      case 'wish': return !f!.wished && f!.stage !== 'bloom';
      case 'visit': return beeFree(t) && !!eligibleVisitor();
      default: return k.valid ? k.valid() : true;
    }
  };

  for (let t = 0; t <= end; t++) {
    // ---- world
    if (bee.visitor && t === bee.landAt) {
      say(t, `bee back: pod opens`);
      bee.visitor = null;
      newFriend(t, bee.target);
    }
    for (const f of [...friends]) {
      if (f.stage === 'bloom') continue;
      const L = ladder(f.n);
      const sl = v.slow[Math.min(f.pestsOn, v.slow.length - 1)] ?? 0;
      f.prog += v.slowAs === 'speed' ? 1 - sl : 1 / (1 + sl);
      if (v.t3 && f.pestDue.includes(t) && f.pestsOn < 3) {
        pests.push({ on: true, tending: false, friend: f, at: t, seen: present }); f.pestsOn++; f.pestsSeen++; landed++;
        if (present) { landHere.push(t); tasks.push({ kind: 'see', what: `a pest on ${f.name}`, at: t, friend: f, expires: t + T(LINE_STAYS) }); }
        say(t, `pest lands on ${f.name}`);
      } else if (!v.t3 && f.pestDue.includes(t) && f.pestsOn < 3 && !(v.openOnly && !present)) {
        const pest = { on: true }; f.pestsOn++; f.pestsSeen++;
        if (v.tend !== 'never') tasks.push({ kind: 'pest', what: `aphid on ${f.name}`, at: t, friend: f, pest });
        if (v.tend === 'late') { const k = tasks.pop()!; lateTasks.push({ ...k, at: t + T(LATE) }); }
      }
      for (let i = lateTasks.length - 1; i >= 0; i--) if (lateTasks[i].at === t) { tasks.push(lateTasks[i]); lateTasks.splice(i, 1); }
      if (t === f.talkAt && f.watcher) tasks.push({ kind: 'see', what: `talk: ${f.watcher} and ${f.name}`, at: t, friend: f, expires: t + T(LINE_STAYS) });
      if (f.stage === 'seed' && f.prog >= (f.n === 1 ? T(FIRST_SPROUT) : L[0])) {
        enter(t, f, 'sprout');
        moment({ kind: 'name', what: `name ${f.name}`, at: t, friend: f });
        if (v.pest && v.pests >= 3 && f.n >= 2) f.pestDue.push(t + T(PEST2_AFTER));
        if (f.n >= 2) t3Stage(t, f, L[1]);
      } else if (f.stage === 'sprout') {
        if (f.n === 1) {
          const due = v.firstBloom === 'name6' ? f.nameAt + T(FIRST_BLOOM_AFTER_NAME) : Math.max(f.at.sprout! + T(4), f.nameAt);
          if (f.named && t >= due) bloom(t, f);
        } else if (f.prog >= L[1]) {
          enter(t, f, 'leaves');
          moment({ kind: 'shape', what: `${f.name}: sun or shade?`, at: t, friend: f });
          talkMid(t, f, L[2]);
          if (v.pest) f.pestDue.push(t + T(PEST_AFTER));
          t3Stage(t, f, L[2]);
          f.budDue = t + L[2];
        }
      } else if (f.stage === 'leaves') {
        const pestOk = !v.pestPauses || !v.pest || f.pestsOn === 0;
        if (f.prog >= L[2] && pestOk) {
          if (f.budDue >= 0 && v.pestPauses) f.stall += Math.max(0, t - f.budDue);
          enter(t, f, 'bud');
          moment({ kind: 'see', what: `${f.name} says what they love`, at: t, friend: f, valid: () => f.stage === 'bud' });
          talkMid(t, f, L[3]);
          if (v.wish) f.wishAt = t + T(v.wishAfter);
          if (v.pest && v.pests >= 2) f.pestDue.push(t + T(PEST2_AFTER));
          t3Stage(t, f, L[3]);
        }
      } else if (f.stage === 'bud') {
        if (t === f.wishAt) tasks.push({ kind: 'wish', what: `${f.name}'s wish`, at: t, friend: f });
        if (f.named && f.prog >= L[3]) bloom(t, f);
      }
    }
    if (butterflyAt >= 0 && t === butterflyAt) {
      tasks.push({ kind: 'see', what: 'butterfly between two grown friends', at: t, expires: t + T(BUTTERFLY_STAYS) });
      butterflyAt += T(BUTTERFLY_EVERY);
    }
    if (v.t3) {
      for (const h of helpers) {
        if (h.pest) helperBusy++;
        if (h.pest && t >= h.busyUntil) {
          if (h.pest.on) { h.pest.on = false; h.pest.friend.pestsOn--; tended++; say(t, `helper done: ${h.pest.friend.name}`); }
          h.pest = null;
        }
      }
      if (v.t3.secondHelperAtSpots && helpers.length === 1 && bee.flights >= 4 && friends.length >= 5) helpers.push({ busyUntil: -1, pest: null });
      maxWaiting = Math.max(maxWaiting, untended().length);
      if (v.t3.tendAll && freeHelper(t) && untended().length && !tasks.some((k) => k.kind === 'pest') && current?.kind !== 'pest') {
        tasks.push({ kind: 'pest', what: 'who does the helper tend first?', at: t });
      }
      const r = returns[returns.length - 1];
      if (r && r.clear < 0 && pests.every((x) => !x.on)) r.clear = t - r.at;
    }
    if (beeFree(t) && !tasks.some((k) => k.kind === 'visit') && current?.kind !== 'visit' && eligibleVisitor()) {
      tasks.push({ kind: 'visit', what: 'who visits whom?', at: t });
    }
    const seedsNow = friends.filter((f) => f.stage === 'seed').length;
    maxSeeds = Math.max(maxSeeds, seedsNow);
    if (t <= T(300)) maxSeeds5 = Math.max(maxSeeds5, seedsNow);
    if (present && current === null && tasks.length === 0) { /* idle, counted below */ }
    if (justBack) { backQueue = Math.max(backQueue, tasks.filter((k) => k.kind !== 'visit').length); justBack = false; }
    for (const k of tasks) if (k.at === t) arrivals.push(t);
    if (t % T(60) === 0) {
      counts.named[sec(t)] = friends.filter((f) => f.named).length;
      counts.bloomed[sec(t)] = grown().length;
      if (sec(t) === 600) marks10 = markShare();
    }

    // ---- player
    if (p.schedule) {
      const inS = p.schedule.some(([a, l]) => t >= T(a) && t < T(a + l));
      if (inS && !present) { present = true; justBack = true; lastReturn = t; backAt(t); }
      if (!inS && present) { if (current) { apply(t, current); current = null; } closeStretch(t); present = false; }
    }
    if (present) { presentTicks++; if (v.t3) for (const x of pests) if (x.on) x.seen = true; }
    if (!p.schedule && !present && t >= returnAt) { present = true; justBack = true; backAt(t); lastReturn = t; leaveAfter = draw(p.away!.idleBefore); say(t, 'back'); }
    if (present && current && t >= busyUntil) { apply(t, current); current = null; }
    if (present && !current) {
      // drop what has passed
      for (let i = tasks.length - 1; i >= 0; i--) {
        if (!isValid(tasks[i], t)) { miss(tasks[i]); tasks.splice(i, 1); }
      }
      const pi = v.t3 && v.t3.tendFirst ? tasks.findIndex((x) => x.kind === 'pest') : -1;
      const k = pi > 0 ? tasks.splice(pi, 1)[0] : tasks.shift();
      if (k) {
        closeStretch(t);
        const eff = k.kind === 'name' ? p.name : k.kind === 'see' ? p.see : p.choice;
        busyUntil = t + draw(p.react) + draw(eff) + (k.extra ?? 0);
        current = k;
        say(t, `  player: ${k.what}`);
      } else {
        if (idleStart < 0) idleStart = t;
        idleRun++;
        if (t <= end) idle[t] = 1;
        if (p.away && !p.schedule && idleRun >= leaveAfter && t - lastReturn >= T(p.away.stayAtLeast) && t < end - T(30)) {
          closeStretch(t);
          present = false; returnAt = t + draw(p.away.gone); say(t, `steps away until ${fmt(returnAt)}`);
        }
      }
    } else if (!present && !p.schedule) {
      // tasks that pass while away are missed
      for (let i = tasks.length - 1; i >= 0; i--) if (!isValid(tasks[i], t)) { miss(tasks[i]); tasks.splice(i, 1); }
    }
    if (present && current) busyArr[t] = 1;
    queueAt[t] = tasks.filter((k) => k.kind !== 'visit').length;
  }
  closeStretch(end);

  function bloom(t: number, f: Friend) {
    enter(t, f, 'bloom');
    f.wantsVisit = true;
    pestsLeave(f);
    moment({ kind: 'see', what: `${f.name} blooms, walks into the Meadow`, at: t, friend: f, expires: t + T(60) });
    for (const g of friends) if (g.watching === f) g.watching = null;
    if (f.parent && f.parent !== PICKED && ELDERS.includes(f.parent) && !gifts.has(f.parent)) {
      gifts.add(f.parent);
      say(t, `${f.parent}'s bundle opens`);
      newFriend(t, `${f.parent}'s gift`);
    }
    if (v.butterfly && f.n === 2) butterflyAt = t + T(BUTTERFLY_FIRST);
  }

  // ---- measures (minutes 0–5 unless said)
  const W = T(300);
  const in5 = stretches.map(([a, b]) => [a, Math.min(b, W)] as [number, number]).filter(([a, b]) => b > a);
  const longest = in5.reduce((m, s) => (s[1] - s[0] > m[1] - m[0] ? s : m), [0, 0] as [number, number]);
  const feltIn = (a: number, b: number) => { let n = 0; for (let t = Math.max(0, a); t < Math.min(b, end); t++) n += idle[t]; return sec(n); };
  const longestIn = (a: number, b: number) => in5.reduce((m, [x, y]) => Math.max(m, Math.min(y, b) - Math.max(x, a)), 0);
  const plum = friends[1], f1 = friends[0];
  const flight1End = friends[1]?.at.seed ?? end, flight2End = friends.find((f) => f.parent === 'Old Linden')?.at.seed ?? end;
  const felt: Record<string, number> = {
    sprout1: feltIn(0, f1.at.sprout!),
    bloom1: feltIn(f1.nameAt, f1.at.bloom ?? end),
    flight1: feltIn(flight1End - T(v.flights[0]), flight1End),
    sprout2: plum ? feltIn(plum.at.seed!, plum.at.sprout ?? end) : NaN,
    flight2: feltIn(flight2End - T(v.flights[1]), flight2End),
  };
  const winA = T(180), winB = T(280);
  let wBusy = 0, wq = 0; for (let t = winA; t < winB; t++) { wBusy += busyArr[t]; wq = Math.max(wq, queueAt[t]); }
  let burst = 0; for (const a of arrivals.filter((x) => x <= W)) burst = Math.max(burst, arrivals.filter((x) => x >= a && x < a + T(10)).length);
  let maxQueue = 0; for (let t = 0; t <= W; t++) maxQueue = Math.max(maxQueue, queueAt[t]);
  return {
    named: counts.named, bloomed: counts.bloomed,
    idleLongest: sec(longest[1] - longest[0]), idleLongestAt: sec(longest[0]),
    idleTotal: sec(in5.reduce((n, [a, b]) => n + b - a, 0)), stretches: in5,
    felt,
    plumLongest: plum?.at.leaves !== undefined ? sec(longestIn(plum.at.leaves, plum.at.bloom ?? end)) : NaN,
    beeWaits: plum?.at.bloom !== undefined && flight2End > plum.at.bloom ? sec(flight2End - plum.at.bloom) : 0,
    maxSeeds, maxSeeds5, backQueue, maxQueue, window: { tasks: arrivals.filter((x) => x >= winA && x < winB).length, busy: Math.round((100 * wBusy) / (winB - winA)), maxQueue: wq },
    burst10: burst, missed, bloomAt: friends.filter((f) => f.at.bloom !== undefined).map((f) => sec(f.at.bloom!)).sort((a, b) => a - b),
    growUp: friends.map((f) => (f.at.bloom !== undefined && f.at.sprout !== undefined ? sec(f.at.bloom - f.at.sprout) : NaN)),
    pestsSeen: friends.reduce((n, f) => n + f.pestsSeen, 0),
    t3: {
      landed, tended, marks: friends.reduce((n, f) => n + f.marks, 0), marked10: marks10[0], marks10,
      markedEnd: markShare()[0], grownEnd: markShare()[1],
      markedLater: markShare()[0] - marks10[0], grownLater: markShare()[1] - marks10[1],
      returns: returns.map((r) => ({ waiting: r.waiting, clear: r.clear < 0 ? NaN : sec(r.clear) })),
      waitToTend, maxWaiting, helperBusy: sec(helperBusy), landGapsHere: landHere.slice(1).map((x, i) => sec(x - landHere[i])), tapsHere, presentSec: sec(presentTicks),
    },
    nameAt: friends.filter((f) => f.named).map((f) => sec(f.nameAt)).sort((a, b) => a - b), stall: sec(friends.reduce((n, f) => n + f.stall, 0)), log,
  };
}

function fmt(t: number) { const s = Math.round(sec(t)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

// ------------------------------------------------------------------ runs and tables
const RUNS = Number(process.env.RUNS ?? 30);
const med = (xs: number[]) => { const a = xs.filter((x) => !Number.isNaN(x)).sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN; };
const max = (xs: number[]) => Math.max(...xs);
const many = (v: Variant, p: Profile) => Array.from({ length: RUNS }, (_, i) => run(v, p, i));
const r1 = (x: number) => (Number.isNaN(x) ? '–' : String(Math.round(x)));
const TYPICAL = PROFILES[1];
/** Typical player: bloomed / named at 5:00, longest bare 0–5 (worst run), and the 2nd sprout's felt wait. */
const brief = (v: Variant, p = TYPICAL) => {
  const rs = many(v, p);
  return `${r1(med(rs.map((r) => r.bloomed[300])))} / ${r1(med(rs.map((r) => r.named[300])))}, bare ${r1(med(rs.map((r) => r.idleLongest)))} s (${r1(max(rs.map((r) => r.idleLongest)))}), sprout 2 felt ${r1(med(rs.map((r) => r.felt.sprout2)))} s`;
};

const PROPOSALS: Variant[] = [
  V('A, friend 2 sprout 15 s', { ladder: { 2: [15, 20, 30, 40] } }),
  V('A, friend 2 sprout 20 s', { ladder: { 2: [20, 20, 30, 40] } }),
  V('B, friend 2 sprout 15 s', { pest: true, wish: true, butterfly: true, ladder: { 2: [15, 20, 30, 40] } }),
  V('B slice + wish', { pest: true, wish: true }),
  V('B, wish 20 s into the bud', { pest: true, wish: true, butterfly: true, wishAfter: 20 }),
  V('B slice + wish at 20 s', { pest: true, wish: true, wishAfter: 20 }),
  V('B slice + wish at 20 s, sprout 2 15 s', { pest: true, wish: true, wishAfter: 20, ladder: { 2: [15, 20, 30, 40] } }),
  V('B slice + wish, sprout 2 15 s', { pest: true, wish: true, ladder: { 2: [15, 20, 30, 40] } }),
  V('B, wish at 20 s, sprout 2 15 s', { pest: true, wish: true, butterfly: true, wishAfter: 20, ladder: { 2: [15, 20, 30, 40] } }),
  V('B, wish at 20 s, sprout 2 20 s', { pest: true, wish: true, butterfly: true, wishAfter: 20, ladder: { 2: [20, 20, 30, 40] } }),
  V('C elders, talk mid-stage', { pest: true, watchers: 'elder', talkMid: true }),
  V('C friends, talk mid-stage', { pest: true, watchers: 'friend', talkMid: true }),
  V('C friends + wish, talk mid-stage', { pest: true, wish: true, watchers: 'friend', talkMid: true }),
  V('A, friend 2 = 10/20/20/20', { ladder: { 2: [10, 20, 20, 20] } }),
];

if (process.env.TRACE) {
  const [vid, pid] = process.env.TRACE.split(':');
  const v = [...MAIN, ...PROPOSALS].find((x) => x.id === vid) ?? base, p = PROFILES.find((x) => x.id === pid) ?? TYPICAL;
  const r = run(v, p, Number(process.env.SEED ?? 0));
  console.log(r.log.join('\n'));
  console.log('stretches 0–5:', r.stretches.map(([a, b]) => `${fmt(a)}+${Math.round(sec(b - a))}s`).join(' '));
  process.exit(0);
}

console.log(`## Main (${RUNS} seeded runs each; medians; worst run in brackets)`);
console.log('| Option | Profile | Bloomed 1/3/5/10 min | Named 1/3/5/10 | Longest bare 0–5 | Total bare 0–5 | Seeds unopened at once (0–5 / 0–10) | Most to-dos waiting | On return | Stall (b) | Moments missed |');
console.log('|---|---|---|---|---|---|---|---|---|---|---|');
for (const v of MAIN) for (const p of PROFILES) {
  const rs = many(v, p);
  const at = (k: 'named' | 'bloomed') => [60, 180, 300, 600].map((t) => r1(med(rs.map((r) => r[k][t])))).join(' / ');
  const missKeys = [...new Set(rs.flatMap((r) => Object.keys(r.missed)))];
  const miss = missKeys.map((k) => `${k} ${med(rs.map((r) => r.missed[k] ?? 0))}`).filter((s) => !s.endsWith(' 0')).join(', ') || '0';
  console.log(`| ${v.id} | ${p.id} | ${at('bloomed')} | ${at('named')} | ${r1(med(rs.map((r) => r.idleLongest)))} s (${r1(max(rs.map((r) => r.idleLongest)))}) | ${r1(med(rs.map((r) => r.idleTotal)))} s | ${max(rs.map((r) => r.maxSeeds5))} / ${max(rs.map((r) => r.maxSeeds))} | ${max(rs.map((r) => r.maxQueue))} | ${p.away ? r1(med(rs.map((r) => r.backQueue))) : '–'} | ${r1(med(rs.map((r) => r.stall)))} s | ${miss} |`);
}

console.log('\n## Lessons: bare (felt) seconds inside each lesson wait (median)');
console.log('| Option | Profile | Sprout 1 (3 s) | Bloom 1 | Flight 1 (10 s) | Sprout 2 (10 s) | Plum leaves→bloom, longest bare | Bee still out after Plum blooms |');
console.log('|---|---|---|---|---|---|---|---|');
for (const v of [MAIN[0], MAIN[1], MAIN[2], MAIN[4], MAIN[5], V('A, bloom 4 s after sprout (KC)', { firstBloom: 'sprout4' })]) for (const p of PROFILES) {
  const rs = many(v, p);
  const f = (k: string) => r1(med(rs.map((r) => r.felt[k])));
  console.log(`| ${v.id} | ${p.id} | ${f('sprout1')} | ${f('bloom1')} | ${f('flight1')} | ${f('sprout2')} | ${r1(med(rs.map((r) => r.plumLongest)))} s | ${r1(med(rs.map((r) => r.beeWaits)))} s |`);
}

console.log('\n## Stacking 3:00–4:40 (median to-dos arriving, % busy; most waiting at once, worst); most to-dos arriving in any 10 s of 0–5 min');
console.log('| Option | Profile | To-dos 3:00–4:40 | Busy | Most waiting | Burst (10 s) |');
console.log('|---|---|---|---|---|---|');
for (const v of MAIN) for (const p of PROFILES) {
  const rs = many(v, p);
  console.log(`| ${v.id} | ${p.id} | ${med(rs.map((r) => r.window.tasks))} | ${med(rs.map((r) => r.window.busy))}% | ${max(rs.map((r) => r.window.maxQueue))} | ${max(rs.map((r) => r.burst10))} |`);
}

console.log('\n## When the 3rd friend blooms and the 4th is named (median clock, earliest–latest run)');
for (const v of MAIN) {
  console.log(`- ${v.id}: ` + PROFILES.map((p) => {
    const rs = many(v, p);
    const m = (xs: number[]) => `${fmt(T(med(xs)))} (${fmt(T(Math.min(...xs)))}–${fmt(T(max(xs)))})`;
    return `${p.id} 3rd bloom ${m(rs.map((r) => r.bloomAt[2] ?? 600))}, 4th named ${m(rs.map((r) => r.nameAt[3] ?? 600))}`;
  }).join(' · '));
}

console.log('\n## Check 2: flight 2 at 2:00 to 4:00 (typical: bloomed / named at 5:00, longest bare)');
for (const o of [MAIN[0], MAIN[1], MAIN[4], MAIN[5]]) {
  console.log(`- ${o.id}: ${[120, 135, 150, 165, 180, 240].map((f2) => `${fmt(T(f2))}: ${brief(V(o.id, { ...o, flights: [10, f2, ...FLIGHTS.slice(2)] }))}`).join(' · ')}`);
}

console.log('\n## Check 5: C, elder watchers vs friend watchers (bloomed / named at 5 and 10 min; longest bare 0–5)');
for (const o of [MAIN[4], MAIN[5]]) for (const p of PROFILES) {
  const rs = many(o, p);
  const c = (k: 'named' | 'bloomed', t: number) => r1(med(rs.map((r) => r[k][t])));
  console.log(`- ${o.id}, ${p.id}: 5 min ${c('bloomed', 300)} / ${c('named', 300)} · 10 min ${c('bloomed', 600)} / ${c('named', 600)} · bare ${r1(med(rs.map((r) => r.idleLongest)))} s`);
}

console.log('\n## Sensitivity: stage ladder ×0.8 / ×1 / ×1.2 (typical)');
for (const o of [MAIN[0], MAIN[1], MAIN[2], MAIN[4], MAIN[5]]) {
  console.log(`- ${o.id}: ${[0.8, 1, 1.2].map((sc) => `×${sc}: ${brief(V(o.id, { ...o, scale: sc }))}`).join(' · ')}`);
}

console.log('\n## Proposals (typical; eager in brackets: bloomed / named at 5:00, longest bare)');
for (const o of PROPOSALS) {
  const third = (p: Profile) => fmt(T(med(many(o, p).map((r) => r.bloomAt[2] ?? 600))));
  console.log(`- ${o.id}: ${brief(o)}, 3rd bloom ${third(TYPICAL)}  [eager ${brief(o, PROFILES[0])}] [returner 3rd bloom ${third(PROFILES[2])}]`);
}

// ------------------------------------------------------------------ pests that slow (KC picked B, 2026-12-11; Desmond's numbers)
console.log('\n## Pests that slow (B slice: aphids at leaves, thirst at bud; 10/22/36%). Growing up = sprout → bloom, median');
console.log('| Case | Player | Plum / Bramble / Moss growing up | vs tending at once | Grown at 5 / 10 min | 3rd bloom | Longest bare 0–5 | Pests landed |');
console.log('|---|---|---|---|---|---|---|---|');
const SLICE = V('B slice, pests', { pest: true, pests: 2, slow: DESIRE_SLOW });
const FULL = V('B, pests', { pest: true, wish: true, butterfly: true, pests: 2, slow: DESIRE_SLOW });
const RETURNER = PROFILES[2];
const growOf = (v: Variant, p: Profile) => {
  const rs = many(v, p);
  return { rs, g: [1, 2, 3].map((i) => med(rs.map((r) => r.growUp[i]))) };
};
const baseG = growOf(SLICE, TYPICAL).g;
const pestRow = (label: string, who: string, v: Variant, p: Profile) => {
  const { rs, g } = growOf(v, p);
  const mm = (x: number) => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;
  const pct = g.map((x, i) => `${x >= baseG[i] ? '+' : ''}${Math.round((100 * (x - baseG[i])) / baseG[i])}%`).join(' / ');
  console.log(`| ${label} | ${who} | ${g.map(mm).join(' / ')} | ${pct} | ${r1(med(rs.map((r) => r.bloomed[300])))} / ${r1(med(rs.map((r) => r.bloomed[600])))} | ${fmt(T(med(rs.map((r) => r.bloomAt[2] ?? 600))))} | ${r1(med(rs.map((r) => r.idleLongest)))} s (${r1(max(rs.map((r) => r.idleLongest)))}) | ${r1(med(rs.map((r) => r.pestsSeen)))} |`);
};
pestRow('slice', 'typical, tends at once', SLICE, TYPICAL);
pestRow('slice', 'typical, tends 30 s late', V('', { ...SLICE, tend: 'late' }), TYPICAL);
pestRow('slice', 'typical, never tends', V('', { ...SLICE, tend: 'never' }), TYPICAL);
pestRow('slice', 'eager, tends at once', SLICE, PROFILES[0]);
pestRow('slice, any time', 'returner, tends when back', SLICE, RETURNER);
pestRow('slice, open only', 'returner, tends when back', V('', { ...SLICE, openOnly: true }), RETURNER);
pestRow('slice, any time', 'returner, never tends', V('', { ...SLICE, tend: 'never' }), RETURNER);
pestRow('slice, open only', 'returner, never tends', V('', { ...SLICE, tend: 'never', openOnly: true }), RETURNER);
pestRow('full B (wish, butterfly)', 'typical, tends at once', FULL, TYPICAL);
pestRow('full B (wish, butterfly)', 'typical, never tends', V('', { ...FULL, tend: 'never' }), TYPICAL);
pestRow('3 pests (+ grubs at sprout)', 'typical, never tends', V('', { ...SLICE, pests: 3, tend: 'never' }), TYPICAL);
pestRow('3 pests, 10/25/45%', 'typical, never tends', V('', { ...SLICE, pests: 3, tend: 'never', slow: STEEP_SLOW }), TYPICAL);
pestRow('3 pests, read as time +%', 'typical, never tends', V('', { ...SLICE, pests: 3, tend: 'never', slowAs: 'time' }), TYPICAL);
pestRow('3 pests, 15/33/54%', 'typical, never tends', V('', { ...SLICE, pests: 3, tend: 'never', slow: [0, 0.15, 0.33, 0.54] }), TYPICAL);
pestRow('±20%: 8/18/29%', 'typical, never tends', V('', { ...SLICE, tend: 'never', slow: DESIRE_SLOW.map((x) => x * 0.8) }), TYPICAL);
pestRow('±20%: 12/26/43%', 'typical, never tends', V('', { ...SLICE, tend: 'never', slow: DESIRE_SLOW.map((x) => x * 1.2) }), TYPICAL);

// ------------------------------------------------------------------ tending that isn't a chore (Desmond's T3 + T1's helper)
type T3Rules = Exclude<Variant['t3'], false>;
const T3: T3Rules = { every: 1, tendBase: 15, tendFrac: 0.1, secondHelperAtSpots: false, tendAll: true };
const T3V = (id: string, o: Partial<T3Rules> = {}, extra: Partial<Variant> = {}) =>
  V(id, { slow: DESIRE_SLOW, ...extra, t3: { ...T3, ...o } });
const NOPEST = V('no pests', {});
const pctVs = (g: number[], b: number[]) => g.map((x, i) => `${x >= b[i] ? '+' : ''}${Math.round((100 * (x - b[i])) / b[i])}%`).join(' / ');
const ret = (rs: RunResult[]) => {
  const all = rs.flatMap((r) => r.t3.returns).filter((r) => r.waiting > 0);
  if (!all.length) return '–';
  const clear = all.map((r) => r.clear).filter((x) => !Number.isNaN(x));
  return `${r1(med(all.map((r) => r.waiting)))} (max ${max(all.map((r) => r.waiting))}); cleared in ${r1(med(clear))} s (max ${r1(max(clear))})`;
};
const SESSION_PROFILES = PROFILES.map((p) => p.id === 'returner' ? { ...p, id: 'steps away' } : p);
const LETBE = (base: Variant) => V(base.id, { ...base, t3: { ...(base.t3 as T3Rules), tendAll: false } });

console.log('\n## T3 first session (10 min; tend everything; 10/22/36% while here or away). Growing up vs no pests');
console.log('| Case | Player | Pests landed | Tend taps while here | Gap between pests while here (median, shortest) | Most waiting for the helper | Landing → helper (median) | Plum / Bramble / Moss vs no pests | Grown 5 / 10 min | Friends marked at 10 min | On return: pests waiting; cleared in |');
console.log('|---|---|---|---|---|---|---|---|---|---|---|');
const t3Row = (v: Variant, p: Profile, label = v.id) => {
  const rs = many(v, p), b = many(NOPEST, p);
  const g = [1, 2, 3].map((i) => med(rs.map((r) => r.growUp[i]))), bg = [1, 2, 3].map((i) => med(b.map((r) => r.growUp[i])));
  const gaps = rs.flatMap((r) => r.t3.landGapsHere);
  console.log(`| ${label} | ${p.id} | ${r1(med(rs.map((r) => r.t3.landed)))} | ${r1(med(rs.map((r) => r.t3.tapsHere)))} | ${gaps.length ? `${r1(med(gaps))} s, ${r1(Math.min(...gaps))} s` : '–'} | ${max(rs.map((r) => r.t3.maxWaiting))} | ${r1(med(rs.flatMap((r) => r.t3.waitToTend)))} s | ${pctVs(g, bg)} | ${r1(med(rs.map((r) => r.bloomed[300])))} / ${r1(med(rs.map((r) => r.bloomed[600])))} | ${r1(med(rs.map((r) => r.t3.marks10[0])))} of ${r1(med(rs.map((r) => r.t3.marks10[1])))} | ${p.away ? ret(rs) : '–'} |`);
};
const T3_FIRST: [Variant, string][] = [
  [T3V('every stage, tend 15 s'), ''], [T3V('one stage in two', { every: 2 }), ''],
  [T3V('tend 10 s', { tendBase: 10 }), ''], [T3V('tend 30 s', { tendBase: 30 }), ''],
  [T3V('10/25/45%', {}, { slow: STEEP_SLOW }), ''],
];
for (const [v] of T3_FIRST) for (const p of SESSION_PROFILES) t3Row(v, p);
for (const p of SESSION_PROFILES) t3Row(T3V('pest leaves with its stage', { leavesWithStage: true }), p);
for (const p of SESSION_PROFILES) t3Row(T3V('leaves with stage, one in three', { leavesWithStage: true, every: 3 }), p);
for (const p of SESSION_PROFILES) t3Row(T3V('mark only if seen, one in two', { markIfSeen: true, every: 2 }), p);
for (const p of SESSION_PROFILES) t3Row(T3V('stage-bound, mark if seen, one in two', { leavesWithStage: true, markIfSeen: true, every: 2 }), p);
t3Row(LETBE(T3V('let them all be')), TYPICAL);
t3Row(LETBE(T3V('let them all be, 10/25/45%', {}, { slow: STEEP_SLOW })), TYPICAL);

// ---- day 1 (1-s ticks; first session 10 min, then check-ins; awake 16 h)
const H = 3600;
const DAY_PROFILES: Profile[] = [
  { ...TYPICAL, id: 'active (hourly, 5 min)', schedule: [[0, 600], ...Array.from({ length: 15 }, (_, k) => [(k + 1) * H, 300] as [number, number])] },
  { ...TYPICAL, id: 'regular (5 a day, 10 min)', schedule: [[0, 600], [3 * H, 600], [7 * H, 600], [11 * H, 600], [15 * H, 600]] },
  { ...TYPICAL, id: 'casual (2 a day, 10 min)', schedule: [[0, 600], [10 * H, 600]] },
];
const RUNS_DAY = Number(process.env.RUNS_DAY ?? 10);
const dayRuns = (v: Variant, p: Profile) => { TPS = 1; const rs = Array.from({ length: RUNS_DAY }, (_, i) => run({ ...v, dayLadder: true, flights: DAY_FLIGHTS }, p, i, T(16 * H))); TPS = 10; return rs; };
console.log(`\n## T3 day 1 (16 h awake; ${RUNS_DAY} runs; [ASSUMPTION S9] ladder). Marked = grown friends (2+) with a mark`);
console.log('| Case | Player | Grown by night (no pests) | Pests landed / tended | Friends marked (all / raised after 10 min) | Pests waiting per return (median, max) | Cleared in (median, max) | Helper busy |');
console.log('|---|---|---|---|---|---|---|---|');
const DAY_CASES = [
  T3V('every stage, tend 15 s + a tenth'), T3V('one stage in two', { every: 2 }), T3V('tend 30 s + a tenth', { tendBase: 30 }),
  T3V('2nd helper at spots', { secondHelperAtSpots: true }), T3V('10/25/45%', {}, { slow: STEEP_SLOW }), LETBE(T3V('let them all be')),
  T3V('pest leaves with its stage', { leavesWithStage: true }), T3V('leaves with stage, one in two', { leavesWithStage: true, every: 2 }),
  T3V('leaves with stage, one in three', { leavesWithStage: true, every: 3 }), LETBE(T3V('let be, one in three', { leavesWithStage: true, every: 3 })),
  T3V('mark only if seen (until bloom)', { markIfSeen: true }), T3V('mark only if seen, one in two', { markIfSeen: true, every: 2 }),
  LETBE(T3V('let be, mark only if seen', { markIfSeen: true })),
  T3V('stage-bound, mark if seen, one in two', { leavesWithStage: true, markIfSeen: true, every: 2 }),
  T3V('stage-bound, mark if seen, every stage', { leavesWithStage: true, markIfSeen: true }),
  LETBE(T3V('let be, stage-bound, mark if seen, one in two', { leavesWithStage: true, markIfSeen: true, every: 2 })),
  T3V('tend before naming', { tendFirst: true }), T3V('tend before naming, mark if seen, one in two', { tendFirst: true, markIfSeen: true, every: 2 }),
];
for (const v of DAY_CASES) for (const p of DAY_PROFILES) {
  const rs = dayRuns(v, p), b = dayRuns(NOPEST, p);
  const all = rs.flatMap((r) => r.t3.returns).filter((r) => r.waiting > 0);
  const clear = all.map((r) => r.clear).filter((x) => !Number.isNaN(x));
  const unclr = all.filter((r) => Number.isNaN(r.clear)).length;
  const mm = (s: number) => (s >= 3600 ? `${(s / 3600).toFixed(1)} h` : s >= 60 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`);
  console.log(`| ${v.id} | ${p.id} | ${r1(med(rs.map((r) => r.t3.grownEnd)))} (${r1(med(b.map((r) => r.t3.grownEnd)))}) | ${r1(med(rs.map((r) => r.t3.landed)))} / ${r1(med(rs.map((r) => r.t3.tended)))} | ${r1(med(rs.map((r) => r.t3.markedEnd)))} of ${r1(med(rs.map((r) => r.t3.grownEnd)))} / ${r1(med(rs.map((r) => r.t3.markedLater)))} of ${r1(med(rs.map((r) => r.t3.grownLater)))} | ${all.length ? `${r1(med(all.map((r) => r.waiting)))}, ${max(all.map((r) => r.waiting))}` : '–'} | ${clear.length ? `${mm(med(clear))}, ${mm(max(clear))}` : '–'}${unclr ? ` (${unclr} of ${all.length} not cleared in the visit)` : ''} | ${mm(med(rs.map((r) => r.t3.helperBusy)))} |`);
}
