import { nextPot } from '../../game/potBuilds';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { MakePotDetails } from './MakePotDetails';
import { makePotSpot } from './potLabels';
import { potPos, tipSide } from './potPos';

/**
 * A ＋ corner with no pot waiting (D52): a tap opens "Make a pot here" beside it, short of coins or
 * with the builder busy too (the button says why). While open, the ＋ is selected and its plots light up.
 */
export function MakePotCorner({ s, now, ui, actions, corner }: ViewProps & { corner: number }) {
  const { cost, buildMs } = nextPot(s);
  const open = isSelected(ui, 'corner', corner);
  const words = makePotSpot(cost);
  const spot = (
    <button className={`pot-spot${open ? ' selected' : ''}`} style={potPos(corner)} data-action="make-pot-details" data-corner={corner}
      aria-label={words.label} data-tip={words.tip} data-tip-side={tipSide(corner)}>＋</button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showBuildDetails('corner', corner, o, s.coins < cost)} trigger={spot}>
      <MakePotDetails s={s} now={now} actions={actions} corner={corner} cost={cost} buildMs={buildMs} />
    </DetailsPopover>
  );
}
