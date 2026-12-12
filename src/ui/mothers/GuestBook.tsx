import { jarAmount, hasGiver } from '../../game/dew';
import type { GameState } from '../../game/state';
import { bookLineText } from './tableLabels';

/** The guest book's line in the Meadow: who has visited; there once the nectar jar is. */
export function GuestBook({ s }: { s: GameState }) {
  if (!hasGiver(s, 'nectar') && jarAmount(s, 'nectar') === 0) return null;
  return <p className="details-box" data-role="guest-book">{bookLineText(s.guests ?? [])}</p>;
}
