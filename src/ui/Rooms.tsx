import { HiveNews } from './panels/HiveNews';
import { Panels } from './panels/Panels';
import { roomParts } from './panels/tabs';
import { Scene } from './Scene';
import { MeadowRoom } from './MeadowRoom';
import { ONE_PLACE } from '../mode';
import type { ViewProps } from './viewProps';

/**
 * The page under the top bar. Desktop: the scene and the places side by side (D47). Below 1200px one room at
 * a time (D120): the Garden tab's scene, or a place's panel. The Hive's news is heard from any room. One place (D225):
 * the Meadow alone.
 */
export function Rooms({ desktop, toastUp, ...props }: ViewProps & { desktop: boolean; toastUp?: boolean }) {
  if (ONE_PLACE) return <MeadowRoom {...props} toastUp={toastUp} />;
  const shown = roomParts(desktop, props.ui.place);
  return (
    <main>
      {shown.scene && <Scene {...props} />}
      {shown.panel && <Panels {...props} />}
      <HiveNews s={props.s} now={props.now} />
    </main>
  );
}
