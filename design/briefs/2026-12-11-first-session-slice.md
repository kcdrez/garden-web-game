# Brief: the first session's thin slice (option B), in Devin batches

**Date:** 2026-12-11 · **By:** Paige (PM) · **For:** Devin (builds), Arthur (glance only; placeholder art, D215)
**Status:** Approved (PM scoping, KC can override; D263) · In build: batch 1 first.
**Note (PM, 2026-12-11, at 885d85d):** batches 3–4 below are out of date. Pests now land by stage, away or here (D264,
replaces "only while open"); tending, marks and the cascade wait on KC (#114–#116). Paige rewrites batches 3–4 here
once KC answers; batches 1–2 stand.
**Links:** [parent brief](2026-12-11-first-session-and-care.md) ·
[Desire's proposal](../proposals/2026-12-11-first-session-and-care.md) (option B, its slice, and "Pests that slow, not
pause") · [Simon's run](../sim/2026-12-11-first-session.md) (c52b851) · KC's picks [D257–D262](../open-questions.md) ·
open: [#112, #113](../open-questions.md)

## Intent
KC (D257): "B, tend them while they grow". Build the smallest version of B that KC can play from a fresh save to
~5 min and say: "I watched Plum grow up, something happened at each stage, and I looked after them."

## Who and why now
KC, on a fresh Meadow save. This is the heart (*plants that feel like friends*) failing in the first session (#110), so
it comes before the real-day core comparison (D240, held).

## What success feels like
- Each friend from Plum on has a stage you can see change, and something of theirs happens in it (a choice, a line, a
  pest to tend).
- The second sprout feels clearly longer than the first; the waits rise, and each one has something in it.
- Tending leaves a mark you can see (the ladybug) or a fact you found (how they drink). Not tending costs a little time,
  never anything you had.
- At 5:00: 2–3 bloomed, a 4th named, and KC can say one thing about each.

## Constraints and out of scope
- **Meadow builds only, the shared opening, so both cores get it** (`meadow`, `meadow-bloom` and their dev modes). The
  cores still differ only after the opening (later flights, the bloom core's bee rests). Normal `dev` / `play` builds
  unchanged.
- **Placeholder art and words (D215):** stages, pests and keepsakes can be an emoji or a word on the cell and the card.
  No new art is required; Arthur may glance.
- **No tutorial text (D250), no cap (D254), no currency (D217), care never gives speed (D261).**
- **Left out of the slice:** the wish (thirst fills the bud instead, per Simon), the butterfly, the ladybug's read of
  hidden copies, C (watchers), grubs / weeds / shade crowding / frost, the robin, cascades (Stretch), tools (#111),
  Introduce (D255), wildflowers (D261), stage art, the UI pass.
- **Old Meadow saves may start fresh** (a build note for KC) if migrating a friend mid-raise costs more than a few
  lines. Otherwise: a friend mid-raise in an old save finishes on their old flower time, no moments, no pests.
- If a batch grows past its items, Devin stops and tells Paige.

## The numbers (all `[PLACEHOLDER]`, in one block in `content.ts`, shared by both cores' opening)
Each stage counts **from the previous stage**, starting at the sprout (as Simon modelled). **A stage moment, a pest and
the bloom never come before the name:** whatever is due before it waits for it. The friend number is counted when the
seed is planted (friends raised so far + 1).

| Friend | Seed → sprout | Sprout → leaves | Leaves → bud | Bud → bloom |
|---|---|---|---|---|
| 1 (the elder's pick) | instant open, then 3 s | none | none | **6 s after the name** |
| 2 | **15 s** `[PLACEHOLDER: #113, KC's 10 s or Simon's 15 s]` | 20 s | 30 s | 40 s |
| 3 | 15 s | 30 s | 45 s | 60 s |
| 4 | 20 s | 45 s | 60 s | 90 s |
| 5 and on | friend 4's ×1.5 (Simon's S1), the last step repeats | | | |

- **Flights (one bee):** the elder's pick opens at once (a rule for that seed only, Devin's note 3; not a 0 s flight),
  then **10 s, 2:30, 3 min**, then each core's later steps as today (slow: 5, 10, 15 min…; bloom: 10 s with the rests).
- **Pests (friend 2 on):** an **aphid 10 s into leaves**, **thirst 20 s into the bud** (Simon: 15–20 s; 20 s matched
  his best mid-bud result). At most one per stage.
- **Slowdown:** untended pests on a friend make their stage grow at 90% / 78% / 64% speed (1 / 2 / 3 pests; cap 3, so
  only 2 can land in the slice). Tending lifts that pest's share at once; time already passed stays passed. At the
  bloom every pest leaves ("They wandered off"), and a grown friend carries nothing.
- **The guard:** `pestsWhileAway: false` `[PLACEHOLDER: #112]`: a pest due while the game is closed doesn't land (for
  that stage). Flipping it to `true` means pests due while away land when the game settles, up to the cap.
- Stored as start + duration, computed on read (no per-second ticking). The slowdown makes a stage's end depend on
  when pests landed and were tended: store those times on the friend; compute the stage from them.

## Batches, in build order (1–2 items each; one Devin at a time: they all touch the raise and the cradle card)
**Batch 1. The stage ladder and the opening's pace** (medium: the biggest batch)
1. **The stage ladder per friend:** sprout → leaves → bud → bloom by the table above, counted from the sprout; friend 1
   has no leaves or bud and blooms 6 s after the name; nothing blooms unnamed. The cell pill and the card show the stage
   and its countdown (`🌱 Leaves · 0:20`, words placeholder). Replaces `flowerMs` for the opening; the sprout time comes
   from the ladder (the gift is friend 3's 15 s, not 3 s).
2. **The instant elder's pick and flights 10 s / 2:30 / 3 min.**

Checks: unit tests for each friend's stage times, name-gating, friend 5+ repeating; e2e green. Playable: yes (option A
with stages; the stages are bare until batch 2).

**Batch 2. Each stage's moment** (small)
1. **Leaves: shape the sprout.** On the leaves stage, the card asks "Toward the sun, or the shade?" One tap; it's their
   lean, shown on their card for good; never inherited, no effect on genes or timing. Open until the bloom; unanswered
   is fine (no nag, no lean).
2. **Bud: "what they love".** On the bud stage they say one thing they love (a line by voice; a fact on their card). A
   reveal, no tap. Drawn by `rng` from a short placeholder list.

Checks: the lean and the fact survive save/load and the bloom; nothing changes odds or time.

**Batch 3. Aphids and the slowdown** (medium: the timestamp math)
1. **The slowdown rule** (pure, in its own module): 10 / 22 / 36%, cap 3, lifted when tended, gone at the bloom, the
   `pestsWhileAway` flag (false).
2. **Aphids with the ladybug keepsake.** 10 s into leaves an aphid lands (the friend says so: "Something's tickling
   me"); the cell shows it needs you. One tap: a ladybug comes, eats it and stays on them for good (shown on the cell and
   card). Untended: slows per the rule, wanders off at the bloom, no ladybug.

Checks: unit tests for 1 and 2 pests (stage end times), tending mid-stage, the cap, the guard (closed at landing → no
pest), nothing ever faster than untouched.

**Batch 4. Thirst** (small; reuses batch 3)
1. **Thirst at 20 s into the bud:** "I'm so thirsty"; one tap brings the morning dew, and their card gets a fact
   ("drinks a little at a time" or "gulps", by `rng`). Untended: slows like the aphid, leaves at the bloom, no fact.

Checks: as batch 3. **Then KC plays the slice** (fresh save, either core) and Arthur glances at the cell states.
Simon's model already covers this slice; no rerun unless KC's numbers for #112 or #113 change it.

## The writing Devin needs (placeholders; Desire's lines where she has them, names last)
Stage words; the shape question and the two lean words; ~6 "loves" lines; the aphid and thirst lines by voice (one
each is fine); "They wandered off"; two thirst facts. Devin uses Desire's proposal lines and stand-ins for the rest.
