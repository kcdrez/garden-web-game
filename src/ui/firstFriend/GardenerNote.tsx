import { TUTORIAL } from '../../game/content';
import type { GameState } from '../../game/state';
import { quoted, saysText } from '../voice/labels';
import { GARDENER, gardenerLine } from './labels';

/**
 * The master gardener's word at the top of the Meadow (the first-friend slice): the first choice, the nudge toward a
 * waiting elder (D243), the first pollination, the spots line. It stays while it's true, so it can't be missed; it reads once when it changes.
 */
export function GardenerNote({ s }: { s: GameState }) {
  const line = gardenerLine(s);
  return (
    <div role="status">
      {line && (
        <div className="meadow-note guide" data-role="gardener-note">
          <span className="voice-toast-face" aria-hidden="true">{TUTORIAL.gardener.face}</span>
          <p className="voice-toast-text">
            <span className="voice-toast-line" aria-hidden="true">{quoted(line)}</span>
            <span className="sr-only">{saysText(GARDENER, line)}</span>
          </p>
        </div>
      )}
    </div>
  );
}
