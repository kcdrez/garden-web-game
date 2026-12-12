import { takeElderSeed } from '../../game/elderSeeds';
import { closeHuff } from '../../game/returns';
import { NURSERY } from '../../mode';
import { plantedMessage } from '../cradle/labels';
import { atMother } from '../toastPlacement';
import type { ActionContext, FirstFriendActions } from './types';

/** The first-friend slice (Meadow builds): the gardener's first choice and the huff. */
export function firstFriendActions({ game, apply, mark, patchUi }: ActionContext): FirstFriendActions {
  const nameOf = (index: number) => game.mothers?.[index]?.name ?? '';
  return {
    // Acts at once with Undo (D74); the seed opens and is planted at once (D263), and the details close back to the field.
    takeElderSeed: (elder) => {
      const message = plantedMessage([nameOf(elder), nameOf(elder)]); // `🌱 Old Rowan's seedling is planted`
      if (apply((g, t) => takeElderSeed(g, elder, t, Math.random, NURSERY), message, atMother(elder))) patchUi({ selected: null });
    },
    closeHuff: () => mark(closeHuff),
  };
}
