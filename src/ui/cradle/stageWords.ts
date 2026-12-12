// The growth ladder's words, in one place (KC, 2026-12-11): Pod → Seed → Sprout → Leafling → Bud → Bloom, each step's
// action leading to the next. Code ids stay (`leaves` shows as Leafling). [PLACEHOLDER: words; KC may swap a verb]

import { formatDuration, spokenDuration } from '../format';

export type LadderStep = 'pod' | 'seed' | 'sprout' | 'leaves' | 'bud' | 'bloom';

const LADDER: Record<LadderStep, { noun: string; action?: string; next?: LadderStep }> = {
  pod: { noun: 'Pod', action: 'pollinating', next: 'seed' },
  seed: { noun: 'Seed', action: 'cracking open', next: 'sprout' },
  sprout: { noun: 'Sprout', action: 'stretching', next: 'leaves' },
  leaves: { noun: 'Leafling', action: 'growing', next: 'bud' },
  bud: { noun: 'Bud', action: 'opening', next: 'bloom' },
  bloom: { noun: 'Bloom' },
};

/** A step's noun: `Leafling`. */
export const stageNoun = (step: LadderStep): string => LADDER[step].noun;

/** The step's action and what it leads to, with the time: `growing → Bud · 20s`; Bloom: `in bloom`. */
export function stageActionLine(step: LadderStep, ms: number): string {
  const { action, next } = LADDER[step];
  return next ? `${action} → ${LADDER[next].noun} · ${formatDuration(ms)}` : 'in bloom';
}

/** The step and its action line as one: `Pod · pollinating → Seed · 40s`. */
export const stageHeadText = (step: LadderStep, ms: number): string => `${stageNoun(step)} · ${stageActionLine(step, ms)}`;

const article = (word: string): string => (/^[aeiou]/.test(word) ? 'an' : 'a');

/** A step read out: `Wren, a leafling, growing into a bud in 20 seconds.` */
export function stageSpoken(name: string, step: LadderStep, ms: number): string {
  const { noun, action, next } = LADDER[step];
  const me = noun.toLowerCase();
  if (!next) return `${name}, in bloom.`;
  const to = LADDER[next].noun.toLowerCase();
  return `${name}, ${article(me)} ${me}, ${action} into ${article(to)} ${to} in ${spokenDuration(ms)}.`;
}
