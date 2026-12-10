# Going to seed: the fiction and suggested words

**Date:** 2026-12-10 · **For:** the artist (final strings), then the developer · **By:** game designer
**Brief:** [playtest phase 3, items 5 and 6](../briefs/2026-12-10-playtest-phase3.md) · D159 (part 1), D160 ·
code: `src/ui/garden/seedingLabels.ts`, `SeedingDetails.tsx`, Soil 2's row in `src/game/content.ts`
**Out of scope:** which plant gives which (#86, with D29 slice 2), numbers, mechanics, new art.

## The question
KC: "it feels weird that a sunflower is turning into a completely different flower." Today's words say the sunflower
*becomes* lavender. The Relative step should read as a **discovery**: letting a plant go to seed brings a new kind to
your seeds for good. D160 also moves the step to 🌱 Soil 2, so the first-time line "The bees have been busy…" (written
for the first-honey moment) no longer has its anchor.

## The fiction (recommended: the birds' visit)
> You let a ripe plant finish and go to seed. Birds come for their seed head, and while they feast they drop a seed
> they carried from somewhere else: something you've never grown, now yours to plant for good.

Why this one:
- **True to gardening.** A seed head left standing is a bird feeder (finches on sunflowers is the classic picture), and
  birds really do sow plants a gardener never planted. An annual that's gone to seed is done for the year, so the plot
  freeing up afterwards reads as natural, not as loss. The built art already fits: the seeds lift off and the parent
  fades.
- **The plant stays themselves.** Nothing turns into anything. The sunflower's gift is that they *drew* the visitor.
- **It works for any pairing.** The birds bring the seed from elsewhere, so sunflower → lavender isn't a family claim.
  #86 can re-pair to botanical families later, or keep them, and these words still hold.
- **It ties to Soil 2.** A bigger garden draws more visitors, which gives the first-time line a reason to appear now.

Weak spots, said plainly:
- Birds are new to the game's words. They're a word-only presence here. Drawing a bird would be new art (out of scope);
  the artist can say if a word-only bird feels thin.
- It's a light echo of "wildlife visits your garden" in many cozy games. What's ours: the visitor only comes because you
  chose to give up a harvest and let a friend finish their season.

**Considered, not recommended:**
- **Bees cross-pollinate** (the old New line's hint). Reads as the plant's child, so a sunflower → lavender pairing
  looks botanically wrong, which is KC's exact complaint until #86 re-pairs. It also ties the step to the Hive, which
  D160 just pulled apart. Keep it as an option for #86, where it fits if pairings become families.
- **"Found in the seed head" with no visitor.** Shortest words, but it still says lavender seeds grew inside a
  sunflower: the transformation again, one step removed.

## Suggested lines (artist finalises; fit to one line at 390px where it's a button line)
Examples use 🌻 sunflower → 🪻 lavender, 4m.

| String | Today | Suggested |
|---|---|---|
| Button, main line (`seedButtonText`) | `🪻 Lavender · 4m` | keep: `🪻 Lavender · 4m` (result first, D76) |
| Button, subline (`SEED_SUBLINE`) | `Goes to seed · Gives up this harvest` | `Goes to seed · Birds bring it` (and keep "gives up this harvest" if it fits: `Birds bring it · No harvest`) |
| Button, spoken (`seedButtonLabel`) | `Let it go to seed for lavender, 4 minutes. Gives up this harvest.` | `Let it go to seed. Birds visiting the seed head bring lavender, 4 minutes. Gives up this harvest.` |
| First-time New line (`seedNewLine`) | `The bees have been busy. Let it go to seed for 🪻 lavender.` | `Your garden's grown, and the birds have noticed. Let this one go to seed, and they'll bring 🪻 lavender.` |
| Start toast (`goneToSeedMessage`, with Undo) | `🌻 Sunflower is going to seed for 🪻 lavender` | `🌻 Sunflower is going to seed · Birds will bring 🪻 lavender` |
| Seeding plot, subline (`SEEDING_SUBLINE`) | `Going to seed` | keep: `Going to seed` |
| Seeding plot, details line (`seedingDetailsText`) | `🪻 Lavender in 2m` | `Birds bring 🪻 lavender in 2m` (short form: `🪻 Lavender arrives in 2m`) |
| Seeding plot, spoken (`seedingPlotLabel`) | `Sunflower, going to seed for lavender, 2 minutes left` | `Sunflower, going to seed. Lavender arrives in 2 minutes` |
| Done toast (`learnedRelativeMessage`) | `🪻 Lavender is in your seeds · Tap an empty plot to plant` | `The birds left 🪻 lavender · Yours to plant, for good` (if the planting hint must stay: `The birds left 🪻 lavender · In your seeds for good`) |

Notes for the artist:
- Avoid "for lavender" and "turns into"; both read as the plant becoming the new kind. "Brings", "arrives", "left" are
  the discovery verbs.
- "For good" carries the important part (it's permanent, not a one-off seed). Keep it in the done toast if only one
  line can say it.
- The New line can show later than Soil 2 (the first ready plot that offers a Relative). "Your garden's grown" stays true
  then too.

## Soil 2 (D160)
- **Lock line** on a parent's packet or the seed button's place before Soil 2:
  `Goes to seed with 🌱 Soil 2` (spoken: `Can go to seed once you learn Soil 2`).
  If the lock shows on a Relative's packet instead: `Birds bring it when 🌻 sunflower goes to seed · after 🌱 Soil 2`.
- **Almanac row** (`soil2`'s unlocks, today `🌱 Bigger garden: plots 7–12`):
  `🌱 Bigger garden: plots 7–12, and plants can go to seed` (shorter: `🌱 Plots 7–12 · Going to seed`).
  If the row allows a second muted line: `Birds visit seed heads and bring new kinds.`

## Recommendation
The birds' visit. It's true to gardening, keeps each plant themselves, survives any re-pairing in #86, and gives Soil 2's
return a small, warm reason ("the birds have noticed"). Pushback on the brief: it says "to your shop"; the game's word is
**your seeds** (the Seeds tab), so I've used that.

## Discussion

## Decision
Pending.
