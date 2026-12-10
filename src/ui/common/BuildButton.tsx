import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import { BlockedButton } from './BlockedButton';
import { buildBlocked, buildWordsFor, lockedBuildWords } from './buildButtonWords';
import { IconText } from './IconText';
import { LeadIcon } from './LeadIcon';

type BuildButtonProps = {
  s: GameState;
  now: number;
  action: string;
  /** What the builder does: `Clear plot`, `Make bigger`, `Build`. */
  verb: string;
  cost: number;
  onClick(): void;
  /** A tap while it can't start: the nudge (audit item 1 B). */
  onBlocked: Actions['blockedTap'];
  wide?: boolean;
  /** The plot it clears (a `data-plot` hook for tests and tools). */
  plot?: number;
  /** Not open yet: what opens it (a tap's callout); the button shows the price, blocked (D65). */
  locked?: CalloutInfo;
  /** How long the job takes: a build's details put it on the subline (#94); the panels say it in their row. */
  buildMs?: number;
  /** The build guard would refuse it (#197): blocked, and it says why. */
  stranded?: boolean;
};

/**
 * A button that books the one builder (D46): a 👷 left of `{verb}` over its cost (#128), or why it can't start yet
 * (`Need 88 more 🪙`, `Builder busy · 12m`), blocked: a tap shakes it. Screen readers hear "uses the builder".
 */
export function BuildButton({ s, now, action, verb, cost, onClick, onBlocked, wide, plot, locked, buildMs, stranded }: BuildButtonProps) {
  const words = locked ? lockedBuildWords(cost) : buildWordsFor(s, now, cost, buildMs, stranded);
  const blocked = buildBlocked(words, s.coins < cost, locked);
  return (
    <BlockedButton className={`primary build lead${wide ? ' wide' : ''}`} data-action={action} data-plot={plot} blocked={blocked} onBlocked={onBlocked}
      onClick={onClick}>
      <LeadIcon>👷</LeadIcon>
      <span>{verb}<span className="sr-only">, uses the builder,</span></span>
      <small aria-hidden="true"><IconText text={words.sub} /></small>
      <span className="sr-only">{words.spoken}</span>
    </BlockedButton>
  );
}
