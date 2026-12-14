/** Discovery test (D326): the shape table, the three elders, the quirks and every reaction line. Plain data. All [PLACEHOLDER: names last]. */
import { MEADOW_START, VOICE, type PersonalityId } from '../../game/content';

export type Part = 'leaf' | 'petal';
export type Voice = PersonalityId;
export type QuirkId = 'hums' | 'probably' | 'counts' | 'noted';
export type ClaimKind = 'shape' | 'voice' | 'colour' | 'odd';

/** One table for every shape id, so widening later is a data edit. Words are the singular; `plural` is for "your pointed leaves". */
export const SHAPES: Record<Part, { id: string; word: string }[]> = {
  leaf: [{ id: 'round', word: 'round leaf' }, { id: 'pointed', word: 'pointed leaf' }, { id: 'frilly', word: 'frilly leaf' }, { id: 'long', word: 'long leaf' }],
  petal: [{ id: 'round', word: 'round petal' }, { id: 'pointed', word: 'pointed petal' }, { id: 'ruffled', word: 'ruffled petal' }, { id: 'tall', word: 'tall petal' }],
};
export const shapeWord = (part: Part, id: string) => SHAPES[part].find((s) => s.id === id)?.word ?? id;
export const shapePlural = (part: Part, id: string) => (part === 'leaf' ? `${id} leaves` : `${id} petals`);

/** The elders' traits, in MEADOW_START.friends order (Rowan, Linden, Yew). Pointed leaf and tall petal start on nobody. */
const ELDER_SHAPES: { leaf: string; petal: string }[] = [
  { leaf: 'round', petal: 'pointed' },
  { leaf: 'frilly', petal: 'ruffled' },
  { leaf: 'long', petal: 'round' },
];
export const ELDERS = MEADOW_START.friends.map((f, i) => ({ id: `e-${i}`, name: f.name, voice: f.personality, colour: f.colour!, ...ELDER_SHAPES[i] }));

/** [PLACEHOLDER: quirks 1-4 of 8] How each one decorates the child's first words. */
export const QUIRKS: Record<QuirkId, (line: string) => string> = {
  hums: (line) => `Mm-hm. ${line}`,
  probably: (line) => `${line} ...probably.`,
  counts: (line) => `One, two. ${line}`,
  noted: (line) => `${line} Noted.`,
};
export const QUIRK_IDS = Object.keys(QUIRKS) as QuirkId[];

/** A parent claims what the child took, first match wins (spec section 4). `{shape}` is the shape word. */
export const CLAIM_LINES: Record<ClaimKind, Record<Voice, string>> = {
  shape: { spicy: 'Those {shape}? Mine. Obviously.', eager: 'It has my {shape}! Look, look!', generous: 'They have my {shape}. How lovely.' },
  voice: { spicy: 'Hm. It talks like me. Poor thing.', eager: 'It sounds like me! Hi, me!', generous: 'That sounds like me. I do hope that\'s kind.' },
  colour: { spicy: 'Well, the colour\'s clearly mine.', eager: 'That\'s my colour! Nearly!', generous: 'A bit of my colour. It suits them.' },
  odd: { spicy: 'Where did *that* come from? Not me.', eager: 'I don\'t know that one! Who\'s that?', generous: 'That\'s no one I know yet. Hello, you.' },
};
/** The glow beat, said by the nearest parent. */
export const GLOW_LINES: Record<Voice, string> = {
  spicy: 'Show-off.', eager: 'It\'s glowing... is it supposed to glow?', generous: 'It\'s glowing... is it supposed to glow?',
};

export const firstWordsFor = (voice: Voice, pick: number) => VOICE.sprouted[voice][pick % VOICE.sprouted[voice].length];
