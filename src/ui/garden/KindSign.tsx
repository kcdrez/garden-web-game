import { PLANTS, type PlantId, type PlantKind } from '../../game/content';
import { signLabel, signWords } from './signLabels';

type KindSignProps = { kind: PlantKind; next: PlantId | null; on: boolean; onToggle(): void };

/**
 * The row marker at the end of a seed tab (D164, phase-3 words §8): a board on a stake in the packet's slot, a sign, not
 * a seed. Veggies and Fruits say `More` / `veggies`; Flowers show the next flower faded over `More`. A tap shows its card
 * in the seed card's slot (`on`) and the picked seed stays picked; a second tap, or any packet, turns it off.
 */
export function KindSign({ kind, next, on, onToggle }: KindSignProps) {
  return (
    <button className="sign" data-action="kind-sign" data-kind={kind} aria-pressed={on} aria-label={signLabel(kind, next)} onClick={onToggle}>
      <span className="sign-board" aria-hidden="true">
        {next && <span className="sign-next">{PLANTS[next].emoji}</span>}
        {signWords(kind, next !== null).map((word) => <span key={word}>{word}</span>)}
      </span>
      <span className="sign-stake" aria-hidden="true" />
    </button>
  );
}
