// Words on the builder chip (#44, style guide §4 "Builder chip").

import type { BuilderJob } from '../common/builder';
import { costAndTime, spokenCostAndTime } from '../common/buildButtonWords';
import type { BuildJob } from '../common/buildJobs';
import { formatDuration, formatShortDuration } from '../format';
import { moreCoins } from '../garden/needLines';
import type { HelperWords } from './HelperChip';

type BusyKind = Exclude<BuilderJob['kind'], 'free'>;

const BUSY_TITLE: Record<BusyKind, string> = {
  well: 'Well getting bigger',
  plot: 'Clearing a plot',
  hive: 'Building the Hive',
  boxes: 'Adding a Hive box',
  pot: 'Making a pot',
};

/** What the chip says for this job, and the sentence a screen reader hears instead. */
export function builderWords(job: BuilderJob): HelperWords {
  if (job.kind === 'free') {
    return { title: 'Builder free', sub: 'What should I build?', short: 'Free', label: 'Builder free. What should I build?' };
  }
  const title = BUSY_TITLE[job.kind];
  const time = formatDuration(job.remainingMs);
  return { title, sub: `${time} left`, short: formatShortDuration(job.remainingMs), label: `Builder busy: ${title}, ${time} left.` };
}

/** A "What to build" row's link words and what a screen reader hears first (D45). */
const JOB: Record<BuildJob['kind'], { link: string; spoken: string }> = {
  well: { link: '🪣 Well', spoken: 'Go to Well, make it bigger' },
  hive: { link: '🐝 Hive', spoken: 'Go to Hive' },
  boxes: { link: '📦 Boxes', spoken: 'Go to Hive, add a box' },
  plot: { link: '🪨 A plot', spoken: 'Go to the next plot to clear' },
  pot: { link: '🪴 A pot', spoken: 'Go to a free corner, make a pot' },
};

/** The row's muted "what" for jobs whose words don't change. */
const WHAT: Record<Exclude<BuildJob['kind'], 'well' | 'boxes'>, string> = { hive: 'Bees make 🍯 Honey', plot: 'One more plot to plant', pot: 'A home for an herb' };

/** The row's muted "what": the well's next size, the Hive's next hold, or what the hive, a plot or a pot gives you. */
function jobWhat(job: BuildJob): string {
  if (job.kind === 'well') return `→ ${job.capacity} 💧`;
  if (job.kind === 'boxes') return `Hive holds → ${job.holds}`;
  return WHAT[job.kind];
}

/** What a row says: `🪣 Well` `→ 240 💧` and `−60 🪙 · 40m`, or `Need 72 more 🪙` (`short`) when you can't pay yet. */
export type JobWords = { link: string; what: string; right: string; short: boolean; label: string };

/** A "What to build" row's words for this job, with `coins` in hand (D45). */
export function jobWords(job: BuildJob, coins: number): JobWords {
  const words = JOB[job.kind];
  const missing = job.cost - coins;
  const right = missing > 0 ? `Need ${missing} more 🪙` : costAndTime(job.cost, job.buildMs);
  const spokenCost = missing > 0 ? `need ${moreCoins(missing)}` : spokenCostAndTime(job.cost, job.buildMs);
  return { link: words.link, what: jobWhat(job), right, short: missing > 0, label: `${words.spoken}, ${spokenCost}` };
}
