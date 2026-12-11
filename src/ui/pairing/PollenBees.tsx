import type { GameState } from '../../game/state';
import { PollenBee } from './PollenBee';

/** One bee flying per seed in the nursery while it's being pollinated (D183, B4-1); it leaves when the seed is ready. */
export const PollenBees = ({ s }: { s: GameState }) => (
  <>{s.nursery.map((n, spot) => <PollenBee key={spot} spot={spot} clearing={n.clearing} />)}</>
);
