import { IconText } from '../common/IconText';
import { KeepMark } from '../garden/KeepMark';
import { ALSO_OPENS } from '../friends/keepLock';

/** Soil 1 and Water 1 while neither is learned (j1): `Also: ♥ Keep a plant · 📖 Notes`, the drawn keep heart, never 💛. */
export const AlsoKeep = () => (
  <span className="study-also" data-role="also-keep">
    <span className="sr-only">{ALSO_OPENS.spoken}</span>
    <span aria-hidden="true">{ALSO_OPENS.before}<KeepMark size="disc" /><IconText text={ALSO_OPENS.shown} /></span>
  </span>
);
