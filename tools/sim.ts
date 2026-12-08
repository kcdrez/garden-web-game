// Session simulator (design D8/D9, open question #15). Run: npm run sim
// Return visits: npm run sim -- 30 120   (leave for 30 min, play, leave for 120 min, play)
// Play styles:   npm run sim -- styles   (check in every 5 min / 30 min / hour / ... compared)
//
// Plays an eager new player with the real game rules: each moment they harvest, buy any
// upgrade they can afford, then plant the newest seed they can (buying it if needed). Each click
// takes THINK_MS. When nothing is possible they wait for the next event (crop ready, water,
// upgrade done). If the next event is more than IDLE_LIMIT_MS away, the session ends: the
// player leaves with timers running. Two policies compare the step-6 choice.

import { HIVE, PLANTS, PLANT_IDS, PLOT_UNLOCKS, REFILL_LEVELS, RESEARCH, START, WELL_LEVELS, type PlantId } from '../src/game/content';
import {
  researchStatus,
  startResearch,
  buildHive,
  hiveStatus,
  buySeed,
  harvest,
  newGame,
  plotBuildStatus,
  plant,
  plotStatus,
  seedUnlocked,
  settle,
  unlockPlot,
  upgradeRefill,
  upgradeWell,
  refillStatus,
  waterAt,
  wellStatus,
  type GameState,
  type Result,
} from '../src/game/state';

const THINK_MS = 2_000;
const IDLE_LIMIT_MS = 60_000;
const SESSION_CAP_MS = 30 * 60_000;

