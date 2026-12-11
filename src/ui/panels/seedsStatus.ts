// The Seeds rail entry's status line (desktop B, D47): what a tap on an empty plot plants, so the
// pick stays in view while another place is open. Pure: game and pick in, words out.

import { PLANTS, type PlantDef } from '../../game/content';
import { pouchOf } from '../../game/lineSeeds';
import { hasEmptyPot } from '../../game/pots';
import { seedCoinsShort } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { moreCoins } from '../garden/needLines';
import { parentNames } from '../pairing/labels';
import { activeLine, activeSeedling, type UiState } from '../uiState';

/** The plant part (`🫜 Radish`, `Pip's 🎃`, `🌱 Pip × Moss`), its detail (`Need a 🪴 pot`, shown on line 2; empty for none) and the screen-reader sentence. */
export type SeedsPick = { plant: string; detail: string; words: string };


/** A picked line with seeds in her pouch: `Pip's 🎃`; only the sentence counts them (D91). */
function linePick(s: GameState, index: number): SeedsPick {
  const m = s.mothers![index];
  const def = PLANTS[m.plant];
  const left = pouchOf(m);
  return { plant: `${m.name}'s ${def.emoji}`, detail: '', words: `Picked: ${m.name}'s ${def.name.toLowerCase()}, ${left} left.` };
}

/**
 * A picked seedling (test 2): `🌱 Pip × Moss`, the seedling's own name (hatch spec). The 🌱 goes first, so a long pair cut
 * off with `…` in the 96px rail slot still shows what it is (artist spot-check, 2026-12-10).
 */
function seedlingPick(s: GameState, index: number): SeedsPick {
  const [a, b] = parentNames(s, s.seedlings[index].parents);
  return { plant: `🌱 ${a} × ${b}`, detail: '', words: `Picked: ${a} and ${b}'s seedling.` };
}

/**
 * The detail and the sentence's end for a shop seed, first match wins (desktop-fit "Seeds status line"). The rail shows
 * the pick alone (D143, D144): a well too small and coins short are said by the plot tap and the seed card, so only the
 * sentence keeps them. `Need a 🪴 pot` stays shown: no tap says it yet (a plot tap with an herb says "Herbs grow in
 * pots"). One you own: the sentence counts them (D91).
 */
function seedDetail(s: GameState, def: PlantDef, now: number): { detail: string; words: string } {
  const coins = seedCoinsShort(s, def.id);
  if (def.waterCost > waterAt(s, now).capacity) return { detail: '', words: '; your Well is too small.' };
  if (coins > 0) return { detail: '', words: `, need ${moreCoins(coins)}.` };
  if (def.kind === 'herb' && !hasEmptyPot(s)) return { detail: 'Need a 🪴 pot', words: ', needs an empty pot.' };
  const owned = s.seeds[def.id];
  if (owned > 0) return { detail: '', words: `, ${owned} left.` };
  return { detail: '', words: '.' };
}

/** Nothing picked, with the shop hidden (D211): a plot tap plants nothing. */
const NO_PICK: SeedsPick = { plant: '', detail: '', words: '' };

/** What a plot tap plants now: the picked seedling, the picked line while her pouch has seeds, else the picked seed (none with the `shop` hidden). */
export function seedsPick(s: GameState, ui: Pick<UiState, 'selectedSeed' | 'picked'>, now: number, shop = true): SeedsPick {
  const seedling = activeSeedling(s, ui);
  if (seedling !== null) return seedlingPick(s, seedling);
  const line = activeLine(s, ui);
  if (line !== null) return linePick(s, line);
  if (!shop) return NO_PICK;
  const def = PLANTS[ui.selectedSeed];
  const { detail, words } = seedDetail(s, def, now);
  return { plant: `${def.emoji} ${def.name}`, detail, words: `Picked: ${def.name}${words}` };
}
