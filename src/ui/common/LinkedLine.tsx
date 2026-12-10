import type { Actions } from '../actions/types';
import { GoLink } from './GoLink';
import { IconText } from './IconText';
import type { LinkedText } from './links';

type LinkedLineProps = {
  text: LinkedText;
  actions: Pick<Actions, 'goTo'>;
  /** The words are said elsewhere for screen readers (the seed card's sentence): hide them, keep the link. */
  wordsHidden?: boolean;
};

/** A sentence with its link, if it has one (D40): the words before, the link, the words after; emoji at the inline-icon size (#150). */
export function LinkedLine({ text, actions, wordsHidden }: LinkedLineProps) {
  const hidden = wordsHidden || undefined;
  return (
    <>
      <span aria-hidden={hidden}><IconText text={text.before} /></span>
      {text.link && <GoLink target={text.link} actions={actions} />}
      {text.after && <span aria-hidden={hidden}><IconText text={text.after} /></span>}
    </>
  );
}
