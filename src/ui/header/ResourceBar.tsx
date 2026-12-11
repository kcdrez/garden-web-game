import type { Currency } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import type { Pulse } from '../callout/usePulse';
import { CurrencyItem } from './CurrencyItem';
import { wholeAmount } from '../format';
import { CURRENCY_PLACE, currencyCallout, type Resource } from './labels';
import { WaterItem } from './WaterItem';
import { SHOWN_CURRENCIES, SHOWS } from '../../mode';

type ResourceBarProps = {
  s: GameState; now: number; splashing: boolean; pulse: Pulse | null;
  onExplain(target: Element, info: CalloutInfo): void;
  /** For the callouts' shortcuts to a place (`Well ›`, `Seeds ›`, `Hive ›`, `Almanac ›`, #51, D141). */
  actions: Pick<Actions, 'goTo'>;
};

/** The pulse id for this item, if it's the one pulsing. */
const pulseFor = (pulse: Pulse | null, r: Resource) => (pulse?.resource === r ? pulse.id : null);


/** The currencies at the top: water, coins, honey and notes (honey and notes from the start, KC 2026-12-08), less any this build hides (D185, D211). */
export function ResourceBar({ s, now, splashing, pulse, onExplain, actions }: ResourceBarProps) {
  const goWell = () => actions.goTo({ to: 'place', place: 'well' });
  // Each shortcut always shows, a locked place too: its lock line says how to open it (D141).
  const goPlace = (c: Currency) => () => actions.goTo({ to: 'place', place: CURRENCY_PLACE[c] });
  const explain = (c: Currency) => (target: Element) => onExplain(target, currencyCallout(c, wholeAmount(s[c]), goPlace(c)));
  return (
    <div className="resources">
      {SHOWS.water && <WaterItem s={s} now={now} splashing={splashing} pulse={pulseFor(pulse, 'water')} onTap={onExplain} onGoWell={goWell} />}
      {SHOWN_CURRENCIES.map((c) => (
        <CurrencyItem key={c} currency={c} amount={wholeAmount(s[c])} pulse={pulseFor(pulse, c)}
          onTap={explain(c)} />
      ))}
    </div>
  );
}
