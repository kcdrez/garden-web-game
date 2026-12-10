import { CORNERS } from '../../game/corners';
import type { ViewProps } from '../viewProps';
import { cornerView } from './cornerView';
import { MakePotCorner } from './MakePotCorner';
import { PotTile } from './PotTile';
import { PotMaking } from './PotMaking';
import { PotSpot } from './PotSpot';

/** One plot corner, drawn as `cornerView` says (D52, D147 item 6). */
function Corner(props: ViewProps & { corner: number }) {
  const { s, ui, actions, corner } = props;
  const view = cornerView(s, corner, !!ui.placing);
  const previewing = ui.placing?.preview === corner;
  switch (view) {
    case 'pot':
      return <PotTile {...props} />;
    case 'making':
      return <PotMaking corner={corner} />;
    case 'setDown':
      return <PotSpot corner={corner} previewing={previewing} onTap={actions.tapCorner} />;
    case 'make':
      return <MakePotCorner {...props} previewing={previewing} />;
    case null:
      return null;
  }
}

/** Herb pots on plot corners (KC, 2026-12-08), pots being made, and, while placing a pot, ＋ corners where one can go. */
export function PotLayer(props: ViewProps) {
  return Array.from({ length: CORNERS }, (_, c) => <Corner key={c} {...props} corner={c} />);
}
