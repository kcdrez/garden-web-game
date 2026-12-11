import { almanacOpen, researchStatus } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { HelperChip } from './HelperChip';
import { researcherWords } from './researcherLabels';
import { SHOWS } from '../../mode';

type ResearcherChipProps = { s: GameState; now: number; actions: Pick<Actions, 'showResearch' | 'goTo'> };

/**
 * The one researcher in the top bar (#67, #35 option A), the builder chip's twin for the research slot: dozing
 * over the book when free, reading when busy. Arrives with the Almanac (the Hive built). Busy, a tap opens the
 * Almanac with the studied chapter glowing; free, it opens the Almanac.
 */
export function ResearcherChip({ s, now, actions }: ResearcherChipProps) {
  if (!SHOWS.research || !almanacOpen(s)) return null;
  const current = researchStatus(s, now).current;
  const open = () => (current ? actions.showResearch(current.id) : actions.goTo({ to: 'place', place: 'research' }));
  return (
    <HelperChip who="researcher" words={researcherWords(current)} progress={current?.progress ?? null}
      sprite={<ResearcherSprite busy={!!current} />} onClick={open} />
  );
}

/**
 * 🧑‍🌾 + 📖 (placeholders until the identity and a sprite, #35): the 📖 is always on, bottom-right; 💤 top-right
 * when free. Busy, the 📖's page turns each time it mounts (CSS).
 */
const ResearcherSprite = ({ busy }: { busy: boolean }) => (
  <span className="helper-who" aria-hidden="true">
    <span className="helper-body">🧑‍🌾</span>
    {!busy && <span className="helper-badge zz">💤</span>}
    <span key={busy ? 'reading' : 'dozing'} className="helper-badge page">📖</span>
  </span>
);
