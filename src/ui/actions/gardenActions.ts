import { PLANTS, type PlantId, type PlantKind } from '../../game/content';
import { giveDrink } from '../../game/fruitDrink';
import { harvest, type HarvestUse } from '../../game/harvest';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { plantLineSeed } from '../../game/lineSeeds';
import { buyAndPlant, plantShortfall, plotSeedComesBack, removePlant, waterShortfall, type PlantShortfall } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { seenSeeds } from '../../game/seedReveal';
import { seedShortfall } from '../../game/seeds';
import { afterOk, type GameState } from '../../game/state';
import { HELD_BY_TUTORIAL, harvestEndsTutorial } from '../../game/tutorial';
import { tankBatch } from '../../game/well';
import { gameNow } from '../../clock';
import { harvestGain } from '../garden/harvestGain';
import { activeLine, giftPicked } from '../uiState';
import { dugUpMessage, guideMessage, harvestMessage } from './messages';
import { shortfallCallout } from './nudges';
import { showPlace } from './panelActions';
import { atPlot } from '../toastPlacement';
import type { ActionContext, GardenActions } from './types';

/** Keep the planting seed in the kind you're looking at: the first one shown, if it isn't already. */
export function seedForKind(game: GameState, current: PlantId, kind: PlantKind): PlantId {
  if (PLANTS[current].kind === kind) return current;
  return seenSeeds(game, kind)[0] ?? current;
}

/** A harvest's toast: what it gave, `+4 🪙`. */
function harvestText(game: GameState, plot: number, use: HarvestUse): string {
  const p = game.plots[plot];
  return p ? harvestMessage(p.plant, use, harvestGain(game, plot, p.plant, use, gameNow())) : '';
}

export function gardenActions({ game, ui, apply, patchUi, nudge, explain }: ActionContext): GardenActions {
  /** Say at `at` what a tap is short of, and pulse the missing currency. */
  const nudgeShort = (at: Element, short: PlantShortfall) => {
    const { info, resource } = shortfallCallout(short, tankBatch(game).amount, () => showPlace(patchUi, 'well'));
    nudge(at, info, resource);
  };
  /** Plant one of her line's seeds; if the water isn't there yet, the plot (`at`) says why. */
  const plantLine = (plot: number, line: number, at: Element) => {
    const short = waterShortfall(game, plot, game.mothers![line].plant, gameNow());
    if (!short) return void apply((g, t) => plantLineSeed(g, plot, line, t), '');
    nudgeShort(at, short);
  };
  return {
    // D36: any shown seed selects, even one you can't plant yet; its seed card says what's short.
    selectSeed: (id) => patchUi({ selectedSeed: id, selectedLine: null }),
    explainNextSeed: (id, at) => {
      const short = seedShortfall(game, id, gameNow());
      if (short) nudgeShort(at, short);
    },
    selectLine: (index) => patchUi({ selectedLine: index }),
    setKind: (kind) => patchUi({ kind, selectedSeed: seedForKind(game, ui.selectedSeed, kind), selectedLine: null }),
    plant: (plot, at) => {
      const line = activeLine(game, ui);
      if (line !== null) return plantLine(plot, line, at);
      const short = plantShortfall(game, plot, ui.selectedSeed, gameNow());
      if (!short) return void apply((g, t) => buyAndPlant(g, plot, ui.selectedSeed, t), '');
      nudgeShort(at, short);
    },
    harvest: (plot, use) => {
      // The choices it showed are no longer new.
      const shown = harvestChoices(game, plot, gameNow());
      const run = (g: GameState, t: number) => afterOk(harvest(g, plot, t, use), (st) => markChoicesSeen(st, shown));
      // The first pumpkin: the gardener's word instead of its toast, no Undo, and the gift picked (D62).
      if (harvestEndsTutorial(game, plot)) {
        if (apply(run, guideMessage(plot))) patchUi({ selected: null, ...giftPicked() });
        return;
      }
      // Undo instead of asking (one tap can harvest).
      if (apply(run, harvestText(game, plot, use), atPlot(plot))) patchUi({ selected: null });
    },
    explainHeldPlot: (at) => explain(at, { title: HELD_BY_TUTORIAL }),
    // No toast, as planting: the tile turns to growing. Closes its details (else the growing tile would open its own).
    giveDrink: (plot) => {
      if (apply((g, t) => giveDrink(g, plot, t), '')) patchUi({ selected: null });
    },
    removePlant: (plot) => {
      const p = game.plots[plot];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = plotSeedComesBack(game, plot, gameNow());
      if (apply((g, t) => removePlant(g, plot, t), dugUpMessage(name, seedBack), atPlot(plot))) patchUi({ selected: null });
    },
    unlockPlot: (plot) => {
      if (apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot.')) patchUi({ selected: null });
    },
  };
}
