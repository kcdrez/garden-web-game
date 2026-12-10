// The dev panel's pace rows show each timer's design time next to its choices (D155 item 4: `Pairing · 12h`), so
// "why is this 1 minute?" answers itself: the choice divides the design time.

import { FRIENDS, HOUR, PAIRING, type BPlusTimer } from '../../game/content';
import { formatDuration } from '../format';

/** The shortest first stage (Grown) of any kind that can be kept: stages differ by kind, so it reads `56h+`. */
const shortestStageMs = (): number => Math.min(...Object.values(FRIENDS.stages).map((st) => st!.grownMs));

/** A timer's design time, before the pace divides it. Upkeep is one 💧 per design hour. */
export function designTimeText(timer: BPlusTimer): string {
  if (timer === 'friendStages') return `${formatDuration(shortestStageMs())}+`;
  if (timer === 'gifts') return formatDuration(FRIENDS.giftMs);
  if (timer === 'pairing') return formatDuration(PAIRING.ms);
  return formatDuration(HOUR);
}

/** A pace row's label: `Pairing · 12h`. */
export const paceLabel = (name: string, timer: BPlusTimer): string => `${name} · ${designTimeText(timer)}`;
