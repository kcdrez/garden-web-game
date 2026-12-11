import { spotAt } from '../../game/nursery';
import { SproutDetails } from '../firstFriend/SproutDetails';
import { clearingView } from '../pairing/clearingView';
import { SeedlingCard } from '../pairing/SeedlingCard';
import type { ViewProps } from '../viewProps';
import { PodCard } from './PodCard';
import { RaiseCard } from './RaiseCard';
import type { CellView } from './rowView';
import { SeedCard } from './SeedCard';

/** A place's card, for what's in it: the bee out (call it back), the pod, the seed, the sprout to name, the friend. */
export function CellCard({ s, now, actions, cell }: ViewProps & { cell: CellView }) {
  switch (cell.kind) {
    case 'flying':
      return <SeedlingCard s={s} view={clearingView(s, cell.spot, spotAt(s, cell.spot).clearing!, now, true)} actions={actions} />;
    case 'pod':
      return <PodCard s={s} cell={cell} actions={actions} />;
    case 'seed':
      return <SeedCard cell={cell} sproutInMs={cell.sproutInMs} />;
    case 'name':
      return <SproutDetails s={s} seedling={cell.seedling} onName={(name) => actions.nameSprout(cell.spot, name)}
        onCancel={() => actions.showDetails('seedling', cell.spot, false)} />;
    default:
      return <RaiseCard s={s} spot={cell.spot} now={now} actions={actions} />;
  }
}
