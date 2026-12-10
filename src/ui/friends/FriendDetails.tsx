import { PERSONALITIES } from '../../game/content';
import { friendStage } from '../../game/friends';
import { giftDetails, giftLabel, giftOdds, giftStatus, oddsPercent } from '../../game/gifts';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { MoreInfo } from '../common/MoreInfo';
import { DetailsHead } from '../details/DetailsHead';
import { GiftBox } from '../gifts/GiftBox';
import { PlantFace } from '../PlantFace';
import { GiftDetailsView } from './GiftDetailsView';
import { NextStep } from './NextStep';
import { PetalBox } from './PetalBox';
import { KindLine } from './KindLine';
import { perkText, READY_LINE } from './labels';
import { NextStage } from './NextStage';

type FriendDetailsProps = { s: GameState; now: number; actions: Actions; index: number };

/** A friend's details (popover beside her plot): ✏️ her name, her next stage or step, her gift, her petal, and More info. */
export function FriendDetails({ s, now, actions, index }: FriendDetailsProps) {
  const plot = s.plots[index];
  const friend = plot?.friend;
  if (!plot || !friend) return null;
  const stage = friendStage(plot, friend, now);
  const gift = giftStatus(s, friend, now);
  const her = { s, now, actions, index };
  return (
    <>
      <DetailsHead tone="friend" title={friend.name} sub={<KindLine personality={friend.personality} plant={plot.plant} />}
        note={PERSONALITIES[friend.personality].note} face={<PlantFace plant={plot.plant} colour={plot.colour} stage="grown" />}
        rename={{ onRename: (name) => actions.renameFriend(index, name), role: 'rename-friend' }} />
      <div className="details-body">
        {stage.kind === 'ready' && <p className="say" data-role="stage" data-stage="ready">{READY_LINE}</p>}
        {stage.kind === 'ready' && <NextStep {...her} />}
        <NextStage stage={stage} />
        <GiftBox gift={gift} name={friend.name} label={giftLabel(oddsPercent(giftOdds(friend)))} onCollect={() => actions.collectGift(index)}
          data={{ 'data-action': 'collect-gift', 'data-plot': index }} />
        <PetalBox {...her} friend={friend} />
        <MoreInfo action="friend-details" role="gift-details">
          <GiftDetailsView d={giftDetails(friend)} />
          <span>{perkText(friend)}</span>
        </MoreInfo>
      </div>
    </>
  );
}
