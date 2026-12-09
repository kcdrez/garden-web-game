import { PLANTS, type PlantId } from '../../game/content';
import { seedUnlocked } from '../../game/seeds';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { ResearchLink } from '../common/ResearchLink';
import { seedUnlockLevel, shopStatsText } from './labels';

/** One seed in the shop: locked (what unlocks it), or buy / return with its numbers. */
export function ShopRow({ s, id, wellCapacity, actions }: { s: GameState; id: PlantId; wellCapacity: number; actions: Actions }) {
  const def = PLANTS[id];
  const owned = s.seeds[id];
  if (!seedUnlocked(s, id) && owned === 0) {
    return (
      <div className="shop-row locked">
        <span className="shop-name">{def.emoji} {def.name}</span>
        <span className="shop-buttons" />
        <span className="shop-stats muted"><LockHint id={id} actions={actions} /></span>
      </div>
    );
  }
  const tooBig = def.waterCost > wellCapacity;
  return (
    <div className={`shop-row${tooBig ? ' locked' : ''}`}>
      <span className="shop-name">{def.emoji} {def.name}{owned > 0 && <> <span className="badge">{owned}</span></>}</span>
      <span className="shop-buttons">
        {owned > 0 && (
          <button data-action="return" data-plant={id} title="Return a seed for a full refund" onClick={() => actions.returnSeed(id)}>
            ↩ +{def.seedPrice}
          </button>
        )}
        <button data-action="buy" data-plant={id} disabled={tooBig || s.coins < def.seedPrice} onClick={() => actions.buy(id)}>
          {def.seedPrice} 🪙
        </button>
      </span>
      <span className="shop-stats muted">{shopStatsText(s, id, tooBig)}</span>
    </div>
  );
}

/** What unlocks a locked seed: its level as a link to the Almanac (R2 #16), or a later chapter. */
function LockHint({ id, actions }: { id: PlantId; actions: Actions }) {
  const level = seedUnlockLevel(id);
  return level ? <>🔒 <ResearchLink id={level} actions={actions} /></> : <>🔒 A later Almanac chapter</>;
}
