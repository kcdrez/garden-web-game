import type { Actions } from '../actions/types';
import { GoLink } from './GoLink';
import { IconText } from './IconText';
import { linkShown, plainText, type LinkedText } from './links';

type LinkedLineProps = {
  text: LinkedText;
  actions: Pick<Actions, 'goTo'>;
  /** The words are said elsewhere for screen readers (the seed card's sentence): hide them, keep the link. */
  wordsHidden?: boolean;
  /** The words already say what the emoji do: hide the emoji only (IconText's `iconsHidden`). */
  iconsHidden?: boolean;
};

/** A sentence with its link, if it has one (D40): the words before, the link, the words after; emoji at the inline-icon size (#150). */
export function LinkedLine({ text, actions, wordsHidden, iconsHidden }: LinkedLineProps) {
  const hidden = wordsHidden || undefined;
  if (text.link && !linkShown(text.link)) return <span aria-hidden={hidden}><IconText text={plainText(text)} iconsHidden={iconsHidden} /></span>;
  return (
    <>
      <span aria-hidden={hidden}><IconText text={text.before} iconsHidden={iconsHidden} /></span>
      {text.link && <GoLink target={text.link} actions={actions} />}
      {text.after && <span aria-hidden={hidden}><IconText text={text.after} iconsHidden={iconsHidden} /></span>}
    </>
  );
}
