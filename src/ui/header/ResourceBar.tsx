import { CURRENCIES } from '../../game/content';
import { almanacOpen } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import type { Pulse } from '../callout/usePulse';
import { CurrencyItem } from './CurrencyItem';
import { currencyCallout, type Resource } from './labels';
import { WaterItem } from './WaterItem';

type ResourceBarProps = {
  s: GameState; now: number; splashing: boolean; pulse: Pulse | null;
  onExplain(target: Element, info: CalloutInfo): void;
  /** For the callouts' shortcuts to a place (`Well ›`, `Almanac ›`, #51). */
  actions: Pick<Actions, 'goTo'>;
};

/** The pulse id for this item, if it's the one pulsing. */
const pulseFor = (pulse: Pulse | null, r: Resource) => (pulse?.resource === r ? pulse.id : null);

/** The currencies at the top: water, coins, honey and notes (honey and notes from the start, KC 2026-12-08). */
export function ResourceBar({ s, now, splashing, pulse, onExplain, actions }: ResourceBarProps) {
  const goAlmanac = almanacOpen(s) ? () => actions.goTo({ to: 'place', place: 'research' }) : undefined;
  const goWell = () => actions.goTo({ to: 'place', place: 'well' });
  return (
    <div className="resources">
      <WaterItem s={s} now={now} splashing={splashing} pulse={pulseFor(pulse, 'water')} onTap={onExplain} onGoWell={goWell} />
      {CURRENCIES.map((c) => (
        <CurrencyItem key={c} currency={c} amount={s[c]} pulse={pulseFor(pulse, c)}
          onTap={(target) => onExplain(target, currencyCallout(c, s[c], goAlmanac))} />
      ))}
    </div>
  );
}
