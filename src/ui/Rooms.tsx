import { HiveNews } from './panels/HiveNews';
import { Panels } from './panels/Panels';
import { roomParts } from './panels/tabs';
import { Scene } from './Scene';
import type { ViewProps } from './viewProps';

/**
 * The page under the top bar. Desktop: the scene and the places side by side (D47). Below 1200px one room at
 * a time (D120): the Garden tab's scene, or a place's panel. The Hive's news is heard from any room.
 */
export function Rooms({ desktop, ...props }: ViewProps & { desktop: boolean }) {
  const shown = roomParts(desktop, props.ui.place);
  return (
    <main>
      {shown.scene && <Scene {...props} />}
      {shown.panel && <Panels {...props} />}
      <HiveNews s={props.s} now={props.now} />
    </main>
  );
}
