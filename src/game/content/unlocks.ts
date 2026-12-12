// Build unlock gating (KC, 2026-12-12; Meadow builds only): dew and nectar open when the second friend blooms, the sun/shade lean ask when
// the third friend reaches the leaves. Part of the content tables; see ./index.ts.
// [PLACEHOLDER: the counts and the words]

export const UNLOCKS = {
  /** Bloomed friends (not elders) it takes to open dew and nectar. */
  jarsAtFriends: 2,
  /** Friends (bloomed, or raised past the sprout) it takes to open the lean ask. */
  leanAtFriends: 3,
  jarsToast: 'Your friends have dew and nectar to share',
};
