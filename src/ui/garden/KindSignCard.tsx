import type { PlantKind } from '../../game/content';
import { nextSeedIn } from '../../game/seedReveal';
import { nextRelative } from '../../game/seedSigns';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { KIND_NAMES } from '../common/kinds';
import { LinkedLine } from '../common/LinkedLine';
import { coinNextLine, howMoreText, nextLine, signTitle, type SignLine } from './signLabels';

type KindSignCardProps = { s: GameState; kind: PlantKind; actions: Pick<Actions, 'goTo'> };

/** A line of the card, its pieces side by side (the Next line has two links). */
const SignText = ({ line, cls, actions }: { line: SignLine; cls: string; actions: Pick<Actions, 'goTo'> }) => (
  <p className={cls}>{line.map((piece, i) => <LinkedLine key={i} text={piece} actions={actions} iconsHidden />)}</p>
);

/**
 * The sign's card in the seed card's slot (D164, §8): the tab's icon and `More flowers`, then a `Next:` line for the next
 * coin seed when it's this kind (D173, phase-4 spec §5) and one for the kind birds bring next (D163), then how more of the
 * kind come, muted. Plain text with real links.
 */
export function KindSignCard({ s, kind, actions }: KindSignCardProps) {
  const coin = nextSeedIn(s, kind);
  const birds = nextRelative(s, kind);
  return (
    <div className="sign-card" data-role="sign-card">
      <span className="sign-card-title"><span aria-hidden="true">{KIND_NAMES[kind].emoji}</span>{signTitle(kind)}</span>
      {coin && <SignText line={coinNextLine(s, coin)} cls="sign-card-next" actions={actions} />}
      {birds && <SignText line={nextLine(s, birds)} cls="sign-card-next" actions={actions} />}
      <SignText line={[howMoreText(s, kind)]} cls="sign-card-how" actions={actions} />
    </div>
  );
}
