import { opensStraight } from '../../game/cradle';
import { DetailsPopover } from '../details/DetailsPopover';
import { SeedShell } from '../pairing/SeedArt';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { CellCard } from './CellCard';
import { cellLabel, cellName, cellPill } from './labels';
import { needsYou, type CellView } from './rowView';

/** The art in a place: the closed seed for a bee out or a pod, else the seedling as it grows. */
function CellFace({ cell }: { cell: CellView }) {
  if (cell.kind === 'flying' || cell.kind === 'pod') return <SeedShell />;
  const { plant, colour, pattern } = cell.seedling;
  const stage = cell.kind === 'bloom' ? 'grown' : cell.kind === 'growing' && cell.leaves ? 'leaves' : 'sprout';
  return <PlantFace plant={plant} colour={colour} pattern={pattern} stage={stage} />;
}

/**
 * One place in the row (D225): one button with its art, who's in it and one state pill, opening its card. An elder's gift
 * opens straight to its sprout: the tap plants it, and its card opens on the seed (D232).
 */
export function CradleCell(props: ViewProps & { cell: CellView }) {
  const { s, ui, actions, cell } = props;
  const open = isSelected(ui, 'seedling', cell.spot);
  const straight = opensStraight(s, cell.spot);
  const onOpenChange = (o: boolean) => (o && straight ? actions.plantSeed(cell.spot) : actions.showDetails('seedling', cell.spot, o));
  const button = (
    <button className={`cradle-cell ${cell.kind}${open ? ' selected' : ''}`} data-action="cell" data-spot={cell.spot} data-kind={cell.kind}
      data-needs={needsYou(cell) || undefined} aria-label={cellLabel(cell)}>
      <span className="plot-icon" aria-hidden="true"><CellFace cell={cell} /></span>
      <span className="cell-name" aria-hidden="true">{cellName(cell)}</span>
      <span className="cell-pill" aria-hidden="true">{cellPill(cell)}</span>
    </button>
  );
  return (
    <li>
      <DetailsPopover open={open} onOpenChange={onOpenChange} trigger={button}>
        <CellCard {...props} />
      </DetailsPopover>
    </li>
  );
}
