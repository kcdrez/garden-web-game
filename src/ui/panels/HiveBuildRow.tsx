import { BuildButton } from '../common/BuildButton';
import { LinkedLine } from '../common/LinkedLine';
import { Row } from '../common/Row';
import type { ViewProps } from '../viewProps';
import { hiveNoteText } from './labels';

type HiveBuildRowProps = Pick<ViewProps, 's' | 'now' | 'actions'> & { cost: number; buildMs: number; locked?: boolean };

/** The Hive's build row: `Beehive` / `Bees turn [flowers] into 🍯 · 10m` and 👷 Build; `locked` shows it disabled before it opens (D65). */
export function HiveBuildRow({ s, now, actions, cost, buildMs, locked }: HiveBuildRowProps) {
  const note = <span className="muted"><LinkedLine text={hiveNoteText(s, buildMs)} actions={actions} /></span>;
  return (
    <Row>
      <span className="stack">Beehive {note}</span>
      <BuildButton s={s} now={now} action="build-hive" verb="Build" cost={cost} onClick={actions.buildHive} locked={locked} />
    </Row>
  );
}
