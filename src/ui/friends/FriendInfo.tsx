import { useState } from 'react';
import { friendStage } from '../../game/friends';
import { giftDetails, giftStatus } from '../../game/gifts';
import type { ViewProps } from '../viewProps';
import { FriendGift } from './FriendGift';
import { GiftDetailsView } from './GiftDetailsView';
import { GraduateButton } from './GraduateButton';
import { WaterPetal } from './WaterPetal';
import { cardSummary, giftIntro, stageText } from './labels';

/** The tapped friend's card, under the garden (like the pot's): name, personality, her gift, petal, more info. */
export function FriendInfo({ s, now, ui, actions }: ViewProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  if (ui.selectedFriend === null) return null;
  const index = ui.selectedFriend;
  const plot = s.plots[index];
  const friend = plot?.friend;
  if (!plot || !friend) return null;
  const stage = friendStage(plot, friend, now);
  const her = { s, now, actions, index, friend };
  return (
    <div className="pot-info friend-info">
      <strong>💛 {friend.name}</strong>{cardSummary(friend, plot.plant)}
      <span data-role="stage" data-stage={stage.kind}>{stageText(stage, true)}</span>
      {stage.kind === 'ready' && <GraduateButton actions={actions} index={index} />} ·{' '}
      {giftIntro(giftStatus(plot, friend, now))}
      <FriendGift {...her} />
      <WaterPetal {...her} />
      <button className={detailsOpen ? 'selected' : ''} data-action="friend-details" aria-expanded={detailsOpen}
        onClick={() => setDetailsOpen(!detailsOpen)}>
        More info {detailsOpen ? '▾' : '▸'}
      </button>
      <button data-action="close-friend" title="Close" onClick={() => actions.selectFriend(null)}>✕</button>
      {detailsOpen && <GiftDetailsView d={giftDetails(friend)} />}
    </div>
  );
}
