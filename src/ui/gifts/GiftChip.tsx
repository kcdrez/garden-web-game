import type { GiftStatus } from '../../game/gifts';
import { ProgressLine } from '../common/ProgressLine';
import { giftChipText } from './labels';

/**
 * Her gift at a glance (a friend's or a mother's), never a button: ripening = dashed + `🎁 label`
 * + a rose progress line; ripe = sunflower + what's inside; `paused` (a mother who isn't
 * drinking) = hatched + `⏸ 40m left`.
 */
export function GiftChip({ gift, label, paused = false }: { gift: GiftStatus; label: string; paused?: boolean }) {
  const state = gift.kind === 'ripe' ? 'ripe' : paused ? 'paused' : 'ripening';
  return (
    <span className={`gift-chip ${state}`} data-role="gift-chip" data-state={state}>
      <span className="gift-chip-text">{giftChipText(gift, label, paused)}</span>
      {state === 'ripening' && gift.kind === 'ripening' && <ProgressLine progress={gift.progress} />}
    </span>
  );
}
