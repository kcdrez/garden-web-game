import type { Actions } from '../actions/types';
import { linkWords, type LinkTarget } from './links';
import { LinkWords } from './LinkWords';

/** A link in plain text (#51, D40): the requirement link's look, with a 44px hit area; one tap goes there. */
export function GoLink({ target, actions }: { target: LinkTarget; actions: Pick<Actions, 'goTo'> }) {
  const { text, label, mark } = linkWords(target);
  return (
    <button className="req-link go-link" data-action="go-link" aria-label={label} onClick={() => actions.goTo(target)}>
      <LinkWords text={text} mark={mark} />
    </button>
  );
}
