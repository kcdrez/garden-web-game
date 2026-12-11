import { homeBees, nextBee } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { hiveChipLabel, hiveChipText, nextBeeWords } from './labels';

/** The hive chip at the row's start (Arthur's note): bees home, and what the next bee waits for (D229). Not a button. */
export function HiveChip({ s }: { s: GameState }) {
  const home = homeBees(s, NURSERY).length;
  const next = nextBee(s, NURSERY);
  return (
    <p className="hive-chip" data-role="hive-chip" data-home={home}>
      <span aria-hidden="true">{hiveChipText(home)}</span><span className="sr-only">{hiveChipLabel(home)}</span>
      {next && <small>{nextBeeWords(next)}</small>}
    </p>
  );
}
