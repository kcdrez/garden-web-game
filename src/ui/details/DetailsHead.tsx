import * as Popover from '@radix-ui/react-popover';
import { useState, type ReactNode } from 'react';
import { IconText } from '../common/IconText';
import { EditableTitle } from './EditableTitle';

type Rename = { onRename(name: string): boolean; role: string };

type DetailsHeadProps = {
  face: ReactNode;
  title: string;
  /** The title drawn richer than its words (a seedling's `Pip × Moss`); `title` stays its name. */
  titleNode?: ReactNode;
  sub?: ReactNode;
  /** A small sign over the title (the seedling card's `🌱 Nursery`, D149). */
  eyebrow?: ReactNode;
  /** More lines under the subline (the Looks slice: the look in words, the lineage line). */
  lines?: ReactNode;
  /** A line across the whole head band, under face and name (a kept plant's personality, W1). */
  note?: string;
  tone?: 'friend' | '';
  /** A name you can change: the title gets a ✏️ (KC #27). `role` tags it for tests and tools. */
  rename?: Rename;
};

/**
 * The popover's header: their face, name (✏️ to rename, if it can be) and a subline, and ✕; `note` goes
 * across the band under them. Rose for kept plants. Renaming happens in place (#58, D98); the ✕ hides
 * meanwhile (keeping its space), so the field's ✓ is the only button there.
 */
export function DetailsHead({ face, title, titleNode, sub, eyebrow, lines, note, tone = '', rename }: DetailsHeadProps) {
  const [renaming, setRenaming] = useState(false);
  return (
    <div className={`details-head ${tone}${renaming ? ' renaming' : ''}`}>
      <span className="details-hero" aria-hidden="true">{face}</span>
      <div className="details-head-text">
        {eyebrow}
        {rename
          ? <EditableTitle name={title} editing={renaming} onEdit={() => setRenaming(true)} onRename={rename.onRename}
              onDone={() => setRenaming(false)} role={rename.role} />
          : <Popover.Title className="details-title" tabIndex={-1}>{titleNode ?? title}</Popover.Title>}
        {sub && <p className="details-sub">{sub}</p>}
        {lines}
      </div>
      <Popover.Close className="details-close" data-action="close-details" aria-label="Close" aria-hidden={renaming || undefined}>✕</Popover.Close>
      {note && <p className="details-head-note"><IconText text={note} /></p>}
    </div>
  );
}
