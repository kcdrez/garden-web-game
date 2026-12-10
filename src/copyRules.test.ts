// Guard for the copy rules (style guide §4a): an error or toast never ends with a full stop or says `!`,
// and starts with a capital when it starts with a word. A cheap scan of the source, not a parser: it reads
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

  it('catches a drifting string', () => {
    expect(copyBreak('Not enough coins.')).not.toBeNull();
    expect(copyBreak('Keep it!')).not.toBeNull();
    expect(copyBreak('not enough coins')).not.toBeNull();
    expect(copyBreak('Not enough coins')).toBeNull();
  });
});
