import { IconText } from '../common/IconText';
import { PLACING_TEXT } from './potLabels';

/** The 🪴 placing mode's bar above the bed (D151 item 6): `🪴 Place a pot · Tap a ＋` and `Done`. */
export const PotModeBar = ({ onDone }: { onDone(): void }) => (
  <div className="pot-mode-bar" role="status">
    <span><IconText text={PLACING_TEXT} /></span>
    <button data-action="done-placing" onClick={onDone}>Done</button>
  </div>
);
