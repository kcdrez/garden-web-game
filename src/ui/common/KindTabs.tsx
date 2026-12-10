import type { SeedTab } from '../../game/seedTabs';
import type { Actions } from '../actions/types';
import { KIND_NAMES } from './kinds';

/** `fresh`: kinds that appeared while the tray was on screen (they fade in once). */
type KindTabsProps = { kinds: SeedTab[]; fresh: SeedTab[]; shown: SeedTab; actions: Pick<Actions, 'setKind'> };

/** A kind tab's classes: selected, and `fresh` (it just appeared: it fades in once). */
const kindClass = (selected: boolean, fresh: boolean): string => `kind${selected ? ' selected' : ''}${fresh ? ' fresh' : ''}`;

/** From this many kinds the phone's row scrolls sideways instead of wrapping (D144 item 4, audit W5). */
const MANY_KINDS = 4;

/** The seed tabs that have seeds to show (above the seed tray: the kinds, then Hybrids, D165). A kind that appears while you watch fades in. */
export function KindTabs({ kinds, fresh, shown, actions }: KindTabsProps) {
  const many = kinds.length >= MANY_KINDS;
  return (
    <span className={`kinds${many ? ' many' : ''}`}>
      {kinds.map((k) => (
        <button key={k} className={kindClass(shown === k, fresh.includes(k))} data-action="kind" data-kind={k} onClick={() => actions.setKind(k)}>
          <span className="ic">{KIND_NAMES[k].emoji}</span> {KIND_NAMES[k].name}
        </button>
      ))}
    </span>
  );
}
