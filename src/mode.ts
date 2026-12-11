// What differs between builds (Vite's mode). `play`, `meadow` and `meadow-bloom` are KC's playtest builds: no dev tools,
// their own tab title. The Meadow builds (`npm run meadow`, `npm run meadow:bloom`, and their `:dev` twins) also start a
// fresh save in the Meadow, pair on their core's ladder, and show the Looks slice's words; `meadow-bloom` plays the bloom
// core with its own save and clock keys. Browser edge: the rules take these as arguments.

import { CORES, CURRENCIES, FIRST_FRIEND, MEADOW_START, MEADOW_VOICE, PLAY_PACE, VOICE, type BPlusPace, type Core, type Currency } from './game/content';
import type { HarvestUse } from './game/harvest';
import { meadowStart } from './game/meadowStart';
import type { PairingRules } from './game/pairing';
import type { PairingLadder } from './game/pairingLadder';
import type { SeedlingPlanting } from './game/seedlings';
import type { VoiceLines } from './game/voice';
import { wakeEveryone } from './game/restSwitch';
import { newGame, type GameState } from './game/state';
import type { Place } from './ui/uiState';

const MODE = import.meta.env.MODE;
/**
 * The Meadow builds: `meadow` (the slow core) and `meadow-bloom` (the bloom core, D240), each with a `-dev` twin that has
 * the dev panel, for feel checks (KC, 2026-12-11).
 */
const MEADOW = ['meadow', 'meadow-dev', 'meadow-bloom', 'meadow-bloom-dev'].includes(MODE);

/**
 * The Meadow core this build plays (D239, D240; KC plays a real day on each): the bloom clock in the `meadow-bloom`
 * builds (D247), else the slow clock (D248). Its numbers feed the pairing and raise rules (content.ts CORES).
 */
export const CORE: Core = MODE.startsWith('meadow-bloom') ? 'bloom' : 'slow';
const CORE_NUMBERS = CORES[CORE];

/** The end of this build's save and clock keys: the bloom core keeps its own, so the two cores never share a save. */
export const SAVE_KEY_SUFFIX = CORE === 'bloom' ? '.bloom' : '';

/** The dev panel shows in dev builds only (a playtest can't skip time). */
export const DEV_TOOLS = !['play', 'meadow', 'meadow-bloom'].includes(MODE);

/**
 * The dev panel's rows this build shows (P6, KC 2026-12-11: "Many dev tools are irrelevant"). The Meadow builds hide,
 * not remove, the ones that act only on systems they don't have: the B+ pace rows (there, stages never end, upkeep is
 * off, gifts are hidden and pairings follow the ladder), Give (Coins, Honey, Notes), Learn (research) and Jump to (its
 * presets are Garden saves). Speed, Skip and Reset always show.
 */
export const DEV_ROWS = { pace: !MEADOW, give: !MEADOW, learn: !MEADOW, jump: !MEADOW } as const;

/** The tab title, so KC can tell the builds apart. */
export const TAB_TITLE: string | null =
  ({
    play: 'Garden · Play', meadow: 'Garden · Meadow', 'meadow-dev': 'Garden · Meadow (dev)',
    'meadow-bloom': 'Garden · Bloom', 'meadow-bloom-dev': 'Garden · Bloom (dev)',
  } as Record<string, string>)[MODE] ?? null;

/** The B+ pace this build plays at, from the stored one: the Meadow start's own over it (a child ready at once, no upkeep). */
export const buildPace = (stored: BPlusPace): BPlusPace => (MEADOW ? { ...stored, ...MEADOW_START.pace } : stored);

/** A fresh save. */
export const freshGame: (now: number) => GameState = MEADOW ? (now) => meadowStart(now, buildPace(PLAY_PACE)) : newGame;

/**
 * The pairing rules: the core's bee ladder and rests, the Meadow start's bees, its three voices and the spotted 4th
 * pairing (the first-friend slice), or the normal game's one spot at one gift's time.
 */
export const NURSERY: PairingRules = MEADOW
  ? {
    ladder: CORE_NUMBERS.pairingLadderMs, beeRestMs: CORE_NUMBERS.beeRestMs, bees: MEADOW_START.bees,
    voices: FIRST_FRIEND.voices, spotsAt: FIRST_FRIEND.spotsAtPairing,
  }
  : {};

