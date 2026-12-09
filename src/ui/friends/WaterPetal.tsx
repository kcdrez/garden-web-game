import { PETALS } from '../../game/content';
import type { Friend } from '../../game/friends';
import { fillPetalBlock, petalFilled } from '../../game/petals';
import { CURRENCY_EMOJI } from '../format';
import type { ViewProps } from '../viewProps';

/** The 💧 petal: filled (until her gift ripens) or a fill button; disabled with the reason. */
export function WaterPetal({ s, now, actions, index, friend }: Omit<ViewProps, 'ui'> & { index: number; friend: Friend }) {
  const petal = PETALS.water;
  if (petalFilled(friend, 'water', now)) {
    return <span className="petal filled" data-role="petal" data-petal="water">{petal.emoji} {petal.name} petal filled</span>;
  }
  const blocked = fillPetalBlock(s, index, 'water', now);
  return (
    <button className="petal" data-action="fill-petal" data-petal="water" data-plot={index} disabled={!!blocked}
      data-tip={`Fill her ${petal.name} petal: her next gift leans to ${CURRENCY_EMOJI[petal.tilts]} and grows a little`}
      onClick={() => actions.fillPetal(index, 'water')}>
      {blocked ?? `${petal.emoji} Fill ${petal.name} petal · ${petal.waterCost} 💧`}
    </button>
  );
}
