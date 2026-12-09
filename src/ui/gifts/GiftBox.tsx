import type { GiftStatus } from '../../game/gifts';
import { Bar } from '../common/Bar';
import { DetailsBox } from '../details/DetailsBox';
import { GiftChip } from './GiftChip';
import { collectText, giftWhenText } from './labels';

type GiftBoxProps = {
  gift: GiftStatus;
  label: string;
  /** Whose gift it is (the box title, name first). */
  name: string;
  /** A rooted friend who isn't drinking: why their gift waits. */
  pausedBy?: 'napping' | 'resting';
  onCollect(): void;
  /** Tags the Collect button for tests and tools. */
  data: Record<string, string | number>;
};

/** "Pip's gift" in their details: the chip, when it's ripe, its bar, and Collect once it is. */
export function GiftBox({ gift, label, name, pausedBy, onCollect, data }: GiftBoxProps) {
  return (
    <DetailsBox title={`${name}'s gift`} role="gift">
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
