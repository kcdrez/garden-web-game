// Words on the researcher chip (#67, #35 option A; spec design/ui/2026-12-11-researcher-chip.md).
// [PLACEHOLDER: researcher words until the identity is decided (#35; leaning master gardener)]

import { researchName, researchTitle } from '../../game/content';
import type { ResearchView } from '../../game/research';
import { formatDuration, formatShortDuration } from '../format';
import { spokenDuration } from '../garden/recipe';
import type { HelperWords } from './HelperChip';

/** What the chip says for the level being studied (or none), and the sentence a screen reader hears instead. */
export function researcherWords(current: ResearchView['current']): HelperWords {
  if (!current) {
    return { title: 'Free to study', sub: 'Pick a chapter in the Almanac', short: 'Free', label: 'Free to study. Open the Almanac.' };
  }
  const time = formatDuration(current.remainingMs);
  return {
    title: `Studying ${researchName(current.id)}`,
    sub: `${time} left`,
    short: formatShortDuration(current.remainingMs),
    label: `Studying ${researchTitle(current.id)}, ${spokenDuration(current.remainingMs)} left.`,
  };
}
