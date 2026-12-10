import { tileStatus } from '../../game/plots';
import { FriendTile } from '../friends/FriendTile';
import type { ViewProps } from '../viewProps';
import { EmptyPlot } from './EmptyPlot';
import { GrowingPlot } from './GrowingPlot';
import { LockedTile } from './LockedTile';
import { ReadyPlot } from './ReadyPlot';
import { WaitingPlot } from './WaitingPlot';

type TileProps = ViewProps & { index: number; t: string };

/** One garden tile; `touched`: the selected pot helps it. */
export function Tile(props: ViewProps & { index: number; touched: boolean }) {
  const { s, index, touched } = props;
  const t = touched ? ' touched' : '';
  return s.owned[index] ? <PlotTile {...props} t={t} /> : <LockedTile {...props} t={t} />;
}

/** An owned plot: a friend, or empty, a fruit waiting for its drink, growing or ready. */
function PlotTile(props: TileProps) {
  const { s, now, index } = props;
  if (s.plots[index]?.friend) return <FriendTile {...props} />;
  const status = tileStatus(s, index, now);
  switch (status.kind) {
    case 'empty':
      return <EmptyPlot {...props} />;
    case 'waiting':
      return <WaitingPlot {...props} />;
    case 'growing':
      return <GrowingPlot {...props} status={status} />;
    case 'ready':
      return <ReadyPlot {...props} plant={status.plant} />;
  }
}
