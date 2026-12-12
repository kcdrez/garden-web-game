import { gatherAmount, gatherJar } from '../../game/dew';
import { PLANTS, TABLE } from '../../game/content';
import { seedTake, takeLineSeeds } from '../../game/lineSeeds';
import { settleLean } from '../../game/settleLean';
import { setDish, welcomeGuest } from '../../game/nectarTable';
import { collectMotherGift, motherGiftStatus } from '../../game/mothers';
import { restMother, wakeMother } from '../../game/restSwitch';
import { tabOf } from '../../game/seedTabs';
import { gameNow } from '../../clock';
import { gatheredMessage, settledMessage } from '../mothers/jarLabels';
import { welcomedMessage } from '../mothers/tableLabels';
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
    gatherJar: (index, jar) => apply((g, t) => gatherJar(g, index, jar, t), gatheredMessage(jar, nameOf(index) ?? '', gatherAmount(game, game.mothers![index], jar))),
    setDish: (index) => apply((g, t) => setDish(g, index, t), '🍯 A dish is out'),
    welcomeGuest: (index) => {
      const guest = game.mothers?.[index]?.dish?.guest;
      const again = guest && game.guests?.includes(guest) ? TABLE.alreadyMet : '';
      apply((g, t) => welcomeGuest(g, index, t), guest ? welcomedMessage(guest, nameOf(index) ?? '') + again : '');
    },
    settleLean: (index, lean) => apply((g) => settleLean(g, index, lean), settledMessage(nameOf(index) ?? '', lean)),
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
