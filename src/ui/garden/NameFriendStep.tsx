import { useState } from 'react';
import { suggestName } from '../../game/friends';
import type { GameState } from '../../game/state';
import { NameField } from '../common/NameField';
import { DetailsBox } from '../details/DetailsBox';
import { KeepMark } from './KeepMark';

type NameFriendStepProps = { s: GameState; onStay(name: string): void; onCancel(): void };

/**
 * Keeping a plant's one step (KC, neutral language Q3; W1): name them. A suggested name is
 * prefilled and selected, so Enter or Keep keeps it; typing replaces it. The drawn keep heart leads the title and the
 * button (D151 item 1a; on the button it sits on its disc).
 */
export function NameFriendStep({ s, onStay, onCancel }: NameFriendStepProps) {
  const [suggested] = useState(() => suggestName(s, Math.random));
  return (
    <DetailsBox title={<><KeepMark size="inline" />What's their name?</>} tone="friend" role="name-friend">
      <NameField initial={suggested} label="Their name" confirm={<><KeepMark size="disc" />Keep</>} onSave={onStay} onCancel={onCancel}
        role="friend-name" />
    </DetailsBox>
  );
}
