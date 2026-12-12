import { nextBeeHomeAt, restingBees } from '../../game/beeRest';
import { meetBees } from '../../game/beeStatus';
import { homeBees, nextBee } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { HomeBees } from '../bees/HomeBees';
import type { ViewProps } from '../viewProps';
import { hiveChipLabel, hiveChipText, nextBeeWords, restingWords } from './labels';

/** The hive chip's resting line (D247), or null when no bee is resting. */
function restingLine(s: GameState, now: number): string | null {
  const homeAt = nextBeeHomeAt(s, now);
  return homeAt === null ? null : restingWords(restingBees(s, now).length, homeAt - now, now);
}

/**
 * The hive chip at the row's start (Arthur's note): bees home, any resting with when the first is home (D247), and what
 * the next bee waits for (D229), then the bees themselves (bee batch 2, once met). The chip isn't a button; the bees are.
 */
export function HiveChip(props: ViewProps) {
  const { s, now } = props;
  const bees = meetBees(s, NURSERY, now);
  if (!bees.length) return null; // the bees are met at the first take of an elder's seed
  const home = homeBees(s, now, NURSERY).length;
  const resting = restingLine(s, now);
  const next = nextBee(s, NURSERY, now);
  return (
    <div className="hive-chip" data-role="hive-chip" data-home={home}>
      <p>
        <span aria-hidden="true">{hiveChipText(home)}</span><span className="sr-only">{hiveChipLabel(home)}</span>
        {resting && <small data-role="bees-resting">{resting}</small>}
        {next && <small>{nextBeeWords(next)}</small>}
      </p>
      <HomeBees {...props} bees={bees} />
    </div>
  );
}
