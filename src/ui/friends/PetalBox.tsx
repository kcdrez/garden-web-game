import { PETALS } from '../../game/content';
import type { Friend } from '../../game/friends';
import { fillPetalBlock, petalFilled } from '../../game/petals';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsBox } from '../details/DetailsBox';
import { petalEffectText } from './labels';

type PetalBoxProps = { s: GameState; now: number; actions: Actions; index: number; friend: Friend };

/** "Petals" in her details: the 💧 petal, filled (until her gift ripens) or a Fill button (disabled with the reason). */
export function PetalBox({ s, now, actions, index, friend }: PetalBoxProps) {
  const petal = PETALS.water;
  const filled = petalFilled(friend, 'water', now);
  const blocked = filled ? null : fillPetalBlock(s, index, 'water', now);
  return (
    <DetailsBox title="Petals" role="petals">
      <div className="details-row">
        <span>{petal.emoji} {petal.name} petal</span>
        {filled ? (
          <span className="petal-filled" data-role="petal" data-petal="water">✓ Filled</span>
        ) : (
          <button data-action="fill-petal" data-petal="water" data-plot={index} disabled={!!blocked}
            onClick={() => actions.fillPetal(index, 'water')}>
            {blocked ?? `Fill · ${petal.waterCost} 💧`}
          </button>
        )}
      </div>
      <span className="muted">{petalEffectText(filled)}</span>
    </DetailsBox>
  );
}
