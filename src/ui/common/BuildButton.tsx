import type { GameState } from '../../game/state';
import { builderFreeInMs } from './builder';
import { buildButtonWords, lockedBuildWords } from './buildButtonWords';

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
};

/**
 * A button that books the one builder (D46): `👷 {verb}` over its cost, or why it can't start yet
 * (`Need 88 more 🪙`, `Builder busy · 12m`) as a real disabled button. Screen readers hear "uses the builder".
 */
export function BuildButton({ s, now, action, verb, cost, onClick, wide, plot, locked }: BuildButtonProps) {
  const words = locked ? lockedBuildWords(cost) : buildButtonWords(Math.max(0, cost - s.coins), builderFreeInMs(s, now), cost);
  return (
    <button className={`primary build${wide ? ' wide' : ''}`} data-action={action} data-plot={plot} disabled={!words.canStart} onClick={onClick}>
      <span><span className="build-who" aria-hidden="true">👷</span>{verb}<span className="sr-only">, uses the builder,</span></span>
      <small aria-hidden="true">{words.sub}</small>
      <span className="sr-only">{words.spoken}</span>
    </button>
  );
}