/** How long a friend raised in the row takes to flower, by friends raised so far: the core's ladder. */
export const RAISE_LADDER: PairingLadder = CORE_NUMBERS.flowerMs;

/**
 * The first-friend slice (Meadow builds only): the gardener's offers and note, raising a friend on the bed (R2) with
 * their voice held back until sprout (S2), and returns (G1, H1).
 */
export const FIRST_FRIEND_SLICE = MEADOW;

/**
 * Pollination batch A (Meadow builds only): a ready seed waits wrapped in its spot until tapped open (D214), and a bee
 * can be called back while it works (D213).
 */
export const WRAPPED_SEEDS = MEADOW;

/**
 * One place (D225, Meadow builds only): the Meadow is the whole game. The cradle row at its top raises each pod's seed
 * where it lands (cradle.ts); no Garden, no beds, no tab bar.
 */
export const ONE_PLACE = MEADOW;
export const CALL_BEE_BACK = MEADOW;

/** The lines plants say in this build: the Meadow builds' own over VOICE (no Coins or Honey). */
export const VOICE_LINES: VoiceLines = MEADOW ? { ...VOICE, ...MEADOW_VOICE } : VOICE;

/** A loaded save this build plays on: the Meadow builds start fresh on any save made before the slice (PM call 10). */
export const acceptsSave = (s: GameState): boolean => !MEADOW || !!s.gardener;

/** The Looks slice's words show (colour and pattern names, the lineage line): the Meadow start only (D182). */
export const LOOKS_WORDS = MEADOW;

/** How a pair's seedling is planted: in the Meadow start it grows in a fixed time and costs no water (D211); else as any seed. */
export const SEEDLING_PLANTING: SeedlingPlanting = MEADOW ? { baseGrowMs: MEADOW_START.childGrowMs, free: true } : {};

/** How long a planted child grows: fixed in the Meadow start, or undefined (its kind's time). */
export const CHILD_GROW_MS: number | undefined = SEEDLING_PLANTING.baseGrowMs;

/** Where a phone opens when it remembers no place: the Meadow in the Meadow start, else the Garden. */
export const HOME_PLACE: Place | null = MEADOW ? 'mothers' : null;

/**
 * The systems this build shows. The Meadow start hides them, paused but not removed (KC, 2026-12-11; D178, D211): the
 * Awake/Resting switch (Desire's option A: everyone is awake), gifts, 🍯 Honey and the Hive, research (📖 Notes and
 * the Almanac), the seed shop (its packets, kind tabs and sign: only seedlings show in the tray), 🪙 Coins with what
 * they build (the builder, the rocks and the fenced land), and 💧 Water with the Well. A seedling is planted free there.
 */
export const SHOWS = {
  rest: !MEADOW, gifts: !MEADOW, honey: !MEADOW, research: !MEADOW, shop: !MEADOW, coins: !MEADOW, water: !MEADOW,
} as const;

/** The places a hidden system takes off the tab bar and the rail. */
export const HIDDEN_PLACES: Place[] = [
  ...(SHOWS.water ? [] : ['well' as const]), ...(SHOWS.honey ? [] : ['bees' as const]), ...(SHOWS.research ? [] : ['research' as const]),
];

/** A remembered or linked place, unless this build hides it. */
export const visiblePlace = (place: Place | null): Place | null => (place && HIDDEN_PLACES.includes(place) ? null : place);

/** The currencies at the top, less the hidden ones. */
const CURRENCY_SHOWN: Record<Currency, boolean> = { coins: SHOWS.coins, honey: SHOWS.honey, notes: SHOWS.research };
export const SHOWN_CURRENCIES: Currency[] = CURRENCIES.filter((c) => CURRENCY_SHOWN[c]);

/** Where a harvest can't go in this build: to the bees and to Notes when those are hidden. */
export const HIDDEN_USES: HarvestUse[] = [...(SHOWS.honey ? [] : ['bees' as const]), ...(SHOWS.research ? [] : ['notes' as const])];

/** A save as it opens (loaded, or a dev jump): with the switch hidden, anyone resting wakes (option A). */
export const openedGame = (s: GameState, now: number): GameState => (SHOWS.rest ? s : wakeEveryone(s, now));
