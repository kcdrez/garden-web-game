// Dry-spell finder. Plays many eager players who make random but sensible choices (always plant
// when they can, random seed, random builds) and flags moments in the first session where
// nothing is growing or building and the well is too low to plant anything: dead air.
// Run: npm run dry            (default 3000 players)

import { PLANTS, PLANT_IDS, type PlantId } from '../src/game/content';
import {
  buySeed, harvest, newGame, plant, sellFlowers, plotBuildStatus, plotStatus, settle, unlockPlot, upgradeWell, waterAt, wellStatus,
  type GameState,
} from '../src/game/state';

const PLAYERS = Number(process.argv[2] ?? 3000);
const FIRST_SESSION_MS = 5 * 60_000;
const DRY_LIMIT_MS = 30_000;
const THINK_MS = 2_000;

function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
const fmt = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.round((ms % 60_000) / 1000)).padStart(2, '0')}`;

function busy(s: GameState, now: number) {
  return (
    s.plots.some((p) => p !== null) ||
    wellStatus(s, now).kind === 'upgrading' ||
    plotBuildStatus(s, now).kind === 'building'
  );
}

// Dry spells bucketed by when they start; the first example of each bucket is shown.
const BUCKETS = [60_000, 2 * 60_000, 3 * 60_000, 4 * 60_000, 5 * 60_000];
const counts = BUCKETS.map(() => 0);
const examples: string[] = BUCKETS.map(() => '');
let dryPlayers = 0;
for (let run = 0; run < PLAYERS; run++) {
  const rand = rng(run + 1);
  let s = newGame(0);
  let now = 0;
  const path: string[] = [];
  let found = false;
  while (now < FIRST_SESSION_MS && !found) {
    s = settle(s, now); // apply finished builds so new plots are visible
    let acted = false;
    // Harvest anything ready.
    const ready = s.plots.findIndex((p) => plotStatus(p, now).kind === 'ready');
    if (ready >= 0) {
      const r = harvest(s, ready, now);
      if (r.ok) ((s = r.state), (acted = true), path.push(`${fmt(now)} harvest`));
    }
    // Sell any flowers (this finder doesn't model the hive).
    const flower = PLANT_IDS.find((id) => s.basket[id] > 0);
    if (!acted && flower) {
      const r = sellFlowers(s, flower, s.basket[flower], now);
      if (r.ok) ((s = r.state), (acted = true), path.push(`${fmt(now)} sell flowers`));
    }
    // Sometimes build (random order).
    if (!acted && rand() < 0.5) {
      const builds = rand() < 0.5 ? [upgradeWell, unlockPlot] : [unlockPlot, upgradeWell];
      for (const b of builds) {
        const r = b(s, now);
        if (r.ok) {
          s = r.state;
          acted = true;
          path.push(`${fmt(now)} ${b === upgradeWell ? 'upgrade well' : 'build plot'}`);
          break;
        }
      }
    }
    // Plant a random seed that works.
    const free = s.plots.indexOf(null);
    if (!acted && free >= 0) {
      const options = [...PLANT_IDS].sort(() => rand() - 0.5) as PlantId[];
      for (const id of options) {
        const withSeed = s.seeds[id] > 0 ? { ok: true as const, state: s } : buySeed(s, id, now);
        if (!withSeed.ok) continue;
        const p = plant(withSeed.state, free, id, now);
        if (p.ok) {
          s = p.state;
          acted = true;
          path.push(`${fmt(now)} plant ${id}`);
          break;
        }
      }
    }
    if (acted) {
      now += THINK_MS;
      continue;
    }
    if (!busy(s, now)) {
      // Nothing running and nothing to do: how long until water allows a planting?
      const w = waterAt(s, now);
      const wait = w.nextInMs;
      if (wait !== null && wait > DRY_LIMIT_MS) {
        found = true;
        dryPlayers++;
        const b = BUCKETS.findIndex((t) => now < t);
        counts[b]++;
        if (!examples[b]) {
          examples[b] = `player ${run} at ${fmt(now)}: 💧${w.amount}/${w.capacity}, 🪙${s.coins}, ${s.plots.length} plot(s), waits ${fmt(wait)}+\n      ${path.slice(-8).join(' → ')}`;
        }
        break;
      }
      now += wait ?? 1000;
      continue;
    }
    // Wait for the next event.
    const times: number[] = [];
    for (const p of s.plots) {
      const st = plotStatus(p, now);
      if (st.kind === 'growing') times.push(now + st.remainingMs);
    }
    const ws = wellStatus(s, now);
    if (ws.kind === 'upgrading') times.push(now + ws.remainingMs);
    const ps = plotBuildStatus(s, now);
    if (ps.kind === 'building') times.push(now + ps.remainingMs);
    const wn = waterAt(s, now).nextInMs;
    if (wn !== null) times.push(now + wn);
    now = times.length ? Math.min(...times) : now + 1000;
  }
}
console.log(
  `${dryPlayers}/${PLAYERS} eager players hit a dry spell (nothing running, >${DRY_LIMIT_MS / 1000}s wait for water) in the first ${FIRST_SESSION_MS / 60_000} min.`,
);
BUCKETS.forEach((t, i) => {
  const from = i === 0 ? 0 : BUCKETS[i - 1];
  console.log(`  ${fmt(from)}–${fmt(t)}: ${counts[i]} players${examples[i] ? `\n    e.g. ${examples[i]}` : ''}`);
});
