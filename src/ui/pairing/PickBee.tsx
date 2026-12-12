import { beeFolk } from '../../game/beeKnack';
import { homeBees } from '../../game/bees';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { BeeKnack } from './BeeKnack';
import { PICK_BEE } from './beeLabels';

type PickBeeProps = { s: GameState; now: number; bee: number; onPick(bee: number): void };

/** The "pick your bee" row (D288): the bees at home, each with their name and bright/dim knack; none when there's only one to send. */
export function PickBee({ s, now, bee, onPick }: PickBeeProps) {
  const home = homeBees(s, now, NURSERY);
  if (home.length < 2) return null;
  return (
    <div className="pick-bee" role="group" aria-label={PICK_BEE} data-role="pick-bee">
      {home.map((b) => {
        const folk = beeFolk(b, NURSERY)!;
        return (
          <button key={b} className="meadow-chip" data-action="pick-bee" data-bee={b} aria-pressed={b === bee} onClick={() => onPick(b)}>
            🐝 {folk.name} <BeeKnack knack={folk.knack} />
          </button>
        );
      })}
    </div>
  );
}
