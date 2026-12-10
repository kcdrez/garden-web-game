import { IconText } from '../common/IconText';
import { KeepMark } from '../garden/KeepMark';
import { ALSO_OPENS } from '../friends/keepLock';

/**
 * Soil 1 and Water 1 while neither is learned (j1): `Also: ♥ Keep a plant · 📖 Notes`, the drawn keep heart, never 💛.
 * Each item stays on one line (J1).
 */
export const AlsoKeep = () => (
  <span className="study-also" data-role="also-keep">
    <span className="sr-only">{ALSO_OPENS.spoken}</span>
    <span aria-hidden="true">
      {ALSO_OPENS.before}
      <span className="nowrap"><KeepMark size="disc" /><IconText text={ALSO_OPENS.keep} /></span>
      {' · '}
      <span className="nowrap"><IconText text={ALSO_OPENS.notes} /></span>
    </span>
  </span>
);
