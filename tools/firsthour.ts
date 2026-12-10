// First-hour crop picks (KC feedback #49, open question #32; brief design/briefs/2026-12-10-crop-mix-pacing-review.md).
// Question: in the first hour of the BUILT game (src/game/, D35: 1 🪙 and no seed), which crops are ever the best pick
// per profile, and when does each stop being one? Then: which numbers-only changes give each early crop a role?
// Run: npx tsx tools/firsthour.ts            (baseline + every option, ~1–2 min)
//      npx tsx tools/firsthour.ts base       (one option by id; see OPTIONS)
//      DAY=1 npx tsx tools/firsthour.ts A   (day 1: a 16-hour waking day, day profiles; strawberry check)
//      npx tsx tools/firsthour.ts S1          (S1 "a drink for every berry": every option whose id starts with S1)
//      DRINK=4 HIVE_COST=94 DAY=1 npx tsx tools/firsthour.ts S1-d5-s34   (sensitivity overrides)
//      npx tsx tools/firsthour.ts fork        (first-session choices: door policies on every option, day 1, ~5 s)
//      npx tsx tools/firsthour.ts fork A3      (options whose id starts with A3; ROLLOUTS=1 adds crop-pick rollouts)
//      npx tsx tools/firsthour.ts tutorial    (Revision 1 runs T1–T5, ~5 s; `tutorial T-b` one option, `tutorial T-p2` D64 only plot 2; TANK=36, GIFT_WATER=1, TUT_GREEDY=1)
// Report: design/sim/2026-12-11-first-hour-crops.md; option A re-check: design/sim/2026-12-11-first-hour-option-a.md;
//         S1 drink per berry: design/sim/2026-12-11-strawberry-drink.md
//         first-session choices (fork mode): design/sim/2026-12-09-first-session-choices.md
//
// How it works. Each profile is a list of visits; while present the player acts every THINK_MS (harvest, research,
// plant, build) and waits for the next event. Three named crop policies pick what to plant. "Best pick" comes from
// rollouts: at every planting moment of the best named policy, try each plantable crop (and "wait"), play the rest of
// the hour with that policy, and compare the hour's worth. Deterministic: no randomness affects money (colour rolls
// use a fixed rng).

import { HIVE, PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, START, WELL_LEVELS, type PlantId } from '../src/game/content';
import { newGame, type GameState } from '../src/game/state';
import { settle } from '../src/game/settle';
import { harvest } from '../src/game/harvest';
import { buyAndPlant, tileStatus } from '../src/game/plots';
import { researchStatus, startResearch } from '../src/game/research';
import { buildHive, hiveCapacity, hiveStatus } from '../src/game/hive';
import { rebaseWater, waterAt, wellStatus } from '../src/game/well';
import { drinkCost, drinkShortfall, giveDrink } from '../src/game/fruitDrink';
import { firstUnlockable, freePlots, plotBuildStatus, unlockPlot } from '../src/game/plotUnlocks';
import { seedUnlocked as builtUnlocked } from '../src/game/seeds';

const SEC = 1_000, MIN = 60 * SEC;
// ---------------------------------------------------------------- Revision 1: KC's three-crop tutorial (sim only)
// design/proposals/2026-12-09-first-session-choices.md, "Revision 1". Radish, carrot, pumpkin only until the first pumpkin is
// harvested; then one gift sunflower seed and every other start seed opens (lettuce too, unless TUT.lettuceOut: option (b)).
// The hive opens when the first sunflower is ready (its bloom), emulated by counting the bloom as a sunflower harvested.
const TUTORIAL_SEEDS: PlantId[] = ['radish', 'carrot', 'pumpkin'];
type TutPolicy = 'rails' | 'spam' | 'plots';
// maxOwned (D64): plots owned during the tutorial; 4 = plots 2–4 open, 2 = only plot 2 (plots 3–4 open after the 🎃).
const TUT = { on: false, lettuceOut: false, pol: 'rails' as TutPolicy, maxOwned: 4 };
const tutorialDone = (s: GameState) => s.harvested.pumpkin > 0;
function seedUnlocked(s: GameState, id: PlantId): boolean {
  if (!builtUnlocked(s, id)) return false;
  if (!TUT.on) return true;
  if (id === 'lettuce' && TUT.lettuceOut) return false;
  return tutorialDone(s) || TUTORIAL_SEEDS.includes(id);
}
const HOUR1 = 60 * MIN; // the question's window: picks are reported for planting moments before this
// Fork mode (`fork`, design/proposals/2026-12-09-first-session-choices.md): door policies, values at 30 min, 2 h and day 1.
const FORK = process.argv[2] === 'fork' || process.argv[2] === 'tutorial';
const DAY = !!process.env.DAY || FORK; // day-1 mode: a 16-hour waking day (sleep not modelled: nothing is lost overnight)
const END = DAY ? 16 * 60 * MIN : 120 * MIN; // play on to here and value the garden then, so the hour's choices aren't judged by end effects
const THINK_MS = 2 * SEC; // one tap
const LINGER_MS = 30 * SEC; // a short visit waits for something this close
const DECIDE_UNTIL = HOUR1; // best-pick rollouts for planting moments in the first hour
const HONEY_COINS = 5; // D27 equal value: 0.8 🍯 = 4 🪙
const fixedRng = () => 0.5;

// ---------------------------------------------------------------- profiles
interface Visit { at: number; until?: number } // `until`: present the whole window; else a short visit (linger)
interface Profile { id: string; name: string; visits: Visit[] }
// A1: every first session lasts at least 5 minutes (a new player stays to see the first crops).
const FIRST: Visit = { at: 0, until: 5 * MIN };
const every = (gap: number) => [FIRST, ...Array.from({ length: Math.floor(END / gap) - 1 }, (_, k) => ({ at: (k + 1) * gap }))];
const HOUR1_PROFILES: Profile[] = [
  { id: 'stay', name: 'stays and taps', visits: [{ at: 0, until: END }] },
  { id: 'c5', name: 'checks every 5 min', visits: every(5 * MIN) },
  { id: 'c30', name: 'checks every 30 min', visits: every(30 * MIN) },
  // A2: the leaver plays 10 min, comes back an hour later for another 10 min.
  { id: 'leave', name: 'plays 10 min, leaves', visits: [{ at: 0, until: 10 * MIN }, { at: 70 * MIN, until: 80 * MIN }] },
];
// Day-1 profiles (DAY=1): the two checkers the designer named, plus regular and casual. All share the 5-min first session.
const DAY_PROFILES: Profile[] = [
  { id: 'c5', name: 'checks every 5 min (16 h, upper bound)', visits: every(5 * MIN) },
  { id: 'c30', name: 'checks every 30 min', visits: every(30 * MIN) },
  { id: 'c60', name: 'active: hourly (16 visits)', visits: every(60 * MIN) },
  { id: 'c180', name: 'regular: every 3 h (6 visits)', visits: every(180 * MIN) },
  { id: 'casual', name: 'casual: start, +8 h', visits: [FIRST, { at: 8 * 60 * MIN }] },
];
// Fork profiles (whole waking day, so one run gives the 30-min, 2-h and day-1 values): the four hour-1 profiles carried
// on through the day, plus active, regular and casual.
const FORK_PROFILES: Profile[] = [
  { id: 'stay', name: 'stays 2 h, then hourly', visits: [{ at: 0, until: 120 * MIN }, ...Array.from({ length: 13 }, (_, k) => ({ at: (k + 3) * 60 * MIN }))] },
  { id: 'c5', name: 'every 5 min (upper bound)', visits: every(5 * MIN) },
  { id: 'c30', name: 'every 30 min', visits: every(30 * MIN) },
  { id: 'leave', name: '10 min, back 1 h later, then every 3 h', visits: [{ at: 0, until: 10 * MIN }, { at: 70 * MIN, until: 80 * MIN }, ...[4, 7, 10, 13].map((h) => ({ at: h * 60 * MIN }))] },
  { id: 'c60', name: 'active: hourly', visits: every(60 * MIN) },
  { id: 'c180', name: 'regular: every 3 h', visits: every(180 * MIN) },
  { id: 'casual', name: 'casual: start, +8 h', visits: [FIRST, { at: 8 * 60 * MIN }] },
];
export const PROFILES: Profile[] = FORK ? FORK_PROFILES : DAY ? DAY_PROFILES : HOUR1_PROFILES;
/** The first moment ≥ t the player is around (END if never). */
function nextPresence(p: Profile, t: number): number {
  for (const v of p.visits) {
    if (v.until !== undefined && t >= v.at && t <= v.until) return t;
    if (v.at >= t) return v.at;
  }
  return END;
}

