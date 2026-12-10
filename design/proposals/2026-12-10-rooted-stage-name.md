# The kept plant's third stage: keep `Rooted`, or rename? (2026-12-10)

**Question.** KC (2026-12-10, after #186 / D126): "I'd like to consider renaming to settled or something. Run it by the
team if there's a better fit." Stages today: **Young → Grown → Rooted** (Rooted = lives in the Meadow).
No brief in `design/briefs/` (a word check from KC via the main session). Context: [D107](../open-questions.md) (the act
is `🌳 Move to the Meadow`, the label stayed `Rooted`), [D126](../open-questions.md) (parents stay in their spots, the bee
travels: the walk contradiction is gone), [#186](../ui/2026-12-09-kc-feedback-l3.md), word rules in
[friends words](2026-12-11-friends-words.md) ("Stage words"), [neutral language](2026-12-09-neutral-language-and-names.md),
D106 [glossary](../ui/2026-12-10-glossary.md). One word, one job; "Friend" is never a stage.

**Where the word is seen today.** Only one built string: their details' kind line, `Generous radish · Rooted · ☀️ Awake`
(`src/ui/mothers/RootedState.tsx`). Echoes: the voice line `Roots, go!` (Eager, `content.ts` `roots`), the 🌳 on the
move button and toast. Planned: lock/hint lines for line seeds and pairing ("needs a ___ plant", "their seeds, once
___"), the glossary and style guide. The Grown row already says `🌿 Grown · to the Meadow in 2d 4h`; the Well's lines
and the move lock line say "move", not "roots" (D107).

| Word | Row after Young, Grown | "needs a ___ plant" | Meadow-as-home, cozy | Clashes | Implies anything false? |
|---|---|---|---|---|---|
| **Rooted** (keep) | `Young · Grown · Rooted`: three plant words, a clear growth line | ✅ "needs a rooted plant", "once rooted" | ✅ belonging, holding on; 🌳 and `Roots, go!` already carry it | none (code `root`/`graduate` only) | Permanence, which is now true (D126: they stay put, live there for good). "Getting stronger" (KC's D107 reading) is also true: gifts, pairing, line seeds |
| **Settled** (KC's idea) | `Young · Grown · Settled` reads as a *person's* life (young, grown up, settled down): the plant's chapter becomes a human one | ⚠️ "needs a settled plant" is flat; "settled" also means paid / decided | ✅ "settled in" is warm | ⚠️ sits next to the rest states: `Settled · 🌙 Resting` doubles the calm, `Settled · ☀️ Awake` half-contradicts. Code has `settle()` (the clock catch-up): not player-facing, but a dev trap | ⚠️ "settled down" hints *done*: done growing, done with adventures, middle age. Wrong if the end game gives them more to do |
| **At home** (`Home`) | `Young · Grown · Home` mixes ages with a place | ⚠️ "needs a plant at home" is ambiguous (whose home? the garden is home too) | ✅ the warmest | ❌ already used: the Meadow is "A home for plants you keep", the Herb pot is "A home for an herb" | none |
| **Bold: no third word.** The place is the stage: in the Meadow their line is just `Generous radish · ☀️ Awake` | Young and Grown stay; the Meadow itself says the rest | ✅ "needs a plant in the Meadow", "their seeds, once in the Meadow" | ✅ the Meadow *is* their home, said once | none; one fewer word to learn (one word, one job: Meadow) | none. Con: lock lines get longer; "the rooted ones" stops being a short way to talk about them, and the voice line `Roots, go!` loses its echo (keep it as flavour, or rewrite) |

**Recommendation: keep `Rooted`.** D126 removed the only thing that made it untrue; now it's the most honest and the
most *plant* of the options, it reads as the last step of a growth line, works as an adjective, and the 🌳 button and
`Roots, go!` already set it up. `Settled` is warm but human-shaped, weaker as an adjective, sits awkwardly beside
Awake/Resting, and whispers "done". Runner-up: the bold option, if KC wants one fewer word in the game; it costs a
little length in lock lines. `Home` is out (taken).

**Strings that change if KC renames** (code identifiers `Rooted*`, `rooted`, `firstRooted` stay):
- `src/ui/mothers/RootedState.tsx`: ` · Rooted · ` → ` · Settled · ` (or dropped, bold option)
- `src/game/content.ts` voice `roots.eager`: `Look at all this space! Roots, go!` (fine for Settled as flavour; rewrite only
  if KC wants no roots at all)
- dev preset label `First rooted` (dev-only, optional)
- design copy: glossary R5 row and its capitalisation examples (`Rooted`), friends-words "Stage words" heading and the
  personality table's "once rooted", style guide rows (§ Meadow marks, `--meadow-art`, speaking plants), hatch spec
  ("as a rooted plant's kind line"), and any lock/hint lines written for line seeds and pairing

## Discussion

## Decision
**KC, 2026-12-10: keep Rooted and add 🌳** (D127): `Generous radish · 🌳 Rooted · ☀️ Awake`, so the three stages read 🌱 Young · 🌿 Grown · 🌳 Rooted. The artist's suggestion. Rejected: Settled, Home, no third word (reasons in the table above).
