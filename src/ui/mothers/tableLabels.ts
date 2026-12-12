// Words for the nectar table (D271). Pure: numbers in, words out. [PLACEHOLDER: words]

import { GUESTS, GUEST_IDS, TABLE, type GuestId } from '../../game/content';
import { guestsFor } from '../../game/nectarTable';
import type { Mother } from '../../game/mothers';
import { formatDuration } from '../format';
import { fill } from './jarLabels';

/** The dish button's words: its cost. */
export const dishButtonText = (): string => fill(TABLE.setButton, { cost: TABLE.cost });

/** The muted line under it: who this friend's dish is likely to see. */
export const guestsLineText = (m: Mother): string =>
  fill(TABLE.guestsLine, { guests: guestsFor(m).map((id) => `${GUESTS[id].emoji} ${GUESTS[id].name.toLowerCase()}`).join(', ') });

/** The status line while a dish waits. */
export const dishWaitingText = (remainingMs: number): string => fill(TABLE.waiting, { time: formatDuration(remainingMs) });

/** The toast on welcoming a guest: who came, to whose dish, and what they said. */
export const welcomedMessage = (guest: GuestId, name: string): string =>
  fill(TABLE.welcomed, { emoji: GUESTS[guest].emoji, guest: GUESTS[guest].name.toLowerCase(), name, line: GUESTS[guest].line });

/** The guest book's title in the dock: `Guest book · 1 / 3`. */
export const bookTitleText = (met: GuestId[]): string => fill(TABLE.bookLine, { n: met.length, total: GUEST_IDS.length });

/** The top-bar chip: `Guests 1/3`. */
export const bookChipText = (met: GuestId[]): string => fill(TABLE.bookChip, { n: met.length, total: GUEST_IDS.length });