// ---------------------------------------------------------------- policies
type Policy = 'ladder' | 'ladderB' | 'perWater' | 'saver' | 'perVisit' | 'berry' | 'berries' | DoorPolicy;
// Fork mode: a door (what the builder and first plantings aim at) × a crop rule (W: best 🪙 per 💧, V: best 🪙 per
// plot-minute to the next visit). KC's ladder (priciest seed) runs alongside, with no nudge toward the hive's key crop.
type DoorPolicy = 'honeyW' | 'honeyV' | 'coinsW' | 'coinsV' | 'mixedW' | 'mixedV' | 'berryW' | 'pumpkins';
export const DOOR_POLICIES: Record<DoorPolicy, string> = {
  honeyW: 'honey first: the hive\'s key crop at once, the hive before replanting and before slow plots, then Busy wings 1 → Soil 1 → Water 1; coin crops by 🪙/💧',
  honeyV: 'honey first, coin crops by 🪙 per plot-minute to the next visit',
  coinsW: 'coins first: plots up to the fence (6) first, the key crop only once the last plot is bought, then the hive; crops by 🪙/💧',
  coinsV: 'coins first, crops by 🪙 per plot-minute to the next visit',
  mixedW: 'mixed: the key crop early, then the cheapest build first (hive or plot; a tie goes to the hive); crops by 🪙/💧',
  mixedV: 'mixed, crops by 🪙 per plot-minute to the next visit',
  berryW: 'strawberry first (Revision 1 T3): a 🍓 before any build, then as honey first',
  pumpkins: 'pumpkins only (T3): a 🎃 whenever one fits, else wait for the water; builds as honey first',
};
type Door = 'honey' | 'coins' | 'mixed' | 'ladder' | 'old';
const doorOf = (pol: Policy): Door =>
  pol.startsWith('honey') || pol === 'berryW' || pol === 'pumpkins' ? 'honey' : pol.startsWith('coins') ? 'coins' : pol.startsWith('mixed') ? 'mixed' : FORK && pol === 'ladder' ? 'ladder' : 'old';
/** The crop rule a policy scores coin crops with. */
const cropRule = (pol: Policy): Policy => (pol in DOOR_POLICIES ? (pol.endsWith('W') || pol === 'pumpkins' ? 'perWater' : 'perVisit') : pol);
/** Coins first: every plot inside the first fence is bought (or being built). */
const plotsDone = (s: GameState) => firstUnlockable(s) < 0;
export const POLICIES: Record<Exclude<Policy, DoorPolicy>, string> = {
  ladder: 'newest: the priciest seed you can buy and water now (KC\'s ladder)',
  ladderB: 'ladder, but builds the hive the moment it can pay for it, before replanting (S1 hive check)',
  perWater: 'best 🪙 per 💧 (net of seed) among what fits the water now',
  saver: 'best 🪙 per 💧 among seeds you can afford; waits for the water if it doesn\'t fit yet',
  perVisit: 'best 🪙 per minute of plot time, counted to your next visit',
  berry: 'saver, but one 🍓 strawberry first once it is in reach (waits for its 💧); only with fruit allowed',
  berries: 'a 🍓 on every free plot whenever one can be planted, else saver (the spare-plot filler); only with fruit allowed',
};
/** Policies that plant fruit on purpose (run only when fruit is allowed). */
const FRUIT_POLICIES: Policy[] = ['berry', 'berries'];
const profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;

interface Sim {
  s: GameState; t: number; vi: number; hold: number;
  plantings: { t: number; id: PlantId }[]; builds: number; honeyMade: number; firstPumpkinAt: number | null; hiveAt: number | null;
  waterBindsAt: number | null; coinsAt60: number | null; earned60: number;
  drinks: number; drinkWater: number; thirstyMs: number;
  /** Fork mode: when each research step started, and the garden's worth at each checkpoint (CHECKPOINTS). */
  researchAt: Partial<Record<string, number>>; vals: number[]; plotsAt: number[];
  /** Revision 1: tutorial end (gift), first bloom, first moment a pumpkin was affordable but short of water, and the purse then. */
  giftAt: number | null; bloomAt: number | null; stallFrom: number | null; endCoins: number; endWater: number;
}
/** `drink`: overrides the fruit's drink 💧 (S1 sensitivity). The drink itself is the built game's (fruitDrink.ts, D54). */
interface Opts { fruit: boolean; drink?: number }
/** A fruit plant waiting for its drink after a pick (built: `awaitingDrink`; its `plantedAt` is the pick time). */
const isWaiting = (pl: GameState['plots'][number]) => !!pl?.awaitingDrink;

/** Crops you could plant on a free plot right now. */
function plantable(s: GameState, now: number, o: Opts): PlantId[] {
  const w = waterAt(s, now).amount;
  return PLANT_IDS.filter((id) => {
    const d = PLANTS[id];
    if (d.kind === 'herb' || (d.kind === 'fruit' && !o.fruit)) return false;
    return seedUnlocked(s, id) && d.waterCost <= w && (s.seeds[id] > 0 || s.coins >= d.seedPrice);
  });
}

/** Honey still wanted for the next research step (counting flowers queued and growing). */
function honeyShort(s: GameState): number {
  const open = RESEARCH_OPEN(s);
  if (!open.length || !s.hive.built) return 0;
  const goal = Math.min(...open.map((id) => RESEARCH[id].cost));
  const queued = s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const growing = s.plots.reduce((n, p) => n + (p && PLANTS[p.plant].honey ? PLANTS[p.plant].honey! : 0), 0);
  return Math.max(0, goal - s.honey - queued - growing);
}
// A3: honey is a goal only for the first-session research (Bees 1, Soil 1, Water 1: 5 🍯 each); later steps need notes
// or 30+ 🍯 and belong to day 1, not hour 1. Since D29 slice 1 Bees 1 is 🐝 Busy wings 1 (the first Bees level, 10 🍯);
// lavender and clover come from going to seed, which these bots don't do, so they no longer appear in hour 1.
const HOUR1_RESEARCH = ['busyWings1', 'soil1', 'water1'] as const;
const RESEARCH_OPEN = (s: GameState) =>
  HOUR1_RESEARCH.filter((id) => !s.research.done.includes(id) && s.research.current?.id !== id && RESEARCH[id].after.every((a) => s.research.done.includes(a)));

function choose(pol: Policy, p: Profile, s: GameState, now: number, o: Opts): Choice | null {
  const opts = plantable(s, now, o);
  if (!opts.length) return null;
  // Every policy feeds the bees while a research step wants honey (sunflower: best 🍯 per 💧).
  if (honeyShort(s) > 0 && hiveCapacity(s) > s.hive.queue.length) {
    const f = opts.filter((id) => PLANTS[id].honey).sort((a, b) => PLANTS[b].honey! / PLANTS[b].waterCost - PLANTS[a].honey! / PLANTS[a].waterCost)[0];
    if (f) return f;
  }
  if (TUT.on) return chooseTutorial(pol, p, s, now, o, opts);
  // Every policy grows the hive's key crop first (HIVE.unlockAfterHarvesting), except in fork mode: there KC's ladder gets
  // no nudge (does it find the hive on its own?), and coins first waits until its plots are bought.
  const hiveCrop = HIVE.unlockAfterHarvesting;
  const firstHive = s.harvested[hiveCrop] < 1 && !s.plots.some((pl) => pl?.plant === hiveCrop);
  const door = doorOf(pol);
  const wantsKey = door === 'old' || door === 'honey' || door === 'mixed' || (door === 'coins' && plotsDone(s));
  if (firstHive && wantsKey && opts.includes(hiveCrop)) return hiveCrop;
  // A door policy wants the key: it waits for the water rather than spend it on something else.
  if (firstHive && wantsKey && door !== 'old' && (s.seeds[hiveCrop] > 0 || s.coins >= PLANTS[hiveCrop].seedPrice)) return 'wait';
  pol = cropRule(pol);
  if (pol === 'berries' && o.fruit && opts.includes('strawberry')) return 'strawberry';
  if (pol === 'berry' && o.fruit && !s.plots.some((pl) => pl?.plant === 'strawberry') && seedUnlocked(s, 'strawberry')) {
    const d = PLANTS.strawberry;
    if (s.seeds.strawberry > 0 || s.coins >= d.seedPrice) return opts.includes('strawberry') ? 'strawberry' : 'wait';
  }
  if (pol === 'saver' || pol === 'berry' || pol === 'berries') {
    const cap = WELL_LEVELS[s.well.level].capacity;
    const buyable = PLANT_IDS.filter((id) => {
      const d = PLANTS[id];
      return d.kind !== 'herb' && (d.kind !== 'fruit' || o.fruit) && seedUnlocked(s, id) && d.waterCost <= cap && (s.seeds[id] > 0 || s.coins >= d.seedPrice);
    });
    if (firstHive && buyable.includes(hiveCrop)) return 'wait';
    const target = buyable.sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost || profit(b) - profit(a))[0];
    return target && opts.includes(target) ? target : 'wait';
  }
  const score = (id: PlantId): number => {
    if (pol === 'ladder' || pol === 'ladderB') return PLANTS[id].seedPrice + PLANTS[id].sellPrice / 1000;
    if (pol === 'perWater') return profit(id) / PLANTS[id].waterCost + profit(id) / 1e4;
    const ready = now + THINK_MS + PLANTS[id].growMs;
    return profit(id) / (nextPresence(p, ready) + THINK_MS - now);
  };
  return opts.sort((a, b) => score(b) - score(a) || PLANT_IDS.indexOf(b) - PLANT_IDS.indexOf(a))[0];
}

