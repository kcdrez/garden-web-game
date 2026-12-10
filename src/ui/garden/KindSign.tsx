import { PLANTS, type PlantKind } from '../../game/content';
import { signNextSeed } from '../../game/seedSigns';
import type { GameState } from '../../game/state';
import { signLabel, signWords } from './signLabels';

type KindSignProps = { s: GameState; kind: PlantKind; on: boolean; onToggle(): void };

/**
 * The row marker at the end of a seed tab (D164, phase-3 words §8): a board on a stake in the packet's slot, a sign, not
 * a seed. It shows the kind's next seed faded over `More` (the next coin seed, D173, or the next flower birds bring);
 * with none, `More` / `veggies`. A tap shows its card in the seed card's slot (`on`) and the pick drops its green while
 * it's on (D173 item 2); a second tap, or any packet, turns it off.
 */
export function KindSign({ s, kind, on, onToggle }: KindSignProps) {
  const next = signNextSeed(s, kind);
  return (
    <button className="sign" data-action="kind-sign" data-kind={kind} aria-pressed={on} aria-label={signLabel(s, kind)} onClick={onToggle}>
      <span className="sign-board" aria-hidden="true">
        {next && <span className="sign-next">{PLANTS[next].emoji}</span>}
        {signWords(kind, next !== null).map((word) => <span key={word}>{word}</span>)}
      </span>
      <span className="sign-stake" aria-hidden="true" />
    </button>
  );
}
