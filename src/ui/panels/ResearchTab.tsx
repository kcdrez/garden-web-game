import { Fragment } from 'react';
import { researchStatus } from '../../game/research';
import { LinkedLine } from '../common/LinkedLine';
import type { ViewProps } from '../viewProps';
import { AlmanacRow } from './AlmanacRow';
import { CHAPTERS, type ChapterId } from '../../game/content';
import { almanacLines, groupHeadingAt, honeyHint, lineView } from './labels';
import { useGlowScroll } from './useGlowScroll';

/**
 * The Almanac (research v2): one row per chapter, or per knob for 🐝 Bees (D131), with its level and the next level's
 * line, cost and time. The choice is which to raise next; one at a time. What's being studied is on the researcher
 * chip (#67) and on its row.
 */
export function ResearchTab({ s, now, ui, actions }: ViewProps) {
  const research = researchStatus(s, now);
  const glowAt = useGlowScroll(ui.glow?.n);
  const hint = honeyHint(s, research);
  const lines = almanacLines();
  return (
    <div ref={glowAt}>
      {hint && <p className="muted almanac-hint"><LinkedLine text={hint} actions={actions} /></p>}
      {lines.map((line, i) => {
        const view = lineView(s, line);
        const glow = ui.glow?.chapter === view.chapter;
        const heading = groupHeadingAt(lines, i);
        // A new glow remounts the row, so its one-time animation plays again.
        return (
          <Fragment key={view.key}>
            {heading && <GroupHeading chapter={heading} />}
            <AlmanacRow key={glow ? `glow-${ui.glow!.n}` : 'row'} s={s} view={view} research={research} actions={actions} glow={glow} />
          </Fragment>
        );
      })}
    </div>
  );
}

/** A chapter with knobs heads its rows (spot-check M3): `🐝 Bees` over Busy wings and Rich comb. */
const GroupHeading = ({ chapter }: { chapter: ChapterId }) => (
  <h3 className="almanac-group"><span className="ic" aria-hidden="true">{CHAPTERS[chapter].emoji}</span> {CHAPTERS[chapter].name}</h3>
);
