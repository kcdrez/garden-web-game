// Words on the builder chip (#44, style guide §4 "Builder chip").

import type { BuilderJob } from '../common/builder';
import { formatDuration } from '../format';

type BusyKind = Exclude<BuilderJob['kind'], 'free'>;

const BUSY_TITLE: Record<BusyKind, string> = {
  well: 'Well getting bigger',
  plot: 'Clearing a plot',
  hive: 'Building the hive',
};

/** The chip's words: a title and subline (760px+) and the phone tag's one word or time. */
export type BuilderWords = { title: string; sub: string; short: string; label: string };

/** What the chip says for this job, and the sentence a screen reader hears instead. */
export function builderWords(job: BuilderJob): BuilderWords {
  if (job.kind === 'free') {
    return { title: 'Builder free', sub: 'Tap to see what to build', short: 'free', label: 'Builder free. Open what you can build.' };
  }
  const title = BUSY_TITLE[job.kind];
  const time = formatDuration(job.remainingMs);
  return { title, sub: `${time} left`, short: time, label: `Builder busy: ${title}, ${time} left.` };
}