/** Revision 1 picks. In the tutorial: rails (the priciest of the three that fits now), spam (radishes until a pumpkin fits),
 *  plots (no pumpkin until plots 2–4 are bought). After it: the gift sunflower first (every policy: it's in the bag and the
 *  rails point at it), then the policy. */
function chooseTutorial(pol: Policy, p: Profile, s: GameState, now: number, _o: Opts, opts: PlantId[]): Choice | null {
  if (!tutorialDone(s)) {
    const pumpkinGrowing = s.plots.some((pl) => pl?.plant === 'pumpkin');
    if (TUT.pol === 'spam') return !pumpkinGrowing && opts.includes('pumpkin') ? 'pumpkin' : opts.includes('radish') ? 'radish' : null;
    if (TUT.pol === 'plots' && s.owned.filter(Boolean).length < TUT.maxOwned)
      return opts.filter((id) => id !== 'pumpkin').sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice)[0] ?? null;
    if (pumpkinGrowing) return opts.filter((id) => id !== 'pumpkin').sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice)[0] ?? null;
    // The rails' next seed is the pumpkin: once it's affordable, wait for its water (TUT_GREEDY=1: plant what fits instead).
    if (!opts.includes('pumpkin') && s.coins >= PLANTS.pumpkin.seedPrice && !process.env.TUT_GREEDY) return 'wait';
    return opts.sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice)[0];
  }
  // The gift: plant it first (it blooms 20 s later and opens the hive).
  if (s.seeds.sunflower > 0 && s.harvested.sunflower < 1 && !s.plots.some((pl) => pl?.plant === 'sunflower')) return opts.includes('sunflower') ? 'sunflower' : 'wait';
  if (pol === 'berryW' && !s.plots.some((pl) => pl?.plant === 'strawberry') && s.harvested.strawberry < 1) {
    if (s.coins >= PLANTS.strawberry.seedPrice) return opts.includes('strawberry') ? 'strawberry' : 'wait';
  }
  // Hive first (and pumpkins, strawberry first once its 🍓 is in): keep the hive's coins from the tutorial's end until it's built.
  // (+1: the build guard keeps a coin for a seed.)
  if (doorOf(pol) === 'honey' && !s.hive.built && s.hive.buildStartedAt === null && s.coins > HIVE.cost) {
    const spare = opts.filter((id) => s.seeds[id] > 0 || s.coins - PLANTS[id].seedPrice > HIVE.cost);
    if (!spare.length) return 'wait';
    opts = spare;
  }
  if (pol === 'pumpkins') {
    if (opts.includes('pumpkin')) return 'pumpkin';
    return s.coins >= PLANTS.pumpkin.seedPrice ? 'wait' : opts.sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice)[0];
  }
  const rule = cropRule(pol);
  const score = (id: PlantId): number => {
    if (rule === 'ladder') return PLANTS[id].seedPrice + PLANTS[id].sellPrice / 1000;
    if (rule === 'perWater') return profit(id) / PLANTS[id].waterCost + profit(id) / 1e4;
    const ready = now + THINK_MS + PLANTS[id].growMs;
    return profit(id) / (nextPresence(p, ready) + THINK_MS - now);
  };
  return opts.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => score(b) - score(a) || PLANT_IDS.indexOf(b) - PLANT_IDS.indexOf(a))[0] ?? null;
}

// ---------------------------------------------------------------- one step and the loop
type Choice = PlantId | 'wait';
/** One action at `now`; returns true if something was done. `force` overrides the next planting choice. */
function step(sim: Sim, p: Profile, pol: Policy, o: Opts, onDecide?: (sim: Sim, opts: PlantId[]) => Choice | undefined): boolean {
  const now = sim.t;
  let s = settle(sim.s, now);
  const door = doorOf(pol);
  if (TUT.on) {
    const pk = PLANTS.pumpkin, w = waterAt(s, now).amount;
    if (!tutorialDone(s) && sim.stallFrom === null && s.coins >= pk.seedPrice && w < pk.waterCost && !s.plots.some((pl) => pl?.plant === 'pumpkin')) sim.stallFrom = now;
    if (tutorialDone(s) && sim.giftAt === null) {
      s = { ...s, seeds: { ...s.seeds, sunflower: s.seeds.sunflower + 1 } };
      // GIFT_WATER=1: the gift comes with its own drink (T2 follow-up).
      if (process.env.GIFT_WATER) { const info = waterAt(s, now); s = { ...s, water: rebaseWater(info, now, info.amount + Number(process.env.GIFT_WATER)) }; }
      sim.giftAt = now; sim.endCoins = s.coins; sim.endWater = w; sim.s = s;
    }
    if (sim.bloomAt === null && s.plots.some((pl, i) => pl?.plant === 'sunflower' && tileStatus(s, i, now).kind === 'ready')) {
      s = { ...s, harvested: { ...s.harvested, sunflower: Math.max(1, s.harvested.sunflower) } };
      sim.bloomAt = now; sim.s = s;
    }
  }
  // 1. harvest
  for (let i = 0; i < s.plots.length; i++) {
    const pl = s.plots[i];
    if (!pl || tileStatus(s, i, now).kind !== 'ready') continue;
    const id = pl.plant;
    // Revision 1: the bloom that called the bees waits for the hive, unless the player is building plots first.
    if (TUT.on && id === 'sunflower' && !s.hive.built && (door !== 'coins' || s.hive.buildStartedAt !== null)) continue;
    const before = s.honey;
    let r = PLANTS[id].honey && s.hive.built && honeyShortAfter(s, id) ? harvest(s, i, now, 'bees') : { ok: false as const, error: '' };
    if (!r.ok) { r = harvest(s, i, now, 'sell'); if (r.ok && now < HOUR1) sim.earned60 += PLANTS[id].sellPrice; }
    if (r.ok) {
      sim.s = r.state; sim.honeyMade += r.state.honey - before;
      if (id === 'pumpkin' && sim.firstPumpkinAt === null) sim.firstPumpkinAt = now;
      return true;
    }
  }
  // 1b. S1 (built, D54): give a waiting fruit its drink through the game's own rule (every policy does this first:
  // it's the plant already in the ground)
  for (let i = 0; i < s.plots.length; i++) {
    const pl = s.plots[i];
    if (!pl || !isWaiting(pl)) continue;
    if (drinkShortfall(s, i, now)) break;
    const r = giveDrink(s, i, now);
    if (!r.ok) break;
    sim.s = r.state; sim.drinks++; sim.drinkWater += drinkCost(s, i); sim.thirstyMs += now - pl.plantedAt;
    return true;
  }
  // 2. research (level-1 steps cost honey only)
  if (!s.research.current && s.hive.built) {
    for (const id of RESEARCH_OPEN(s).sort((a, b) => RESEARCH[a].cost - RESEARCH[b].cost)) {
      const r = startResearch(s, id, now);
      if (r.ok) { sim.s = r.state; sim.researchAt = { ...sim.researchAt, [id]: now }; return true; }
    }
  }
  // 2b. ladderB and honey first: the hive before replanting, as soon as it's affordable (strawberry first: after its 🍓)
  const berryWaits = pol === 'berryW' && TUT.on && tutorialDone(s) && s.harvested.strawberry < 1 && !s.plots.some((pl) => pl?.plant === 'strawberry');
  if (TUT.on && !tutorialDone(s)) {
    // Revision 1 tutorial: only plots 2–4 (quick builds); "plots first" buys them before planting.
    const pb = plotBuildStatus(s, now);
    const quick = pb.kind === 'idle' && pb.next && pb.next.buildMs < MIN && s.coins >= pb.next.cost && s.owned.filter(Boolean).length < TUT.maxOwned;
    if (quick && TUT.pol === 'plots') {
      const r = unlockPlot(s, now);
      if (r.ok) { sim.s = r.state; sim.builds += pb.next!.cost; return true; }
    }
  }
  if (berryWaits) { /* saving for the strawberry: no builds yet */ }
  else if ((pol === 'ladderB' || door === 'honey') && hiveStatus(s, now).kind === 'available' && s.coins >= HIVE.cost) {
    const r = buildHive(s, now);
    if (r.ok) { sim.s = r.state; sim.builds += HIVE.cost; sim.hiveAt = now; return true; }
  }
  // 3. plant
  const free = freePlots(s);
  if (free.length && now >= sim.hold) {
    const opts = plantable(s, now, o);
    if (opts.length) {
      const forced = onDecide?.(sim, opts);
      const pick = forced ?? choose(pol, p, s, now, o);
      if (sim.waterBindsAt === null && now < HOUR1 && bestBuyableBlockedByWater(s, now, o)) sim.waterBindsAt = now;
      if (pick === 'wait') { sim.hold = nextEventAt(s, now); }
      else if (pick) {
        const r = buyAndPlant(s, free[0], pick, now, fixedRng);
        if (r.ok) { sim.s = r.state; sim.plantings.push({ t: now, id: pick }); return true; }
      }
    }
  }
  // 4. build: the hive once it opens, else the next plot (the well's size never binds in hour 1)
  if (TUT.on && !tutorialDone(s)) {
    // Revision 1 tutorial: leftover coins buy plots 2–4 (quick builds) only.
    const pb = plotBuildStatus(s, now);
    if (pb.kind === 'idle' && pb.next && pb.next.buildMs < MIN && s.coins >= pb.next.cost && s.owned.filter(Boolean).length < TUT.maxOwned) {
      const r = unlockPlot(s, now);
      if (r.ok) { sim.s = r.state; sim.builds += pb.next.cost; return true; }
    }
    sim.s = s; return false;
  }
  if (berryWaits) { sim.s = s; return false; }
  if (door === 'honey' || door === 'coins' || door === 'mixed') return doorBuild(sim, s, now, door) || ((sim.s = s), false);
  const hs = hiveStatus(s, now);
  if (hs.kind === 'available') {
    const r = buildHive(s, now);
    if (r.ok) { sim.s = r.state; sim.builds += HIVE.cost; sim.hiveAt = now; return true; }
    if (s.coins < HIVE.cost) return false; // saving for the hive: no plots meanwhile
  }
  const pb = plotBuildStatus(s, now);
  if (pb.kind === 'idle' && pb.next) {
    const r = unlockPlot(s, now);
    if (r.ok) { sim.s = r.state; sim.builds += pb.next.cost; return true; }
  }
  sim.s = s;
  return false;
}
/** Fork mode's builder. Honey: the hive as soon as it can pay (quick plots, under a minute's build, meanwhile; slow plots
 *  only once the hive is up). Coins: plots to the fence first, then the hive. Mixed: the cheapest build first, a tie to the hive. */
