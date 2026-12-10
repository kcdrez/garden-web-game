import type { Friend } from '../../game/friends';
import { fillPetalBlock, petalFilled, wateringNew, wateringOpen } from '../../game/petals';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsBox } from '../details/DetailsBox';
import { careEffectText, waterButtonWords } from './labels';

type CareBoxProps = { s: GameState; now: number; actions: Actions; index: number; friend: Friend };

/**
 * "Care" in their details (P2, D50): shown once watering has opened (`New` until the first
 * watering). `💧 Water Pip` with a Water button (disabled with the reason) or `✓ Watered`, and what it does.
 */
export function CareBox({ s, now, actions, index, friend }: CareBoxProps) {
  if (!wateringOpen(s)) return null;
  const watered = petalFilled(friend, 'water', now);
  return (
    <DetailsBox title="Care" role="care" fresh={wateringNew(s)}>
      <div className="details-row">
        <span>💧 Water {friend.name}</span>
        {watered
          ? <span className="petal-filled" data-role="petal" data-petal="water">✓ Watered</span>
          : <WaterButton name={friend.name} blocked={fillPetalBlock(s, index, 'water', now)} onWater={() => actions.fillPetal(index, 'water')} index={index} />}
      </div>
      <span className="muted">{careEffectText(watered)}</span>
    </DetailsBox>
  );
}

/** `Water · 2 💧`, or disabled with why (`Need 2 💧`); read as a sentence with their name. */
function WaterButton({ name, blocked, onWater, index }: { name: string; blocked: string | null; onWater(): void; index: number }) {
  const words = waterButtonWords(name, blocked);
  return (
    <button data-action="fill-petal" data-petal="water" data-plot={index} disabled={!!blocked} aria-label={words.label} onClick={onWater}>
      {words.text}
    </button>
  );
}
