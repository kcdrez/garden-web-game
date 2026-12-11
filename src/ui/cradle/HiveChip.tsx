import { nextBeeHomeAt, restingBees } from '../../game/beeRest';
import { homeBees, nextBee } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { hiveChipLabel, hiveChipText, nextBeeWords, restingWords } from './labels';

/** The hive chip's resting line (D247), or null when no bee is resting. */
function restingLine(s: GameState, now: number): string | null {
  const homeAt = nextBeeHomeAt(s, now);
  return homeAt === null ? null : restingWords(restingBees(s, now).length, homeAt - now, now);
}

/**
 * The hive chip at the row's start (Arthur's note): bees home, any resting with when the first is home (D247), and what
 * the next bee waits for (D229). Not a button.
 */
export function HiveChip({ s, now }: { s: GameState; now: number }) {
  const home = homeBees(s, now, NURSERY).length;
  const resting = restingLine(s, now);
  const next = nextBee(s, NURSERY);
  return (
    <p className="hive-chip" data-role="hive-chip" data-home={home}>
      <span aria-hidden="true">{hiveChipText(home)}</span><span className="sr-only">{hiveChipLabel(home)}</span>
      {resting && <small data-role="bees-resting">{resting}</small>}
      {next && <small>{nextBeeWords(next)}</small>}
    </p>
  );
}
