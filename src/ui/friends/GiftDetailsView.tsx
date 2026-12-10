import { Fragment } from 'react';
import type { GiftDetails } from '../../game/gifts';
import { IconText } from '../common/IconText';
import { giftSizeText, oddsPairs } from './labels';

/** More info's odds line (D102): `Gift odds: 34% 🪙 · 33% 🍯 · 33% 📖`, each pair kept on one line. */
function GiftOddsLine({ percent }: { percent: GiftDetails['percent'] }) {
  return (
    <span>
      Gift odds:{' '}
      {oddsPairs(percent).map((pair, i) => (
        <Fragment key={pair}>
          {i > 0 && ' · '}
          <span className="nowrap"><IconText text={pair} /></span>
        </Fragment>
      ))}
    </span>
  );
}

/** "More info": the gift's odds (D102) and its size in each currency (D93). */
export function GiftDetailsView({ d }: { d: GiftDetails }) {
  return (
    <>
      <GiftOddsLine percent={d.percent} />
      <span><IconText text={giftSizeText(d.sizes)} /></span>
    </>
  );
}
