import type { JarId } from '../../game/content';
import { gatherAmount, type GatherBlock } from '../../game/dew';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { gatherText } from './jarLabels';

type GatherJarButtonProps = { s: GameState; m: Mother; index: number; jar: JarId; block: GatherBlock | null; actions: Actions };

/** One gather button: a tap always works, or the button is really disabled (its reason is the row's line). */
export function GatherJarButton({ s, m, index, jar, block, actions }: GatherJarButtonProps) {
  return (
    <button className="wide" data-action={`gather-${jar}`} data-mother={index} data-state={block ? 'disabled' : 'enabled'} disabled={!!block}
      onClick={() => actions.gatherJar(index, jar)}>
      {gatherText(jar, gatherAmount(s, m, jar))}
    </button>
  );
}
