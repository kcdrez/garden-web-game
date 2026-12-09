// Settling: apply every timer that has finished as of `now` (plot and hive builds, research, the
// hive's honey, the well upgrade), in order, and keep the mothers' gift pauses in step.
//
// Import cycle (SRP refactor plan, decision 1 A): feature files (well.ts, hive.ts, …) import
// `settle` from here, and `settle` uses their timers. That's safe because every import is used
// only inside functions: never call another rules module's function at module top level.

import { BATCH_LEVELS } from './content';
import { hiveBuildDoneAt, runHive } from './hive';
import { syncMothers } from './mothers';
import { plotBuildDoneAt } from './plotUnlocks';
import { researchDoneAt } from './research';
import type { GameState } from './state';
import { rebaseWater, tankBatch, waterFor, wellUpgradeDoneAt } from './well';

/** Apply every timer that has finished by `now`. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): GameState {
  let s = state;

  const plotDone = plotBuildDoneAt(s);
  if (plotDone !== null && now >= plotDone) {
    const owned = s.owned.slice();
    owned[s.plotBuild!.index] = true;
    s = { ...s, owned, plotBuild: null };
  }

  const hiveDone = hiveBuildDoneAt(s);
  if (hiveDone !== null && now >= hiveDone) {
    s = { ...s, hive: { ...s.hive, built: true, buildStartedAt: null } };
  }

  // Research can change how fast the hive works, so run the hive up to the moment research
  // finishes, apply it, then run the hive on to `now`.
  const researchDone = researchDoneAt(s);
  if (researchDone !== null && now >= researchDone) {
    s = runHive(s, researchDone);
    const id = s.research.current!.id;
    // Bigger batches start from the moment it's done: keep the water so far, then count anew.
    if (BATCH_LEVELS.includes(id)) {
      const before = waterFor(s.water, s.well, researchDone, tankBatch(s));
      s = { ...s, water: rebaseWater(before, researchDone), well: { ...s.well, batchesFrom: researchDone } };
    }
    s = { ...s, research: { done: [...s.research.done, id], current: null } };
    // A bigger flow opens seats: napping mothers wake (and their gifts resume) from that moment.
    s = syncMothers(s, researchDone);
  }
  s = runHive(s, now);

  const wellDone = wellUpgradeDoneAt(s);
  if (wellDone !== null && now >= wellDone) {
    // The upgrade keeps the water you have (KC, 2026-12-08).
    const before = waterFor(s.water, s.well, wellDone, tankBatch(s));
    s = { ...s, water: rebaseWater(before, wellDone), well: { ...s.well, level: s.well.level + 1, upgradeStartedAt: null } };
  }
  // Every change of drinkers already synced at its moment, so this is a no-op except for mothers
  // from before step 5 (they had no pauses): treated as drinking until now.
  return syncMothers(s, now);
}
