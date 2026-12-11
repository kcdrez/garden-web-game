// Where an elder is with the gardener, for their details (D204, D243). Pure: state in, a moment out.

import { waitingElders } from '../../game/elderGifts';
import { offeredElders } from '../../game/elderSeeds';
import type { GameState } from '../../game/state';

/** Where an elder is with the gardener: their seed on offer (the first choice), their gift waiting (D243), or neither. */
export type ElderMoment = 'offered' | 'waiting' | 'given';

/** Elder `index`'s moment now. */
export function elderMoment(s: GameState, index: number): ElderMoment {
  if (offeredElders(s).includes(index)) return 'offered';
  return waitingElders(s).includes(index) ? 'waiting' : 'given';
}
