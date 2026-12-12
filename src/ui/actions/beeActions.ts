import { gameNow } from '../../clock';
import { beeFolk } from '../../game/beeKnack';
import { pendingFind } from '../../game/errand';
import { startErrand, takeFind } from '../../game/forage';
import { NURSERY } from '../../mode';
import { sentMessage, tookMessage } from '../bees/errandLabels';
import type { ActionContext, BeeActions } from './types';

/** The bees' treat errand (bee task 2, D296): send one out for nectar, then take the find it brings back. */
export function beeActions({ game, apply }: ActionContext): BeeActions {
  const nameOf = (bee: number) => beeFolk(bee, NURSERY)?.name ?? '';
  return {
    sendForaging: (bee) => { apply((g, t) => startErrand(g, bee, t, NURSERY), sentMessage(nameOf(bee))); },
    takeFind: (bee) => {
      const find = pendingFind(game, bee, gameNow());
      if (find) apply((g, t) => takeFind(g, bee, t), tookMessage(nameOf(bee), find));
    },
  };
}
