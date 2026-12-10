import type { Friend } from '../../game/friends';
import { fillPetalBlock, petalFilled, wateringNew, wateringOpen } from '../../game/petals';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { DetailsBox } from '../details/DetailsBox';
import { careEffectText, waterBlocked, waterButtonWords } from './labels';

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
          : <WaterButton name={friend.name} blocked={fillPetalBlock(s, index, 'water', now)} actions={actions} index={index} />}
      </div>
      <span className="muted">{careEffectText(watered)}</span>
    </DetailsBox>
  );
}

type WaterButtonProps = { name: string; blocked: string | null; actions: Actions; index: number };

/** `Water · 6 💧`, or blocked with why (`Need 6 💧`); read as a sentence with their name. */
function WaterButton({ name, blocked, actions, index }: WaterButtonProps) {
  const words = waterButtonWords(name, blocked);
  return (
    <BlockedButton data-action="fill-petal" data-petal="water" data-plot={index} blocked={waterBlocked(blocked)} onBlocked={actions.blockedTap}
      aria-label={words.label} onClick={() => actions.fillPetal(index, 'water')}>
      {words.text}
    </BlockedButton>
  );
}
