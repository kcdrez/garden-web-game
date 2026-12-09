import { PLANTS, PLANT_IDS, type PlantId, type PlantKind } from '../../game/content';
import { plotStatus, type Plot } from '../../game/growth';
import { harvest } from '../../game/harvest';
import { buyAndPlant, removePlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { seedUnlocked } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { gameNow } from '../../clock';
import { digUpQuestion, dugUpMessage, harvestMessage } from './messages';
import type { ActionContext, GardenActions } from './types';

/** Digging up gives the seed back only before the first pick and before it's ready. */
export const seedComesBack = (p: Plot, now: number): boolean => !p.picks && plotStatus(p, now).kind !== 'ready';

/** Keep the planting seed in the kind you're looking at: the first unlocked one, if it isn't already. */
function seedForKind(game: GameState, current: PlantId, kind: PlantKind): PlantId {
  if (PLANTS[current].kind === kind) return current;
  return PLANT_IDS.find((id) => PLANTS[id].kind === kind && seedUnlocked(game, id)) ?? current;
}

export function gardenActions({ game, ui, apply, patchUi }: ActionContext): GardenActions {
  return {
    selectSeed: (id) => patchUi({ selectedSeed: id }),
    setKind: (kind) => patchUi({ kind, selectedSeed: seedForKind(game, ui.selectedSeed, kind) }),
    plant: (plot) => apply((g, t) => buyAndPlant(g, plot, ui.selectedSeed, t), ''),
    harvest: (plot, use) => {
      const p = game.plots[plot];
      apply((g, t) => harvest(g, plot, t, use), p ? harvestMessage(p.plant, use) : '');
    },
    removePlant: (plot) => {
      const p = game.plots[plot];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = seedComesBack(p, gameNow());
      if (!confirm(digUpQuestion(name, seedBack))) return;
      apply((g, t) => removePlant(g, plot, t), dugUpMessage(name, seedBack));
    },
    unlockPlot: (plot) => apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot.'),
  };
}
