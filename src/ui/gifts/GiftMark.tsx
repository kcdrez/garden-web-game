import type { CSSProperties } from 'react';
import type { GiftStatus } from '../../game/gifts';
import { giftChipText } from './labels';

/**
 * A kept plant's ripening gift on their tile (#138 A): 🎁 on a disc in the top-right corner, with a rose ring
 * that fills as it ripens. The 🎁 is grey while it's on its way (#176); only the ring has colour. Ripe, it gives
 * way to the tile's `✓ Gift` pip (full colour), so it renders nothing.
 * The tile-only form of `GiftChip` (which stays in the details and the Meadow).
 */
export function GiftMark({ gift, label }: { gift: GiftStatus; label: string }) {
  if (gift.kind !== 'ripening') return null;
  const ring = { '--p': gift.progress } as CSSProperties;
  return (
    <span className="gift-mark" style={ring} role="img" aria-label={giftChipText(gift, label, false)}>
      <span className="gift-glyph" aria-hidden="true">🎁</span>
    </span>
  );
}
