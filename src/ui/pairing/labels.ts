// Words for test 2's pollinating and hatch (plan 2026-12-09, Step 8 refresh; D111; hatch spec 2026-12-10). Pure: names
// and times in, words out. Every form of the verb comes from PAIR_VERB (one rename). A bee does the pollinating (KC):
// the long lines say so; the short ones (`Pollinating · 40s`) don't need to. Plants are they/them.
// [PLACEHOLDER: words the spec marks new, see each]

import { PAIR_VERB, PLANTS, type PatternId, type PlantId } from '../../game/content';
import type { Seedling, TakesAfter } from '../../game/hatch';
import type { GameState } from '../../game/state';
import { formatDuration } from '../format';

/** A word as it starts a line: `Pollinate`, `Pollinating`. */
const capital = (word: string): string => word[0].toUpperCase() + word.slice(1);

/** The button's icon and word: 🐝 in its leading slot, `Pollinate` (D151 items 2 and 3). */
export const POLLINATE_ICON = '🐝';
export const POLLINATE_WORD = capital(PAIR_VERB.base);

/** Under 🐝 Pollinate: what it costs and how long, `Both skip a gift · 1m`; only how long where gifts are hidden. */
export const pairSubline = (ms: number, gifts = true): string => (gifts ? `Both skip a gift · ${formatDuration(ms)}` : formatDuration(ms));

/** The partner box's title: `🐝 Pollinate Pip with:` (KC asked for the colon; D151 item 5). */
export const pickTitle = (name: string): string => `${POLLINATE_ICON} ${POLLINATE_WORD} ${name} with:`;

/** Under a resting partner's face, and what a tap on it says (D147 item 3): `Wake first`, `Wake Moss first`. */
export const WAKE_FIRST = 'Wake first';
export const wakeFirstText = (name: string): string => `Wake ${name} first`;

/** Under a partner's face: what the two would make, `Makes a hybrid`, `Makes a radish`. */
export const makesText = (plant: PlantId): string => `Makes a ${PLANTS[plant].name.toLowerCase()}`;

/**
 * A pair sharing a pattern, in the picker (B2-1, D220): honest that it won't stay that pattern, without saying what comes
 * (`Something new, not spots`). [PLACEHOLDER: words; Arthur's look]
 */
export const somethingNewText = (pattern: PatternId): string => `Something new, not ${pattern}`;

/** Two parents' names as words: `Pip and Moss`, or the one name for an elder's own seed (the first-friend slice). */
export const bothNames = (a: string, b: string): string => (a === b ? a : `${a} and ${b}`);

/** The bee at work, mid-sentence (KC): `a bee is pollinating Pip and Moss` (`capital` it to start a line). */
export const beeAtWork = (a: string, b: string): string => `a bee is ${PAIR_VERB.ing} ${bothNames(a, b)}`;

/** A seedling's crop's stage, after its parents' names. */
export const HATCH_STAGE_WORD = { growing: 'Growing', ready: 'Ready' } as const;

/** Their state line while it runs (D73, the same place): `Awake · A bee is pollinating Pip and Moss · 40s`. */
export const pairingNote = (awake: string, them: [string, string], remainingMs: number): string =>
  `${awake} · ${capital(beeAtWork(...them))} · ${formatDuration(remainingMs)}`;

/** Short, where a time stands alone: the switch's disabled Resting half, the rail. `Pollinating · 40s`. */
export const pollinatingText = (remainingMs: number): string => `${capital(PAIR_VERB.ing)} · ${formatDuration(remainingMs)}`;

/** Beside a paused gift: `Pollinating` (as `Paused · Pollinating`). [PLACEHOLDER: spec's new words] */
export const POLLINATING_WORD = capital(PAIR_VERB.ing);

/** A parent's spot chip while it runs: `🐝 40s`. [PLACEHOLDER: spec's new words] */
export const pollenChipText = (remainingMs: number): string => `🐝 ${formatDuration(remainingMs)}`;

/** The toast when it starts: `🐝 A bee is pollinating Pip and Moss · Back in 1m`. */
export const pairingMessage = (a: string, b: string, ms: number): string => `🐝 ${capital(beeAtWork(a, b))} · Back in ${formatDuration(ms)}`;

/** A seedling's parents' names (their indexes in the Meadow), in pairing order. */
export const parentNames = (s: GameState, parents: Seedling['parents']): [string, string] => {
  const [a, b] = parents.map((i) => s.mothers?.[i]?.name ?? '');
  return [a, b];
};

/** A pair's seedling by its parents: `Pip and Moss's seedling` (the tray, the toast, the seed card). */
export const seedlingName = (a: string, b: string): string => `${bothNames(a, b)}'s seedling`;

/** Who it takes after: `Takes after Pip`, or `A bit of both`. */
export const takesAfterText = (t: TakesAfter, nameOf: (index: number) => string): string =>
  t.kind === 'both' ? 'A bit of both' : `Takes after ${nameOf(t.index)}`;

