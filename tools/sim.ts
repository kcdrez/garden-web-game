// First-session simulator (design D8/D9, open question #15). Run: npm run sim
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
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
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

function run(name: string, allowed: PlantId[]) {
  console.log(`\n=== ${name} ===`);
  let s = newGame(0);
  let now = 0;
  let lastActionAt = 0;
  const waits: { ms: number; at: number }[] = [];
  const firstPlanted: Partial<Record<PlantId, number>> = {};

  for (;;) {
    if (now >= SESSION_CAP_MS) {
      console.log(`  ⚠ still busy at ${fmt(SESSION_CAP_MS)}: never runs out (fails D9)`);
      break;
    }
    s = settle(s, now); // apply finished builds so new plots are visible
    const a = nextAction(s, now, allowed);
    if (a && a.result.ok) {
      const waited = now - lastActionAt;
      if (waited >= 1000) waits.push({ ms: waited, at: now });
      s = a.result.state;
      const w = waterAt(s, now);
      const free = s.plots.filter((p) => p === null).length;
      console.log(
        `${fmt(now).padStart(5)}  ${a.label.padEnd(30)} 🪙${String(s.coins).padStart(4)}  💧${w.amount}/${w.capacity}  ` +
          `plots ${s.plots.length - free}/${s.plots.length} used${waited >= 1000 ? `   (waited ${fmt(waited)})` : ''}`,
      );
      for (const id of PLANT_IDS) if (a.label === `plant ${PLANTS[id].name}` && firstPlanted[id] === undefined) firstPlanted[id] = now;
      now += THINK_MS;
      lastActionAt = now;
      continue;
    }
    const t = nextEvent(s, now);
    if (t === null || t - now > IDLE_LIMIT_MS) break;
    now = t;
  }

  // Summary
  s = settle(s, now);
  const w = waterAt(s, now);
  const free = s.plots.filter((p) => p === null).length;
  const growing = s.plots.map((p) => plotStatus(p, now)).filter((st) => st.kind === 'growing');
  const longest = waits.reduce((m, x) => (x.ms > m.ms ? x : m), { ms: 0, at: 0 });
  const firstLong = waits.find((x) => x.ms >= 30_000);
  console.log(`\n  Session ends at ${fmt(now)}.`);
  console.log(`  Left: 🪙${s.coins}, 💧${w.amount}/${w.capacity}, ${free} free plot(s), well level ${s.well.level + 1}, next plot ${(() => { const p = plotBuildStatus(s, now); return p.kind === 'idle' ? (p.next?.cost ?? '-') : 'building'; })()}🪙`);
  console.log(`  Growing when you leave: ${growing.map((g) => (g.kind === 'growing' ? `${PLANTS[g.plant].name} (${fmt(g.remainingMs)})` : '')).join(', ') || 'nothing'}`);
  console.log(`  First planted: ${PLANT_IDS.map((id) => `${PLANTS[id].name} ${firstPlanted[id] !== undefined ? fmt(firstPlanted[id]!) : '-'}`).join(', ')}`);
  console.log(`  First wait ≥30s: ${firstLong ? `${fmt(firstLong.ms)} ending at ${fmt(firstLong.at)}` : 'none'}; longest wait ${fmt(longest.ms)} ending at ${fmt(longest.at)}`);
}

run('Eager player, plants the newest seed (incl. the 5-minute one)', PLANT_IDS);
run('Eager player who skips the 5-minute crop', PLANT_IDS.filter((id) => PLANTS[id].growMs < 5 * 60_000));
