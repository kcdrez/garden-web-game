// First-session path simulator (design D8/D9, open question #15).
// Plays the recommended path with the real game rules and prints a timeline, so we can see
// whether each step is affordable when reached and whether water, coins and plots run out
// together. Run: npm run sim
//
// Model: each click takes THINK_MS. A step that isn't possible yet waits (1s steps) until it is.
// After the straight path, a policy fills empty plots until the player has had nothing to do
// for IDLE_LIMIT_MS: that's where the session ends and the player leaves.

import { PLANTS, PLANT_IDS, type PlantId } from '../src/game/content';
import {
  buySeed,
  harvest,
  newGame,
  nextPlotCost,
  plant,
  plotStatus,
  sell,
  unlockPlot,
  upgradeWell,
  waterAt,
  wellStatus,
  type GameState,
  type Result,
} from '../src/game/state';

const THINK_MS = 3_000;
const IDLE_LIMIT_MS = 60_000;
const MAX_WAIT_MS = 30 * 60_000;
/** Stop open play here; reaching it means the session never ran out (fails D9). */
const SESSION_CAP_MS = 20 * 60_000;

type Step = { label: string; run: (s: GameState, now: number) => Result };

const fmt = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

class Sim {
  state: GameState;
  now = 0;
  longestWait = { ms: 0, before: '' };
  constructor() {
    this.state = newGame(0);
  }

  row(label: string, waitedMs: number) {
    const w = waterAt(this.state, this.now);
    const free = this.state.plots.filter((p) => p === null).length;
    const wait = waitedMs >= 1000 ? `waited ${fmt(waitedMs)}` : '';
    console.log(
      `${fmt(this.now).padStart(5)}  ${label.padEnd(34)} 🪙${String(this.state.coins).padStart(4)}  💧${w.amount}/${w.capacity}  ` +
        `plots ${free}/${this.state.plots.length} free  ${wait}`,
    );
    if (waitedMs > this.longestWait.ms) this.longestWait = { ms: waitedMs, before: label };
  }

  /** Try now; if impossible, wait in 1s steps (up to `limit`). Returns false if it never worked. */
  do(step: Step, limit = MAX_WAIT_MS): boolean {
    const start = this.now;
    for (let t = this.now; t <= start + limit; t += 1000) {
      const r = step.run(this.state, t);
      if (r.ok) {
        this.now = t;
        this.state = r.state;
        this.row(step.label, t - start);
        this.now += THINK_MS;
        return true;
      }
    }
    return false;
  }
}

// ---------- Step helpers ----------

const plantIn = (id: PlantId): Step => ({
  label: `plant ${PLANTS[id].name}`,
  run: (s, now) => {
    const i = s.plots.indexOf(null);
    return i < 0 ? { ok: false, error: 'no free plot' } : plant(s, i, id, now);
  },
});
const buy = (id: PlantId): Step => ({ label: `buy ${PLANTS[id].name} seed`, run: (s, now) => buySeed(s, id, now) });
const harvestAll: Step = {
  label: 'harvest everything ready, sell all',
  run: (s, now) => {
    let cur = s;
    let any = false;
    cur.plots.forEach((p, i) => {
      if (plotStatus(p, now).kind === 'ready') {
        const r = harvest(cur, i, now);
        if (r.ok) ((cur = r.state), (any = true));
      }
    });
    if (!any) return { ok: false, error: 'nothing ready' };
    for (const id of PLANT_IDS) {
      if (cur.basket[id] > 0) {
        const r = sell(cur, id, cur.basket[id], now);
        if (r.ok) cur = r.state;
      }
    }
    return { ok: true, state: cur };
  },
};
const upgrade: Step = { label: 'upgrade well', run: (s, now) => upgradeWell(s, now) };
const unlock: Step = { label: 'unlock plot', run: (s, now) => unlockPlot(s, now) };

// ---------- The straight path (D8) ----------

function straightPath(sim: Sim) {
  const steps: Step[] = [
    plantIn('radish'),
    harvestAll,
    buy('sunflower'),
    plantIn('sunflower'),
    harvestAll,
    buy('carrot'),
    upgrade,
    plantIn('carrot'),
    harvestAll,
    unlock,
  ];
  for (const step of steps) {
    if (!sim.do(step)) {
      console.log(`  ✗ STUCK: "${step.label}" never became possible.`);
      return false;
    }
  }
  return true;
}

// ---------- Step 6 onward: fill plots by a policy until idle ----------

