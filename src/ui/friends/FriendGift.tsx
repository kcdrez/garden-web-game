import type { Friend } from '../../game/friends';
import { giftLabel, giftOdds, giftStatus, oddsPercent } from '../../game/gifts';
import { GiftChip } from '../gifts/GiftChip';
import type { ViewProps } from '../viewProps';

/** A friend's gift chip on her tile and card. */
export const FriendGift = ({ s, now, actions, index, friend }: Omit<ViewProps, 'ui'> & { index: number; friend: Friend }) => (
  <GiftChip gift={giftStatus(s.plots[index]!, friend, now)} label={giftLabel(oddsPercent(giftOdds(friend)))}
    onCollect={() => actions.collectGift(index)} data={{ 'data-action': 'collect-gift', 'data-plot': index }} />
);
