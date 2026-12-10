import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { buildJobs } from '../common/buildJobs';
import { DetailsHead } from '../details/DetailsHead';
import { BuildJobRow } from './BuildJobRow';

type WhatToBuildProps = { s: GameState; now: number; actions: Pick<Actions, 'openClearPlot' | 'goTo'>; onGo(): void };

/**
 * "What to build" (D45): the free builder's jobs, always Well, Hive, plot, each a link to where you
 * start it (no Build buttons here: the place and the 🪨 tile stay the short paths). `onGo` closes it.
 */
export function WhatToBuild({ s, now, actions, onGo }: WhatToBuildProps) {
  const jobs = buildJobs(s, now);
  return (
    <>
      <DetailsHead title="What to build" sub="One job at a time" face="👷" />
      <div className="details-body">
        <div className="details-box job-rows">
          {jobs.map((job) => <BuildJobRow key={job.kind} job={job} coins={s.coins} actions={actions} onGo={onGo} />)}
          {jobs.length === 0 && <p className="muted job-none">Nothing to build right now.</p>}
        </div>
      </div>
    </>
  );
}
