import { potPos } from './potPos';
import { SET_DOWN_LABEL } from './potLabels';

type PotSpotProps = { corner: number; previewing: boolean; onTap(corner: number): void };

/**
 * A ＋ corner while a pot waits, in the 🪴 placing mode (D52, D147 item 6): the first tap previews the plots it would
 * help, the second sets the pot down (with Undo). No hover tip (D151 item 6): the preview says it.
 */
export const PotSpot = ({ corner, previewing, onTap }: PotSpotProps) => (
  <button className={`pot-spot${previewing ? ' selected' : ''}`} style={potPos(corner)} data-action="place-pot" data-corner={corner}
    aria-label={SET_DOWN_LABEL} aria-pressed={previewing} onClick={() => onTap(corner)}>＋</button>
);
