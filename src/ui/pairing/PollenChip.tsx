import { IconText } from '../common/IconText';
import { ProgressLine } from '../common/ProgressLine';
import { pollenChipText } from './labels';
import type { PairingView } from './pairingView';

/** A parent's spot chip while a bee pollinates them (D111): `🐝 40s` on friend-soft, a rose edge and progress line. */
export const PollenChip = ({ pairing }: { pairing: PairingView }) => (
  <span className="gift-chip pollen" data-role="pollen-chip">
    <span className="gift-chip-text"><IconText text={pollenChipText(pairing.remainingMs)} /></span>
    <ProgressLine progress={pairing.progress} />
  </span>
);
