import { FREE_BEE, FREE_BEE_SAYS } from './labels';

type FreeBeeProps = { bee: number; arriving: boolean };

/**
 * A bee at home, free to pollinate (B4-1; drawn as the Looks slice's empty nursery spot until the art, D215): the sunny
 * oval, an empty soil dimple and a `🐝 Free` pill. Not a button: pairing starts from a friend. A bee that comes while on
 * screen pops in once (`arriving`); no `New` pill (#204).
 */
export const FreeBee = ({ bee, arriving }: FreeBeeProps) => (
  <div className={`meadow-clearing free-spot${arriving ? ' arriving' : ''}`} data-role="free-bee" data-bee={bee}>
    <span className="spot-dimple" aria-hidden="true" />
    <span className="free-word"><span className="sr-only">{FREE_BEE_SAYS}</span><span aria-hidden="true">{FREE_BEE}</span></span>
  </div>
);
