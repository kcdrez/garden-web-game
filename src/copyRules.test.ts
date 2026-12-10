// Guard for the copy rules (style guide §4a): an error or toast never ends with a full stop or says `!`,
// and starts with a capital when it starts with a word. And the glossary (D106, D107): no word it retired,
// and the currencies and Water are names after a number. A cheap scan of the source, not a parser: it reads
// one-line string literals after `error:`, `return`, `?` or `:` in the rules, and the first argument of `say(`.

import { describe, expect, it } from 'vitest';

/** The rules' source (plant and gardener words in content.ts / voice.ts are their own voice). */
const RULES = import.meta.glob<string>(['./game/*.ts', '!./game/*.test.ts', '!./game/content.ts', '!./game/voice.ts', '!./game/testing.ts'],
  { query: '?raw', import: 'default', eager: true });
const UI = import.meta.glob<string>(['./ui/**/*.ts', './ui/**/*.tsx', '!./ui/**/*.test.ts'], { query: '?raw', import: 'default', eager: true });

const LITERAL = String.raw`('[^'\n]*'|"[^"\n]*"|` + '`[^`\\n]*`)';
const RULE_MESSAGE = new RegExp(String.raw`(?:error:|return|\?|:)\s*` + LITERAL, 'g');
const SAID = new RegExp(String.raw`say\(\s*` + LITERAL, 'g');

const withoutComments = (code: string): string => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/** The literals a pattern finds, quotes dropped; only ones with a space, so ids and keys (`'ready'`) are skipped. */
function messages(sources: Record<string, string>, pattern: RegExp): string[] {
  const code = Object.values(sources).map(withoutComments).join('\n');
  return [...code.matchAll(pattern)].map((m) => m[1]!.slice(1, -1)).filter((text) => text.includes(' '));
}

/** What breaks the rules in one message, or null. */
function copyBreak(text: string): string | null {
  if (/[.!]$/.test(text)) return 'ends with a stop or !';
  if (/^[a-z]/.test(text)) return 'starts in lower case';
  return null;
}

const breaks = (texts: string[]): string[] => texts.filter((t) => copyBreak(t) !== null);

/** Every source the player reads: the rules, the UI, and the plants' and gardener's words (R1 is spelling, not voice). */
const CONTENT = import.meta.glob<string>(['./game/content.ts', './game/voice.ts'], { query: '?raw', import: 'default', eager: true });
const ALL_TEXT = messages({ ...RULES, ...UI, ...CONTENT }, new RegExp(LITERAL, 'g'))
  // Class names (`gift-chip ripening`, `cup${…}`) aren't words the player reads.
  .filter((t) => !/\b[a-z]+-[a-z]+\b/.test(t) && t.replace(/\$\{[^}]*\}/g, '').includes(' '));

/** Words the glossary retired (D106 R1, R2, R5; D107), and what to say instead. */
const RETIRED: [RegExp, string][] = [
  [/\bcups?\b/, 'the Well has Water for N awake'],
  [/put down roots|grown roots/i, 'Move to the Meadow'],
  [/\bcrops?\b/, 'plant or harvest'],
  [/\bripen(s|ing)\b/, 'a gift grows'],
  [/(\d|\}|more|enough|of) (coins?|honey|notes?|water)\b/, 'Coins, Honey, Notes, Water are names'],
  [/roomy hive|busy bees|\bBees [1-5]\b/i, '🐝 Busy wings, 🐝 Rich comb or 📦 Boxes (D29 slice 1)'],
  [/\bnap(s|ping)\b/i, 'Resting (D153: one rest state)'],
];

/** Each part after a ` · ` is its own short line, so it starts with a capital (D154 d1). */
const lowerAfterDot = (text: string): boolean => / · [a-z]/.test(text);

/** Which retired word a text uses, or null. */
function glossaryMiss(text: string): string | null {
  const hit = RETIRED.find(([pattern]) => pattern.test(text));
  return hit ? `${text} → ${hit[1]}` : null;
}

describe('copy rules for errors and toasts (§4a)', () => {
  it('finds the rule messages it guards', () => {
    expect(messages(RULES, RULE_MESSAGE)).toContain('The Hive is full');
    expect(messages(UI, SAID)).toContain('Too late to undo: the garden changed since');
  });

  it('no rule error ends with a stop or says !, and each starts with a capital', () => {
    expect(breaks(messages(RULES, RULE_MESSAGE))).toEqual([]);
  });

  it('no toast said in the UI ends with a stop or says !, and each starts with a capital', () => {
    expect(breaks(messages(UI, SAID))).toEqual([]);
  });

  it('no player-facing string uses a word the glossary retired (D106, D107)', () => {
    expect(ALL_TEXT.length).toBeGreaterThan(300);
    expect(ALL_TEXT.map(glossaryMiss).filter(Boolean)).toEqual([]);
  });

  it('every part after a ` · ` starts with a capital (D154 d1)', () => {
    expect(ALL_TEXT.filter(lowerAfterDot)).toEqual([]);
    expect(lowerAfterDot('Picked · waiting for a drink')).toBe(true);
    expect(lowerAfterDot('Picked · Waiting for a drink')).toBe(false);
  });

  it('the glossary guard catches the old words', () => {
    expect(glossaryMiss('All 5 cups are taken')).not.toBeNull();
    expect(glossaryMiss('🌳 Put down roots')).not.toBeNull();
    expect(glossaryMiss('Each crop needs some')).not.toBeNull();
    expect(glossaryMiss('This gift is still ripening')).not.toBeNull();
    expect(glossaryMiss('need 3 more coins')).not.toBeNull();
    expect(glossaryMiss('Not enough honey')).not.toBeNull();
    expect(glossaryMiss('🏠 Roomy hive: holds 10 flowers')).not.toBeNull();
    expect(glossaryMiss('Study 🐝 Bees 3 first')).not.toBeNull();
    expect(glossaryMiss('Napping until the Well has room')).not.toBeNull();
    expect(glossaryMiss('🐝 Busy wings 3')).toBeNull();
    expect(glossaryMiss('need 3 more Coins')).toBeNull();
  });

  it('catches a drifting string', () => {
    expect(copyBreak('Not enough Coins.')).not.toBeNull();
    expect(copyBreak('Keep it!')).not.toBeNull();
    expect(copyBreak('not enough coins')).not.toBeNull();
    expect(copyBreak('Not enough Coins')).toBeNull();
  });
});

describe('the chapter mark (D170 item 6, phase-4 spec §2, D173 item 3)', () => {
  // `researchName` is the emoji and title as plain text: on screen a bare 💧 reads as water. Every line that names a level
  // draws the chapter mark instead. Exempt: the dev panel's Learn row, and for now the rules' error toasts (spec places
  // 9–15, next session), which live in src/game, not src/ui.
  it('researchName reaches no screen', () => {
    const users = Object.entries(UI).filter(([path, code]) => !path.startsWith('./ui/dev/') && /\bresearchName\b/.test(code));
    expect(users.map(([path]) => path)).toEqual([]);
  });
});
