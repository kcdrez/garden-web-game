import type { JarId } from '../../game/content';
import { hasGiver, jarAmount } from '../../game/dew';
import type { GameState } from '../../game/state';
import { jarsUnlocked } from '../../game/unlocks';
import type { Actions } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import { jarChipText, jarLineText } from '../mothers/jarLabels';
import { bookChipText } from '../mothers/tableLabels';

type MeadowChipsProps = {
  s: GameState; guestBook: boolean; actions: Pick<Actions, 'showGuestBook'>;
  onExplain(target: Element, info: CalloutInfo): void;
};

/** A jar shows once a friend who gives into it is here, or it holds something. */
const jarShows = (s: GameState, jar: JarId): boolean => jarsUnlocked(s) && (hasGiver(s, jar) || jarAmount(s, jar) > 0);

/** A jar in the top bar (D274): how much it holds; a tap says it in full. */
function JarChip({ s, jar, onExplain }: { s: GameState; jar: JarId; onExplain: MeadowChipsProps['onExplain'] }) {
  const amount = jarAmount(s, jar);
  return (
    <button className="meadow-chip" data-role={`${jar}-jar`} onClick={(e) => onExplain(e.currentTarget, { title: jarLineText(jar, amount) })}>
      {jarChipText(jar, amount)}
    </button>
  );
}

/**
 * The Meadow's dew jar, nectar jar and guest book as buttons beside the garden's name (D274). The guest book
 * (there once the nectar jar is) opens in the dock; tapping its chip again closes it.
 */
export function MeadowChips({ s, guestBook, actions, onExplain }: MeadowChipsProps) {
  return (
    <div className="meadow-chips">
      {jarShows(s, 'dew') && <JarChip s={s} jar="dew" onExplain={onExplain} />}
      {jarShows(s, 'nectar') && <JarChip s={s} jar="nectar" onExplain={onExplain} />}
      {jarShows(s, 'nectar') && (
        <button className="meadow-chip" data-role="guest-book" aria-pressed={guestBook} onClick={() => actions.showGuestBook(!guestBook)}>
          {bookChipText(s.guests ?? [])}
        </button>
      )}
    </div>
  );
}
