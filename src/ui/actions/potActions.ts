import { PLANTS, type PlantId } from '../../game/content';
import { seedComesBack } from '../../game/growth';
import { buildPot } from '../../game/potBuilds';
import { pickHerb, plantHerb, removeHerb } from '../../game/pots';
import { seedNeeds } from '../../game/seedNeeds';
import { gameNow } from '../../clock';
import { herbToPick, isSelected, pickedHerb, seedPicked } from '../uiState';
import { dugUpMessage, harvestMessage } from './messages';
import { nudgeShortfall } from './shortNudge';
import type { ActionContext, PotActions } from './types';

type HerbPotActions = Omit<PotActions, 'placePot' | 'pickUpPot' | 'explainLoosePots'>;

/** Making a pot, and the herb in a pot: plant, pick, dig up. Setting pots down and picking them up: loosePotActions. */
export function potActions(ctx: ActionContext): HerbPotActions {
  const { game, ui, apply, patchUi } = ctx;
  /** Plant `herb` in this empty pot and close its details; short of coins or water, the pot (`at`) says why. */
  const plantIn = (corner: number, herb: PlantId, at: Element) => {
    const short = seedNeeds(game, herb, gameNow())[0];
    if (short) return nudgeShortfall(ctx, at, short);
    if (apply((g, t) => plantHerb(g, corner, herb, t), '')) patchUi({ selected: null, lastHerb: herb });
  };
  /** Open this pot's details; an empty one with no herb picked picks one and shows its kind (D48, #101). */
  const openPot = (corner: number, empty: boolean) => {
    const herb = empty ? herbToPick(game, ui) : null;
    patchUi({ ...(herb ? seedPicked(herb) : {}), selected: { at: 'pot', index: corner } });
  };
  return {
    // A build can't be undone (D16), so no toast; the corner shows the pot being made.
    buildPot: (corner) => {
      if (apply((g, t) => buildPot(g, corner, t), '')) patchUi({ selected: null });
    },
    // An empty pot plants the picked herb (no details); anything else opens or closes its details.
    tapPot: (corner, at) => {
      const pot = game.pots[corner];
      if (!pot) return;
      const herb = pot.herb ? null : pickedHerb(game, ui);
      if (herb) return plantIn(corner, herb, at);
      if (isSelected(ui, 'pot', corner)) return patchUi({ selected: null });
      openPot(corner, !pot.herb);
    },
    pickHerb: (corner, use) => {
      const herb = game.pots[corner]?.herb;
      if (apply((g, t) => pickHerb(g, corner, t, use), herb ? harvestMessage(herb.plant, use) : '')) patchUi({ selected: null });
    },
    removeHerb: (corner) => {
      const herb = game.pots[corner]?.herb;
      if (!herb) return;
      const message = dugUpMessage(PLANTS[herb.plant].name, seedComesBack(herb, gameNow()));
      if (apply((g, t) => removeHerb(g, corner, t), message, { at: 'pot', index: corner })) patchUi({ selected: null });
    },
  };
}
