// Words and small derived values for the garden views.

import type { CSSProperties } from 'react';
import { CHAPTERS, GARDEN, PLANTS, RESEARCH, TUTORIAL, type PlantDef, type PlantId, type PersonalityId, type ResearchId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import type { HarvestChoice } from '../../game/harvestChoices';
import type { SeedShortfall } from '../../game/seeds';
import type { SeedTab } from '../../game/seedTabs';
import { formatDuration } from '../format';
import { likeParentText } from '../friends/labels';
import { withPlaceLink, type LinkedText } from '../common/links';
import { coinCount, moreCoins } from './needLines';
import { seedNewLine } from './seedingLabels';

/**
 * An empty plot's tag (D144: a pill holds a number and nothing else): the ghost sprite says "plant here", so a tag only
 * beside chives, the water planting costs there, `−3 💧` (minus first, §4a). A cost pill, confirmed by the artist
 * (consistency audit, Decision, 2026-12-10).
 */
export const emptyTagText = (chivesWater: number | null): string | null => (chivesWater === null ? null : `−${chivesWater} 💧`);

/**
 * An empty plot's name for screen readers (the ghost is hidden): `Plant radish`, `Plant carrot, 3 Water`. While the
 * unlock sign is on, plain soil whose tap turns the sign off: `Empty plot, back to your seeds` (D173 item 2, phase 4 P2),
 * with `, chives help here` when the chives badge shows (Arthur's P2 call).
 */
export function emptyPlotLabel(def: PlantDef | null, chivesWater: number | null, signOn = false): string | undefined {
  if (signOn) return `Empty plot${chivesWater === null ? '' : ', chives help here'}, back to your seeds`;
  if (!def) return 'Empty plot'; // nothing picked, the shop hidden (D211)
  if (def.kind === 'herb') return undefined;
  return `Plant ${def.name.toLowerCase()}${chivesWater === null ? '' : `, ${chivesWater} Water`}`;
}

/** A fruit plant between fruits (regrowing, or waiting for its drink). */
export const FRUIT_PLANT_ICON = '🌳';

/** A growing plot's icon: a fruit plant regrowing is a 🌳; otherwise 🌱, then 🌿 past halfway. */
export function growingIcon(def: PlantDef, picks: number | undefined, progress: number): string {
  if (def.kind === 'fruit' && picks) return FRUIT_PLANT_ICON;
  return progress < 0.5 ? '🌱' : '🌿';
}

/** A waiting fruit's tag: the drink's cost, `−5 💧` (U+2212; the mirror of a ready tile's `+4 🪙`), at every size. */
export const drinkTagText = (cost: number): string => `−${cost} 💧`;

/** The drink button: `Water · 5 💧`, or disabled `Need 5 💧` when the well hasn't got it (Care box pattern). */
export const drinkButtonText = (cost: number, short: boolean): string => (short ? `Need ${cost} 💧` : `Water · ${cost} 💧`);

/** The drink row's words: `Water the strawberry` (the Care box's `Water Pip`). */
export const drinkRowText = (def: PlantDef): string => `Water the ${def.name.toLowerCase()}`;

/** The drink button, read out: `Water the strawberry, costs 5 Water` / `Water the strawberry: need 5 Water`. */
export const drinkButtonLabel = (what: string, cost: number, short: boolean): string =>
  short ? `${what}: need ${cost} Water` : `${what}, costs ${cost} Water`;

/** A waiting fruit's tile, read out as what the tap does: `Water the strawberry, 5 Water`; short: `Strawberry, waiting for a drink: need 5 Water`. */
export const waitingPlotLabel = (def: PlantDef, cost: number, short: boolean): string =>
  short ? `${def.name}, waiting for a drink: need ${cost} Water` : `${drinkRowText(def)}, ${cost} Water`;

/** Under a waiting fruit's name in its details. [PLACEHOLDER: words] */
export const WAITING_SUBLINE = 'Picked · Waiting for a drink';

/**
 * What the drink brings, under the drink row: `Next pick: 🪙 47 in 15m.` No emoji before the colon: its side
 * bearing left a gap there.
 */
export const drinkEffectText = (def: PlantDef): string =>
  `Next pick: 🪙 ${def.sellPrice} in ${formatDuration(def.regrowMs ?? def.growMs)}`;

/** The herb a full pot shows; a growing one is a 🌱. */
export const potIcon = (plant: PlantId, full: boolean): string => (full ? PLANTS[plant].emoji : '🌱');

/** What one tap on a ready plot gives, on its tile: `+4 🪙`, `+3 🍯`, `+8 📖`. */
export const gainText = (amount: number, use: HarvestUse): string => `+${amount} ${USE_EMOJI[use]}`;

const USE_EMOJI: Record<HarvestUse, string> = { sell: '🪙', bees: '🍯', notes: '📖' };

/** A take button's subline: what it gives (`+4 🪙`); the Hive's says the honey comes later, no number (D175 item 5, H1). */
export const takeSubline = (amount: number, use: HarvestUse): string => (use === 'bees' ? 'Honey later' : gainText(amount, use));

/** Where a harvest goes, by its place's name (D44: the Hive, as everywhere else); no icon, the gain under it carries the unit (D59). */
export const TAKE_LABEL: Record<HarvestUse, string> = { sell: 'Sell', bees: 'Hive', notes: 'Notes' };

/** The one guide line when a plot first has a new choice; the New pill goes before it (#77, D44). No links: you're mid-harvest. */
const NEW_CHOICE_LINE: Record<Exclude<HarvestChoice, 'seed'>, string> = {
  sell: '',
  bees: 'Flowers can go to the 🐝 Hive. The bees make 🍯 Honey from them.',
  notes: 'Any harvest can now go to the Almanac as 📖 Notes, or be sold for 🪙 Coins.',
  stay: "Keep a plant instead of harvesting it. They'll get a name and bring gifts.",
};

/** A new choice's guide line; going to seed's names the kind it gives (`child`). */
export const newChoiceLine = (choice: HarvestChoice, child: PlantId | null): string =>
  choice === 'seed' ? (child ? seedNewLine(child) : '') : NEW_CHOICE_LINE[choice];

/** The keep button (W1): `Keep this radish`. */
export const keepLabel = (def: PlantDef): string => `Keep this ${def.name.toLowerCase()}`;
/** Its subline (W1, the form that fits one line at 390px). */
export const KEEP_SUBLINE = 'Stays here · Gets a name · Brings gifts';

/** A ready crop's details title: `Radish is ready`. */
export const readyTitle = (def: PlantDef): string => `${def.name} is ready`;

/** The growing box's countdown label: a label whose value sits apart on the right ends with a colon (D154 e). */
export const READY_IN = 'Ready in:';

/** Under a growing crop's name: `Growing`, or with basil's help (one line at 360px, D144). */
export const growingSubline = (boosted: boolean): string => (boosted ? 'Growing · 🌿 Basil helps' : 'Growing');

/**
 * D16's rule, said the same way on every plant and pot (D150): a plant gives its seed back until it first gives you
 * something. After that, Dig up says nothing comes back, and why. Artist's final words (2026-12-10): the reason first,
 * in KC's comma shape; 245px of the subline's 292px at 360px.
 */
export const DIG_UP_GIVEN = 'It already gave, so nothing comes back';

/** Dig up's subline on a plot or pot: the seed comes back (KC's words, D150; 272px of the button's 292px at 360px), or D16's after line. */
export const digUpSubline = (seedBack: boolean): string => (seedBack ? 'The seed comes back, the Water does not' : DIG_UP_GIVEN);

/** Dig up's subline on a seed head: it gave its harvest up for the seed, so nothing comes back (D76). */
export const DIG_UP_NOTHING_BACK = 'Frees the plot · Nothing comes back';

/**
 * A packet's classes: selected; short (coins short or the well too small: dashed, still selectable, D36), plus `short-coins`
 * when it's coins, so only that price takes the warning colour (D121); `gift` while a gift that just landed pops in (once, D62).
 */
export const packetClass = (selected: boolean, short: SeedShortfall | null, gift = false): string =>
  `packet${selected ? ' selected' : ''}${short ? ` short short-${short.kind}` : ''}${gift ? ' gift' : ''}`;

/** Said after a packet's name when its kind can be kept (#137), as its keep heart shows. */
export const CAN_BE_KEPT = ', can be kept';

/**
 * A packet's name for screen readers, with what it's short of: `Turnip, 12 Coins, need 3 more Coins`,
 * `Radish, 1 Coin, can be kept` (`keepable`: its keep heart shows, D103).
 */
export function packetLabel(def: PlantDef, short: SeedShortfall | null, keepable: boolean): string {
  const base = `${def.name}, ${coinCount(def.seedPrice)}${keepable ? CAN_BE_KEPT : ''}`;
  if (!short) return base;
  return `${base}, ${short.kind === 'coins' ? `need ${moreCoins(short.missing)}` : 'Well too small'}`;
}

/** A line packet's name for screen readers: `Pip's pumpkin seeds, 3 left, can be kept` (a line's kind always can). */
export const linePacketLabel = (name: string, kind: string, left: number, personality: PersonalityId): string =>
  `${name}'s ${kind.toLowerCase()} seeds, ${left} left, ${likeParentText(personality, name)}${CAN_BE_KEPT}`;

/** A seedling packet's name for screen readers (hatch spec §5): `Pip and Moss's seedling, hybrid, can be kept`. */
export const seedlingPacketLabel = (name: string, what: string, keepable: boolean): string =>
  `${name}, ${what.toLowerCase()}${keepable ? CAN_BE_KEPT : ''}`;

/** The tab the tray shows: the picked one, or the first with seeds if that one has none yet. */
export const trayTab = (picked: SeedTab, tabs: SeedTab[]): SeedTab => (tabs.includes(picked) ? picked : tabs[0] ?? picked);

/** Where the locked meadow sits on the bed: the columns of the area 🌱 Soil 2 opens, every row. */
export function meadowArea(): CSSProperties {
  const cols = Array.from({ length: GARDEN.columns }, (_, c) => c).filter((c) => GARDEN.areaOf(c) !== 0);
  const rows = GARDEN.size / GARDEN.columns;
  return { gridColumn: `${cols[0] + 1} / ${cols[cols.length - 1] + 2}`, gridRow: `1 / span ${rows}` };
}

/** How many plots the fenced land adds (the tiles outside area 0): `Adds 6 more plots` (#167; one line, D144 / #187). */
export function lockedLandSub(): string {
  const n = Array.from({ length: GARDEN.size }, (_, i) => i).filter((i) => GARDEN.areaOf(i) !== 0).length;
  return `Adds ${n} more plot${n === 1 ? '' : 's'}`;
}

/** The fenced land's name for screen readers: `More land, locked: opens with Soil 2. Show details.` */
export function lockedLandLabel(id: ResearchId): string {
  const level = RESEARCH[id];
  return `More land, locked: opens with ${CHAPTERS[level.chapter].name} ${level.level}. Show details.`;
}

/**
 * A plot to clear's tag: the cost alone, minus first, at every width (D144 item 3): `−500 🪙`. The rocks say "clear";
 * the verb is on the button inside. No 🔨: busy shows in the builder chip and the details.
 */
export const clearTagText = (cost: number): string => `−${cost} 🪙`;

/** A plot to clear's details head (#94): the thing, and what clearing gives (#168); the builder's row says what the job is. */
export const ROCKY_PLOT = { face: '🪨', title: 'Rocky plot', sub: 'Clear it to plant here' };

/** A plot to clear, read out in full words whatever the tag shows (and, unlike the tag, that the builder is busy). */
export const clearTileLabel = (cost: number, busy: boolean): string =>
  `Clear this plot, ${cost} Coins${busy ? ', builder busy' : ''}`;

/** A held plot, read out: `Plot, opens when your first pumpkin comes in`. */
export const HELD_PLOT_LABEL = `Plot, opens when your first ${PLANTS[TUTORIAL.endsWith].name.toLowerCase()} comes in`;

/** The ready flower's note before the Hive is started (D65, D174): `This sunflower can wait in bloom until you start your [🐝 Hive].` */
export const waitForHiveText = (def: PlantDef): LinkedText =>
  withPlaceLink(`This ${def.name.toLowerCase()} can wait in bloom until you start your `, 'bees', '.');

/** A ready plot's words for screen readers when the bee rests on it (D65). */
export const BEE_RESTING = 'A bee is resting on it.';
