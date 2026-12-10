import type { CalloutInfo } from '../callout/useCallout';
import { BuildButton } from '../common/BuildButton';
import { Row } from '../common/Row';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';

type HiveBuildRowProps = Pick<ViewProps, 's' | 'now' | 'actions'> & { cost: number; buildMs: number; locked?: CalloutInfo };

/** The Hive's build row: `Beehive` / `10m` (the about line above says what bees do, §4a) and 👷 Build; `locked` (what opens it) shows it blocked before it opens (D65). */
export function HiveBuildRow({ s, now, actions, cost, buildMs, locked }: HiveBuildRowProps) {
  const note = <span className="muted">{formatDuration(buildMs)}</span>;
  return (
    <Row>
      <span className="stack">Beehive {note}</span>
      <BuildButton s={s} now={now} action="build-hive" verb="Build" cost={cost} onClick={actions.buildHive} locked={locked}
        onBlocked={actions.blockedTap} />
    </Row>
  );
}
