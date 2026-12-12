import { GUESTS, GUEST_IDS, TABLE } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { bookTitleText } from './tableLabels';

/** The guest book (D274): one slot for each guest, the ones met shown, the rest a question mark. */
export function GuestBookCard({ s, actions }: { s: GameState; actions: Pick<Actions, 'showGuestBook'> }) {
  const met = s.guests ?? [];
  return (
    <div className="dock-card" data-role="guest-book-card">
      <div className="dock-head">
        <h2 className="dock-title">📖 {bookTitleText(met)}</h2>
        <button className="details-close" data-action="close-details" aria-label="Close" onClick={() => actions.showGuestBook(false)}>✕</button>
      </div>
      <ul className="guest-slots">
        {GUEST_IDS.map((id) => (
          <li key={id} className={met.includes(id) ? 'met' : 'unmet'}>
            <span aria-hidden="true">{met.includes(id) ? GUESTS[id].emoji : '?'}</span>
            <span>{met.includes(id) ? `${GUESTS[id].name.toLowerCase()} ${TABLE.bookMet}` : TABLE.bookNotYet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
