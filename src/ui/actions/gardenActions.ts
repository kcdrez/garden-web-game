import { PLANTS, PLANT_IDS, type PlantId, type PlantKind } from '../../game/content';
import { harvest } from '../../game/harvest';
import { buyAndPlant, plantShortfall, plotSeedComesBack, removePlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { seedShortfall, seedUnlocked } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { tankBatch } from '../../game/well';
import { gameNow } from '../../clock';
import { digUpQuestion, dugUpMessage, harvestMessage } from './messages';
import { shortfallCallout } from './nudges';
import type { ActionContext, GardenActions } from './types';

/** Keep the planting seed in the kind you're looking at: the first unlocked one, if it isn't already. */
function seedForKind(game: GameState, current: PlantId, kind: PlantKind): PlantId {
  if (PLANTS[current].kind === kind) return current;
  return PLANT_IDS.find((id) => PLANTS[id].kind === kind && seedUnlocked(game, id)) ?? current;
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
      if (apply((g, t) => harvest(g, plot, t, use), p ? harvestMessage(p.plant, use) : '')) patchUi({ selected: null });
    },
    removePlant: (plot) => {
      const p = game.plots[plot];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = plotSeedComesBack(game, plot, gameNow());
      if (!confirm(digUpQuestion(name, seedBack))) return;
      if (apply((g, t) => removePlant(g, plot, t), dugUpMessage(name, seedBack))) patchUi({ selected: null });
    },
    unlockPlot: (plot) => apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot.'),
  };
}
