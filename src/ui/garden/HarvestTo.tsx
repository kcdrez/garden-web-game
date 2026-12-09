import type { HarvestUse } from '../../game/harvest';
import { harvestUses, newChoices } from '../../game/harvestChoices';
import { almanacOpen } from '../../game/research';
import { NewMark } from '../common/NewMark';
import type { ViewProps } from '../viewProps';

const LABEL: Record<HarvestUse, string> = { sell: '🪙 Sell', bees: '🍯 Bees', notes: '📖 Notes' };

/**
 * "Harvest to" (D24): pick where one tap sends a ready plot this visit; tap again to unpick.
 * Nothing is picked on arrival. It arrives with the Almanac (KC, rails Q3); options show as they unlock.
 */
export function HarvestTo({ s, ui, actions }: Pick<ViewProps, 's' | 'ui' | 'actions'>) {
  if (!almanacOpen(s)) return null;
  const uses = harvestUses(s);
  const fresh = newChoices(s, uses);
  return (
    <div className="harvest-to" role="group" aria-label="Harvest to">
      <span className="dock-label">Harvest to</span>
      {uses.map((use) => (
        <button key={use} className={ui.harvestTo === use ? 'selected' : ''} data-action="harvest-to" data-use={use}
          aria-pressed={ui.harvestTo === use} onClick={() => actions.pickHarvestTo(use)}>
          {fresh.includes(use) && <NewMark />}
          {LABEL[use]}
        </button>
      ))}
    </div>
  );
}
