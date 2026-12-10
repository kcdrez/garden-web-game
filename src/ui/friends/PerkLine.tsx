import type { PersonalityId } from '../../game/content';
import { IconText } from '../common/IconText';
import { perkText } from './labels';

/** More info's perk line (D147 item 1): what the personality does for plants from their seeds. */
export const PerkLine = ({ personality }: { personality: PersonalityId }) => <span><IconText text={perkText(personality)} /></span>;
