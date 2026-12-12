import { letDrift, plantInRow } from '../../game/cradle';
import { spotAt } from '../../game/nursery';
import type { GameState } from '../../game/state';
import { nameInRow } from '../../game/raising';
import { moveToGarden } from '../../game/moveToGarden';
import { leanToward } from '../../game/stageMoments';
import { takeBite } from '../../game/bite';
import { ignorePest, seePest, tendPest } from '../../game/tending';
import { biteMessage, DRIFT_MESSAGE, leanMessage, movedMessage, plantedMessage, tendMessage } from '../cradle/labels';
import { parentNames } from '../pairing/labels';
import { AT_BOTTOM, atCell } from '../toastPlacement';
import { stayMessage } from './messages';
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
      if (apply((g, t) => plantInRow(g, spot, t, pick), message, atCell(spot))) keepOpen(spot);
    },
    letDrift: (spot) => {
      if (apply((g, t) => letDrift(g, spot, t), DRIFT_MESSAGE, AT_BOTTOM)) patchUi({ selected: null });
    },
    // Their card stays open, so the parents' greeting shows (S3).
    nameSprout: (spot, name) => {
      const named = (g: GameState, t: number) => nameInRow(g, spot, t, pace, name);
      if (apply(named, stayMessage(name), atCell(spot))) keepOpen(spot);
    },
    leanToward: (spot, lean) => {
      apply((g, t) => leanToward(g, spot, lean, t), leanMessage(lean), atCell(spot));
    },
    tendPest: (spot, kind) => {
      apply((g, t) => tendPest(g, spot, t), tendMessage(kind), atCell(spot));
    },
    // Their place closes; the bloom prompt (useBloomPrompt) opens them in the Garden.
    moveToGarden: (spot, name) => {
      apply((g, t) => moveToGarden(g, spot, t), movedMessage(name), AT_BOTTOM);
    },
    ignorePest: (spot, at) => mark((g) => ignorePest(g, spot, at)),
    takeBite: (spot, name) => {
      apply((g, t) => takeBite(g, spot, t), biteMessage(name), atCell(spot));
    },
    // Seen quietly: no toast, and an Undo still works.
    seePest: (spot, at) => mark((g) => seePest(g, spot, at)),
  };
}
