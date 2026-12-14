import { useEffect } from 'react';
import { GARDENER_FLAVOUR, TUTORIAL } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { quoted, saysText } from '../voice/labels';
import { GARDENER, gardenerLine, gardenerTipLabel } from './labels';
import { useGardenerFlavour } from './useGardenerFlavour';

/**
 * The master gardener's tutorial overlay (D295, Option 1 the quiet gardener; D278: bottom-centre of the scene): the first
 * choice, the nudge toward a waiting elder (D243), the first pollination, the spots line. It stays while its step is
 * still true and goes when the action is done, or by itself after `tipMs` (never a required action); it never blocks a tap on the scene behind it.
 * A dismissed line stays gone for the visit. [PLACEHOLDER: no re-offer after a dismiss (D295)]
 * The flavour kind (D300) shares the spot: a noticing line now and then, no Tip label, fading by itself; never
 * while the tutorial speaks or `quiet` (a card or the guest book is open); with a toast up (`toastUp`) it waits.
 */
export function GardenerNote({ s, now, dismissed, quiet, toastUp, actions }: { s: GameState; now: number; dismissed: readonly string[]; quiet: boolean; toastUp: boolean; actions: Actions }) {
  const line = gardenerLine(s);
  const shown = line && !dismissed.includes(line) ? line : null;
  useEffect(() => {
    if (!shown) return;
    const gone = setTimeout(() => actions.dismissGardener(shown), GARDENER_FLAVOUR.rules.tipMs);
    return () => clearTimeout(gone);
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps -- one timer per line
  const flavour = useGardenerFlavour(s, now, quiet || !!shown, toastUp);
  return (
    <div className={`gardener-overlay${toastUp ? ' above-toast' : ''}`} role="status">
      {shown && (
        <div className="gardener-card" data-role="gardener-note">
          <span className="voice-toast-face" aria-hidden="true">{TUTORIAL.gardener.face}</span>
          <div className="gardener-body">
            <span className="gardener-tip" aria-hidden="true">{gardenerTipLabel}</span>
            <p className="voice-toast-text">
              <span className="voice-toast-line" aria-hidden="true">{quoted(shown)}</span>
              <span className="sr-only">{saysText(GARDENER, shown)}</span>
            </p>
          </div>
        </div>
      )}
      {!shown && flavour && (
        <div key={flavour.id} className="gardener-card flavour" data-role="gardener-flavour" data-trigger={flavour.trigger}>
          <span className="voice-toast-face" aria-hidden="true">{TUTORIAL.gardener.face}</span>
          <p className="voice-toast-text">
            <span className="voice-toast-line" aria-hidden="true">{quoted(flavour.text)}</span>
            <span className="sr-only">{saysText(GARDENER, flavour.text)}</span>
          </p>
        </div>
      )}
    </div>
  );
}
