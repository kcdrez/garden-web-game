// Test 2's dev presets (plan Step 8 §6): a Meadow ready to pair, and the same Meadow one pair later with the
// seedling open in the clearing, so the hatch can be replayed without waiting. Played with the real rules. Dev-only.

import { FRIENDS, PLANT_COLOURS, type BPlusPace, type PersonalityId, type PlantId } from '../../game/content';
import type { PlantColour } from '../../game/colour';
import type { Mother } from '../../game/mothers';
import { pacedMs } from '../../game/pace';
import { pairingMs, startPairing } from '../../game/pairing';
import type { Play } from './play';
import { HALF_WELL, hiveAndSoil, root, secondPlot, takeGiftsBut, tutorial } from './presetSteps';

/** The colour range's far end for this kind: `side` −1 the low hue end, +1 the high one. */
function farEnd(plant: PlantId, side: -1 | 1): PlantColour {
  const range = PLANT_COLOURS[plant]!;
  const mid = (pair: [number, number]) => Math.round((pair[0] + pair[1]) / 2);
  return { hue: (range.hue + side * range.hueSpread + 360) % 360, saturation: mid(range.saturation), brightness: mid(range.brightness) };
}

/**
 * The five rooted plants (the starting well's 5 seats): 3 radishes and 2 pumpkins, both personalities on each kind,
 * the first radish at the pink end and the first pumpkin at the yellow end so a blend reads. The rest keep their roll.
 */
const MEADOW: { plant: PlantId; personality: PersonalityId; colour?: PlantColour }[] = [
  { plant: 'radish', personality: 'eager', colour: farEnd('radish', -1) },
  { plant: 'pumpkin', personality: 'generous', colour: farEnd('pumpkin', 1) },
  { plant: 'radish', personality: 'generous' },
  { plant: 'pumpkin', personality: 'eager' },
  { plant: 'radish', personality: 'eager' },
];
/** The radish whose gift is left ripe, and the pumpkin it pairs with in `Seedling hatched`. */
const RIPE = 0;
const PARTNER = 1;

/** Set each rooted plant's personality (and colour, where given), not left to the roll. */
const withTraits = (mothers: Mother[]): Mother[] =>
  mothers.map((m, i) => ({ ...m, personality: MEADOW[i].personality, ...(MEADOW[i].colour ? { colour: MEADOW[i].colour } : {}) }));

/** Five awake rooted plants, one ripe gift (a radish), the rest mid-ripening; the clearing empty, two free plots, half a well. */
export function readyToPair(p: Play, pace: BPlusPace): void {
  tutorial(p);
  hiveAndSoil(p);
  for (const { plant } of MEADOW) root(p.water(HALF_WELL), secondPlot(p.s), pace, plant);
  p.do('set personalities and colours', (s) => ({ ok: true, state: { ...s, mothers: withTraits(s.mothers!) } }));
  p.wait(pacedMs(FRIENDS.giftMs, pace, 'gifts'));
  takeGiftsBut(p, pace, RIPE);
  p.wait(pacedMs(FRIENDS.giftMs, pace, 'gifts') / 2).set({ coins: 100 }).water(HALF_WELL);
}

/** The same Meadow one pair later: the pink radish and the yellow pumpkin's seedling open in the clearing, not yet seen. */
export function seedlingHatched(p: Play, pace: BPlusPace): void {
  readyToPair(p, pace);
  p.do('pair them', (s, at) => startPairing(s, RIPE, PARTNER, at, pace, p.rng)).wait(pairingMs(pace)).water(HALF_WELL);
}
