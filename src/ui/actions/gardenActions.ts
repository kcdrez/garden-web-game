import { PLANTS, type PlantId } from '../../game/content';
import { giveDrink } from '../../game/fruitDrink';
import { harvest, type HarvestUse } from '../../game/harvest';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { plantLineSeed } from '../../game/lineSeeds';
import { buyAndPlant, plantShortfall, plotSeedComesBack, removePlant, waterShortfall, type PlantShortfall } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { goToSeed, seedOffer } from '../../game/seeding';
import { plantSeedling } from '../../game/seedlings';
import { seenSeedsIn, tabOf, type SeedTab } from '../../game/seedTabs';
import { afterOk, type GameState } from '../../game/state';
import { HELD_BY_TUTORIAL, harvestEndsTutorial } from '../../game/tutorial';
import { gameNow } from '../../clock';
import { harvestGain } from '../garden/harvestGain';
import { goneToSeedMessage } from '../garden/seedingLabels';
import { activeLine, activeSeedling, giftPicked, signShowing } from '../uiState';
import { dugUpMessage, guideMessage, harvestMessage } from './messages';
import { nudgeShortfall } from './shortNudge';
import { atPlot } from '../toastPlacement';
import type { ActionContext, GardenActions } from './types';

/** Keep the planting seed in the tab you're looking at: the first one shown, if it isn't already. */
export function seedForTab(game: GameState, current: PlantId, tab: SeedTab): PlantId {
  if (tabOf(current) === tab) return current;
  return seenSeedsIn(game, tab)[0] ?? current;
}

/** A harvest's toast: what it gave, `+4 🪙`. */
function harvestText(game: GameState, plot: number, use: HarvestUse): string {
  const p = game.plots[plot];
  return p ? harvestMessage(p.plant, use, harvestGain(game, plot, p.plant, use, gameNow())) : '';
}

export function gardenActions(ctx: ActionContext): GardenActions {
  const { game, ui, apply, patchUi, nudge } = ctx;
  const nudgeShort = (at: Element, short: PlantShortfall) => nudgeShortfall(ctx, at, short);
  /** Plant one of her line's seeds; if the water isn't there yet, the plot (`at`) says why. */
  const plantLine = (plot: number, line: number, at: Element) => {
    const short = waterShortfall(game, plot, game.mothers![line].plant, gameNow());
    if (!short) return void apply((g, t) => plantLineSeed(g, plot, line, t), '');
    nudgeShort(at, short);
  };
  /** Plant the picked seedling (test 2), then let go of the pick (each one is different); short of water, the plot says why. */
  const plantPickedSeedling = (plot: number, index: number, at: Element) => {
    const short = waterShortfall(game, plot, game.seedlings[index].plant, gameNow());
    if (short) return nudgeShort(at, short);
    if (apply((g, t) => plantSeedling(g, plot, index, t), '')) patchUi({ picked: null });
  };
  return {
    // D36: any shown seed selects, even one you can't plant yet; its seed card says what's short.
    selectSeed: (id) => patchUi({ selectedSeed: id, picked: null }),
    selectLine: (index) => patchUi({ picked: { from: 'line', index } }),
    toggleSign: () => patchUi({ signOn: !ui.signOn }),
    setKind: (tab) => patchUi({ kind: tab, selectedSeed: seedForTab(game, ui.selectedSeed, tab), picked: null }),
    plant: (plot, at) => {
      // The sign is on (D173 item 2): this tap turns it off and shows the pick again; the next one plants.
      if (signShowing(game, ui)) return patchUi({ signOn: false });
      const seedling = activeSeedling(game, ui);
      if (seedling !== null) return plantPickedSeedling(plot, seedling, at);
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
    // Gives up the harvest, so Undo, as a harvest; the choices it showed are no longer new.
    goToSeed: (plot) => {
      const child = seedOffer(game, plot, gameNow());
      if (!child) return;
      const shown = harvestChoices(game, plot, gameNow());
      const run = (g: GameState, t: number) => afterOk(goToSeed(g, plot, t), (st) => markChoicesSeen(st, shown));
      if (apply(run, goneToSeedMessage(game.plots[plot]!.plant, child), atPlot(plot))) patchUi({ selected: null });
    },
    // Blocked like any tap that can't act (D144 item 1): the nudge and its gate; no currency to pulse.
    explainHeldPlot: (at) => nudge(at, { title: HELD_BY_TUTORIAL }),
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
      if (apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot')) patchUi({ selected: null });
    },
  };
}
