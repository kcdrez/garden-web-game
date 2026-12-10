import { nextPot } from '../../game/potBuilds';
import { openDetails } from './detailsActions';
import { setDownAt } from './loosePotActions';
import { showGarden } from './panelActions';
import type { ActionContext, PotModeActions } from './types';

/** A second tap on a ＋ with no pot waiting: its 🪴 Make herb pot details; short of coins pulses them (as a build's details do). */
function openMakeHerbPot({ game, patchUi, pulse }: ActionContext, corner: number): void {
  openDetails(patchUi, 'corner', corner);
  if (game.coins < nextPot(game).cost) pulse('coins');
}

/** Enter the 🪴 placing mode: on phones the Garden tab first (desktop's bed is always on screen). */
export function startPlacing(ctx: ActionContext): void {
  showGarden(ctx);
  ctx.patchUi({ placing: { preview: null }, selected: null });
}

/**
 * The 🪴 placing mode (D147 item 6, D151 item 6): entered from the Herbs tab, the waiting chip or an herb seed's pot
 * line. A ＋ tap previews the plots it would help; a second tap on it sets a waiting pot down or opens 🪴 Make herb pot.
 * It ends once a pot is placed (here, or when the pot is made: potActions), or with Done, Esc or a tap outside the bed.
 */
export function potModeActions(ctx: ActionContext): PotModeActions {
  const { game, ui, patchUi } = ctx;
  return {
    startPlacingPot: () => startPlacing(ctx),
    stopPlacingPot: () => patchUi({ placing: null, ...(ui.selected?.at === 'corner' ? { selected: null } : {}) }),
    tapCorner: (corner) => {
      if (ui.placing?.preview !== corner) return patchUi({ placing: { preview: corner }, selected: null });
      if (game.loosePots > 0) return setDownAt(ctx, corner);
      openMakeHerbPot(ctx, corner);
    },
  };
}
