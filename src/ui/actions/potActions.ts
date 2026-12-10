import { PLANTS } from '../../game/content';
import { seedComesBack } from '../../game/growth';
import { pickUpPot, setDownPot } from '../../game/loosePots';
import { cornerHasOpenPlot, pickHerb, plantHerb, removeHerb } from '../../game/pots';
import { gameNow } from '../../clock';
import { dugUpMessage, harvestMessage } from './messages';
import { noLoosePotCallout, potNeedsPlotCallout } from './nudges';
import type { ActionContext, PotActions } from './types';

export function potActions({ game, ui, apply, patchUi, nudge }: ActionContext): PotActions {
  return {
    placePot: (corner, at) => {
      if (!cornerHasOpenPlot(game, corner)) return nudge(at, potNeedsPlotCallout);
      if (game.loosePots < 1) return nudge(at, noLoosePotCallout);
      if (apply((g, t) => setDownPot(g, corner, t), 'Set down a pot.', { at: 'pot', index: corner })) patchUi({ selectedPot: corner });
    },
    tapPot: (corner) => {
      const pot = game.pots[corner];
      // An empty pot plants the selected herb; otherwise tapping selects the pot (its buttons show under the garden).
      const plantsHere = pot && !pot.herb && PLANTS[ui.selectedSeed].kind === 'herb';
      if (plantsHere) apply((g, t) => plantHerb(g, corner, ui.selectedSeed, t), '');
      patchUi({ selectedPot: ui.selectedPot === corner && pot?.herb ? null : corner, selected: null });
    },
    pickHerb: (use) => {
      const corner = ui.selectedPot;
      if (corner === null) return;
      const herb = game.pots[corner]?.herb;
      apply((g, t) => pickHerb(g, corner, t, use), herb ? harvestMessage(herb.plant, use) : '');
    },
    removeHerb: () => {
      const corner = ui.selectedPot;
      const herb = corner === null ? null : game.pots[corner]?.herb;
      if (corner === null || !herb) return;
      const name = PLANTS[herb.plant].name;
      apply((g, t) => removeHerb(g, corner, t), dugUpMessage(name, seedComesBack(herb, gameNow())), { at: 'pot', index: corner });
    },
    pickUpPot: () => {
      const corner = ui.selectedPot;
      if (corner === null) return;
      if (apply((g, t) => pickUpPot(g, corner, t), 'The pot waits by the bed.', { at: 'pot', index: corner })) patchUi({ selectedPot: null });
    },
    closePot: () => patchUi({ selectedPot: null }),
  };
}
