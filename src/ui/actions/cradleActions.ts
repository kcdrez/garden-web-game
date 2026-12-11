import { letDrift, plantedIn, plantInRow } from '../../game/cradle';
import { spotAt } from '../../game/nursery';
import type { GameState } from '../../game/state';
import { bloom, nameInRow } from '../../game/raising';
import { hearNewestRoots } from '../../game/voice';
import { CHILD_GROW_MS, NURSERY, RAISE_LADDER } from '../../mode';
import { bloomedText, DRIFT_MESSAGE, plantedMessage } from '../cradle/labels';
import { parentNames } from '../pairing/labels';
import { AT_BOTTOM, atCell, atMother } from '../toastPlacement';
import { rootsMessage, stayMessage } from './messages';
import type { ActionContext, CradleActions } from './types';

/** The cradle row (D225): each acts at once with Undo (D74), no confirm. */
export function cradleActions({ game, pace, apply, mark, patchUi }: ActionContext): CradleActions {
  const keepOpen = (spot: number) => patchUi({ selected: { at: 'seedling', index: spot } });
  return {
    // The pick is the planting; the card stays open on the seed now in the ground (focus stays with the place).
    plantSeed: (spot, pick) => {
      const seedling = spotAt(game, spot).clearing?.seedling;
      if (!seedling) return;
      const message = plantedMessage(parentNames(game, seedling.parents));
      if (apply((g, t) => plantInRow(g, spot, t, CHILD_GROW_MS, pick), message, atCell(spot))) keepOpen(spot);
    },
    letDrift: (spot) => {
      if (apply((g, t) => letDrift(g, spot, t), DRIFT_MESSAGE, AT_BOTTOM)) patchUi({ selected: null });
    },
    // Their card stays open, so the parents' greeting shows (S3).
    nameSprout: (spot, name) => {
      const named = (g: GameState, t: number) => nameInRow(g, spot, t, pace, name, Math.random, RAISE_LADDER);
      if (apply(named, stayMessage(name), atCell(spot))) keepOpen(spot);
    },
    // The place closes and they're in the Meadow: their roots line in the voice toast, heard there. A parent elder's gift
    // waiting arrives wrapped at the end of the row (D243).
    bloom: (spot) => {
      const cell = plantedIn(game, spot);
      const friend = cell?.friend;
      if (!cell || !friend) return;
      const arrived = game.mothers?.length ?? 0;
      const message = rootsMessage(friend.name, friend.personality, cell.seedling.plant, bloomedText(friend.name));
      if (!apply((g, t) => bloom(g, spot, t, pace, Math.random, NURSERY.voices), message, atMother(arrived))) return;
      mark(hearNewestRoots);
      patchUi({ selected: null });
    },
  };
}