function openPlay(sim: Sim, preference: PlantId[]) {
  for (;;) {
    if (sim.now >= SESSION_CAP_MS) {
      console.log(`  ⚠ Still busy at ${fmt(SESSION_CAP_MS)}: this loop never runs out (fails D9).`);
      return;
    }
    // One "turn": harvest, then fill every empty plot with the first seed that works.
    const turn: Step = {
      label: 'turn',
      run: (s, now) => {
        let cur = s;
        let any = false;
        const h = harvestAll.run(cur, now);
        if (h.ok) ((cur = h.state), (any = true));
        for (let i = cur.plots.indexOf(null); i >= 0; i = cur.plots.indexOf(null)) {
          let planted = false;
          for (const id of preference) {
            const withSeed = cur.seeds[id] > 0 ? { ok: true as const, state: cur } : buySeed(cur, id, now);
            if (!withSeed.ok) continue;
            const p = plant(withSeed.state, i, id, now);
            if (p.ok) {
              cur = p.state;
              planted = any = true;
              break;
            }
          }
          if (!planted) break;
        }
        return any ? { ok: true, state: cur } : { ok: false, error: 'nothing to do' };
      },
    };
    const before = JSON.stringify(sim.state);
    if (!sim.do({ ...turn, label: describeTurn(sim, turn) }, IDLE_LIMIT_MS)) break;
    if (JSON.stringify(sim.state) === before) break;
  }
}

function describeTurn(sim: Sim, turn: Step): string {
  // Peek at what the turn will do once possible, for a readable label.
  for (let t = sim.now; t <= sim.now + IDLE_LIMIT_MS; t += 1000) {
    const r = turn.run(sim.state, t);
    if (r.ok) {
      const planted = r.state.plots
        .map((p, i) => (p && sim.state.plots[i] !== p && p.plantedAt === t ? PLANTS[p.plant].name : null))
        .filter(Boolean);
      const harvested = sim.state.plots.some((p, i) => p && r.state.plots[i] !== p);
      return [harvested ? 'harvest+sell' : '', planted.length ? `plant ${planted.join(', ')}` : '']
        .filter(Boolean)
        .join(', ');
    }
  }
  return 'turn';
}

function summary(sim: Sim) {
  const s = sim.state;
  const w = waterAt(s, sim.now);
  const free = s.plots.filter((p) => p === null).length;
  const buyable = PLANT_IDS.filter((id) => PLANTS[id].buyable);
  const cheapestSeed = Math.min(...buyable.map((id) => PLANTS[id].seedPrice));
  const cheapestWater = Math.min(...buyable.map((id) => PLANTS[id].waterCost));
  const readyIn = s.plots
    .map((p) => plotStatus(p, sim.now))
    .map((st) => (st.kind === 'growing' ? st.remainingMs : st.kind === 'ready' ? 0 : Infinity));
  const well = wellStatus(s, sim.now);
  console.log(`\n  Session ends at ${fmt(sim.now)}${sim.now >= SESSION_CAP_MS ? ' (cap hit)' : ` (nothing to do for ${IDLE_LIMIT_MS / 1000}s)`}.`);
  console.log(`  Coins ${s.coins} (cheapest seed ${cheapestSeed}) → ${s.coins < cheapestSeed ? 'OUT' : 'left over'}`);
  console.log(`  Water ${w.amount}/${w.capacity} (cheapest plant ${cheapestWater}) → ${w.amount < cheapestWater ? 'OUT' : 'left over'}`);
  console.log(`  Free plots ${free}/${s.plots.length} → ${free === 0 ? 'OUT' : 'left over'}`);
  console.log(`  Next plot unlock costs ${nextPlotCost(s) ?? '-'}; well: ${well.kind === 'idle' && well.next ? `next upgrade ${well.next.cost}` : well.kind}`);
  console.log(`  Next harvest in ${fmt(Math.min(...readyIn))}, last in ${fmt(Math.max(...readyIn.filter(Number.isFinite)))}`);
  console.log(`  Longest wait: ${fmt(sim.longestWait.ms)} before "${sim.longestWait.before}"`);
}

for (const [name, pref] of [
  ['FAST (sunflowers)', ['sunflower'] as PlantId[]],
  ['SLOW (strawberries, sunflowers when short)', ['strawberry', 'sunflower'] as PlantId[]],
] as const) {
  console.log(`\n=== Step 6 choice: ${name} ===`);
  const sim = new Sim();
  if (straightPath(sim)) {
    console.log('  --- straight path ends, open play ---');
    openPlay(sim, pref);
  }
  summary(sim);
}
