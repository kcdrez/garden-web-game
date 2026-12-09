// Stuck finder (open question #16). Plays many random sessions with the real rules and reports
// any state where the player can never plant again (see isStuck in src/game/state.ts).
// Run: npm run stuck            (default 5000 runs × 150 actions)

import { PLANTS, PLANT_IDS, RESEARCH_IDS } from '../src/game/content';
import { newGame, type GameState, type Result } from '../src/game/state';
import { upgradeWell } from '../src/game/well';
import { startResearch } from '../src/game/research';
import { buySeed, sellSeed } from '../src/game/seeds';
import { buildHive } from '../src/game/hive';
import { ownedPlots, unlockPlot } from '../src/game/plotUnlocks';
import { isStuck } from '../src/game/stuck';
import { harvest } from '../src/game/harvest';
import { plant, removePlant } from '../src/game/plots';

const RUNS = Number(process.argv[2] ?? 5000);
const ACTIONS = 150;

// Small seeded RNG so a reported path can be replayed.
function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

type Move = { label: string; run: (s: GameState, now: number) => Result };

function moves(s: GameState): Move[] {
  const m: Move[] = [];
  s.plots.forEach((p, i) => {
    if (p === null && s.owned[i]) for (const id of PLANT_IDS) m.push({ label: `plant ${id} in ${i}`, run: (st, t) => plant(st, i, id, t) });
    else {
      m.push({ label: `harvest ${i}`, run: (st, t) => harvest(st, i, t) });
      m.push({ label: `harvest ${i} → bees`, run: (st, t) => harvest(st, i, t, 'bees') });
      m.push({ label: `harvest ${i} → notes`, run: (st, t) => harvest(st, i, t, 'notes') });
      m.push({ label: `dig up ${i}`, run: (st, t) => removePlant(st, i, t) });
    }
  });
  for (const id of PLANT_IDS) {
    m.push({ label: `buy ${id}`, run: (st, t) => buySeed(st, id, t) });
    m.push({ label: `return ${id}`, run: (st, t) => sellSeed(st, id, t) });
  }
  m.push({ label: 'upgrade well', run: (st, t) => upgradeWell(st, t) });
  m.push({ label: 'unlock plot', run: (st, t) => unlockPlot(st, t) });
  m.push({ label: 'build hive', run: (st, t) => buildHive(st, t) });
  for (const id of RESEARCH_IDS) m.push({ label: `research ${id}`, run: (st, t) => startResearch(st, id, t) });
  return m;
}

let found = 0;
const seen = new Set<string>();
for (let run = 0; run < RUNS; run++) {
  const rand = rng(run + 1);
  let s = newGame(0);
  let now = 0;
  const path: string[] = [];
  for (let a = 0; a < ACTIONS; a++) {
    now += Math.floor(rand() * 90_000); // wait 0–90s between actions
    const options = moves(s).map((mv) => ({ mv, r: mv.run(s, now) })).filter((o) => o.r.ok);
    if (!options.length) continue;
    const pick = options[Math.floor(rand() * options.length)];
    if (pick.r.ok) s = pick.r.state;
    path.push(pick.mv.label);
    if (isStuck(s, now)) {
      const key = `${ownedPlots(s)}|${s.well.level}|${s.coins}|${JSON.stringify(s.seeds)}`;
      if (!seen.has(key)) {
        seen.add(key);
        found++;
        const seeds = PLANT_IDS.filter((id) => s.seeds[id]).map((id) => `${s.seeds[id]} ${PLANTS[id].name}`).join(', ') || 'none';
        console.log(`STUCK (run ${run}): coins ${s.coins}, plots ${ownedPlots(s)}, well level ${s.well.level + 1}, seeds: ${seeds}`);
        console.log(`  last moves: ${path.slice(-8).join(' → ')}`);
      }
      break;
    }
  }
}
console.log(found ? `\n${found} distinct stuck states found in ${RUNS} runs.` : `No stuck states in ${RUNS} runs.`);
