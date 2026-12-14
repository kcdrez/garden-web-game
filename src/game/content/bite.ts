// The can (mechanics round, D268; Meadow builds only): dew spent to cut a share of one stage's remaining wait on a friend
// being raised. Once per stage per friend, never stacks. Part of the content tables; see ./index.ts.
// [PLACEHOLDER: all numbers and words; Simon sized 25% / 10 dew (design/sim/2026-12-11-dew-bite.md), KC and Desmond haven't decided]

export const BITE = {
  /** The dew it costs. */
  cost: 10,
  /** The share of the stage's remaining wait it cuts. */
  share: 0.25,
  /** `{cost}` is the dew, `{saves}` the time saved. */
  button: '💧 Pour on the dew · {cost} dew · saves about {saves}',
  /** Why the button is blocked: `{cost}` and `{have}` are dew. */
  tooLittle: 'Needs {cost} dew (the jar has {have})',
  used: 'Already used this stage',
  nothingLeft: 'Nothing left to save',
  toast: '💧 {name} grew a little faster',
};