const fmt = (ms: number) => {
  const s = Math.round(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? `${h}:` : ''}${mm}:${String(s % 60).padStart(2, '0')}`;
};

type Action = { label: string; result: Result; earned?: number; buildMs?: number };

/** Running totals across sessions, for comparing play styles. */
const stats = { earned: 0, buildMs: 0, builds: 0, sessions: 0, activeMs: 0, endless: 0 };
const resetStats = () => Object.assign(stats, { earned: 0, buildMs: 0, builds: 0, sessions: 0, activeMs: 0, endless: 0 });

/** Coins per water for one planting (after the seed price). */
const perWater = (id: PlantId) => (PLANTS[id].sellPrice - PLANTS[id].seedPrice) / PLANTS[id].waterCost;

/**
 * The first action the player would take now, or null if there's nothing to do.
 * Without `horizonMs` the player is eager: plants the newest seed it can.
 * With `horizonMs` (time until its next check-in) it's smart: plants the crop with the best
 * coins per water that will be ready by then, and saves water rather than plant a worse crop.
 */
function nextAction(s: GameState, now: number, allowed: PlantId[], horizonMs?: number): Action | null {
  const readyIdx = s.plots.findIndex((p) => plotStatus(p, now).kind === 'ready');
  if (readyIdx >= 0) {
    const id = s.plots[readyIdx]!.plant;
    const value = PLANTS[id].sellPrice;
    // A flower goes to the bees while saving up for the next honey purchase (research or a faster
    // refill) and the hive has room; otherwise it's sold.
    if (PLANTS[id].honey !== undefined) {
      const hive = hiveStatus(s, now);
      const queued = hive.kind === 'built' ? hive.queue.reduce((sum, q) => sum + (PLANTS[q].honey ?? 0), 0) : 0;
      if (s.honey + queued < honeyGoal(s, now)) {
        const fed = harvest(s, readyIdx, now, 'bees');
        // Refused when the hive is full, or when it would leave you unable to buy seeds.
        if (fed.ok) return { label: `harvest ${PLANTS[id].name} → bees`, result: fed };
      }
    }
    return { label: `harvest ${PLANTS[id].name} (+${value})`, result: harvest(s, readyIdx, now), earned: value };
  }

  // Research has its own slot: start the first available item whenever there's honey for it.
  const rs = researchStatus(s, now);
  if (!rs.current) {
    for (const item of rs.items.filter((i) => i.status === 'available')) {
      const r = startResearch(s, item.id, now);
      if (r.ok) return { label: `RESEARCH ${item.id}`, result: r };
    }
  }

  // The eager player builds before planting; the smart one plants first (seeds before builds).
  const build = (): Action | null => {
    const hive = buildHive(s, now);
    if (hive.ok) return { label: 'BUILD BEEHIVE', result: hive, buildMs: HIVE.buildMs };
    // Honey has no other use after research, so a faster refill comes before a bigger well.
    const fast = upgradeRefill(s, now);
    if (fast.ok) return { label: `UPGRADE REFILL → level ${s.well.refillLevel + 2}`, result: fast, buildMs: REFILL_LEVELS[s.well.refillLevel + 1].buildMs };
    const up = upgradeWell(s, now);
    if (up.ok) return { label: `UPGRADE WELL → level ${s.well.level + 2}`, result: up, buildMs: WELL_LEVELS[s.well.level + 1].buildMs };
    return null;
  };
  if (horizonMs === undefined) {
    const b = build();
    if (b) return b;
  }
  const free = s.plots.indexOf(null);
  if (free >= 0 && horizonMs !== undefined) {
    // Ready by the next check-in, affordable, and fits the well.
    const w = waterAt(s, now);
    const eligible = allowed
      .filter((id) => PLANTS[id].growMs <= Math.max(horizonMs, PLANTS.radish.growMs) && PLANTS[id].waterCost <= w.capacity)
      .filter((id) => s.seeds[id] > 0 || (seedUnlocked(s, id) && s.coins >= PLANTS[id].seedPrice));
    // Saving up honey with room in the hive: plant the flower that makes the most honey per water.
    const hive = hiveStatus(s, now);
    const queued = hive.kind === 'built' ? hive.queue.reduce((sum, q) => sum + (PLANTS[q].honey ?? 0), 0) : 0;
    const wantsHoney = hive.kind === 'built' && hive.queue.length < hive.capacity && s.honey + queued < honeyGoal(s, now);
    const flowers = eligible.filter((id) => PLANTS[id].kind === 'flower' && PLANTS[id].waterCost <= w.amount);
    if (wantsHoney && flowers.length) {
      const f = flowers.sort((a, b) => (PLANTS[b].honey ?? 0) / PLANTS[b].waterCost - (PLANTS[a].honey ?? 0) / PLANTS[a].waterCost)[0];
      const r = s.seeds[f] > 0 ? plant(s, free, f, now) : buySeed(s, f, now);
      if (r.ok) return { label: s.seeds[f] > 0 ? `plant ${PLANTS[f].name}` : `buy ${PLANTS[f].name} seed`, result: r };
    }
    // Plots or water, whichever is scarcer: with water to spare per free plot, plant the crop that
    // earns the most per planting; otherwise the one that earns the most per water.
    const freePlots = s.plots.filter((p) => p === null).length;
    const waterPerPlot = w.amount / freePlots;
    const profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
    const fits = eligible.filter((id) => PLANTS[id].waterCost <= waterPerPlot);
    const best = fits.length
      ? fits.sort((a, b) => profit(b) - profit(a))[0]
      : eligible.sort((a, b) => perWater(b) - perWater(a))[0];
    if (best) {
      if (s.seeds[best] > 0) {
        const r = plant(s, free, best, now);
        if (r.ok) return { label: `plant ${PLANTS[best].name}`, result: r };
      } else {
        const b = buySeed(s, best, now);
        if (b.ok && plant(b.state, free, best, now).ok) return { label: `buy ${PLANTS[best].name} seed`, result: b };
      }
    }
  } else if (free >= 0) {
    // Newest seed first; fall back to cheaper ones.
    for (const id of [...allowed].reverse()) {
      if (s.seeds[id] > 0) {
        const r = plant(s, free, id, now);
        if (r.ok) return { label: `plant ${PLANTS[id].name}`, result: r };
      } else {
        const b = buySeed(s, id, now);
        if (b.ok && plant(b.state, free, id, now).ok) return { label: `buy ${PLANTS[id].name} seed`, result: b };
      }
    }
  }
  if (horizonMs !== undefined) {
    const b = build();
    if (b) return b;
  }
  const unlock = unlockPlot(s, now);
  if (unlock.ok) return { label: `BUILD PLOT ${s.plots.length + 1}`, result: unlock, buildMs: PLOT_UNLOCKS[s.plots.length - START.plots].buildMs };
  return null;
}

/** Honey for the next thing to buy with it: the cheapest open research, else the next refill. */
function honeyGoal(s: GameState, now: number): number {
  const open = researchStatus(s, now).items.filter((i) => i.status === 'available').map((i) => RESEARCH[i.id].cost);
  if (open.length) return Math.min(...open);
  return REFILL_LEVELS[s.well.refillLevel + 1]?.honey ?? 0;
}

/** Time of the next thing that could change what's possible. */
function nextEvent(s: GameState, now: number): number | null {
  const times: number[] = [];
  for (const p of s.plots) {
    const st = plotStatus(p, now);
    if (st.kind === 'growing') times.push(now + st.remainingMs);
  }
  const w = waterAt(s, now);
  if (w.nextInMs !== null) times.push(now + w.nextInMs);
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') times.push(now + well.remainingMs);
  const refill = refillStatus(s, now);
  if (refill.kind === 'upgrading') times.push(now + refill.remainingMs);
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'building') times.push(now + plot.remainingMs);
  return times.length ? Math.min(...times) : null;
}

/** Play one session from `now` until idle. Returns the end time. */
function playSession(st: { s: GameState; now: number }, allowed: PlantId[], quiet = false, horizonMs?: number) {
  const startAt = st.now;
  let lastActionAt = st.now;
  const waits: { ms: number; at: number }[] = [];
  const firstPlanted: Partial<Record<PlantId, number>> = {};
  for (;;) {
    if (st.now - startAt >= SESSION_CAP_MS) {
      if (!quiet) console.log(`  ⚠ still busy after ${fmt(SESSION_CAP_MS)}: never runs out (fails D9)`);
      stats.endless++;
      break;
    }
    st.s = settle(st.s, st.now); // apply finished builds so new plots are visible
    const a = nextAction(st.s, st.now, allowed, horizonMs);
    if (a && a.result.ok) {
      const waited = st.now - lastActionAt;
      if (waited >= 1000) waits.push({ ms: waited, at: st.now });
      st.s = a.result.state;
      stats.earned += a.earned ?? 0;
      if (a.buildMs !== undefined) ((stats.buildMs += a.buildMs), stats.builds++);
      const w = waterAt(st.s, st.now);
      const free = st.s.plots.filter((p) => p === null).length;
      if (!quiet) {
        console.log(
          `${fmt(st.now).padStart(7)}  ${a.label.padEnd(30)} 🪙${String(st.s.coins).padStart(4)}  💧${w.amount}/${w.capacity}  ` +
            `plots ${st.s.plots.length - free}/${st.s.plots.length} used${waited >= 1000 ? `   (waited ${fmt(waited)})` : ''}`,
        );
      }
      for (const id of PLANT_IDS) if (a.label === `plant ${PLANTS[id].name}` && firstPlanted[id] === undefined) firstPlanted[id] = st.now;
      st.now += THINK_MS;
      lastActionAt = st.now;
      continue;
    }
    const t = nextEvent(st.s, st.now);
    if (t === null || t - st.now > IDLE_LIMIT_MS) break;
    st.now = t;
  }
  stats.sessions++;
  stats.activeMs += st.now - startAt;
  return { startAt, waits, firstPlanted };
}

function describe(st: { s: GameState; now: number }, label: string) {
  const s = (st.s = settle(st.s, st.now));
  const now = st.now;
  const w = waterAt(s, now);
  const free = s.plots.filter((p) => p === null).length;
  const growing = s.plots.map((p) => plotStatus(p, now)).filter((x) => x.kind === 'growing');
  const ready = s.plots.map((p) => plotStatus(p, now)).filter((x) => x.kind === 'ready');
  const plot = plotBuildStatus(s, now);
  const well = wellStatus(s, now);
  console.log(`  ${label} ${fmt(now)}: 🪙${s.coins}, 💧${w.amount}/${w.capacity}${w.nextInMs === null ? ' (full)' : ''}, ${s.plots.length} plot(s) (${free} free), well level ${s.well.level + 1}`);
  if (growing.length) console.log(`    growing: ${growing.map((g) => (g.kind === 'growing' ? `${PLANTS[g.plant].name} (${fmt(g.remainingMs)} left)` : '')).join(', ')}`);
  if (ready.length) console.log(`    ready to harvest: ${ready.map((g) => (g.kind === 'ready' ? `${PLANTS[g.plant].name} (+${PLANTS[g.plant].sellPrice})` : '')).join(', ')}`);
  console.log(`    next: plot ${plot.kind === 'idle' ? (plot.next ? `${plot.next.cost}🪙/${fmt(plot.next.buildMs)}` : 'max') : 'building'}, well ${well.kind === 'idle' ? (well.next ? `${well.next.cost}🪙/${fmt(well.next.buildMs)}` : 'max') : 'upgrading'}`);
}

function run(name: string, allowed: PlantId[], awayMinutes: number[] = []) {
  console.log(`\n=== ${name} ===`);
  const st = { s: newGame(0), now: 0 };
  const first = playSession(st, allowed);
  describe(st, 'Session 1 ends at');
  const firstLong = first.waits.find((x) => x.ms >= 30_000);
  const longest = first.waits.reduce((m, x) => (x.ms > m.ms ? x : m), { ms: 0, at: 0 });
  console.log(`    first planted: ${PLANT_IDS.map((id) => `${PLANTS[id].name} ${first.firstPlanted[id] !== undefined ? fmt(first.firstPlanted[id]!) : '-'}`).join(', ')}`);
  console.log(`    first wait ≥30s: ${firstLong ? `${fmt(firstLong.ms)} ending at ${fmt(firstLong.at)}` : 'none'}; longest wait ${fmt(longest.ms)}`);

  awayMinutes.forEach((away, i) => {
    st.now += away * 60_000;
    console.log(`\n  --- away ${away} min ---`);
    describe(st, `Return ${i + 1} at`);
    const sess = playSession(st, allowed);
    describe(st, `Session ${i + 2} ends at`);
    console.log(`    session length ${fmt(st.now - sess.startAt)}`);
  });
}

/** A play style: first session, then a check-in every `everyMin` minutes until `forMin`. */
function profile(name: string, everyMin: number, forMin: number) {
  resetStats();
  const st = { s: newGame(0), now: 0 };
  playSession(st, PLANT_IDS, true);
  let next = everyMin * 60_000;
  while (next <= forMin * 60_000) {
    if (st.now < next) st.now = next;
    playSession(st, PLANT_IDS, true, everyMin * 60_000);
    next += everyMin * 60_000;
  }
  st.now = Math.max(st.now, forMin * 60_000);
  const s = (st.s = settle(st.s, st.now));
  const slotUse = Math.min(1, stats.buildMs / (forMin * 60_000));
  return {
    name,
    checkIns: stats.sessions,
    playTime: fmt(stats.activeMs),
    earned: stats.earned,
    coins: s.coins,
    honey: s.honey,
    research: s.research.done.length,
    well: s.well.level + 1,
    refill: s.well.refillLevel + 1,
    plots: s.plots.length,
    builds: stats.builds,
    levels: s.well.level + s.well.refillLevel + s.plots.length - START.plots,
    slotUse: `${Math.round(slotUse * 100)}%`,
    endless: stats.endless,
  };
}

function compare(forMin: number, styles: [string, number][]) {
  console.log(`\n=== After ${forMin >= 24 * 60 ? `${forMin / 1440} day(s)` : forMin >= 60 ? `${forMin / 60} h` : `${forMin} min`} ===`);
  console.table(styles.map(([n, every]) => profile(n, every, forMin)));
}

if (process.argv[2] === 'styles') {
  const styles: [string, number][] = [
    ['every 5 min', 5],
    ['every 30 min', 30],
    ['every hour', 60],
    ['every 3 hours', 180],
  ];
  compare(120, styles);
  compare(8 * 60, styles);
  compare(24 * 60, [...styles, ['every 8 hours', 480]]);
  compare(7 * 24 * 60, [...styles, ['every 8 hours', 480]]);
  process.exit(0);
}

const awayArgs = process.argv.slice(2).map(Number).filter((n) => n > 0);
if (awayArgs.length) {
  run(`Eager player, returning after ${awayArgs.join(', ')} min`, PLANT_IDS, awayArgs);
} else {
  run('Eager player, plants the newest seed (incl. the 5-minute one)', PLANT_IDS);
  run('Eager player who skips the 5-minute crop', PLANT_IDS.filter((id) => PLANTS[id].growMs < 5 * 60_000));
}