/** The seedling card's button, and its words with the tray full (D79's `Pouch full`). */
export const TAKE_SEEDLING = 'Take the seedling';
export const SEEDS_FULL = 'Your seeds are full';
/** Under `Your seeds are full`. [PLACEHOLDER: spec's new words] */
export const SEEDS_FULL_HINT = 'Plant one to make room';

/** The toast when it's taken: `+1 🌱 Pip and Moss's seedling · Tap an empty plot to plant`. */
export const takeSeedlingMessage = (name: string): string => `+1 🌱 ${name} · Tap an empty plot to plant`;

/** Under the closed seed, and the closed card's sub: `Opens in 40s`. [PLACEHOLDER: spec's new words] */
export const opensInText = (remainingMs: number): string => `Opens in ${formatDuration(remainingMs)}`;

/** The seedling card's sub: ` · Seedling`, after `Generous hybrid`. [PLACEHOLDER: spec's new words] */
export const SEEDLING_WORD = 'Seedling';

/** The sub with the voice held back until sprout (the first-friend slice, S2): `Corn · Seedling`. */
export const seedlingKindText = (plant: PlantId): string => `${PLANTS[plant].name} · ${SEEDLING_WORD}`;

/** The busy clearing, read out: `A bee is pollinating Pip and Moss, seed opens in 40s`. */
export const closedClearingLabel = (a: string, b: string, remainingMs: number): string =>
  `${capital(beeAtWork(a, b))}, seed opens in ${formatDuration(remainingMs)}`;

/** The opened clearing, read out: `Pip and Moss's seedling, new`, with its look when shown (`…seedling, mint pumpkin, butter stripes, new`). */
export const openClearingLabel = (a: string, b: string, fresh: boolean, look: string | null = null): string =>
  `${seedlingName(a, b)}${look ? `, ${look.toLowerCase()}` : ''}${fresh ? ', new' : ''}`;

/** The clearing's name on screen (D149): where a seed opens and a seedling waits. */
export const NURSERY = 'Nursery';

/** The sign on the busy clearing and the seedling card's eyebrow (D149, style guide §4 "Nursery sign"). */
export const NURSERY_SIGN = `🌱 ${NURSERY}`;

/** The busy clearing's label starts with where it is (the sign is hidden from screen readers): `Nursery: Pip and Moss's seedling`. */
export const nurseryLabel = (label: string): string => `${NURSERY}: ${label}`;

/** A bee at home (B4-1), on screen and read out. [PLACEHOLDER: words] */
export const FREE_BEE = '🐝 Free';
export const FREE_BEE_SAYS = 'A bee is free';

/** The next bee, not come yet: `Another bee after 2 more pairings` (B4-1; was the next spot, D183 item 3). */
export const nextBeeText = (pairings: number): string => `Another bee after ${pairings} more ${pairings === 1 ? 'pairing' : 'pairings'}`;

/**
 * A pairing that brings a new bee says so after its own toast (one toast at a time, and it keeps its Undo):
 * `… · Back in 10s · 🐝 A new bee` (B4-1; was a new nursery spot, D183 item 3). [PLACEHOLDER: words, and the moment's
 * look, Arthur]
 */
export const withNewBee = (message: string): string => `${message} · 🐝 A new bee`;

/** The toast when a seed opens (D149). */
export const HATCHED_MESSAGE = `🌱 A seedling in the ${NURSERY}`;

/** The note when a seed is ready, wrapped (D214): no reveal, the look waits for the tap. */
export const READY_MESSAGE = '🌱 A seed is ready to open';

/** A wrapped ready seed, read out: `Pip and Moss's seed, ready to open, new` (D214). [PLACEHOLDER: words] */
export const readyClearingLabel = (a: string, b: string): string => `${bothNames(a, b)}'s seed, ready to open, new`;

/** A partner a bee is with, in the picker (D212): `with a bee, 40s`. [PLACEHOLDER: Arthur's busy look and words] */
export const withABeeText = (remainingMs: number): string => `with a bee, ${formatDuration(remainingMs)}`;

/** Calling the bee back (D213): the button, and its toast (with Undo). [PLACEHOLDER: words] */
export const CALL_BEE_BACK_WORDS = 'Call the bee back';
export const beeBackMessage = (a: string, b: string): string => `🐝 The bee left ${bothNames(a, b)} · Nothing lost`;

/** A parent's spot while it runs, read out: `Pip, awake, a bee is pollinating Pip and Moss, 40s left`; a ripe gift
 *  says itself instead of the time (`…, gift 🪙 ×16`). */
export const pollinatingSpotLabel = (awake: string | undefined, pairing: { them: [string, string]; remainingMs: number }, ripe?: string): string =>
  [pairing.them[0], awake, beeAtWork(...pairing.them), ripe ? `gift ${ripe}` : `${formatDuration(pairing.remainingMs)} left`].filter(Boolean).join(', ');

/** The rail's chip for an unmet seedling (wins over ripe gifts), and what it reads. [PLACEHOLDER: spec's new words] */
export const SEEDLING_CHIP = '🌱 Seedling';
export const SEEDLING_CHIP_SAYS = 'New seedling in the Meadow';
