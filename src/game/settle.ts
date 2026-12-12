// Settling: apply every timer that has finished as of `now` (plot, hive, 📦 Boxes and pot builds, research, the
// hive's honey, the well upgrade, a pairing in the Meadow, the cradle row's seeds), in order, keep the mothers' gift
// pauses in step, and remember the seeds now in reach and whether a sunflower has bloomed (the hive opens).
//
// Import cycle (SRP refactor plan, decision 1 A): feature files (well.ts, hive.ts, …) import
// `settle` from here, and `settle` uses their timers. That's safe because every import is used
// only inside functions: never call another rules module's function at module top level.

import { finishBoxes } from './boxes';
import { finishHiveBuild, runHive, unlockHive } from './hive';
import { givePotGift } from './loosePots';
import { syncMothers } from './mothers';
import { openElderSeeds } from './cradle';
import { closePairing } from './pairing';
import { autoMoveDue } from './autoMove';
import { finishPlotBuild } from './plotUnlocks';
import { finishPotBuild } from './potBuilds';
import { finishResearch, researchDoneAt } from './research';
import { revealSeeds } from './seedReveal';
import { finishSeeding } from './seeding';
import type { GameState } from './state';
import { syncUnlocks } from './unlocks';
import { finishWellUpgrade, startBatchesFor } from './well';

/**
 * Research can change how fast the hive works, so run the hive up to the moment research
 * finishes, apply it, then (in `settle`) run the hive on to `now`.
 */
function settleResearch(state: GameState, now: number): GameState {
  const doneAt = researchDoneAt(state);
  if (doneAt === null || now < doneAt) return state;
  let s = runHive(state, doneAt);
  const learned = s.research.current!.id;
  s = givePotGift(finishResearch(startBatchesFor(s, learned, doneAt)), learned);
  // A bigger flow opens seats: napping mothers wake (and their gifts resume) from that moment.
  return syncMothers(s, doneAt);
}

/** Apply every timer that has finished by `now`. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): GameState {
  let s = finishBoxes(finishPotBuild(finishHiveBuild(finishPlotBuild(state, now), now), now), now);
  s = runHive(settleResearch(s, now), now);
  // The cradle row (Meadow builds): elders' own seeds open on their own (#108). A bloomed friend waits to be moved
  // (moveToGarden.ts), and moves on their own once their wait is up (autoMove.ts, D294).
  s = autoMoveDue(openElderSeeds(closePairing(finishWellUpgrade(s, now), now)), now);
  // Every change of drinkers already synced at its moment, so this is a no-op except for mothers
  // from before step 5 (they had no pauses): treated as drinking until now.
  // A seed head done teaches its kind before the seeds are revealed, so its packet shows at once (D43).
  return syncUnlocks(revealSeeds(unlockHive(finishSeeding(syncMothers(s, now), now), now)), now);
}
