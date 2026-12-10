import { PLANTS } from '../../game/content';
import { seedComesBack } from '../../game/growth';
import { buildPot } from '../../game/potBuilds';
import { pickHerb, plantHerb, removeHerb } from '../../game/pots';
import { gameNow } from '../../clock';
import { dugUpMessage, harvestMessage } from './messages';
import type { ActionContext, PotActions } from './types';

type HerbPotActions = Omit<PotActions, 'placePot' | 'pickUpPot' | 'explainLoosePots'>;

/** Making a pot, and the herb in a pot: plant, pick, dig up. Setting pots down and picking them up: loosePotActions. */
export function potActions({ game, ui, apply, patchUi }: ActionContext): HerbPotActions {
  return {
    // A build can't be undone (D16), so no toast; the corner shows the pot being made.
    buildPot: (corner) => {
      if (apply((g, t) => buildPot(g, corner, t), '')) patchUi({ selected: null });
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
    closePot: () => patchUi({ selectedPot: null }),
  };
}