function doorBuild(sim: Sim, s: GameState, now: number, door: 'honey' | 'coins' | 'mixed'): boolean {
  const hs = hiveStatus(s, now), pb = plotBuildStatus(s, now);
  const plot = pb.kind === 'idle' ? pb.next : null;
  const hiveOpen = hs.kind === 'available';
  const buildHiveNow = () => { const r = buildHive(s, now); if (r.ok) { sim.s = r.state; sim.builds += HIVE.cost; sim.hiveAt = now; } return r.ok; };
  const buildPlotNow = () => { const r = unlockPlot(s, now); if (r.ok) { sim.s = r.state; sim.builds += plot!.cost; } return r.ok; };
  if (door === 'honey') {
    if (hiveOpen && s.coins >= HIVE.cost) return buildHiveNow();
    // Quick plots (under a minute's build: plots 2–4) are always bought; slow ones wait until the hive is up.
    // Revision 1: after the tutorial, a quick plot only from coins the hive doesn't need.
    const keep = TUT.on && tutorialDone(s) && !s.hive.built && s.hive.buildStartedAt === null && plot && s.coins - plot.cost <= HIVE.cost;
    if (plot && !keep && (s.hive.built || s.hive.buildStartedAt !== null || plot.buildMs < MIN)) return buildPlotNow();
    return false;
  }
  if (door === 'coins') {
    if (plot) return buildPlotNow();
    if (hiveOpen && plotsDone(s)) return buildHiveNow();
    return false;
  }
  if (hiveOpen && (!plot || HIVE.cost <= plot.cost)) return buildHiveNow();
  if (plot) return buildPlotNow();
  return false;
}
/** Is the best 🪙-per-💧 seed you could buy right now short of water (water, not coins, is the limit)? */
function bestBuyableBlockedByWater(s: GameState, now: number, o: Opts): boolean {
  const best = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && (PLANTS[id].kind !== 'fruit' || o.fruit) && seedUnlocked(s, id) && s.coins >= PLANTS[id].seedPrice)
    .sort((a, b) => profit(b) / PLANTS[b].waterCost - profit(a) / PLANTS[a].waterCost)[0];
  return !!best && PLANTS[best].waterCost > waterAt(s, now).amount;
}
/** Would this flower's honey still be wanted (the harvest itself no longer counts as growing)? */
function honeyShortAfter(s: GameState, id: PlantId): boolean {
  return honeyShort(s) + (PLANTS[id].honey ?? 0) > 0;
}

function nextEventAt(s: GameState, now: number): number {
  const ts: number[] = [];
  s.plots.forEach((pl, i) => { if (pl && !isWaiting(pl)) { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(now + st.remainingMs); } });
  const w = waterAt(s, now); if (w.nextInMs !== null) ts.push(now + w.nextInMs);
  const hs = hiveStatus(s, now);
  if (hs.kind === 'built' && hs.nextHoneyInMs !== null) ts.push(now + hs.nextHoneyInMs);
  if (hs.kind === 'building') ts.push(now + hs.remainingMs);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
  const wl = wellStatus(s, now); if (wl.kind === 'upgrading') ts.push(now + wl.remainingMs);
  const rs = researchStatus(s, now); if (rs.current) ts.push(now + rs.current.remainingMs);
  return ts.length ? Math.min(...ts) : Infinity;
}

const clone = (sim: Sim): Sim => ({ ...sim, plantings: sim.plantings.slice() });
const start = (): Sim => ({ s: newGame(0), t: 0, vi: 0, hold: 0, plantings: [], builds: 0, honeyMade: 0, firstPumpkinAt: null, hiveAt: null, waterBindsAt: null, coinsAt60: null, earned60: 0, drinks: 0, drinkWater: 0, thirstyMs: 0, researchAt: {}, vals: [], plotsAt: [], giftAt: null, bloomAt: null, stallFrom: null, endCoins: 0, endWater: 0 });
/** Time fruit spent waiting for a drink, counting plants still waiting at END. */
const thirstyTotal = (sim: Sim) => sim.thirstyMs + sim.s.plots.reduce((n, pl) => n + (pl && isWaiting(pl) ? END - pl.plantedAt : 0), 0);

/** Play from `sim` to the end of the hour (mutates and returns it). */
function playOn(sim: Sim, p: Profile, pol: Policy, o: Opts, onDecide?: (sim: Sim, opts: PlantId[]) => Choice | undefined): Sim {
  while (sim.vi < p.visits.length) {
    const v = p.visits[sim.vi];
    if (sim.t < v.at) sim.t = v.at;
    const until = v.until ?? Infinity;
    let lingerEnd = sim.t + LINGER_MS;
    for (;;) {
      while (sim.vals.length < CHECKPOINTS.length && sim.t >= CHECKPOINTS[sim.vals.length]) snapshot(sim);
      if (sim.coinsAt60 === null && sim.t >= HOUR1) sim.coinsAt60 = settle(sim.s, HOUR1).coins;
      if (sim.t >= END) break;
      if (step(sim, p, pol, o, onDecide)) {
        if (process.env.TRACE === `${p.id}:${pol}` && !onDecide) { const st = settle(sim.s, sim.t); console.log(`   ${fmt(sim.t)} 🪙${st.coins} 💧${waterAt(st, sim.t).amount} 🍯${st.honey} plots ${st.plots.map((x) => (x ? PLANTS[x.plant].emoji : '_')).filter((_, i) => st.owned[i]).join('')} last ${sim.plantings.at(-1)?.id ?? ''}`); }
        sim.t += THINK_MS; lingerEnd = sim.t + LINGER_MS; continue; }
      const next = Math.max(sim.t + SEC, Math.min(nextEventAt(sim.s, sim.t), sim.hold > sim.t ? sim.hold : Infinity));
      const limit = v.until !== undefined ? until : lingerEnd;
      if (next > limit || next >= END) break;
      sim.t = next;
    }
    sim.vi++;
    if (sim.t >= END) break;
  }
  while (sim.vals.length < CHECKPOINTS.length) snapshot(sim);
  return sim;
}

/** The garden's worth in 🪙 at END: coins, builds, seeds, honey (×5), crops in the ground at full price (a fruit plant at one pick:
 *  its seed price is sunk, so a pricier seed can't look better; this undercounts fruit in a short window, hence DAY=1). Water left counts 0. */
