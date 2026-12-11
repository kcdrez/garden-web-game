import type { PatternCopies } from '../../game/patterns';
import { LOOKS_WORDS } from '../../mode';
import { carriesText } from './lookLabels';

/** Under the look line when a plant's copies differ (D222): `Shows plain · Carries plum spots`. Looks builds only. */
export function CarriesLine({ copies }: { copies?: PatternCopies }) {
  const text = LOOKS_WORDS && copies ? carriesText(copies) : null;
  if (!text) return null;
  return <span className="look-line" data-role="carries">{text}</span>;
}
