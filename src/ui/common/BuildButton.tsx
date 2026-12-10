import type { GameState } from '../../game/state';
import { buildWordsFor, lockedBuildWords } from './buildButtonWords';
import { IconText } from './IconText';

type BuildButtonProps = {
  s: GameState;
  now: number;
  action: string;
  /** What the builder does: `Clear plot`, `Make bigger`, `Build`. */
  verb: string;
  cost: number;
  onClick(): void;
  wide?: boolean;
  /** The plot it clears (a `data-plot` hook for tests and tools). */
  plot?: number;
  /** Not open yet: shows the price, disabled (D65). */
  locked?: boolean;
  /** How long the job takes: a build's details put it on the subline (#94); the panels say it in their row. */
  buildMs?: number;
};

/**
 * A button that books the one builder (D46): a 👷 left of `{verb}` over its cost (#128), or why it can't start yet
 * (`Need 88 more 🪙`, `Builder busy · 12m`) as a real disabled button. Screen readers hear "uses the builder".
 */
export function BuildButton({ s, now, action, verb, cost, onClick, wide, plot, locked, buildMs }: BuildButtonProps) {
  const words = locked ? lockedBuildWords(cost) : buildWordsFor(s, now, cost, buildMs);
  return (
    <button className={`primary build${wide ? ' wide' : ''}`} data-action={action} data-plot={plot} disabled={!words.canStart} onClick={onClick}>
      <span className="build-who" aria-hidden="true">👷</span>
      <span>{verb}<span className="sr-only">, uses the builder,</span></span>
      <small aria-hidden="true"><IconText text={words.sub} /></small>
      <span className="sr-only">{words.spoken}</span>
    </button>
  );
}
