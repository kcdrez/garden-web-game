import { useState } from 'react';
import { openSpotCount, pairingsToNextSpot } from '../../game/nursery';
import { NURSERY } from '../../mode';
import type { ViewProps } from '../viewProps';
import { Clearing } from './Clearing';
import { NextSpot } from './NextSpot';
import { NurserySign } from './NurserySign';

/** The spots' indexes, 0 to `count` − 1. */
const spotIndexes = (count: number): number[] => Array.from({ length: count }, (_, i) => i);

/**
 * The Meadow's nursery (D183, Looks slice spec §5): the `🌱 Nursery` sign, every open spot in a grid, and the next one
 * not open yet. The normal game has one spot and no next one, so it draws as the one clearing it always was. A spot
 * that opens while this is on screen pops in (`arriving`).
 */
export function Nursery(props: ViewProps) {
  const open = openSpotCount(props.s, NURSERY);
  const [openAtFirst] = useState(open);
  const toNext = pairingsToNextSpot(props.s, NURSERY);
  const many = open > 1 || toNext !== null;
  if (!many) return <Clearing {...props} spot={0} many={false} arriving={false} />;
  return (
    <div className="nursery" data-role="nursery" data-spots={open}>
      <span aria-hidden="true"><NurserySign /></span>
      <div className="nursery-spots">
        {spotIndexes(open).map((spot) => <Clearing key={spot} {...props} spot={spot} many arriving={spot >= openAtFirst} />)}
        {toNext !== null && <NextSpot pairings={toNext} />}
      </div>
    </div>
  );
}
