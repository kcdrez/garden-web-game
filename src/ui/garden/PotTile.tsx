import type { CSSProperties, MouseEvent } from 'react';
import { openPlotsAround } from '../../game/pots';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected, pickedHerb } from '../uiState';
import type { ViewProps } from '../viewProps';
import { PotDetails } from './PotDetails';
import { potPos } from './potPos';
import { potView, type PotView } from './potView';

/** What's drawn in the pot: the herb, a 🌱, or the picked herb's ghost in an empty one. */
const PotGlyph = ({ view }: { view: PotView }) =>
  view.glyph && <span className={view.ghost ? 'ghost' : undefined} aria-hidden="true">{view.glyph}</span>;

/** Where the pot sits, and how far a growing one has grown (`--p`, its green ring, D151 item 6b). */
const potStyle = (corner: number, view: PotView): CSSProperties => ({ ...potPos(corner), ...(view.progress === undefined ? {} : { '--p': view.progress }) });

/**
 * A pot on a corner (D48, #101): its details open beside it, as a plot's do. The tap is the pot's own
 * (`tapPot`), not the popover's toggle: an empty pot with an herb picked plants it instead of opening.
 */
export function PotTile(props: ViewProps & { corner: number }) {
  const { s, now, ui, actions, corner } = props;
  const open = isSelected(ui, 'pot', corner);
  const view = potView(s.pots[corner]!, pickedHerb(s, ui), openPlotsAround(s, corner), now);
  const tap = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // keeps the popover's own toggle out of it
    actions.tapPot(corner, e.currentTarget);
  };
  const button = (
    <button className={`pot ${view.state}${open ? ' selected' : ''}`} style={potStyle(corner, view)} data-action="pot"
      data-corner={corner} aria-label={view.label} onClick={tap}>
      <PotGlyph view={view} />
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('pot', corner, o)} trigger={button}>
      <PotDetails {...props} />
    </DetailsPopover>
  );
}
