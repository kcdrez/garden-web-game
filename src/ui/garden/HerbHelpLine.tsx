import type { PlantId } from '../../game/content';
import { IconText } from '../common/IconText';
import { herbHelpLine } from './potLabels';

/** An herb's popover states its help in one line (D147 item 6): `🌿 Nearby plots grow 1.5× faster`. */
export const HerbHelpLine = ({ herb }: { herb: PlantId }) => (
  <p className="details-note" data-role="herb-help"><IconText text={herbHelpLine(herb)} /></p>
);
