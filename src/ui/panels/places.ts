// The place rail's list (layout pass L3): each place with its tint, whether it's open, and a live
// status that says why to go there. [PLACEHOLDER: status words, until the UI designer's copy pass]

import { HIVE } from '../../game/content';
import { linkIfThere, withPlaceLink, type LinkedText } from '../common/links';
import { hiveStatus, type HiveStatus } from '../../game/hive';
import { motherGiftStatus } from '../../game/mothers';
import { pairingEndsAt } from '../../game/pairing';
import { almanacOpen, researchStatus } from '../../game/research';
import { hasUnmetSeedling } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import { waterAt, wellStatus } from '../../game/well';
import { wellMothers } from '../../game/wellMothers';
import { formatDuration } from '../format';
import { awakeCountText } from '../mothers/stateWords';
import { pollinatingText } from '../pairing/labels';
import type { Place } from '../uiState';
import { PLACE_NAMES } from './placeNames';
import type { SeedsPick } from './seedsStatus';
import { HIDDEN_PLACES, SHOWS } from '../../mode';

/**
 * `gifts`: ripe gifts waiting there; while there are any, the entry shows a gift chip instead of its status (KC #39).
 * `pick`: the Seeds entry's status in two parts with its sentence (D47).
 * `seedling`: an unmet seedling waits in a nursery spot; its chip wins over ripe gifts (hatch spec §3).
 * `ready`: the Garden tab's `✓ Ready` and `✓ Gift` pips on the bed (D120).
 */
export type PlaceInfo = {
  id: Place; name: string; emoji: string; open: boolean; status: string; gifts?: number; pick?: SeedsPick; seedling?: boolean; ready?: number;
};

/** What a screen reader hears for the gift chip ("3 gifts ready"); the chip itself shows "🎁 3 ready". */
export const giftsReadyLabel = (n: number): string => `${n} ${n === 1 ? 'gift' : 'gifts'} ready`;

/** The well: its water, or that it's getting bigger. Who's awake is the Meadow's line (D90). */
function wellLine(s: GameState, now: number): string {
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') return `Getting bigger · ${formatDuration(well.remainingMs)}`;
  const w = waterAt(s, now);
  return `${Math.floor(w.amount)}/${w.capacity}`;
}

/** The hive: locked, to build, building, idle, or the next honey. */
function hiveLine(hive: HiveStatus): string {
  switch (hive.kind) {
    case 'locked':
      return 'Opens soon';
    case 'available':
      return 'Ready to build';
    case 'building':
      return `Building · ${formatDuration(hive.remainingMs)}`;
    case 'built':
      return hive.nextHoneyInMs === null ? 'No flowers yet' : `Honey in ${formatDuration(hive.nextHoneyInMs)}`;
  }
}

/** The Almanac: locked, studying (time left), or free: pick a chapter (KC, neutral language Q5). */
function almanacLine(s: GameState, now: number): string {
  if (!almanacOpen(s)) return 'Opens soon';
  const cur = researchStatus(s, now).current;
  return cur ? `Studying · ${formatDuration(cur.remainingMs)}` : 'Pick a chapter';
}

/** The Meadow (D56): shown from the start, locked until the first graduation; then how many are awake, and how many gifts are ripe. */
function meadowPlace(s: GameState, now: number): PlaceInfo {
  const names = { id: 'mothers' as const, ...PLACE_NAMES.mothers };
  if (!s.mothers?.length) return { ...names, open: false, status: 'Opens soon' };
  const ripe = SHOWS.gifts ? s.mothers.filter((m) => motherGiftStatus(s, m, now).kind === 'ripe').length : 0;
  const seedling = hasUnmetSeedling(s);
  return { ...names, open: true, status: meadowLine(s, now), gifts: ripe, seedling };
}

/** The Meadow's words: `Pollinating · 40s` while a bee is at work (test 2), else how many are awake (none with the switch hidden). */
function meadowLine(s: GameState, now: number): string {
  const ends = pairingEndsAt(s);
  if (ends !== null) return pollinatingText(Math.max(0, ends - now));
  return SHOWS.rest ? awakeCountText(wellMothers(s, now).drinking, s.mothers!.length) : '';
}

/**
 * The places in rail order. They all show from the start so you can see what's coming (a locked one says how to unlock it),
 * except those of a system this build hides.
 */
export function placeList(s: GameState, now: number): PlaceInfo[] {
  return allPlaces(s, now).filter((p) => !HIDDEN_PLACES.includes(p.id));
}

/** Every place, in rail order. */
function allPlaces(s: GameState, now: number): PlaceInfo[] {
  const hive = hiveStatus(s, now);
  return [
    { id: 'well', ...PLACE_NAMES.well, open: true, status: wellLine(s, now) },
    { id: 'bees', ...PLACE_NAMES.bees, open: hive.kind !== 'locked', status: hiveLine(hive) },
    { id: 'research', ...PLACE_NAMES.research, open: almanacOpen(s), status: almanacLine(s, now) },
    // The Meadow last (#112, D67).
    meadowPlace(s, now),
  ];
}

/** The place to show: the chosen one, or the well (a place that isn't on this rail, e.g. Seeds on a phone). */
export const shownPlace = (places: PlaceInfo[], chosen: Place): PlaceInfo => places.find((p) => p.id === chosen) ?? places[0];

/**
 * A locked place's lock line (#62): only its own gate, the same words from the first minute until it
 * opens; the chain lives in the link (one hop, #33). The Almanac points at the Hive; the Hive at the
 * flower whose bloom opens it (its seed in the tray once it's there, D40, D65); the Meadow what opens it, no link (D68,
 * D140: the condition first; what it's for is its about line).
 */
export function lockedPlaceHint(place: Place, s: GameState): LinkedText {
  if (place === 'mothers') return { before: 'Opens when a plant you keep is ready to move.' };
  if (place === 'research') return withPlaceLink('Opens when your ', 'bees', ' is built.');
  return linkIfThere(s, 'Opens when your first ', { to: 'seed', plant: HIVE.opensWithBloom, lower: true }, ' blooms.');
}
