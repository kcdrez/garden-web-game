import type { MouseEvent } from 'react';
import { nextPot } from '../../game/potBuilds';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { BuildDetails } from '../common/BuildDetails';
import { HERB_POT, MAKE_HERB_POT, makePotLabel } from './potLabels';
import { potPos } from './potPos';

/**
 * A ＋ corner with no pot waiting, in the 🪴 placing mode (D52, D147 item 6): the first tap previews the plots it would
 * help, the second opens its build details (🪴 Herb pot, #94; `Make herb pot`, D147 item 8) beside it, short of coins
 * or with the builder busy too (the button says why). The tap is the corner's own (`tapCorner`), not the popover's toggle.
 */
export function MakePotCorner({ s, now, ui, actions, corner, previewing }: ViewProps & { corner: number; previewing: boolean }) {
  const { cost, buildMs } = nextPot(s);
  const open = isSelected(ui, 'corner', corner);
  const tap = (e: MouseEvent) => {
    e.preventDefault(); // keeps the popover's own toggle out of it
    actions.tapCorner(corner);
  };
  const spot = (
    <button className={`pot-spot${open || previewing ? ' selected' : ''}`} style={potPos(corner)} data-action="make-pot-details"
      data-corner={corner} aria-label={makePotLabel(cost)} aria-pressed={previewing} onClick={tap}>＋</button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showBuildDetails('corner', corner, o, s.coins < cost)} trigger={spot}>
      <BuildDetails s={s} now={now} head={HERB_POT} action="build-pot" verb={MAKE_HERB_POT} cost={cost} buildMs={buildMs}
        onBuild={() => actions.buildPot(corner)} onBlocked={actions.blockedTap} />
    </DetailsPopover>
  );
}
