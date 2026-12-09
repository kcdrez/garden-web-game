import { PLANTS, type PlantId, type PlantKind } from '../../game/content';
import { harvest } from '../../game/harvest';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { buyAndPlant, plantShortfall, plotSeedComesBack, removePlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { seenSeeds } from '../../game/seedReveal';
import { seedShortfall } from '../../game/seeds';
import { afterOk, type GameState } from '../../game/state';
import { tankBatch } from '../../game/well';
import { gameNow } from '../../clock';
import { dugUpMessage, harvestMessage } from './messages';
import { shortfallCallout } from './nudges';
import type { ActionContext, GardenActions } from './types';

/** Keep the planting seed in the kind you're looking at: the first one shown, if it isn't already. */
function seedForKind(game: GameState, current: PlantId, kind: PlantKind): PlantId {
  if (PLANTS[current].kind === kind) return current;
  return seenSeeds(game, kind)[0] ?? current;
}

export function gardenActions({ game, ui, apply, patchUi, nudge }: ActionContext): GardenActions {
  return {
    selectSeed: (id, at) => {
      const short = seedShortfall(game, id, gameNow());
      if (!short) return patchUi({ selectedSeed: id });
      const { info, resource } = shortfallCallout(short, tankBatch(game).amount);
      nudge(at, info, resource);
    },
    setKind: (kind) => patchUi({ kind, selectedSeed: seedForKind(game, ui.selectedSeed, kind) }),
    plant: (plot, at) => {
      const short = plantShortfall(game, plot, ui.selectedSeed, gameNow());
      if (!short) return void apply((g, t) => buyAndPlant(g, plot, ui.selectedSeed, t), '');
      const { info, resource } = shortfallCallout(short, tankBatch(game).amount);
      nudge(at, info, resource);
    },
    harvest: (plot, use) => {
      const p = game.plots[plot];
      // The choices it showed are no longer new; Undo instead of asking (one tap can harvest).
      const shown = harvestChoices(game, plot, gameNow());
      const run = (g: GameState, t: number) => afterOk(harvest(g, plot, t, use), (st) => markChoicesSeen(st, shown));
      if (apply(run, p ? harvestMessage(p.plant, use) : '', true)) patchUi({ selected: null });
    },
    pickHarvestTo: (use) => patchUi({ harvestTo: ui.harvestTo === use ? null : use }),
    removePlant: (plot) => {
      const p = game.plots[plot];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = plotSeedComesBack(game, plot, gameNow());
      if (apply((g, t) => removePlant(g, plot, t), dugUpMessage(name, seedBack), true)) patchUi({ selected: null });
    },
    unlockPlot: (plot) => apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot.'),
  };
}
