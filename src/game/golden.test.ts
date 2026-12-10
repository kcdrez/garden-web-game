// Golden play-through (SRP refactor plan 2026-12-09, step 0): one scripted game across every
// feature, with a fixed rng and pace. The snapshot is the save JSON and the key reads after each
// step; a refactor that moves code must leave it byte for byte the same.

import { beforeEach, describe, expect, it } from 'vitest';
import { BPLUS_PACE, HIVE, PLANTS, PLOT_UNLOCKS, POT, RESEARCH, WELL_LEVELS } from './content';
import { newGame, type GameState, type Result } from './state';
import { collectGift, friendStage, letItStay } from './friends';
import { collectMotherGift, graduate, motherGiftStatus } from './mothers';
import { P, T0, ok, seq, withHerbs, withClover } from './testing';
import { upgradeWell, waterAt, wellStatus } from './well';
import { buySeed, sellSeed } from './seeds';
import { researchStatus, startResearch } from './research';
import { buildHive, hiveStatus } from './hive';
import { isStuck } from './stuck';
import { plotBuildStatus, unlockPlot } from './plotUnlocks';
import { buyAndPlant, removePlant, tileStatus } from './plots';
import { harvest } from './harvest';
import { pickHerb, plantHerb, removeHerb } from './pots';
import { pickUpPot, setDownPot } from './loosePots';
import { buildPot, potBuildStatus } from './potBuilds';
import { fillPetal } from './petals';
import { giftStatus } from './gifts';
import { settle } from './settle';
import { motherStatesAt, wellMothers } from './wellMothers';
import { restMother, wakeMother, wakeNeedsChoice } from './restSwitch';

// Herbs are off for B (D167); these tests cover them, so turn them on. Clover too: the play-through goes to seed with peas.
beforeEach(withHerbs);
beforeEach(withClover);

const MIN = 60_000;
const HOUR = 60 * MIN;
const PACE = BPLUS_PACE;
const rng = () => seq(0.1, 0.7, 0.35, 0.9, 0.5);

/** The reads the UI shows, as of `now`. */
function reads(s: GameState, now: number) {
  return {
    water: waterAt(s, now),
    well: wellStatus(s, now),
    hive: hiveStatus(s, now),
    research: researchStatus(s, now),
    plotBuild: plotBuildStatus(s, now),
    potBuild: potBuildStatus(s, now),
    tiles: s.plots.map((_, i) => tileStatus(s, i, now)),
    stuck: isStuck(s, now),
    wellMothers: wellMothers(s, now),
    motherStates: motherStatesAt(s, now),
    motherGifts: (s.mothers ?? []).map((m) => motherGiftStatus(s, m, now)),
  };
}

