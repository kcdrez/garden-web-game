import { letDrift, plantInRow } from '../../game/cradle';
import { spotAt } from '../../game/nursery';
import type { GameState } from '../../game/state';
import { nameInRow } from '../../game/raising';
import { CHILD_GROW_MS, RAISE_LADDER } from '../../mode';
import { DRIFT_MESSAGE, plantedMessage } from '../cradle/labels';
import { parentNames } from '../pairing/labels';
import { AT_BOTTOM, atCell } from '../toastPlacement';
import { stayMessage } from './messages';
import type { ActionContext, CradleActions } from './types';

/** The cradle row (D225): each acts at once with Undo (D74), no confirm. */
export function cradleActions({ game, pace, apply, patchUi }: ActionContext): CradleActions {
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
  };
}
