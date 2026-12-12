import { beeFolk } from '../../game/beeKnack';
import { beeStatus, type BeeStatus } from '../../game/beeStatus';
import { NURSERY } from '../../mode';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { beeLabel } from './beeWords';
import { BeePopover } from './BeePopover';

/**
 * The bees at the hive, the cradle row's start (bee batch 2): each home or dozing bee is its own button with a name tag;
 * dozing ones are dim with a 💤. A bee that's flying is drawn flying over the field instead (PollenBee). [PLACEHOLDER: bee art]
 */
export function HomeBees({ bees, ...props }: ViewProps & { bees: number[] }) {
  return (
    <div className="hive-bees" role="group" aria-label="Bees">
      {bees.map((bee) => <HomeBee key={bee} {...props} bee={bee} />)}
    </div>
  );
}

/** The bee's mark at the hive: asleep, off foraging, or itself. */
const beeFace = (status: BeeStatus): string => ({ resting: '💤', foraging: '🌼', home: '🐝', flying: '🐝' })[status.kind];

function HomeBee({ bee, ...props }: ViewProps & { bee: number }) {
  const status = beeStatus(props.s, bee, props.now);
  const folk = beeFolk(bee, NURSERY);
  if (!folk || status.kind === 'flying') return null;
  const button = (
    <button className={`hive-bee ${status.kind === 'foraging' ? 'resting' : status.kind}${isSelected(props.ui, 'bee', bee) ? ' selected' : ''}`} data-action="bee" data-bee={bee} data-status={status.kind}
      aria-label={beeLabel(folk.name, status)}>
      <span aria-hidden="true">{beeFace(status)}</span>
      <span className="hive-bee-name" aria-hidden="true">{folk.name}</span>
    </button>
  );
  return <BeePopover {...props} bee={bee} trigger={button} />;
}