const WATER_COINS = 0;
function worth(sim: Sim): number {
  const s = settle(sim.s, END);
  const ground = s.plots.reduce((n, pl) => n + (pl ? PLANTS[pl.plant].sellPrice : 0), 0);
  const seeds = PLANT_IDS.reduce((n, id) => n + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const queued = s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  return s.coins + sim.builds + seeds + ground + (sim.honeyMade + queued) * HONEY_COINS + waterAt(s, END).amount * WATER_COINS;
}

/** Fork mode's value at `at` (D27 equal value, 1 🍯 = 5 🪙): coins, builds at cost, seeds, crops in the ground at full price,
 *  and every 🍯 made (held, queued in the hive, or spent on research). Notes aren't collected (see the report). */
const CHECKPOINTS = [30 * MIN, 120 * MIN, END];
function snapshot(sim: Sim) {
  const at = CHECKPOINTS[sim.vals.length];
  sim.plotsAt = [...sim.plotsAt, settle(sim.s, at).owned.filter(Boolean).length];
  sim.vals = [...sim.vals, worthAt(sim, at)];
}
function worthAt(sim: Sim, at: number): number {
  const s = settle(sim.s, at);
  const ground = s.plots.reduce((n, pl) => n + (pl ? PLANTS[pl.plant].sellPrice : 0), 0);
  const seeds = PLANT_IDS.reduce((n, id) => n + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const queued = s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const spent = Object.keys(sim.researchAt).reduce((n, id) => n + RESEARCH[id as keyof typeof RESEARCH].cost, 0);
  return s.coins + sim.builds + seeds + ground + (s.honey + queued + spent) * HONEY_COINS;
}

// ---------------------------------------------------------------- report helpers
const WINDOWS = (DAY ? [0, 5, 15, 30, 60, 240, 960] : [0, 5, 15, 30, 60, 120]).map((m) => m * MIN);
const fmt = (ms: number) => `${Math.floor(ms / MIN)}:${String(Math.round((ms % MIN) / SEC)).padStart(2, '0')}`;
const EARLY: PlantId[] = PLANT_IDS.filter((id) => PLANTS[id].unlock === 'start' || id === 'clover' || id === 'lavender');

function plantTable(sim: Sim): string {
  const rows = EARLY.filter((id) => sim.plantings.some((x) => x.id === id)).map((id) => {
    const xs = sim.plantings.filter((x) => x.id === id);
    const counts = WINDOWS.slice(0, -1).map((a, k) => xs.filter((x) => x.t >= a && x.t < WINDOWS[k + 1]).length);
    return `${PLANTS[id].emoji}${counts.map((c) => String(c).padStart(3)).join('')}  last ${fmt(xs[xs.length - 1].t)}`;
  });
  return rows.join(' | ');
}

/** Rollouts: at each planting moment (≤ DECIDE_UNTIL) of `pol`, the choice with the best hour's worth. */
function bestPicks(p: Profile, pol: Policy, o: Opts) {
  const out: { t: number; best: Choice; margin: number; policyPick: Choice; ranks: [Choice, number][]; coins: number; water: number }[] = [];
  const base = start();
  playOn(base, p, pol, o, (sim, opts) => {
    if (sim.t > DECIDE_UNTIL) return undefined;
    const choices: Choice[] = [...new Set(opts), 'wait'];
    const vals = choices.map((c) => {
      const branch = clone(sim);
      let first = true;
      playOn(branch, p, pol, o, () => (first ? ((first = false), c) : undefined));
      return [c, worth(branch)] as [Choice, number];
    }).sort((a, b) => b[1] - a[1]);
    const policyPick = choose(pol, p, sim.s, sim.t, o) ?? 'wait';
    const st = settle(sim.s, sim.t);
    out.push({ t: sim.t, best: vals[0][0], margin: vals[0][1] - (vals[1]?.[1] ?? vals[0][1]), policyPick, ranks: vals, coins: st.coins, water: waterAt(st, sim.t).amount });
    return undefined;
  });
  return out;
}

// ---------------------------------------------------------------- options (numbers only)
type Patch = Partial<Record<PlantId, Partial<Pick<(typeof PLANTS)[PlantId], 'seedPrice' | 'waterCost' | 'growMs' | 'regrowMs' | 'sellPrice' | 'unlock'>>>>;
const A: Patch = { radish: { sellPrice: 8 }, lettuce: { sellPrice: 10 }, carrot: { sellPrice: 30 }, peas: { sellPrice: 22 } };
// Game designer's Option A (design/proposals/2026-12-11-first-hour-crops.md), re-check items 1–3. Strawberry regrow
// 5 → 15 min: the pick comes from the 15-min row (135 × 0.35 = 47), per the fruit() rule in content.ts.
const A1: Patch = { onion: { waterCost: 14 } };
const A2: Patch = { ...A1, strawberry: { regrowMs: 15 * MIN, sellPrice: 47 } };
const A2b: Patch = { ...A1, strawberry: { regrowMs: 15 * MIN, sellPrice: 47, seedPrice: 100 } };
const RUNGS: Patch = { lettuce: { sellPrice: 7 }, carrot: { sellPrice: 20 } };
type Option = { id: string; what: string; patch: Patch; startWater?: number; fruit?: 'both' | 'only'; drink?: number; hive?: number };
// S1 "a drink for every berry" (design/proposals/2026-12-11-first-hour-crops.md, follow-up): after each pick a fruit waits
// for a drink of about half its regrow row's water. 15-min regrow: row 12 💧 → drink 6, pick 47 (135 × 0.35). 5-min regrow
// (as built): row 8 💧 → drink 4, pick 33. Seed 34 = the crop rule (a quarter of the 15-min row's 135). Hive 100 → 95 / 90.
const B15 = (seedPrice: number): Patch => ({ strawberry: { regrowMs: 15 * MIN, sellPrice: 47, seedPrice } });
const B5 = (seedPrice: number): Patch => ({ strawberry: { regrowMs: 5 * MIN, sellPrice: 33, seedPrice } });
export const OPTIONS: Option[] = [
  { id: 'base', what: 'as built', patch: {} },
  // A: raise the weak early crops (D27: never nerf) so net 🪙 per 💧 climbs gently instead of 3 → 8.9, and each pair
  // differs on one axis: radish faster/cheaper vs lettuce more per 💧; carrot more per planting vs peas more per 💧.
  { id: 'A', what: 'flat climb: radish sells 4→8, lettuce 6→10, carrot 18→30, peas 18→22 (net/💧 7 · 8 · 8.3 · 8.5 · 🎃 8.9)', patch: A },
  // Diagnostic, not a proposal: A with the onion out of hour 1 (is the onion what decides the rest of the hour?).
  { id: 'A-no-onion', what: 'diagnostic: A with no onion in hour 1', patch: { ...A, onion: { unlock: 'almanac' } } },
  // L: the smallest change for lettuce alone: its own job next to the sunflower (a cheaper, better coin crop).
  { id: 'L', what: 'lettuce only: seed 2 → 1, sells 6 → 8 (net 7 per 💧; sunflower stays the honey crop)', patch: { lettuce: { seedPrice: 1, sellPrice: 8 } } },
  // R: the smallest rung fix: lettuce stops being the sunflower's twin; carrot stops being the peas' twin.
  { id: 'R', what: 'rungs: lettuce seed 2 → 1 (net 5/💧); carrot sells 18 → 20 (net 15 per planting > peas 13)', patch: { lettuce: { seedPrice: 1 }, carrot: { sellPrice: 20 } } },
  // W: not a crop number (outside the brief's list, flagged): a bigger first tank so water binds later.
  { id: 'W', what: 'start water 24 → 80 (crops as built)', patch: {}, startWater: 80 },
  { id: 'A1', what: 'option A item 1: onion water 10 → 14', patch: A1, fruit: 'both' },
  { id: 'A2', what: 'A1 + strawberry regrow 5 → 15 min (pick 33 → 47)', patch: A2, fruit: 'only' },
  { id: 'A2b', what: 'A2 + strawberry seed 68 → 100', patch: A2b, fruit: 'only' },
  { id: 'Afull', what: 'option A in full: A2 + lettuce sells 6 → 7, carrot 18 → 20', patch: { ...A2, ...RUNGS }, fruit: 'only' },
  { id: 'Afull-b', what: 'option A in full with strawberry seed 100', patch: { ...A2b, ...RUNGS }, fruit: 'only' },
  // S1 (numbers as built otherwise: onion 14, lettuce 7, carrot 20 are now in content.ts).
  { id: 'S1-nodrink', what: 'control: regrow 15, pick 47, seed 68, drink 0 (a free tap: the old problem)', patch: B15(68), fruit: 'only', drink: 0 },
  { id: 'S1-d6', what: 'S1: regrow 15, pick 47, drink 6, seed 68', patch: B15(68), fruit: 'only', drink: 6 },
  { id: 'S1-d6-s34', what: 'S1: regrow 15, pick 47, drink 6, seed 34', patch: B15(34), fruit: 'both', drink: 6 },
  { id: 'S1-d5', what: 'S1: regrow 15, pick 47, drink 5, seed 68', patch: B15(68), fruit: 'only', drink: 5 },
  { id: 'S1-d5-s34', what: 'S1: regrow 15, pick 47, drink 5, seed 34', patch: B15(34), fruit: 'only', drink: 5 },
  { id: 'S1-r5-d4-s34', what: 'S1: regrow 5 (as built), pick 33, drink 4 (the rule), seed 34', patch: B5(34), fruit: 'only', drink: 4 },
  { id: 'S1-r5-d3-s34', what: 'S1: regrow 5, pick 33, drink 3 (sensitivity), seed 34', patch: B5(34), fruit: 'only', drink: 3 },
  { id: 'S1-d6-s34-h95', what: 'S1 d6 seed 34, hive 95', patch: B15(34), fruit: 'both', drink: 6, hive: 95 },
  { id: 'S1-d6-s34-h90', what: 'S1 d6 seed 34, hive 90', patch: B15(34), fruit: 'both', drink: 6, hive: 90 },
  { id: 'S1-d5-s34-h95', what: 'S1 d5 seed 34, hive 95', patch: B15(34), fruit: 'only', drink: 5, hive: 95 },
  { id: 'S1-d5-s34-h90', what: 'S1 d5 seed 34, hive 90', patch: B15(34), fruit: 'only', drink: 5, hive: 90 },
];
const HIVE_COST = HIVE.cost;
const START_WATER = START.water;
const ORIGINAL = Object.fromEntries(PLANT_IDS.map((id) => [id, { ...PLANTS[id] }])) as Record<PlantId, (typeof PLANTS)[PlantId]>;
function apply(patch: Patch) {
  for (const id of PLANT_IDS) Object.assign(PLANTS[id], ORIGINAL[id], patch[id] ?? {});
  // Sensitivity: BERRY_PICK=30 / BERRY_REGROW_MIN=60 override the strawberry's pick on top of any option.
  if (process.env.BERRY_PICK) PLANTS.strawberry.sellPrice = Number(process.env.BERRY_PICK);
  if (process.env.BERRY_REGROW_MIN) PLANTS.strawberry.regrowMs = Number(process.env.BERRY_REGROW_MIN) * MIN;
}

function runOption(opt: Option, o: Opts, rollouts: boolean) {
  apply(opt.patch);
  START.water = opt.startWater ?? START_WATER;
  // Sensitivity: HIVE_COST=94 / DRINK=4 override the option's hive price and drink.
  HIVE.cost = process.env.HIVE_COST ? Number(process.env.HIVE_COST) : opt.hive ?? HIVE_COST;
  const drink = process.env.DRINK ? Number(process.env.DRINK) : opt.drink;
  if (drink !== undefined) { o = { ...o, drink }; PLANTS.strawberry.drinkWater = drink; }
  console.log(`\n=== ${opt.id}: ${opt.what}${o.fruit ? ' (strawberry allowed)' : ''} ===`);
  const unit = EARLY.filter((id) => PLANTS[id].kind !== 'fruit' || o.fruit).map((id) => `${PLANTS[id].emoji} ${profit(id)}/${PLANTS[id].waterCost}💧/${PLANTS[id].growMs / SEC}s=${(profit(id) / PLANTS[id].waterCost).toFixed(1)}`).join('  ');
  console.log(`net 🪙 / 💧 / grow = per 💧: ${unit}`);
  for (const p of PROFILES) {
    const res = (Object.keys(POLICIES) as Policy[]).filter((pol) => !FRUIT_POLICIES.includes(pol) || o.fruit).map((pol) => {
      const sim = playOn(start(), p, pol, o);
      return { pol, sim, w: worth(sim) };
    }).sort((a, b) => b.w - a.w);
    console.log(`\n-- ${p.name} --`);
    for (const r of res) {
      console.log(`  ${r.pol.padEnd(8)} worth ${Math.round(r.w).toString().padStart(4)}  sold<60 ${r.sim.earned60}  🪙@60 ${r.sim.coinsAt60}  💧binds ${r.sim.waterBindsAt === null ? '—' : fmt(r.sim.waterBindsAt)}  🎃1st ${r.sim.firstPumpkinAt === null ? '—' : fmt(r.sim.firstPumpkinAt)}  hive ${r.sim.hiveAt === null ? '—' : fmt(r.sim.hiveAt)}  🍓picks ${settle(r.sim.s, END).harvested.strawberry}${o.fruit ? ` drinks ${r.sim.drinks} (${r.sim.drinkWater}💧, thirsty ${(thirstyTotal(r.sim) / 3_600_000).toFixed(1)} plant-h)` : ''}  plantings(${WINDOWS.slice(1).map((w) => w / MIN).join('/')} min): ${plantTable(r.sim)}`);
    }
    const after5 = res[0].sim.plantings.filter((x) => x.t >= 5 * MIN && x.t < HOUR1);
    const roles = [...new Set(after5.map((x) => x.id))].map((id) => `${PLANTS[id].emoji}${after5.filter((x) => x.id === id).length}`).join(' ');
    console.log(`  ROLE ${p.id}: best policy ${res[0].pol}; planted 5:00–60:00: ${roles || '—'}; first-5-min: ${[...new Set(res[0].sim.plantings.filter((x) => x.t < 5 * MIN).map((x) => PLANTS[x.id].emoji))].join('')}`);
    if (!rollouts) continue;
    const best = res[0].pol;
    const picks = bestPicks(p, best, o);
    // Per crop: windows where it's the best pick at a planting moment (margin ≥ 1 🪙 to count as a real win).
    // A crop counts as a best pick at a moment if its rollout is within TIE of the best (1% or 2 🪙).
    const by = new Map<string, number[]>();
    for (const x of picks) {
      const top = x.ranks[0][1], tie = Math.max(2, 0.01 * top);
      for (const [c, v] of x.ranks) if (top - v <= tie) by.set(String(c), [...(by.get(String(c)) ?? []), x.t]);
    }
    const order = ['wait', ...PLANT_IDS];
    const summary = [...by.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])).map(([k, ts]) => `${k === 'wait' ? 'wait' : PLANTS[k as PlantId].emoji} ×${ts.length} (${fmt(ts[0])}–${fmt(ts[ts.length - 1])})`).join('  ');
    // Strict wins: the crop beats every other choice by more than the tie margin.
    const strict = new Map<string, number>();
    for (const x of picks) { const tie = Math.max(2, 0.01 * x.ranks[0][1]); if (x.ranks.length < 2 || x.ranks[0][1] - x.ranks[1][1] > tie) strict.set(String(x.best), (strict.get(String(x.best)) ?? 0) + 1); }
    console.log(`  strict wins: ${[...strict.entries()].map(([k, n]) => `${k === 'wait' ? 'wait' : PLANTS[k as PlantId].emoji}×${n}`).join(' ') || '—'}`);
    console.log(`  best picks at ${picks.length} planting moments before 60:00 (rollouts on ${best}, ties within 1%/2🪙): ${summary}`);
    if (process.env.VERBOSE) for (const x of picks) console.log(`    ${fmt(x.t)} 🪙${x.coins} 💧${x.water} | ${x.ranks.map(([c, v]) => `${c === 'wait' ? 'wait' : PLANTS[c as PlantId].emoji}${Math.round(v)}`).join(' ')}`);
  }
}

