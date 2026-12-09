import type { GiftStatus } from '../../game/gifts';
import { ProgressLine } from '../common/ProgressLine';
import { giftChipText } from './labels';

/**
 * Her gift at a glance (a friend's or a mother's), never a button: ripening = dashed + `🎁 label`
 * + a rose progress line; ripe = sunflower + what's inside; `paused` (a mother who isn't
 * drinking) = hatched + `⏸ 40m`. `iconOnly` (a friend's tile, KC #21): a ripening gift shows just 🎁;
 * its words are in her details.
 */
type GiftChipProps = { gift: GiftStatus; label: string; paused?: boolean; iconOnly?: boolean };

export function GiftChip({ gift, label, paused = false, iconOnly = false }: GiftChipProps) {
  const state = gift.kind === 'ripe' ? 'ripe' : paused ? 'paused' : 'ripening';
  const text = giftChipText(gift, label, paused);
  const short = iconOnly && state === 'ripening';
  return (
    <span className={`gift-chip ${state}`} data-role="gift-chip" data-state={state}>
      {short ? <span className="gift-chip-text" role="img" aria-label={text}>🎁</span> : <span className="gift-chip-text">{text}</span>}
      {gift.kind === 'ripening' && !paused && <ProgressLine progress={gift.progress} />}
    </span>
  );
}
