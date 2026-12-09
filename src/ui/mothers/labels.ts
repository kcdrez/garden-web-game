// Words for the mother views.

import { PERSONALITIES, PLANTS } from '../../game/content';
import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import type { Mother } from '../../game/mothers';
import type { WellMothers } from '../../game/wellMothers';
import { formatDuration } from '../format';

export const STATE_TEXT: Record<MotherState, string> = { drinking: '💧 drinking', napping: '😴 napping', resting: '🌙 resting' };

/** `Eager radish`. */
export const motherKindText = (m: Mother): string => `${PERSONALITIES[m.personality].name} ${PLANTS[m.plant].name.toLowerCase()}`;

/** Her ripening gift's time: counting down while she drinks, paused otherwise. */
export function giftTimeText(state: MotherState, gift: Extract<GiftStatus, { kind: 'ripening' }>): string {
  return state === 'drinking' ? `in ${formatDuration(gift.remainingMs)}` : `paused · ${formatDuration(gift.remainingMs)} left`;
}

/** Planting's share of the well's flow, and so how many mothers can drink. */
export function plantingShareText(w: WellMothers): string {
  const share = `${w.plantingShare * 100}% of the flow (${w.flow * w.plantingShare} of ${w.flow} 💧/hr)`;
  return `Planting always keeps ${share}, so ${w.seats} can drink.`;
}

/** Who drinks next: the first napping mother, the free seats, or nobody (a new mother naps). */
export function nextToDrinkText(w: WellMothers): string {
  if (w.nextToDrink) return `Next to drink when a seat frees: ${w.nextToDrink}.`;
  if (w.freeSeats === 0) return 'All seats taken: the next mother to graduate naps.';
  return `${w.freeSeats} free: the next ${w.freeSeats === 1 ? 'mother drinks' : `${w.freeSeats} mothers drink`}.`;
}
