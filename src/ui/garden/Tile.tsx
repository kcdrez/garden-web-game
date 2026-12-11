import { beeTile } from '../../game/hive';
import { tileStatus } from '../../game/plots';
import { FriendTile } from '../friends/FriendTile';
import type { ViewProps } from '../viewProps';
import { EmptyPlot } from './EmptyPlot';
import { GrowingPlot } from './GrowingPlot';
import { LockedTile } from './LockedTile';
import { ReadyPlot } from './ReadyPlot';
import { SeedingPlot } from './SeedingPlot';
import { SeedLeavingTile } from './SeedLeavingTile';
import { useSeedLeaving } from './useSeedLeaving';
import { useBee } from './useBee';
import { WaitingPlot } from './WaitingPlot';
import { isUnnamedSprout } from '../../game/raising';
import { SproutPlot } from '../firstFriend/SproutPlot';
import { FIRST_FRIEND_SLICE } from '../../mode';

type TileProps = ViewProps & { index: number; t: string };

/**
 * One garden tile; `previewed`: a pot there (the selected one, or a ＋ being placed) would help it (D151 item 6). It keeps
 * track of the bee (D65), which outlasts a growing → ready swap.
 */
export function Tile(props: ViewProps & { index: number; previewed: boolean }) {
  const { s, now, index, previewed } = props;
  const t = previewed ? ' previewed' : '';
  const bee = useBee(beeTile(s, now) === index);
  return s.owned[index] ? <PlotTile {...props} t={t} bee={bee} /> : <LockedTile {...props} t={t} />;
}

/** An owned plot: a friend, a sprout waiting for its name (the first-friend slice), or empty (a seed head that just finished drifts off first), a fruit waiting for its drink, growing, going to seed or ready. */
function PlotTile({ bee, ...props }: TileProps & { bee: ReturnType<typeof useBee> }) {
  const { s, now, index } = props;
  const status = tileStatus(s, index, now);
  const leaving = useSeedLeaving(status, s.relatives);
  if (s.plots[index]?.friend) return <FriendTile {...props} />;
  if (FIRST_FRIEND_SLICE && isUnnamedSprout(s, index, now)) return <SproutPlot {...props} />;
  switch (status.kind) {
    case 'empty':
      return leaving ? <SeedLeavingTile index={index} leaving={leaving} /> : <EmptyPlot {...props} beeLeaving={bee.bee === 'leaving'} onBeeLeft={bee.left} />;
    case 'waiting':
      return <WaitingPlot {...props} />;
    case 'growing':
      return <GrowingPlot {...props} status={status} />;
    case 'seeding':
      return <SeedingPlot {...props} status={status} />;
    case 'ready':
      return <ReadyPlot {...props} plant={status.plant} bee={bee.bee} onBeeLeft={bee.left} />;
  }
}
