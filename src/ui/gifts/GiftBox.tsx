import type { GiftStatus } from '../../game/gifts';
import { Bar } from '../common/Bar';
import { DetailsBox } from '../details/DetailsBox';
import { GiftChip } from './GiftChip';
import { collectText, giftWhenText } from './labels';

type GiftBoxProps = {
  gift: GiftStatus;
  label: string;
  /** A mother who isn't drinking: why her gift waits. */
  pausedBy?: 'napping' | 'resting';
  onCollect(): void;
  /** Tags the Collect button for tests and tools. */
  data: Record<string, string | number>;
};

/** "Her gift" in her details: the chip, when it's ripe, its bar, and Collect once it is. */
export function GiftBox({ gift, label, pausedBy, onCollect, data }: GiftBoxProps) {
  return (
    <DetailsBox title="Her gift" role="gift">
      <div className="details-row">
        <GiftChip gift={gift} label={label} paused={!!pausedBy} />
        <span className="muted num">{giftWhenText(gift, pausedBy)}</span>
      </div>
      {gift.kind === 'ripening' && <Bar progress={gift.progress} cls="wide gift" />}
      {gift.kind === 'ripe' && (
        <button className="primary wide" {...data} onClick={onCollect}>Collect<small>{collectText(gift)}</small></button>
      )}
    </DetailsBox>
  );
}
