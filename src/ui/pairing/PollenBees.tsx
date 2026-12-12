import type { ViewProps } from '../viewProps';
import { PollenBee } from './PollenBee';

/** One bee flying per seed in the nursery while it's being pollinated (D183, B4-1); it leaves when the seed is ready. */
export const PollenBees = (props: ViewProps) => (
  <>{props.s.nursery.map((n, spot) => <PollenBee key={spot} {...props} spot={spot} clearing={n.clearing} />)}</>
);
