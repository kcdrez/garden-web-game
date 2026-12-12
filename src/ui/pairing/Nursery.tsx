import { useState } from 'react';
import { beeCount, homeBees, pairingsToNextBee } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import type { ViewProps } from '../viewProps';
import { Clearing } from './Clearing';
import { FreeBee } from './FreeBee';
import { NextBee } from './NextBee';
import { NurserySign } from './NurserySign';

/** The nursery places holding a seed or a seedling, in order. */
const seedPlaces = (s: GameState): number[] => s.nursery.flatMap((n, i) => (n.clearing ? [i] : []));

/**
 * The Meadow's nursery (D183, Looks slice spec §5; B4-1): the `🌱 Nursery` sign, then in one grid every seed (a bee at
 * work on it, or ready), each bee at home, and the next bee not come yet. The normal game has one bee and no next one,
 * so it draws as the one clearing it always was. A bee that comes while this is on screen pops in (`arriving`).
 * [PLACEHOLDER: bees drawn as the spots were, until the art (D215)]
 */
export function Nursery(props: ViewProps) {
  const bees = beeCount(props.s, NURSERY, props.now);
  const [beesAtFirst] = useState(bees);
  const toNext = pairingsToNextBee(props.s, NURSERY, props.now);
  if (!NURSERY.bees) return <Clearing {...props} spot={0} />;
  return (
    <div className="nursery" data-role="nursery" data-bees={bees}>
      <span aria-hidden="true"><NurserySign /></span>
      <div className="nursery-spots">
        {seedPlaces(props.s).map((spot) => <Clearing key={`seed-${spot}`} {...props} spot={spot} />)}
        {homeBees(props.s, props.now, NURSERY).map((bee) => <FreeBee key={`bee-${bee}`} bee={bee} arriving={bee >= beesAtFirst} />)}
        {toNext !== null && <NextBee pairings={toNext} />}
      </div>
    </div>
  );
}
