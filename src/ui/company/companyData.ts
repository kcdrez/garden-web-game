/** Company garden slice (design/proposals/2026-12-14-company-garden-slice.md): plain data. All [PLACEHOLDER: names last]. */
import { MEADOW_START, type PersonalityId } from '../../game/content';
import type { PlantColour } from '../../game/colour';

export type Kind = 'corn' | 'radish' | 'pumpkin' | 'child';
export type Base = 'tall' | 'shy' | 'sprawler';
export type Size = 'tall' | 'small' | 'wide';

export const SEAT_COUNT = 4;
/** [PLACEHOLDER: pace] About 8 hours between dawns. */
export const DAWN_MS = 8 * 60 * 60 * 1000;

/** One rule per kind, in a sentence on the card. */
export const BASE_SENTENCE: Record<Base, string> = {
  tall: 'Likes a small one beside me; can\'t stand another tall one.',
  shy: 'Wants one quiet side: a wall or an empty seat.',
  sprawler: 'Wants room; happy with an empty seat beside me, or a small friend who doesn\'t mind.',
};
export const SIZE_OF: Record<Base, Size> = { tall: 'tall', shy: 'small', sprawler: 'wide' };
/** [PLACEHOLDER: how the other parent bends the want] */
export const TEMPER: Record<Base, 'tighter' | 'softer'> = { tall: 'tighter', shy: 'tighter', sprawler: 'softer' };
export const MOD_SENTENCE = { tighter: 'Both sides, please.', softer: 'Not fussy, though.' };

/** [PLACEHOLDER: lines] Mood lines. Content reuses VOICE.roots; fretting is new (3 lines, one per voice). */
export const FRET_LINE: Record<PersonalityId, string> = {
  spicy: 'Hm. This is not my spot.',
  eager: 'Um. Can I move? Can I?',
  generous: 'I\'ll manage. I\'d just like some room.',
};

/** The three starting friends: the elders' names, voices and colours, as corn, radish and pumpkin (the elders are all corn today). */
export const START: { kind: Exclude<Kind, 'child'>; base: Base }[] = [
  { kind: 'corn', base: 'tall' }, { kind: 'radish', base: 'shy' }, { kind: 'pumpkin', base: 'sprawler' },
];
export const START_FRIENDS = MEADOW_START.friends.map((f): { name: string; voice: PersonalityId; colour: PlantColour } =>
  ({ name: f.name, voice: f.personality, colour: f.colour! }));
