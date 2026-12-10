import { IconText } from '../common/IconText';
import { PLACE_A_POT } from './potLabels';

/** `🪴 Place a pot` on the Herbs tab (D147 item 6): enters the placing mode, where the ＋ corners show. */
export const PlacePotButton = ({ onPlace }: { onPlace(): void }) => (
  <button className="place-pot" data-action="place-a-pot" onClick={onPlace}><IconText text={PLACE_A_POT} /></button>
);
