import type { Actions } from '../actions/types';
import type { BuildJob } from '../common/buildJobs';
import { jobWords } from './builderLabels';

type BuildJobRowProps = { job: BuildJob; coins: number; actions: Pick<Actions, 'openClearPlot' | 'goTo'>; onGo(): void };

/**
 * One job in "What to build" (D45): a link to where you start it, what it does, and its cost and
 * time (or how many more coins). The Well and Hive open as place links; a plot opens its clear details.
 */
export function BuildJobRow({ job, coins, actions, onGo }: BuildJobRowProps) {
  const words = jobWords(job, coins);
  const go = () => {
    onGo();
    if (job.kind === 'plot') actions.openClearPlot(job.index, words.short);
    else actions.goTo({ to: 'place', place: job.kind === 'well' ? 'well' : 'bees' });
  };
  return (
    <div className="job-row" data-role="build-job" data-job={job.kind}>
      <button className="req-link go-link" data-action="build-job" aria-label={words.label} onClick={go}>{words.link}</button>
      <span className="job-what" aria-hidden="true">{words.what}</span>
      <span className={`job-cost${words.short ? ' short' : ''}`} aria-hidden="true">{words.right}</span>
    </div>
  );
}
