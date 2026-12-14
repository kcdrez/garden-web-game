# Brief: the first session's thin slice (option B), in Devin batches

**Date:** 2026-12-11 · **By:** Paige (PM) · **For:** Devin (builds), Arthur (glance only; placeholder art, D215)
**Status:** Approved (PM scoping, KC can override; D263) · In build: batch 1 first.
**Note (PM, 2026-12-11):** batch 1 is committed (1dcce27). Batches 3-4 rewritten after KC's D265 (#114-#116) on top
of D264 (pests by stage, away or here). Batch 1 and 2 stand.
**Links:** [parent brief](2026-12-11-first-session-and-care.md) ·
[Desmond's proposal](../proposals/2026-12-11-first-session-and-care.md) (option B, its slice, and "Pests that slow, not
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
- Tending sends a helper you can see (the ladybug) and finds a fact (how they drink). Not tending costs a little time
  and may leave a mark you saw; never anything you had.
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
- **Pests (D264, friend 2 on):** by stage, the same away or here. At most one per stage, early in it (aphid ~10 s into
  leaves, thirst ~20 s into the bud), on one stage in two; cap 3 per friend. The `pestsWhileAway` flag goes.
- **Tending (D265, #114):** let it be or tend it. Tending sends the one helper: 10-15 s early, then a tenth of the stage;
  one at a time. Tending only restores the normal pace; care never gives speed (D261).
- **Slowdown:** an untended pest slows its stage: 10 / 22 / 36% for 1 / 2 / 3 pests. Tending lifts it at once; time
  already passed stays passed.
- **Pests leave when their stage ends** (D264), not at the bloom: a return only ever has the current stage's pest.
- **Marks (D265, #115):** a pest you saw and left leaves a mark on that friend (seen and told, e.g. "had aphids"): shown
  on their card, never inherited, never colour or odds. A pest never seen (landed and left while away) leaves none.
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

**Batch 3. Pests, the helper and the slowdown** (medium-large: the timestamp math plus the marks; if Devin finds it
past that, split the marks into their own small batch 3b)
1. **The pest rule** (pure, own module): which stages get a pest (one in two), landing by stage away or here, cap 3,
   the 10 / 22 / 36% slowdown, a pest gone at its stage's end, "seen" recorded when the player opens the friend or the
   cell while the pest is there.
2. **Aphids and the helper:** ~10 s into leaves an aphid lands ("Something's tickling me"; the cell shows it needs you).
   One tap sends the helper (a ladybug, placeholder), busy 10-15 s; the aphid goes, pace restored.
3. **Marks:** a pest seen and left leaves a mark on the card for good; one never seen leaves none.

Checks: unit tests for 1 and 2 pests (stage end times), tending mid-stage, the cap, away vs here landing the same,
seen vs unseen marks, the pest gone at stage end, nothing ever faster than untouched.

**Batch 4. Thirst** (small; reuses batch 3)
1. **Thirst ~20 s into the bud:** "I'm so thirsty"; one tap brings the morning dew (the helper, busy), and their card
   gets a fact ("drinks a little at a time" or "gulps", by `rng`). Untended: slows, leaves at the bud's end, a mark.

Checks: as batch 3. **Then KC plays the slice** (fresh save, either core); Arthur glances at the cell states. Simon's
model covers this slice (D264 numbers); no rerun unless KC changes #113.

## The writing Devin needs (placeholders; Desmond's lines where she has them, names last)
Stage words; the shape question and the two lean words; ~6 "loves" lines; the aphid and thirst lines by voice (one
each is fine); "They wandered off"; two thirst facts. Devin uses Desmond's proposal lines and stand-ins for the rest.
