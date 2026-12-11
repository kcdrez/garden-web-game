import { PLANTS, type PlantId } from '../../game/content';
import { giveDrink } from '../../game/fruitDrink';
import { harvest, type HarvestUse } from '../../game/harvest';
import { harvestChoices, markChoicesSeen } from '../../game/harvestChoices';
import { plotSeedComesBack, removePlant } from '../../game/plots';
import { unlockPlot } from '../../game/plotUnlocks';
import { goToSeed, seedOffer } from '../../game/seeding';
import { seenSeedsIn, tabOf, type SeedTab } from '../../game/seedTabs';
import { afterOk, type GameState } from '../../game/state';
import { HELD_BY_TUTORIAL, harvestEndsTutorial, tutorialDone } from '../../game/tutorial';
import { keepingLockedFor } from '../../game/friends';
import { gameNow } from '../../clock';
import { harvestGain } from '../garden/harvestGain';
import { goneToSeedMessage } from '../garden/seedingLabels';
import { giftPicked, type UiState } from '../uiState';
import { dugUpMessage, guideMessage, harvestMessage, keepHintMessage } from './messages';
import { plantAction } from './plantActions';
import { atPlot } from '../toastPlacement';
import type { ActionContext, GardenActions } from './types';
import { HIDDEN_USES } from '../../mode';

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

/** The first radish or pumpkin sold after the tutorial while keeping is locked says which levels open it, once a session (j1). */
function keepHintDue(game: GameState, ui: UiState, plot: number, use: HarvestUse): boolean {
  const p = game.plots[plot];
  return use === 'sell' && !ui.keepHintSaid && !!p && tutorialDone(game) && keepingLockedFor(game, p.plant);
}

export function gardenActions(ctx: ActionContext): GardenActions {
  const { game, ui, apply, patchUi, nudge } = ctx;
  return {
    // D36: any shown seed selects, even one you can't plant yet; its seed card says what's short.
    selectSeed: (id) => patchUi({ selectedSeed: id, picked: null }),
    selectLine: (index) => patchUi({ picked: { from: 'line', index } }),
    toggleSign: () => patchUi({ signOn: !ui.signOn }),
    setKind: (tab) => patchUi({ kind: tab, selectedSeed: seedForTab(game, ui.selectedSeed, tab), picked: null }),
    plant: plantAction(ctx),
    harvest: (plot, use) => {
      // The choices it showed are no longer new.
      const shown = harvestChoices(game, plot, gameNow(), HIDDEN_USES);
      const run = (g: GameState, t: number) => afterOk(harvest(g, plot, t, use), (st) => markChoicesSeen(st, shown));
      // The first pumpkin: the gardener's word instead of its toast, no Undo, and the gift picked (D62).
      if (harvestEndsTutorial(game, plot)) {
        if (apply(run, guideMessage(plot))) patchUi({ selected: null, ...giftPicked() });
        return;
      }
      // Undo instead of asking (one tap can harvest).
      const text = harvestText(game, plot, use);
      const hint = keepHintDue(game, ui, plot, use);
      if (apply(run, hint ? keepHintMessage(text) : text, atPlot(plot))) patchUi({ selected: null, ...(hint && { keepHintSaid: true }) });
    },
    // Gives up the harvest, so Undo, as a harvest; the choices it showed are no longer new.
    goToSeed: (plot) => {
      const child = seedOffer(game, plot, gameNow());
      if (!child) return;
      const shown = harvestChoices(game, plot, gameNow(), HIDDEN_USES);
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
