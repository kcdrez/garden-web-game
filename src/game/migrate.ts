// Save upgrades: an older save shape in, today's GameState out (or null to start fresh). Pure.

import { POT, TUTORIAL } from './content';
import type { HiveState } from './hive';
import type { GameState } from './state';
import { tutorialDone } from './tutorial';

type SaveV22 = Omit<GameState, 'version' | 'clearing' | 'seedlings'> & { version: 22 };
type SaveV21 = Omit<SaveV22, 'version' | 'giftSeeds' | 'hive'> & { version: 21; hive: Omit<HiveState, 'unlocked'> };
type SaveV20 = Omit<SaveV21, 'version' | 'loosePots' | 'potBuild'> & { version: 20 };

/**
 * v20 → v21 (D52 pots): pots already on the bed count as owned. A save that learned 🌿 Herbs 1
 * before the gift existed and has no pot gets it now. [PLACEHOLDER: gift on migration, so no
 * player with Herbs 1 is left with no pot and a 150 🪙 first build]
 */
function fromV20(s: SaveV20): SaveV21 {
  const gift = s.research.done.includes(POT.giftWith) && !s.pots.some(Boolean) ? 1 : 0;
  return { ...s, version: 21, loosePots: gift, potBuild: null };
}

/** The seeds a save keeps showing: lettuce left the starting seeds (D61); mid-tutorial, only its seeds (D62). Seeds in hand stay. */
function keptSeeds(s: SaveV22): GameState['seedsSeen'] {
  const done = tutorialDone(s);
  return s.seedsSeen.filter((id) => s.seeds[id] > 0 || (id !== 'lettuce' && (done || TUTORIAL.seeds.includes(id))));
}

/**
 * v21 → v22 (the three-crop tutorial, D61–D65): no gift seeds yet. A save past the first pumpkin had
 * the hive open under the old rule, so it stays open; the rest wait for a sunflower's bloom.
 */
function fromV21(old: SaveV21): SaveV22 {
  const s: SaveV22 = {
    ...old, version: 22, giftSeeds: [], hive: { ...old.hive, unlocked: old.harvested[TUTORIAL.endsWith] > 0 },
  };
  return { ...s, seedsSeen: keptSeeds(s) };
}

/**
 * v22 → v23 (test 2, pairing and the hatch; D105: the Meadow carries over, no wipe): an empty clearing, no
 * seedlings, and the hybrid in the seed and harvest counts.
 */
function fromV22(old: SaveV22): GameState {
  return {
    ...old, version: 23, clearing: null, seedlings: [],
    seeds: { ...old.seeds, hybrid: 0 }, harvested: { ...old.harvested, hybrid: 0 },
  };
}

/** Today's save from a parsed one, or null when it's too old (KC, 2026-12-09 and 12-10: no migration before v20). */
export function migrateSave(raw: { version?: number }): GameState | null {
  if (raw.version === 23) return raw as GameState;
  if (raw.version === 22) return fromV22(raw as SaveV22);
  if (raw.version === 21) return fromV22(fromV21(raw as SaveV21));
  if (raw.version === 20) return fromV22(fromV21(fromV20(raw as SaveV20)));
  return null;
}
