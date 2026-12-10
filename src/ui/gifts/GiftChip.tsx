import type { GiftStatus } from '../../game/gifts';
import { ProgressLine } from '../common/ProgressLine';
import { giftChipText } from './labels';
import { IconText } from '../common/IconText';

/**
 * A gift at a glance (a friend's details or a Meadow spot), never a button: ripening = dashed + `🎁 label`
 * + a rose progress line; ripe = sunflower + what's inside; `paused` (a mother who isn't drinking) =
 * hatched + `⏸ 40m`. A kept plant's tile uses `GiftMark` instead (#138). `flip`: watering just changed
 * the label (a one-time ring, D50). `spoken`: the label's words for screen readers when it shows icons (D113).
 */
type GiftChipProps = { gift: GiftStatus; label: string; spoken?: string; paused?: boolean; flip?: boolean };

export function GiftChip({ gift, label, spoken, paused = false, flip = false }: GiftChipProps) {
  const state = gift.kind === 'ripe' ? 'ripe' : paused ? 'paused' : 'ripening';
  return (
    <span className={`gift-chip ${state}`} data-role="gift-chip" data-state={state} data-flip={flip || undefined}>
      <span className="gift-chip-text" aria-hidden={spoken ? true : undefined}><IconText text={giftChipText(gift, label, paused)} /></span>
      {spoken && <span className="sr-only">{giftChipText(gift, spoken, paused)}</span>}
      {gift.kind === 'ripening' && !paused && <ProgressLine progress={gift.progress} />}
    </span>
  );
}
