import { CURRENCIES, PERSONALITIES, PETALS } from '../../game/content';
import type { GiftDetails } from '../../game/gifts';
import { IconText } from '../common/IconText';
import { CURRENCY_EMOJI } from '../format';
import { giftSizeText, triple } from './labels';

/** "More info": `Eager 50/40/10 → 💧 +20 🍯 → 42/50/8` and its size in each currency (D93). */
export function GiftDetailsView({ d }: { d: GiftDetails }) {
  const shifts = d.petals.map((p) => ` → ${PETALS[p.petal].emoji} +${p.weight} ${CURRENCY_EMOJI[p.currency]}`).join('');
  const odds = `Gift odds ${CURRENCIES.map((c) => CURRENCY_EMOJI[c]).join('/')}: ${PERSONALITIES[d.personality].name} ${triple(d.base)}${shifts}`;
  return (
    <>
      <span><IconText text={odds} /> → <strong>{triple(d.percent)} %</strong></span>
      <span><IconText text={giftSizeText(d.sizes)} /></span>
    </>
  );
}
