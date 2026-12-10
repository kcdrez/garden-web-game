import type { PlantId, PlantKind } from '../../game/content';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { KIND_NAMES } from '../common/kinds';
import { LinkedLine } from '../common/LinkedLine';
import { howMoreText, nextLine, signTitle, type SignLine } from './signLabels';

type KindSignCardProps = { s: GameState; kind: PlantKind; next: PlantId | null; actions: Pick<Actions, 'goTo'> };

/** A line of the card, its pieces side by side (the Next line has two links). */
const SignText = ({ line, cls, actions }: { line: SignLine; cls: string; actions: Pick<Actions, 'goTo'> }) => (
  <p className={cls}>{line.map((piece, i) => <LinkedLine key={i} text={piece} actions={actions} iconsHidden />)}</p>
);

/**
 * The sign's card in the seed card's slot (D164, §8): the tab's icon and `More flowers`, then the `Next:` line when D163's
 * rule names one (Flowers only), then how more of the kind come, muted. Plain text with real links.
 */
export function KindSignCard({ s, kind, next, actions }: KindSignCardProps) {
  return (
    <div className="sign-card" data-role="sign-card">
      <span className="sign-card-title"><span aria-hidden="true">{KIND_NAMES[kind].emoji}</span>{signTitle(kind)}</span>
      {next && <SignText line={nextLine(s, next)} cls="sign-card-next" actions={actions} />}
      <SignText line={[howMoreText(kind)]} cls="sign-card-how" actions={actions} />
    </div>
  );
}
