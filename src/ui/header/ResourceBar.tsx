import { CURRENCIES, type Currency } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import type { Pulse } from '../callout/usePulse';
import { CurrencyItem } from './CurrencyItem';
import { wholeAmount } from '../format';
import { placeList } from '../panels/places';
import { CURRENCY_PLACE, currencyCallout, type Resource } from './labels';
import { WaterItem } from './WaterItem';

type ResourceBarProps = {
  s: GameState; now: number; splashing: boolean; pulse: Pulse | null;
  onExplain(target: Element, info: CalloutInfo): void;
  /** For the callouts' shortcuts to a place (`Well ›`, `Hive ›`, `Almanac ›`, #51, D109). */
  actions: Pick<Actions, 'goTo'>;
};

/** The pulse id for this item, if it's the one pulsing. */
const pulseFor = (pulse: Pulse | null, r: Resource) => (pulse?.resource === r ? pulse.id : null);

/** A currency's shortcut to its place (D109), once that place is open on the rail. */
function shortcutFor(s: GameState, now: number, c: Currency, actions: Pick<Actions, 'goTo'>): (() => void) | undefined {
  const place = CURRENCY_PLACE[c];
  const open = place && placeList(s, now).find((p) => p.id === place)?.open;
  return open ? () => actions.goTo({ to: 'place', place }) : undefined;
}

/** The currencies at the top: water, coins, honey and notes (honey and notes from the start, KC 2026-12-08). */
export function ResourceBar({ s, now, splashing, pulse, onExplain, actions }: ResourceBarProps) {
  const goWell = () => actions.goTo({ to: 'place', place: 'well' });
  const explain = (c: Currency) => (target: Element) => onExplain(target, currencyCallout(c, wholeAmount(s[c]), shortcutFor(s, now, c, actions)));
  return (
    <div className="resources">
      <WaterItem s={s} now={now} splashing={splashing} pulse={pulseFor(pulse, 'water')} onTap={onExplain} onGoWell={goWell} />
      {CURRENCIES.map((c) => (
        <CurrencyItem key={c} currency={c} amount={wholeAmount(s[c])} pulse={pulseFor(pulse, c)}
          onTap={explain(c)} />
      ))}
    </div>
  );
}
