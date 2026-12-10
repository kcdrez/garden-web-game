import { CORNERS } from '../../game/corners';
import { potBuildDoneAt } from '../../game/potBuilds';
import type { ViewProps } from '../viewProps';
import { cornerView } from './cornerView';
import { MakePotCorner } from './MakePotCorner';
import { PotTile } from './PotTile';
import { PotMaking } from './PotMaking';
import { PotSpot } from './PotSpot';

/** One plot corner, drawn as `cornerView` says (D52). */
function Corner(props: ViewProps & { corner: number }) {
  const { s, now, ui, actions, corner } = props;
  const view = cornerView(s, corner, ui.kind);
  switch (view) {
    case 'pot':
      return <PotTile {...props} />;
    case 'making':
      return <PotMaking corner={corner} remainingMs={potBuildDoneAt(s)! - now} />;
    case 'setDown':
    case 'noPlot':
      return <PotSpot corner={corner} hasOpenPlot={view === 'setDown'} onPlace={actions.placePot} />;
    case 'make':
      return <MakePotCorner {...props} />;
    case null:
      return null;
  }
}

/** Herb pots on plot corners (KC, 2026-12-08), pots being made, and ＋ corners where a pot can go. */
export function PotLayer(props: ViewProps) {
  return Array.from({ length: CORNERS }, (_, c) => <Corner key={c} {...props} corner={c} />);
}
