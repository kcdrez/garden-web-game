import { friendStage, type Friend } from '../../game/friends';
import { raiseStage } from '../../game/raising';
import { giftLabel, giftOdds, giftStatus, oddsPercent, type GiftStatus } from '../../game/gifts';
import { petalFilled, wateringOpen } from '../../game/petals';
import { DetailsPopover } from '../details/DetailsPopover';
import { CornerPill, PetalMark } from '../garden/CornerMarks';
import { GiftMark } from '../gifts/GiftMark';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { FriendDetails } from './FriendDetails';
import { friendArtStage, friendTileClass } from './labels';
import { SHOWS } from '../../mode';

/**
 * A plant that stayed: one tap opens their details beside the plot. Their art (smaller as a Friend) and a
 * rose name pill. Corner marks: 💧 petal (once watering opens) or 🌳 Ready (top-left); the ripening 🎁,
 * then ✓ Gift once ripe (top-right, #138).
 */
export function FriendTile({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const friend = plot.friend!;
  const gift = giftStatus(s, friend, now);
  const stage = friendStage(plot, friend, now);
  const open = isSelected(ui, 'plot', index);
  // Top-left: 🌳 Ready, or the 💧 petal once watering has opened (P2).
  const petal = wateringOpen(s) && <PetalMark filled={petalFilled(friend, 'water', now)} />;
  const tile = (
    <button className={friendTileClass(stage, SHOWS.gifts && gift.kind === 'ripe', open, t)} data-action="friend" data-plot={index}>
      {stage.kind === 'ready' ? <CornerPill kind="graduate" /> : leavesDue(friend, now) ? <CornerPill kind="ready" /> : petal}
      {SHOWS.gifts && <FriendGiftMark gift={gift} friend={friend} />}
      <span className="plot-icon"><PlantFace plant={plot.plant} colour={plot.colour} pattern={plot.pattern} stage={friendArtStage(friend)} /></span>
      <span className="ribbon">{friend.name}</span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <FriendDetails s={s} now={now} actions={actions} index={index} />
    </DetailsPopover>
  );
}

/** A friend being raised whose leaves wait for a tap (R2): their tile says ✓ Ready. */
const leavesDue = (friend: Friend, now: number): boolean => !!friend.raise && raiseStage(friend.raise, now).kind === 'leavesDue';

/** Their gift's corner (top-right, #138): the ripening 🎁, then ✓ Gift once ripe. */
const FriendGiftMark = ({ gift, friend }: { gift: GiftStatus; friend: Friend }) =>
  gift.kind === 'ripe' ? <CornerPill kind="gift" /> : <GiftMark gift={gift} label={giftLabel(oddsPercent(giftOdds(friend)))} />;