function play() {
  const log: { step: string; now: number; save: string; reads: ReturnType<typeof reads> }[] = [];
  let s: GameState = { ...newGame(T0), coins: 3000 };
  let now = T0;
  const step = (name: string, r: Result | GameState) => {
    s = 'ok' in r ? ok(r) : r;
    log.push({ step: name, now, save: JSON.stringify(s), reads: reads(s, now) });
  };
  const wait = (ms: number) => (now += ms);

  step('plant radish', buyAndPlant(s, P, 'radish', now, rng()));
  step('unlock plot 1', unlockPlot(s, now, P - 1));
  wait(PLANTS.radish.growMs);
  step('sell radish', harvest(s, P, now));
  wait(PLOT_UNLOCKS[0].buildMs);
  step('plant pumpkin', buyAndPlant(s, P, 'pumpkin', now, rng()));
  wait(PLANTS.pumpkin.growMs);
  // The tutorial ends with the first pumpkin (D62): the gift sunflower and 1 💧; the other seeds open.
  step('sell pumpkin', harvest(s, P, now));
  step('plant strawberry', buyAndPlant(s, P - 1, 'strawberry', now, rng()));
  step('plant the gift sunflower', buyAndPlant(s, P, 'sunflower', now, rng()));
  // Its bloom opens the hive; the flower waits in bloom for it (D65).
  wait(PLANTS.sunflower.growMs);
  step('build hive', buildHive(s, now));
  wait(Math.max(HIVE.buildMs, PLANTS.strawberry.growMs - PLANTS.sunflower.growMs));
  // The pick pours its drink in the same tap when the well has it (D83).
  step('pick strawberry', harvest(s, P - 1, now));
  step('dig up strawberry', removePlant(s, P - 1, now));
  step('sunflower to the bees', harvest(s, P, now, 'bees'));
  wait(2 * HOUR);
  step('settle the hive', settle(s, now));
  step('honey and notes for research', { ...s, honey: s.honey + 500, notes: s.notes + 500 });
  step('research busyWings1', startResearch(s, 'busyWings1', now));
  wait(RESEARCH.busyWings1.durationMs);
  step('research soil1', startResearch(s, 'soil1', now));
  wait(RESEARCH.soil1.durationMs);
  // Notes open with the first Soil or Water level (R16 N1).
  step('plant radish for notes', buyAndPlant(s, P, 'radish', now, rng()));
  wait(PLANTS.radish.growMs);
  step('radish to notes', harvest(s, P, now, 'notes'));
  step('research soil2', startResearch(s, 'soil2', now));
  wait(RESEARCH.soil2.durationMs);
  step('research herbs1', startResearch(s, 'herbs1', now));
  wait(RESEARCH.herbs1.durationMs);
  step('buy and return a seed', sellSeed(ok(buySeed(s, 'corn', now)), 'corn', now));
  step('set down the Herbs 1 pot', setDownPot(s, 6, now));
  step('plant basil', plantHerb(s, 6, 'basil', now));
  step('plant carrot by basil', buyAndPlant(s, P, 'carrot', now, rng()));
  wait(PLANTS.basil.growMs);
  step('sell carrot', harvest(s, P, now));
  step('pick basil', pickHerb(s, 6, now, 'notes'));
  step('plant radish by basil', buyAndPlant(s, P, 'radish', now, rng()));
  wait(MIN);
  step('dig up basil', removeHerb(s, 6, now));
  step('upgrade well', upgradeWell(s, now));
  step('sell radish, research water1', startResearch(ok(harvest(s, P, now)), 'water1', now));
  wait(WELL_LEVELS[1].buildMs);
  step('plant radish to keep', buyAndPlant(s, P, 'radish', now, rng()));
  wait(PLANTS.radish.growMs);
  step('let it stay', letItStay(s, P, now, PACE, rng()));
  wait(MIN);
  // Watering opens with the first gift collected (P2, D50), but care is off for test 2 (D95): it's refused.
  step('collect gift', collectGift(s, P, now, PACE, rng()));
  wait(10_000);
  log.push({ step: 'fill petal (care off)', now, save: JSON.stringify(fillPetal(s, P, 'water', now)), reads: reads(s, now) });
  wait(RESEARCH.water1.durationMs);
  const friend = s.plots[P]!.friend!;
  const readyIn = friendStage(s.plots[P]!, friend, now);
  wait(readyIn.kind === 'ready' ? 0 : friend.stages!.readyMs);
  log.push({ step: 'gift before graduating', now, save: JSON.stringify(giftStatus(s, friend, now)), reads: reads(s, now) });
  step('graduate', graduate(s, P, now, PACE));
  wait(MIN);
  step('collect mother gift', collectMotherGift(s, 0, now, PACE, rng()));
  step('rest her', restMother(s, 0, now));
  wait(10 * MIN);
  log.push({ step: 'wake needs a choice?', now, save: String(wakeNeedsChoice(s, 0, now)), reads: reads(s, now) });
  step('wake her', wakeMother(s, 0, now));
  wait(3 * HOUR);
  step('final settle', settle(s, now));
  step('build a pot', buildPot(s, 7, now));
  step('pick up the first pot', pickUpPot(s, 6, now));
  wait(POT.buildMs[0]);
  step('pot built', settle(s, now));
  return log;
}

describe('golden play-through', () => {
  it('matches the snapshot step by step', () => {
    expect(play()).toMatchSnapshot();
  });
});
