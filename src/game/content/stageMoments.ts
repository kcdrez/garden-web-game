// The stage moments of a raised friend (B's slice, batch 2): the lean at the leaves, what they love at the bud. Part of
// the content tables; see ./index.ts. [PLACEHOLDER: all words; Desireé drafts them]

/** Which way a friend leans, chosen at the leaves stage. */
export type Lean = 'sun' | 'shade';

export const STAGE_MOMENTS = {
  /** The leaves stage's question, and the two answers' buttons and card words. */
  leanAsk: 'Toward the sun, or the shade?',
  leans: {
    sun: { button: '☀️ Sun', card: 'Leans toward the sun' },
    shade: { button: '🌙 Shade', card: 'Leans toward the shade' },
  } as Record<Lean, { button: string; card: string }>,
  /** What they might love, one drawn when they're named and told at the bud: `Loves {thing}`. */
  loves: ['warm rain', 'the smell of soil', 'being hummed to', 'a slow morning', 'bees, a little too much', 'puddles'],
  lovesCard: 'Loves {thing}',
};
