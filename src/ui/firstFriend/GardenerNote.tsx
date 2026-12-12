import { TUTORIAL } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { quoted, saysText } from '../voice/labels';
import { GARDENER, gardenerLine, gardenerTipLabel } from './labels';

/**
 * The master gardener's tutorial overlay (D295, Option 1 the quiet gardener; D278: bottom-centre of the scene): the first
 * choice, the nudge toward a waiting elder (D243), the first pollination, the spots line. It stays while its step is
 * still true and goes when the action is done, or when you press Dismiss; it never blocks a tap on the scene behind it.
 * A dismissed line stays gone for the visit. [PLACEHOLDER: no flavour kind yet, no re-offer after a dismiss (D295)]
 */
export function GardenerNote({ s, dismissed, actions }: { s: GameState; dismissed: readonly string[]; actions: Actions }) {
  const line = gardenerLine(s);
  const shown = line && !dismissed.includes(line) ? line : null;
  return (
    <div className="gardener-overlay" role="status">
      {shown && (
        <div className="gardener-card" data-role="gardener-note">
          <span className="voice-toast-face" aria-hidden="true">{TUTORIAL.gardener.face}</span>
          <div className="gardener-body">
            <span className="gardener-tip" aria-hidden="true">{gardenerTipLabel}</span>
            <p className="voice-toast-text">
              <span className="voice-toast-line" aria-hidden="true">{quoted(shown)}</span>
              <span className="sr-only">{saysText(GARDENER, shown)}</span>
            </p>
            <button type="button" className="gardener-dismiss" data-action="dismiss-gardener" onClick={() => actions.dismissGardener(shown)}>Dismiss</button>
          </div>
        </div>
      )}
    </div>
  );
}
