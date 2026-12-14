// Pests and the helper (B's slice, batch 3; D264, D265; Meadow builds only). Part of the content tables; see ./index.ts.
// [PLACEHOLDER: all numbers from Simon's tending run (885d85d) and all words; Desireé drafts them]

import { SECOND } from './time';

/** The stages a pest can land in (the sprout never has one: it waits for its name). */
export type PestStage = 'leaves' | 'bud';

/** The kinds of pest, by what lands (thirst is the bud's, batch 4). */
export type PestKind = 'aphids' | 'thirst';

/** How a thirsty friend drinks: a fact about them once the morning dew has come (batch 4). */
export type Drinks = 'sips' | 'gulps';

export const PESTS = {
  /** Each pest stage brings a pest one time in this many; the least a friend can have is none, the most `cap`. */
  chance: 0.5,
  cap: 3,
  /** The slowdown on a stage by how many untended pests it has (D264: 10 / 22 / 36%). Tending only restores the normal pace. */
  slowdown: [0, 0.1, 0.22, 0.36],
  /** The one helper: busy a tenth of the tended stage, never under `minBusyMs`. */
  helper: { minBusyMs: 10 * SECOND, stageShare: 0.1, busy: 'The helper is busy' },
  /** How a tended thirsty friend drinks, for their card. */
  drinks: { sips: 'Drinks a little at a time', gulps: 'Gulps it down' } as Record<Drinks, string>,
  /** What lands in each stage, and when (into the stage, in time at the normal pace), and its words. */
  kinds: {
    aphids: {
      stage: 'leaves' as PestStage,
      landAfterMs: 10 * SECOND,
      icon: '🐛',
      word: 'Aphids',
      line: "Something's tickling me",
      /** Their card, once they've lived through it unhelped (a mark, D265). */
      mark: 'Had aphids',
      /** The helper that comes: its icon, the tap and the toast. */
      helper: { icon: '🐞', send: 'Send the ladybug', sent: 'The ladybug is on it' },
    },
    thirst: {
      stage: 'bud' as PestStage,
      landAfterMs: 20 * SECOND,
      icon: '💧',
      word: 'Thirsty',
      line: "I'm so thirsty",
      mark: 'Got very thirsty',
      helper: { icon: '🌤️', send: 'Bring the morning dew', sent: 'The morning dew is on its way' },
    },
  },
  /** What the pest card says up front, both outcomes (3A), and for the player's first pest the safe note (3C). `{pct}` is the slowdown. */
  outcomes: {
    tend: 'Tend it: they grow at their normal pace',
    ignore: 'Ignore it: they grow {pct}% slower until this stage ends',
    ignoreButton: 'Ignore it',
    ignored: 'Leaving it alone. It will go when this stage ends.',
    firstTime: 'Nothing is lost or punished, whichever you pick.',
  },
  /** The cell's summary for places waiting on a tap, and the pest card's note. */
  waiting: 'need tending',
};
