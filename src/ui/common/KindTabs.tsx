import type { PlantKind } from '../../game/content';
import type { Actions } from '../actions/types';
import { KIND_NAMES } from './kinds';

/** The seed kinds that have seeds to show (tabs above the seed tray). */
export function KindTabs({ kinds, shown, actions }: { kinds: PlantKind[]; shown: PlantKind; actions: Pick<Actions, 'setKind'> }) {
  return (
    <span className="kinds">
      {kinds.map((k) => (
        <button key={k} className={`kind${shown === k ? ' selected' : ''}`} data-action="kind" data-kind={k} onClick={() => actions.setKind(k)}>
          <span className="ic">{KIND_NAMES[k].emoji}</span> {KIND_NAMES[k].name}
        </button>
      ))}
    </span>
  );
}
