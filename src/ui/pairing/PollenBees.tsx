import { openSpotCount, spotAt } from '../../game/nursery';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { PollenBee } from './PollenBee';

/** One pollinating bee per open nursery spot (each flies only while its spot is pollinating, D183). */
export function PollenBees({ s }: { s: GameState }) {
  const spots = Array.from({ length: openSpotCount(s, NURSERY) }, (_, i) => i);
  return <>{spots.map((spot) => <PollenBee key={spot} spot={spot} clearing={spotAt(s, spot).clearing} />)}</>;
}
