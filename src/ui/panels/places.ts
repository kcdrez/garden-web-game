// The place rail's list (layout pass L3): each place with its tint, whether it's open, and a live
// status that says why to go there. [PLACEHOLDER: status words, until the UI designer's copy pass]

import { PLANTS } from '../../game/content';
import { hiveStatus, type HiveStatus } from '../../game/hive';
import { motherGiftStatus } from '../../game/mothers';
import { almanacOpen, researchStatus } from '../../game/research';
import type { GameState } from '../../game/state';
import { waterAt, wellStatus } from '../../game/well';
import { wellMothers } from '../../game/wellMothers';
import { formatDuration } from '../format';
import type { Place } from '../uiState';

/** `badge`: a small accent count on the entry (ripe gifts). */
export type PlaceInfo = { id: Place; name: string; emoji: string; open: boolean; status: string; badge?: string };

/** The well: its water, and how many mothers drink (or that it's getting bigger). */
function wellLine(s: GameState, now: number): string {
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') return `Getting bigger · ${formatDuration(well.remainingMs)}`;
  const w = waterAt(s, now);
  const mothers = s.mothers?.length ? ` · ${wellMothers(s, now).drinking} of ${s.mothers.length} drink` : '';
  return `${Math.floor(w.amount)}/${w.capacity}${mothers}`;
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
      return hive.nextHoneyInMs === null ? 'Send it flowers' : `Honey in ${formatDuration(hive.nextHoneyInMs)}`;
  }
}

/** The Almanac: locked, studying (time left), or free to study. */
function almanacLine(s: GameState, now: number): string {
  if (!almanacOpen(s)) return 'Opens soon';
  const cur = researchStatus(s, now).current;
  return cur ? `Studying · ${formatDuration(cur.remainingMs)}` : 'Study free';
}

/** The Mothers place, from the first graduation (R2 M1): how many drink, and a 🎁 badge for ripe gifts. */
function mothersPlace(s: GameState, now: number): PlaceInfo[] {
  if (!s.mothers?.length) return [];
  const ripe = s.mothers.filter((m) => motherGiftStatus(s, m, now).kind === 'ripe').length;
  const status = `${wellMothers(s, now).drinking} of ${s.mothers.length} drink`;
  return [{ id: 'mothers', name: 'Mothers', emoji: '💛', open: true, status, badge: ripe ? `🎁 ${ripe}` : undefined }];
}

/** The places in rail order. The fixed ones show from the start so you can see what's coming (a locked one says how to unlock it); Mothers arrives with the first graduation. */
export function placeList(s: GameState, now: number): PlaceInfo[] {
  const hive = hiveStatus(s, now);
  return [
    { id: 'well', name: 'Well', emoji: '🪣', open: true, status: wellLine(s, now) },
    ...mothersPlace(s, now),
    { id: 'bees', name: 'Hive', emoji: '🐝', open: hive.kind !== 'locked', status: hiveLine(hive) },
    { id: 'research', name: 'Almanac', emoji: '📖', open: almanacOpen(s), status: almanacLine(s, now) },
    { id: 'shop', name: 'Shop', emoji: '🛒', open: true, status: 'Seeds' },
  ];
}

/** The place to show: the chosen one, or the well (a place that isn't there, e.g. Mothers after a reset). */
export const shownPlace = (places: PlaceInfo[], chosen: Place): PlaceInfo => places.find((p) => p.id === chosen) ?? places[0];

/** What a locked place says: the hive's unlock, or (the Almanac) the hive being built. */
export function lockedPlaceHint(hive: HiveStatus): string {
  if (hive.kind !== 'locked') return '🔒 Opens when your 🐝 beehive is built: every chapter costs honey.';
  const plant = PLANTS[hive.unlockAfter];
  return `🔒 Unlocks after your first ${plant.emoji} ${plant.name} harvest.`;
}
