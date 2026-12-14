import { DiscoveryTestArt } from '../prototypes/DiscoveryTestArt';
import { SIZE_OF } from './companyData';
import type { Arrival } from './companyDawn';
import { sentence } from './companyRules';

type Props = { arrival: Arrival; hasRoom: boolean; onSeat(): void; onSend(): void };

/** The morning card: the child, its line and rule, and the choice (seat it, or send it; or send a friend, below). */
export function CompanyArrival({ arrival, hasRoom, onSeat, onSend }: Props) {
  const { child, line } = arrival;
  const look = { tall: ['long', 'tall'], small: ['round', 'round'], wide: ['frilly', 'ruffled'] }[SIZE_OF[child.base]];
  return (
    <section className="cg-arrival" aria-label="A new friend">
      <h3>Morning: {child.name} arrived</h3>
      <span className="cg-art"><DiscoveryTestArt colour={child.colour} leaf={look[0]} petal={look[1]} glow={false} show="shape" /></span>
      <p>{line}</p>
      <p className="cg-rule">{sentence(child)}</p>
      <div className="cg-actions">
        <button data-action="cg-seat" disabled={!hasRoom} onClick={onSeat}>Seat {child.name}</button>
        <button data-action="cg-send-new" onClick={onSend}>Send {child.name} to the meadow</button>
      </div>
      {!hasRoom && <p className="cg-hint">No empty seat. Send a friend to the meadow to make room.</p>}
    </section>
  );
}
