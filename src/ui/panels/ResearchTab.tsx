import { researchStatus } from '../../game/research';
import { LinkedLine } from '../common/LinkedLine';
import type { ViewProps } from '../viewProps';
import { AlmanacRow } from './AlmanacRow';
import { almanacLines, honeyHint, lineView } from './labels';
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
  return (
    <div ref={glowAt}>
      {hint && <p className="muted almanac-hint"><LinkedLine text={hint} actions={actions} /></p>}
      {almanacLines().map((line) => {
        const view = lineView(s, line);
        const glow = ui.glow?.chapter === view.chapter;
        // A new glow remounts the row, so its one-time animation plays again.
        return <AlmanacRow key={glow ? `${view.key}-${ui.glow!.n}` : view.key} s={s} view={view} research={research} actions={actions} glow={glow} />;
      })}
    </div>
  );
}
