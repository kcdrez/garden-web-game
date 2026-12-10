import type { Friend } from '../../game/friends';
import { giftLabel, giftOdds, giftStatus, oddsPercent } from '../../game/gifts';
import { petalFilled } from '../../game/petals';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { GiftBox } from '../gifts/GiftBox';
import { giftIcons } from '../gifts/labels';
import { useLabelFlip } from '../gifts/useLabelFlip';

type FriendGiftProps = { s: GameState; now: number; actions: Actions; index: number; friend: Friend };

/** "Pip's gift" in a kept plant's details; when watering changes its label, the chip rings once (D50). */
export function FriendGift({ s, now, actions, index, friend }: FriendGiftProps) {
  const percent = oddsPercent(giftOdds(friend));
  const label = giftIcons(percent);
  const flip = useLabelFlip(label, petalFilled(friend, 'water', now));
  return (
    <GiftBox gift={giftStatus(s, friend, now)} name={friend.name} label={label} spoken={giftLabel(percent)} flip={flip} onCollect={() => actions.collectGift(index)}
      data={{ 'data-action': 'collect-gift', 'data-plot': index }} />
  );
}
