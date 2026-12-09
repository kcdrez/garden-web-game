import { friendStage } from '../../game/friends';
import { giftStatus } from '../../game/gifts';
import { PlantFace } from '../PlantFace';
import type { ViewProps } from '../viewProps';
import { FriendGift } from './FriendGift';
import { GraduateButton } from './GraduateButton';
import { friendTileClass, tileStageText } from './labels';

/**
 * A plant that stayed: her art (smaller as a Friend, full size once Grown), name, personality and
 * stage, and her gift. Tap her for her card (it shows the time left). Ready: 🎓 Graduate.
 */
export function FriendTile({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const friend = plot.friend!;
  const ripe = giftStatus(plot, friend, now).kind === 'ripe';
  const stage = friendStage(plot, friend, now);
  return (
    <div className={friendTileClass(stage, ripe, ui.selectedFriend === index, t)}>
      <button className="friend-face" data-action="friend" data-plot={index} onClick={() => actions.selectFriend(index)}>
        <span className={`plot-icon${ripe ? ' bounce' : ''}`}><PlantFace plant={plot.plant} colour={plot.colour} stage="grown" /></span>
        <span className="plot-label">{friend.name}</span>
        <span className="friend-personality">{tileStageText(friend, stage)}</span>
      </button>
      {stage.kind === 'ready' && <GraduateButton actions={actions} index={index} />}
      <FriendGift s={s} now={now} actions={actions} index={index} friend={friend} />
    </div>
  );
}