/** S1 applied to every fruit: pick per drink (drink = half the regrow row's 💧) next to the same row's crop, net of its seed. */
function fruitDrinkTable() {
  const rows: [string, number, number][] = [['🍓 15m', 12, 135], ['🍓 5m', 8, 95], ['🫐 30m', 16, 190], ['🍇 1h', 20, 240], ['🍒 2h', 30, 380], ['🍎 4h', 45, 600], ['🍋 8h', 80, 1070]];
  console.log('S1 for every fruit (content.ts fruit() rule; drink = round(row 💧 × 0.5)):');
  for (const [name, w, sells] of rows) {
    const pick = Math.round(sells * 0.35), drink = Math.round(w * 0.5), crop = (sells - Math.max(1, Math.round(sells / 4))) / w;
    console.log(`  ${name.padEnd(7)} pick ${String(pick).padStart(3)} / drink ${String(drink).padStart(2)} 💧 = ${(pick / drink).toFixed(1)} 🪙/💧   crop on that row (net of seed) ${crop.toFixed(1)}   drink for parity ${(pick / crop).toFixed(1)}`);
  }
}

// ---------------------------------------------------------------- fork mode (first-session choices, 2026-12-09)
// design/proposals/2026-12-09-first-session-choices.md, "Runs for the simulator" 1–6. Numbers patched in the sim only.
type ForkOption = { id: string; what: string; patch: Patch; key?: PlantId; hiveCost?: number; hiveBuildMin?: number; plot4BuildMin?: number };
const PEAS2: Patch = { peas: { growMs: 2 * MIN, waterCost: 3, sellPrice: 28, seedPrice: 7 } }; // A3: the 2-min row, light
const a2 = (cost: number, build: number, peas: boolean): ForkOption => ({
  id: `${peas ? 'A3' : 'A2'}-${cost}-${build}`, what: `${peas ? 'A3' : 'A2'}: hive on 🌻, ${cost} 🪙, ${build} min build${peas ? '; peas 2 min · 3 💧 · 28 🪙 · seed 7' : ''}`,
  patch: peas ? PEAS2 : {}, key: 'sunflower', hiveCost: cost, hiveBuildMin: build,
});
const FORK_OPTIONS: ForkOption[] = [
  { id: 'base', what: 'as built: hive on 🎃, 90 🪙, 10 min', patch: {} },
  { id: 'A1', what: 'A1: hive on 🌻, 90 🪙, 10 min', patch: {}, key: 'sunflower' },
  a2(40, 5, false), a2(40, 10, false), a2(60, 5, false), a2(60, 10, false),
  a2(40, 5, true), a2(40, 10, true), a2(60, 5, true), a2(60, 10, true),
  // Follow-up (not in the proposal): the priciest-seed ladder never buys a sunflower (seed 2 = lettuce's, sells 1 less), so
  // under A it never opens the hive. Sunflower seed 2 → 3 makes it the priciest 1-💧 seed.
  { ...a2(40, 5, true), id: 'A3s-40-5', what: 'A3-40-5 + sunflower seed 2 → 3', patch: { ...PEAS2, sunflower: { seedPrice: 3 } } },
  { ...a2(60, 5, true), id: 'A3s-60-5', what: 'A3-60-5 + sunflower seed 2 → 3', patch: { ...PEAS2, sunflower: { seedPrice: 3 } } },
  { id: 'B', what: 'B: hive on 🎃, 90 🪙; plot 4 build 10 → 2 min; peas as A3', patch: PEAS2, plot4BuildMin: 2 },
  { id: 'B-peas', what: 'control: as built + peas as A3 only', patch: PEAS2 },
];
const HIVE_KEY = HIVE.unlockAfterHarvesting, HIVE_BUILD = HIVE.buildMs, PLOT4_BUILD = PLOT_UNLOCKS[3].buildMs;
const FORK_POLS = ['ladder', ...Object.keys(DOOR_POLICIES)] as Policy[];
const ADVANCE = 0.15; // the fork test's band: two picks within 15% of the best
/** Which sitting (visit index) the player first sees moment `t` in. */
const sittingOf = (p: Profile, t: number) => { const i = p.visits.findIndex((v) => (v.until !== undefined && t >= v.at && t <= v.until) || v.at >= t); return i < 0 ? Infinity : i; };
const hm = (ms: number | undefined) => (ms === undefined || !Number.isFinite(ms) || ms >= END ? '—' : `${Math.floor(ms / 3_600_000)}:${String(Math.floor((ms % 3_600_000) / MIN)).padStart(2, '0')}`);
const forkSummary: string[] = [];

