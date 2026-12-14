// Open-handed friends (D273; Meadow builds only): a friend whose lean was never answered gives dew or nectar (the player's pick each
// visit) at a smaller bite, and can settle on a lean later. Part of the content tables; see ./index.ts.
// [PLACEHOLDER: the smaller bite and all words; Simon sizes the bite, Desireé drafts the words]

export const OPEN_HANDED = {
  /** What one gather gives from an open-handed friend (a leaned friend gives the jar's `perGather`). */
  perGather: 2,
  tag: 'Open-handed',
  hint: 'Open-handed: pick dew or nectar each visit (a smaller share)',
  settleButton: 'Settle later',
  settleHint: 'Pick a lean (sun or shade) for good',
  sunChoice: '☀ Sun · shares nectar',
  shadeChoice: '🌙 Shade · shares dew',
  cancel: 'Back',
  /** `{name}` is the friend, `{gives}` dew or nectar. */
  settledToast: 'From now on, {name} shares {gives}.',
};
