import { PLANTS, type PlantId } from '../../game/content';
import type { Actions } from '../actions/types';

/** ↩ Return one unplanted seed at full price (the soft-lock net, #16); shown only while you own one. */
export const ReturnSeedButton = ({ id, actions }: { id: PlantId; actions: Pick<Actions, 'returnSeed'> }) => (
  <button className="sub" data-action="return" data-plant={id} onClick={() => actions.returnSeed(id)}>
    ↩ Return<small>+{PLANTS[id].seedPrice} 🪙</small>
  </button>
);
