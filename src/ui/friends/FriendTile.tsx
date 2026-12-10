import { friendStage } from '../../game/friends';
import { giftLabel, giftOdds, giftStatus, oddsPercent } from '../../game/gifts';
import { petalFilled, wateringOpen } from '../../game/petals';
import { DetailsPopover } from '../details/DetailsPopover';
import { CornerPill, PetalMark } from '../garden/CornerMarks';
import { GiftChip } from '../gifts/GiftChip';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { FriendDetails } from './FriendDetails';
import { friendTileClass } from './labels';

/**
 * A plant that stayed: one tap opens her details beside the plot. Her art (smaller as a Friend),
 * a rose name ribbon, and one status line (her gift chip). Corner marks: 💧 petal (once watering
 * opens) or 🌳 Ready (top-left), ✓ Gift (top-right).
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
    <button className={friendTileClass(stage, gift.kind === 'ripe', open, t)} data-action="friend" data-plot={index}>
      {stage.kind === 'ready' ? <CornerPill kind="graduate" /> : petal}
      {gift.kind === 'ripe' && <CornerPill kind="gift" />}
      <span className="plot-icon"><PlantFace plant={plot.plant} colour={plot.colour} stage="grown" /></span>
      <span className="ribbon">{friend.name}</span>
      <span className="plot-line"><GiftChip gift={gift} label={giftLabel(oddsPercent(giftOdds(friend)))} iconOnly /></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <FriendDetails s={s} now={now} actions={actions} index={index} />
    </DetailsPopover>
  );
}