function runFork(opt: ForkOption) {
  apply(opt.patch);
  HIVE.unlockAfterHarvesting = opt.key ?? HIVE_KEY;
  HIVE.cost = opt.hiveCost ?? HIVE_COST;
  HIVE.buildMs = (opt.hiveBuildMin ?? HIVE_BUILD / MIN) * MIN;
  PLOT_UNLOCKS[3].buildMs = (opt.plot4BuildMin ?? PLOT4_BUILD / MIN) * MIN;
  console.log(`\n=== ${opt.id}: ${opt.what} ===`);
  console.log('  policy   30m   2h  day1 | plots 30m/2h/day1 | hive   bw1 soil1> notes (sittings after hive) | planted 3–10 min ‖ 10–30 min');
  const rows: string[] = [];
  for (const p of PROFILES) {
    const res = FORK_POLS.map((pol) => ({ pol, sim: playOn(start(), p, pol, { fruit: false }) }));
    console.log(`-- ${p.id}: ${p.name}`);
    for (const { pol, sim } of res) {
      const hiveDone = sim.hiveAt === null ? undefined : sim.hiveAt + HIVE.buildMs;
      const r = sim.researchAt;
      const bees1 = r.busyWings1 === undefined ? undefined : r.busyWings1 + RESEARCH.busyWings1.durationMs;
      const notes = Math.min(r.soil1 === undefined ? Infinity : r.soil1 + RESEARCH.soil1.durationMs, r.water1 === undefined ? Infinity : r.water1 + RESEARCH.water1.durationMs);
      const gap = hiveDone !== undefined && Number.isFinite(notes) && notes < END ? sittingOf(p, notes) - sittingOf(p, hiveDone) : NaN;
      const crops = (a: number, b: number) => { const xs = sim.plantings.filter((x) => x.t >= a * MIN && x.t < b * MIN); return [...new Set(xs.map((x) => x.id))].map((id) => `${PLANTS[id].emoji}${xs.filter((x) => x.id === id).length}`).join(' ') || '—'; };
      console.log(`  ${pol.padEnd(7)} ${sim.vals.map((v) => String(Math.round(v)).padStart(5)).join(' ')} | plots ${sim.plotsAt.join('/')} | ${hm(hiveDone).padStart(5)} ${hm(bees1).padStart(5)} ${hm(r.soil1).padStart(5)} ${hm(notes).padStart(5)} (${Number.isNaN(gap) ? '—' : Number.isFinite(gap) ? gap : 'next day'}) | ${crops(3, 10)} ‖ 10–30: ${crops(10, 30)}`);
    }
    // The door fork: best honey-first vs best coins-first at each checkpoint (+: honey ahead).
    const best = (d: Door) => CHECKPOINTS.map((_, k) => Math.max(...res.filter((x) => doorOf(x.pol) === d).map((x) => x.sim.vals[k])));
    const H = best('honey'), C = best('coins');
    const top = CHECKPOINTS.map((_, k) => [...res].sort((a, b) => b.sim.vals[k] - a.sim.vals[k]));
    const cells = CHECKPOINTS.map((_, k) => { const g = (H[k] - C[k]) / Math.max(H[k], C[k]); return `${g >= 0 ? 'H' : 'C'}${(Math.abs(g) * 100).toFixed(0).padStart(3)}%`; });
    const lead = CHECKPOINTS.map((_, k) => { const [a, b] = top[k]; return `${a.pol}>${b.pol} ${(((a.sim.vals[k] - b.sim.vals[k]) / a.sim.vals[k]) * 100).toFixed(0)}%`; });
    console.log(`  DOOR honey vs coins (30m/2h/day1): ${cells.join('  ')}   best>2nd: ${lead.join(' · ')}`);
    rows.push(`${p.id.padEnd(6)} ${cells.join(' ')}`);
    // The crop-rule fork: best W (🪙/💧) vs best V (🪙 per plot-minute to the next visit), and what each plants in 3:00–2:00:00.
    const rule = (r: 'W' | 'V') => res.filter((x) => x.pol.endsWith(r));
    const bw = CHECKPOINTS.map((_, k) => Math.max(...rule('W').map((x) => x.sim.vals[k]))), bv = CHECKPOINTS.map((_, k) => Math.max(...rule('V').map((x) => x.sim.vals[k])));
    const mix = (r: 'W' | 'V') => { const xs = rule(r).flatMap((x) => x.sim.plantings.filter((y) => y.t >= 3 * MIN && y.t < 120 * MIN)); return EARLY.filter((id) => xs.some((y) => y.id === id)).map((id) => `${PLANTS[id].emoji}${xs.filter((y) => y.id === id).length}`).join(' '); };
    console.log(`  RULE W vs V (2h/day1): ${CHECKPOINTS.slice(1).map((_, k) => { const g = (bw[k + 1] - bv[k + 1]) / Math.max(bw[k + 1], bv[k + 1]); return `${g >= 0 ? 'W' : 'V'}${(Math.abs(g) * 100).toFixed(0)}%`; }).join(' ')}   W plants (3m–2h, 3 doors): ${mix('W')}   V plants: ${mix('V')}`);
    if (process.env.ROLLOUTS && (p.id === 'stay' || p.id === 'c5')) for (const pol of ['honeyW', 'coinsW'] as Policy[]) forkRollouts(p, pol);
  }
  forkSummary.push(`${opt.id.padEnd(10)} ${rows.map((r) => r.slice(7)).join(' | ')}`);
}

/** Fork test at the crop level: at each planting moment 3:00–30:00 of `pol`, try every plantable crop (and wait), play on
 *  with the policy, and count the picks within 5% and 15% of the best value at 2 h. */
