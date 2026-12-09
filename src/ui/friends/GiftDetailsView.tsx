import { CURRENCIES, PERSONALITIES, PETALS } from '../../game/content';
import type { GiftDetails } from '../../game/gifts';
import { CURRENCY_EMOJI } from '../format';
import { triple } from './labels';

/** "More info": `Eager 50/40/10 → 💧 +20 🍯 → 42/50/8` and the portions (base + petals). */
export function GiftDetailsView({ d }: { d: GiftDetails }) {
  const shifts = d.petals.map((p) => `${PETALS[p.petal].emoji} +${p.weight} ${CURRENCY_EMOJI[p.currency]}`);
  const portions = d.petals.map((p) => ` + ${p.portions} ${PETALS[p.petal].emoji}`).join('');
  return (
    <span className="friend-details" data-role="gift-details">
      <span>
        Gift odds {CURRENCIES.map((c) => CURRENCY_EMOJI[c]).join('/')}: {PERSONALITIES[d.personality].name} {triple(d.base)}
        {shifts.map((x) => ` → ${x}`).join('')} → <strong>{triple(d.percent)} %</strong>
      </span>
      <span>Gift size: {d.portions.base} portions{portions}{d.petals.length ? <> = <strong>{d.portions.total}</strong></> : null}</span>
    </span>
  );
}
