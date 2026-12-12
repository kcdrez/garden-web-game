# Growth stage names (no "Leaves")

Brief: none written (small fast-path request from KC, 2026-12-11). Asked by KC via main session.

## Question
"Leaves · bud in 19s" reads as the plant leaving. Rename the ladder and fix how the timer is shown.
Built now (`src/ui/cradle/labels.ts` STAGE_WORDS, `src/game/stages.ts`): Sprout · Leaves · Bud · Bloom (Bloom is the
end, not a timed stage). Rooted (D127) is a separate, later state; untouched. Code ids (`leaves`) can stay; only words change.

## Goals / non-goals
- Goals: reads as growing, never leaving; a friend's state; works as a noun/label in `Stage · time` and in voice lines
  ("Wren is ___"); they/them; cozy.
- Non-goals: timings, mechanics, new stages, art.

## Ladders (each stage = what the plant is doing right now)
- **A. Growing words:** Sprouting · Unfurling · Budding · Blooming.
  Plays: "Wren is unfurling." Feels: alive, in progress, a little anticipation. Pros: one pattern, all verbs of growth,
  reads naturally in toasts. Cons: "Sprouting" echoes the seed's "sprouts in" (fine, same event); "Unfurling" is a
  slightly long word on a small pill. Resembles: nothing notable.
- **B. -ling names:** Sproutling · Leafling · Budling · Bloom.
  Plays: "Wren is a leafling." Feels: affectionate, like a nickname for a kid. Pros: keeps "leaf" so it is a clear
  step up from Sprout; friend-like. Cons: twee; "Budling" is awkward aloud; Bloom breaks the pattern; they are nouns
  that don't read well in "Stage · time" for later stages.
- **C. Bold, feelings and gestures:** Peeking · Reaching · Blushing · Blooming.
  Plays: "Wren is reaching." Feels: the plant has a personality and wants something (reach for sun, blush before
  flowers). Pros: most "friend", very original. Cons: "Blushing" and "Peeking" are less plain; a new player can't tell
  the order from the words alone (breaks "visible state"); art must match.

## Scoring (3 = best)
| | not-leaving | friend | label/voice fit | cozy | order is clear |
|---|---|---|---|---|---|
| A | 3 | 2 | 3 | 3 | 3 |
| B | 3 | 3 | 1 | 2 | 3 |
| C | 3 | 3 | 2 | 3 | 1 |

## Timer display (works with any ladder)
Problem is "in" beside a noun-ish word. Use an arrow to the next stage, no "in":
- Pill: `🌱 Unfurling · 20s` (unchanged).
- Card row: `🌱 Unfurling → Budding · 20s`.
- Read out: "Wren, unfurling, budding in 20s" (gerunds make "in" read as time, not "leaves in").
Alternative if arrow is unclear: `🌱 Unfurling · 20s to go`.

## Recommendation
A with the arrow row. Plain, consistent, reads as growth, and the order is obvious from the words. C's personality is
better saved for per-plant voice lines than for the stage label.

## Discussion
(none yet)

## Decision
Pending.
