import type { Currency } from '../../game/content';
import { CURRENCY_EMOJI } from '../format';
import { CURRENCY_WORD } from './labels';

type CurrencyItemProps = { currency: Currency; amount: number; pulse: number | null; onTap(target: Element): void };

/**
 * One currency (R2 #5): icon + number + a small word, no box. A tap explains it; `pulse` (an id)
 * plays the one-time "not enough" pulse, restarted for each new id.
 */
export const CurrencyItem = ({ currency, amount, pulse, onTap }: CurrencyItemProps) => (
  <button key={pulse ?? 'rest'} className={`res${pulse ? ' pulse' : ''}`} data-action="currency" data-currency={currency}
    aria-label={`${amount} ${CURRENCY_WORD[currency].toLowerCase()}`} onClick={(e) => onTap(e.currentTarget)}>
    <span className="res-icon" aria-hidden="true">{CURRENCY_EMOJI[currency]}</span>
    <span className="res-num">{amount}</span>
    <small className="res-word">{CURRENCY_WORD[currency]}</small>
  </button>
);
