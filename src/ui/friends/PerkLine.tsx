import type { PersonalityId } from '../../game/content';
import { IconText } from '../common/IconText';
import { perkText } from './labels';

/** More info's perk line (D147 item 1): what the personality does for plants from their seeds. */
export function PerkLine({ personality }: { personality: PersonalityId }) {
  const text = perkText(personality);
  return text ? <span><IconText text={text} /></span> : null;
}
