// Session simulator (design D8/D9, open question #15). Run: npm run sim
// Return visits: npm run sim -- 30 120   (leave for 30 min, play, leave for 120 min, play)
//
// Plays an eager new player with the real game rules: each moment they harvest, buy any
// upgrade they can afford, then plant the newest seed they can (buying it if needed). Each click
// takes THINK_MS. When nothing is possible they wait for the next event (crop ready, water,
// upgrade done). If the next event is more than IDLE_LIMIT_MS away, the session ends: the
// player leaves with timers running. Two policies compare the step-6 choice.

import { PLANTS, PLANT_IDS, type PlantId } from '../src/game/content';
import {
  buySeed,
  harvest,
  newGame,
  plotBuildStatus,
  plant,
  plotStatus,
  settle,
  unlockPlot,
  upgradeWell,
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

type Action = { label: string; result: Result };

/** The first action the player would take now, or null if there's nothing to do. */
function nextAction(s: GameState, now: number, allowed: PlantId[]): Action | null {
  const readyIdx = s.plots.findIndex((p) => plotStatus(p, now).kind === 'ready');
  if (readyIdx >= 0) {
    const id = s.plots[readyIdx]!.plant;
    return { label: `harvest ${PLANTS[id].name} (+${PLANTS[id].yield * PLANTS[id].sellPrice})`, result: harvest(s, readyIdx, now) };
  }

  const up = upgradeWell(s, now);
  if (up.ok) return { label: `UPGRADE WELL → level ${s.well.level + 2}`, result: up };
  const free = s.plots.indexOf(null);
  if (free >= 0) {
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
  const unlock = unlockPlot(s, now);
  if (unlock.ok) return { label: `BUILD PLOT ${s.plots.length + 1}`, result: unlock };
  return null;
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
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'building') times.push(now + plot.remainingMs);
  return times.length ? Math.min(...times) : null;
}

/** Play one session from `now` until idle. Returns the end time. */
function playSession(st: { s: GameState; now: number }, allowed: PlantId[], quiet = false) {
  const startAt = st.now;
  let lastActionAt = st.now;
  const waits: { ms: number; at: number }[] = [];
  const firstPlanted: Partial<Record<PlantId, number>> = {};
  for (;;) {
    if (st.now - startAt >= SESSION_CAP_MS) {
      console.log(`  ⚠ still busy after ${fmt(SESSION_CAP_MS)}: never runs out (fails D9)`);
      break;
    }
    st.s = settle(st.s, st.now); // apply finished builds so new plots are visible
    const a = nextAction(st.s, st.now, allowed);
    if (a && a.result.ok) {
      const waited = st.now - lastActionAt;
      if (waited >= 1000) waits.push({ ms: waited, at: st.now });
      st.s = a.result.state;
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
  if (ready.length) console.log(`    ready to harvest: ${ready.map((g) => (g.kind === 'ready' ? `${PLANTS[g.plant].name} (+${PLANTS[g.plant].yield * PLANTS[g.plant].sellPrice})` : '')).join(', ')}`);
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

const awayArgs = process.argv.slice(2).map(Number).filter((n) => n > 0);
if (awayArgs.length) {
  run(`Eager player, returning after ${awayArgs.join(', ')} min`, PLANT_IDS, awayArgs);
} else {
  run('Eager player, plants the newest seed (incl. the 5-minute one)', PLANT_IDS);
  run('Eager player who skips the 5-minute crop', PLANT_IDS.filter((id) => PLANTS[id].growMs < 5 * 60_000));
}
