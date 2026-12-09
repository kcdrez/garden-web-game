import { useState } from 'react';
import { suggestName } from '../../game/friends';
import type { GameState } from '../../game/state';
import { NameField } from '../common/NameField';
import { DetailsBox } from '../details/DetailsBox';

type NameFriendStepProps = { s: GameState; onStay(name: string): void; onCancel(): void };

/**
 * Let it stay's one step (KC, neutral language Q3): name your new friend. A suggested name is
 * prefilled and selected, so Enter or 💛 Stay keeps it; typing replaces it.
 */
export function NameFriendStep({ s, onStay, onCancel }: NameFriendStepProps) {
  const [suggested] = useState(() => suggestName(s, Math.random));
  return (
    <DetailsBox title="💛 What's their name?" tone="friend" role="name-friend">
      <NameField initial={suggested} label="Friend's name" confirm="💛 Stay" onSave={onStay} onCancel={onCancel} role="friend-name" />
    </DetailsBox>
  );
}
