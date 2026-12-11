import type { Mother } from '../../game/mothers';
import { DetailsBox } from '../details/DetailsBox';
import { bundleCondition, bundleTitle } from './labels';

/** A waiting elder's bundle in their details (D243): `🎁 Old Linden's seed` and what earns it. [PLACEHOLDER: the look, D215] */
export const GiftBundle = ({ m }: { m: Mother }) => (
  <DetailsBox title={bundleTitle(m.name)} role="gift-bundle">
    <p className="muted">{bundleCondition(m.name)}</p>
  </DetailsBox>
);
