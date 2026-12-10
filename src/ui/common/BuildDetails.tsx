import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { BuildButton } from './BuildButton';
import { buildWordsFor } from './buildButtonWords';
import { JobBox } from './JobBox';

/** What a build's head says: the thing it makes (not the verb) and what it's for. */
export type BuildHead = { face: string; title: string; sub: string };

type BuildDetailsProps = {
  s: GameState;
  now: number;
  head: BuildHead;
  /** The button: its `data-action`, verb and the plot it clears (a test hook). */
  action: string;
  verb: string;
  plot?: number;
  cost: number;
  buildMs: number;
  onBuild(): void;
  onBlocked: Actions['blockedTap'];
  /** The build guard would refuse it (#197). */
  stranded?: boolean;
};

/**
 * A build's details (clear a plot, make a pot; #94, #40): each fact once. While it can start, only the
 * 👷 button, its price and time on the subline; when it can't, the job box above it holds them.
 */
export function BuildDetails({ s, now, head, action, verb, plot, cost, buildMs, onBuild, onBlocked, stranded }: BuildDetailsProps) {
  const canStart = buildWordsFor(s, now, cost, buildMs, stranded).canStart;
  return (
    <>
      <DetailsHead title={head.title} sub={head.sub} face={head.face} />
      <div className="details-body">
        {!canStart && <JobBox cost={cost} buildMs={buildMs} have={s.coins} />}
        <BuildButton s={s} now={now} action={action} verb={verb} cost={cost} buildMs={buildMs} wide plot={plot} onClick={onBuild}
          onBlocked={onBlocked} stranded={stranded} />
      </div>
    </>
  );
}
