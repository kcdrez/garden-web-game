import { JAR_IDS, OPEN_HANDED, type JarId } from '../../game/content';
import { gatherBlock, givesInto, isOpenHanded } from '../../game/dew';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import { jarsUnlocked } from '../../game/unlocks';
import type { Actions } from '../actions/types';
import { GatherJarButton } from './GatherJarButton';
import { gatherBlockText } from './jarLabels';

type GatherRowProps = { s: GameState; m: Mother; index: number; now: number; actions: Actions };

/** The reasons a row's buttons are blocked, once each (open-handed buttons share one refill). */
const reasonLines = (blocks: { jar: JarId; text: string | null }[]): string[] =>
  [...new Set(blocks.map((b) => b.text).filter((t): t is string => !!t))];

/** A friend's gather buttons: one for a leaned friend, two side by side (dew, nectar) for an open-handed one, with the reason line under them. */
export function GatherRow({ s, m, index, now, actions }: GatherRowProps) {
  if (!jarsUnlocked(s) || m.elder) return null;
  const jars = JAR_IDS.filter((jar) => givesInto(m, jar));
  const blocks = jars.map((jar) => ({ jar, block: gatherBlock(s, m, jar, now) }));
  const reasons = reasonLines(blocks.map(({ jar, block }) => ({ jar, text: block && gatherBlockText(jar, block) })));
  return (
    <>
      <div className="gather-row" data-role="gather-row">
        {blocks.map(({ jar, block }) => <GatherJarButton key={jar} s={s} m={m} index={index} jar={jar} block={block} actions={actions} />)}
      </div>
      {reasons.length > 0 && <p className="details-row muted" data-role="gather-block">{reasons.join(' · ')}</p>}
      {isOpenHanded(m) && <p className="details-row muted" data-role="open-handed">{OPEN_HANDED.hint}</p>}
    </>
  );
}
