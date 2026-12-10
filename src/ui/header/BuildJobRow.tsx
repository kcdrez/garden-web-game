import type { Actions } from '../actions/types';
import type { BuildJob } from '../common/buildJobs';
import { jobWords } from './builderLabels';
import { IconText } from '../common/IconText';
import { LinkWords } from '../common/LinkWords';

/** What a "What to build" link can do: open a place, a plot's clear details or a corner's make-a-pot details. */
export type JobActions = Pick<Actions, 'openClearPlot' | 'openMakePot' | 'goTo'>;

type BuildJobRowProps = { job: BuildJob; coins: number; actions: JobActions; onGo(): void };

/** Go where this job starts; `short`: you can't pay yet (the coins pulse). */
function goToJob(job: BuildJob, actions: JobActions, short: boolean): void {
  if (job.kind === 'plot') actions.openClearPlot(job.index, short);
  else if (job.kind === 'pot') actions.openMakePot(job.corner, short);
  else actions.goTo({ to: 'place', place: job.kind === 'well' ? 'well' : 'bees' });
}

/**
 * One job in "What to build" (D45): a link to where you start it, what it does, and its cost and
 * time (or how many more coins). The Well and Hive open as place links; a plot opens its clear details;
 * a pot opens "Make a pot here" on the best free corner (D52).
 */
export function BuildJobRow({ job, coins, actions, onGo }: BuildJobRowProps) {
  const words = jobWords(job, coins);
  const go = () => {
    onGo();
    goToJob(job, actions, words.short);
  };
  return (
    <div className="job-row" data-role="build-job" data-job={job.kind}>
      <button className="req-link go-link" data-action="build-job" aria-label={words.label} onClick={go}><LinkWords text={words.link} /></button>
      <span className="job-what" aria-hidden="true"><IconText text={words.what} /></span>
      <span className={`job-cost${words.short ? ' short' : ''}`} aria-hidden="true"><IconText text={words.right} /></span>
    </div>
  );
}