function forkRollouts(p: Profile, pol: Policy) {
  const lines: string[] = [];
  playOn(start(), p, pol, { fruit: false }, (sim, opts) => {
    if (sim.t < 3 * MIN || sim.t > 30 * MIN) return undefined;
    const vals = ([...new Set(opts), 'wait'] as Choice[]).map((c) => {
      let first = true;
      const b = playOn(clone(sim), p, pol, { fruit: false }, () => (first ? ((first = false), c) : undefined));
      return [c, b.vals[1]] as [Choice, number];
    }).sort((a, b) => b[1] - a[1]);
    const top = vals[0][1], near = (f: number) => vals.filter(([, v]) => top - v <= f * top).map(([c]) => (c === 'wait' ? '⏳' : PLANTS[c].emoji)).join('');
    lines.push(`${fmt(sim.t)} 5%:${near(0.05)} 15%:${near(ADVANCE)}`);
    return undefined;
  });
  console.log(`  ROLLOUTS ${pol} (2h value; picks within 5% / 15% of the best): ${lines.join(' · ') || '—'}`);
}

// ---------------------------------------------------------------- Revision 1 runs T1–T5 (`tutorial` mode)
type TutOption = { id: string; what: string; hiveCost?: number; hiveBuildMin?: number; tank?: number; lettuceOut?: boolean; tutPlots?: number };
const TUT_OPTIONS: TutOption[] = [
  { id: 'T', what: 'Revision 1 as written: tutorial 🫜🥕🎃, gift 🌻, hive on its bloom, 90 🪙 / 10 min, peas 2 min, tank 24, lettuce (a)' },
  { id: 'T-b', what: 'as T, lettuce out of the starting seeds (b)', lettuceOut: true },
  // D64 (PM, 2026-12-10): lettuce out (D61), only plot 2 open in the tutorial; run with GIFT_WATER=1 (D63).
  { id: 'T-p2', what: 'D64: as T-b, only plot 2 (10 🪙) open until the first 🎃 is harvested', lettuceOut: true, tutPlots: 2 },
  { id: 'T-60', what: 'as T, hive 60 🪙 / 10 min', hiveCost: 60 },
  { id: 'T-5m', what: 'as T, hive 90 🪙 / 5 min', hiveBuildMin: 5 },
  { id: 'T-tank28', what: 'as T, starting tank 28', tank: 28 },
  { id: 'T-tank30', what: 'as T, starting tank 30', tank: 30 },
];
const TUT_POLS: Policy[] = ['ladder', 'honeyW', 'honeyV', 'coinsW', 'coinsV', 'berryW', 'pumpkins'];
const tutSummary: string[] = [];
function runTutorial(opt: TutOption) {
  apply(PEAS2);
  HIVE.unlockAfterHarvesting = 'sunflower';
  HIVE.cost = opt.hiveCost ?? HIVE_COST;
  HIVE.buildMs = (opt.hiveBuildMin ?? HIVE_BUILD / MIN) * MIN;
  START.water = process.env.TANK ? Number(process.env.TANK) : opt.tank ?? START_WATER; // TANK=36: sensitivity
  TUT.on = true; TUT.lettuceOut = !!opt.lettuceOut; TUT.maxOwned = opt.tutPlots ?? 4;
  console.log(`\n=== ${opt.id}: ${opt.what} ===`);
  // T1/T2: each tutorial policy, then honey first after it.
  console.log('T1/T2 tutorial (then honey first): profile tutPolicy | 🎃 planted · tutorial end (gift) · 🪙/💧 then · stall (🎃 affordable, short of 💧) · gift planted · bloom · hive done');
  for (const tp of ['rails', 'spam', 'plots'] as TutPolicy[]) {
    TUT.pol = tp;
    for (const p of PROFILES) {
      const sim = playOn(start(), p, 'honeyW', { fruit: false });
      const pk = sim.plantings.find((x) => x.id === 'pumpkin')?.t, gift = sim.plantings.find((x) => x.id === 'sunflower')?.t;
      const stall = sim.stallFrom === null ? '—' : `${fmt(sim.stallFrom)}→${pk === undefined ? 'never' : fmt(pk)}`;
      console.log(`  ${p.id.padEnd(6)} ${tp.padEnd(5)} | 🎃 ${pk === undefined ? '—' : fmt(pk)} · end ${sim.giftAt === null ? '—' : fmt(sim.giftAt)} · 🪙${sim.endCoins} 💧${sim.endWater} · stall ${stall} · gift ${gift === undefined ? '—' : fmt(gift)} · bloom ${sim.bloomAt === null ? '—' : fmt(sim.bloomAt)} · hive ${sim.hiveAt === null ? '—' : hm(sim.hiveAt + HIVE.buildMs)}`);
    }
  }
  TUT.pol = 'rails';
  // T3/T4/T5: post-tutorial policies (tutorial on the rails).
  console.log('T3/T4/T5 after the tutorial (rails): policy 30m 2h day1 | hive done · notes open (sittings after hive) | crops in the hour after the tutorial | 🥬 after the hive');
  const rows: string[] = [];
  for (const p of PROFILES) {
    console.log(`-- ${p.id}: ${p.name}`);
    const res = TUT_POLS.map((pol) => ({ pol, sim: playOn(start(), p, pol, { fruit: pol === 'berryW' }) }));
    for (const { pol, sim } of res) {
      const hiveDone = sim.hiveAt === null ? undefined : sim.hiveAt + HIVE.buildMs;
      const r = sim.researchAt;
      const notes = Math.min(r.soil1 === undefined ? Infinity : r.soil1 + RESEARCH.soil1.durationMs, r.water1 === undefined ? Infinity : r.water1 + RESEARCH.water1.durationMs);
      const gap = hiveDone !== undefined && Number.isFinite(notes) && notes < END ? sittingOf(p, notes) - sittingOf(p, hiveDone) : NaN;
      const g = sim.giftAt ?? END;
      const xs = sim.plantings.filter((x) => x.t >= g && x.t < g + 60 * MIN);
      const crops = [...new Set(xs.map((x) => x.id))].map((id) => `${PLANTS[id].emoji}${xs.filter((x) => x.id === id).length}`).join(' ') || '—';
      const lettuce = hiveDone === undefined ? '—' : sim.plantings.filter((x) => x.id === 'lettuce' && x.t >= hiveDone).length;
      console.log(`  ${pol.padEnd(8)} ${sim.vals.map((v) => String(Math.round(v)).padStart(5)).join(' ')} | hive ${hm(hiveDone).padStart(5)} · notes ${hm(notes).padStart(5)} (${Number.isNaN(gap) ? '—' : Number.isFinite(gap) ? gap : 'next day'}) | ${crops} | 🥬 ${lettuce}`);
    }
    const top = CHECKPOINTS.map((_, k) => [...res].sort((a, b) => b.sim.vals[k] - a.sim.vals[k]));
    const lead = CHECKPOINTS.map((_, k) => { const [a, b] = top[k]; return `${a.pol}>${b.pol} ${(((a.sim.vals[k] - b.sim.vals[k]) / a.sim.vals[k]) * 100).toFixed(0)}%`; });
    const within = CHECKPOINTS.map((_, k) => top[k].filter((x) => x.sim.vals[k] >= (1 - ADVANCE) * top[k][0].sim.vals[k]).length);
    console.log(`  FORK best>2nd (30m/2h/day1): ${lead.join(' · ')}   policies within 15%: ${within.join('/')}`);
    rows.push(`${p.id}:${top[1][0].pol}/${top[2][0].pol}(${within[1]}/${within[2]})`);
  }
  tutSummary.push(`${opt.id.padEnd(9)} ${rows.join(' ')}`);
  TUT.on = false;
}

const only = process.argv[2];
if (only === 'tutorial') {
  for (const opt of TUT_OPTIONS.filter((x) => !process.argv[3] || x.id === process.argv[3])) runTutorial(opt);
  console.log('\nT3 SUMMARY: profile: best policy at 2h / day1 (policies within 15% at 2h / day1)');
  for (const r of tutSummary) console.log(r);
} else if (FORK) {
  for (const opt of FORK_OPTIONS.filter((x) => !process.argv[3] || x.id.startsWith(process.argv[3]))) runFork(opt);
  console.log(`\nDOOR SUMMARY (best honey-first vs best coins-first; H/C = which door leads, by how much) at 30m 2h day1\nprofiles: ${PROFILES.map((p) => p.id).join(' | ')}`);
  for (const r of forkSummary) console.log(r);
} else {
  if (only?.startsWith('S1')) fruitDrinkTable();
  for (const opt of OPTIONS.filter((x) => !only || x.id === only || (only === 'S1' && x.id.startsWith('S1')))) {
    if (opt.fruit !== 'only') runOption(opt, { fruit: false }, true);
    if (opt.id === 'base' || opt.fruit) runOption(opt, { fruit: true }, true);
  }
}
apply({});
START.water = START_WATER;
HIVE.cost = HIVE_COST;
HIVE.unlockAfterHarvesting = HIVE_KEY;
HIVE.buildMs = HIVE_BUILD;
PLOT_UNLOCKS[3].buildMs = PLOT4_BUILD;
