import { plotStatus } from '../../game/growth';
import type { Pot } from '../../game/pots';
import { potIcon } from './labels';
import { potPos, tipSide } from './potPos';

type PotButtonProps = { corner: number; pot: Pot; now: number; selected: boolean; onTap(c: number): void };

/** A pot: empty, growing (🌱) or full (its herb). Tap to plant or select it. */
export function PotButton({ corner, pot, now, selected, onTap }: PotButtonProps) {
  const sel = selected ? ' selected' : '';
  if (!pot.herb) {
    return (
      <button className={`pot empty${sel}`} style={potPos(corner)} data-tip-side={tipSide(corner)} data-action="pot" data-corner={corner} data-tip="Empty pot"
        onClick={() => onTap(corner)} />
    );
  }
  const full = plotStatus(pot.herb, now).kind === 'ready';
  return (
    <button className={`pot ${full ? 'full' : 'growing'}${sel}`} style={potPos(corner)} data-action="pot" data-corner={corner}
      onClick={() => onTap(corner)}>
      {potIcon(pot.herb.plant, full)}
    </button>
  );
}
