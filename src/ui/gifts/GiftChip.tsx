import type { GiftStatus } from '../../game/gifts';
import { CURRENCY_EMOJI } from '../format';

/**
 * Her gift at a glance (a friend's or a mother's): while ripening, what it tends to be (`label`);
 * once ripe, what it is (tap to collect). `paused`: a mother who isn't drinking (her gift waits).
 * `data` tags the button for tests and tools.
 */
export function GiftChip({ gift, label, paused = false, onCollect, data }: {
  gift: GiftStatus; label: string; paused?: boolean; onCollect: () => void; data: Record<string, string | number>;
}) {
  if (gift.kind === 'ripe') {
    return (
      <button className="gift-chip ripe" {...data} onClick={onCollect}>
        {CURRENCY_EMOJI[gift.currency]} ×{gift.amount}
      </button>
    );
  }
  return <span className={`gift-chip${paused ? ' paused' : ''}`} data-paused={paused || undefined}>🎁 {label}</span>;
}
