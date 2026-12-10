import type { FriendStage } from '../../game/friends';
import { formatDuration } from '../format';
import { nextStageRow } from './labels';
import { IconText } from '../common/IconText';

/** When she reaches her next stage, on the front of her details (KC #22), not in More info. */
export function NextStage({ stage }: { stage: FriendStage }) {
  const row = nextStageRow(stage);
  if (!row) return null;
  return (
    <div className="details-box" data-role="next-stage">
      <div className="details-row"><span><IconText text={row.label} /></span><strong className="num">{formatDuration(row.ms)}</strong></div>
    </div>
  );
}
