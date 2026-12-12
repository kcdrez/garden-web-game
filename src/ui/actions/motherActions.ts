import { gatherAmount, gatherDew } from '../../game/dew';
import { PLANTS } from '../../game/content';
import { seedTake, takeLineSeeds } from '../../game/lineSeeds';
import { collectMotherGift, motherGiftStatus } from '../../game/mothers';
import { restMother, wakeMother } from '../../game/restSwitch';
import { tabOf } from '../../game/seedTabs';
import { gameNow } from '../../clock';
import { gatheredMessage } from '../mothers/dewLabels';
import { giftMessage, lineSeedsMessage, wakeMessage } from './messages';
import type { ActionContext, MotherActions } from './types';

export function motherActions({ game, pace, apply, patchUi }: ActionContext): MotherActions {
  const nameOf = (index: number | undefined) => (index === undefined ? undefined : game.mothers?.[index]?.name);
  return {
    collectMotherGift: (index) => {
      const m = game.mothers?.[index];
      const gift = m ? motherGiftStatus(game, m, gameNow()) : null;
      apply((g, t) => collectMotherGift(g, index, t, pace), giftMessage(gift, m?.name ?? ''));
    },
    gatherDew: (index) => apply((g, t) => gatherDew(g, index, t), gatheredMessage(nameOf(index) ?? '', gatherAmount(game, 'dew'))),
    // Seeds added to her pouch also pick her line, so the next empty plot tap plants it (D47; a full pouch adds none and changes nothing).
    takeLineSeeds: (index) => {
      const m = game.mothers?.[index];
      const take = m ? seedTake(game, m, gameNow()) : null;
      const message = m && take ? lineSeedsMessage(PLANTS[m.plant].emoji, take, m.name) : '';
      if (m && apply((g, t) => takeLineSeeds(g, index, t, pace), message)) patchUi({ picked: { from: 'line', index }, kind: tabOf(m.plant) });
    },
    restMother: (index) => apply((g, t) => restMother(g, index, t), `🌙 ${nameOf(index) ?? ''} is resting`),
    wakeMother: (index, restInstead) => {
      const message = wakeMessage(nameOf(index) ?? '', nameOf(restInstead));
      apply((g, t) => wakeMother(g, index, t, restInstead), message);
    },
  };
}
