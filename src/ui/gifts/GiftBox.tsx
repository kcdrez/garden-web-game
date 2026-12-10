import type { ReactNode } from 'react';
import type { GiftStatus } from '../../game/gifts';
import { Bar } from '../common/Bar';
import { DetailsBox } from '../details/DetailsBox';
import { GiftChip } from './GiftChip';
import { collectText, giftWhenText, type GiftPause } from './labels';
import { IconText } from '../common/IconText';

type GiftBoxProps = {
  gift: GiftStatus;
  /** The chip's glance label, `🪙 🍯` (D113), and its words for screen readers, `Coins or Honey`. */
  label: string;
  spoken: string;
  /** Whose gift it is (the box title, name first). */
  name: string;
  /** A rooted plant whose gift waits: why (resting, pairing). */
  pausedBy?: GiftPause;
  onCollect(): void;
  /** Tags the Collect button for tests and tools. */
  data: Record<string, string | number>;
  /** Once ripe, the other thing you can take instead (a mother's line seeds, step 6). */
  instead?: ReactNode;
  /** Watering just changed the label: the chip rings once (D50). */
  flip?: boolean;
};

/**
 * "Pip's gift" in their details: the chip, when it's ripe and its bar; once it's ripe, only Collect
 * with what's inside (KC #29: the gift shows once, on the button), and for a mother, her seeds instead.
 */
export function GiftBox({ gift, label, spoken, name, pausedBy, onCollect, data, instead, flip }: GiftBoxProps) {
  return (
    <DetailsBox title={`${name}'s gift`} role="gift">
      {gift.kind === 'ripe' ? (
        <>
          <button className="primary wide" {...data} onClick={onCollect}>Collect<small><IconText text={collectText(gift)} /></small></button>
          {instead}
        </>
      ) : (
        <>
          <div className="details-row">
            <GiftChip gift={gift} label={label} spoken={spoken} paused={!!pausedBy} flip={flip} />
            <span className="muted num">{giftWhenText(gift, pausedBy)}</span>
          </div>
          <Bar progress={gift.progress} cls={`wide gift${pausedBy ? ' still' : ''}`} />
        </>
      )}
    </DetailsBox>
  );
}
