# Growth stage names: a noun and an action, from Seed (second rework; supersedes both earlier drafts)

Brief: none (small request from KC, 2026-12-11). Draft 1 (one gerund per stage) and draft 2 (A Leaf / B Leafling /
C Young plant) were rejected by KC. Rejected words and why: Unfurling (odd to non-gardeners), Leaf (reads as one leaf),
leafing out, Young plant (not cute), Swelling, "budding into a Bud" / "blooming into a Bloom" (verb repeats noun).
KC's keeps: the nouns are mostly good; Stretching is fine; Leafling might work.

## What the game does before Sprout (checked in `src/ui/cradle/`, `src/ui/pairing/`)
Pollination IS a real timed stage. The path today, per place in the nursery row (`rowView.ts` CellView kinds):
1. `flying`: the bee is out with two parents (`clearing.stage === 'pairing'`, 40s placeholder). Drawn as a closed pod
   shell. Pill `🐝 40s`. Tap opens `SeedlingCard` ("Bee out with A and B, back in 40s", Call the bee back, D213).
2. `pod`: bee is back, tap to open (`🎀 Ready`), then plant it.
3. `seed`: planted, `Sprouts in 8s` (SeedCard, pill `⏱ 8s`), a second timed wait.
4. `name`: sprouted, waits for a name (`✏️ Name`). Then `growing`: Sprout, Leaves, Bud (timed), Bloom, then Rooted (D127).
So there are two timed waits before Sprout, and today they share no vocabulary ("Seedling of X" is also used for both a
seed and a sprout). The popover is `DetailsPopover` wrapping `CellCard`; its header would sit on the `flying` and `seed` cards.
Nouns are only added where the game already shows a distinct thing: the pod shell and the planted seed.

## Structure
Nouns joined by verbs, one noun's end = next noun's start: Pod -> Seed -> Sprout -> Leafling -> Bud -> Bloom (then Rooted).
Bloom has no timed action (`in bloom`). No new mechanics, timings untouched (D266).

## The verb-repeats-noun problem, scored honestly
- **Generic verb** ("growing into a Bud"): never clashes, zero thought. But six near-identical lines; it says no more than a timer.
- **Visible-change verb** (what you'd see): never clashes if the verb avoids the noun's root. Costs picking a word each; hard for Bud ("curling up" is a stretch).
- **Nouns with no verb form**: Seed, Pod, Leafling fine; Sprout, Bud, Bloom all have verbs, so it would mean renaming KC's liked nouns (Flower for Bloom; Shoot/Bud are weak). Not worth it.

## Slots (all ladders)
- **Card, line 1:** noun. **Line 2:** `action → next noun · time`.
- **Pill:** noun + time (`🌱 Sprout · 20s`); the action is on the card and in the screen-reader text.
- **Pollination popover header:** noun large (`Pod`), sub-line `pollinating → Seed · 40s` (bee text stays in the body).
- **Screen reader:** "Pip and Moss, a pod, pollinating into a seed in 40 seconds."

## Ladders (noun, action to next noun)
- **A. Generic "growing":** Pod (being pollinated) -> Seed (growing) -> Sprout (growing) -> Leafling (growing) -> Bud (growing) -> Bloom.
  Card: `Sprout` / `growing → Leafling · 20s`. Header: `Pod` / `being pollinated → Seed · 40s`.
  Only the pod gets its own verb, since the bee is the story there. Feels: calm, plain; repetitive.
- **B. Visible change (bold: the verb describes what you'd see):** Pod -pollinating-> Seed -cracking open-> Sprout
  -reaching up-> Leafling -curling up-> Bud -opening-> Bloom.
  Card: `Sprout` / `reaching up → Leafling · 20s`. Header: `Pod` / `pollinating → Seed · 40s`.
  Feels: each step has a picture. Cons: "curling up" (Bud) is the weakest word; "cracking open" implies a hard seed.
- **C. Gentle, friend-like moods:** Pod -being visited-> Seed -waking up-> Sprout -stretching-> Leafling
  -getting ready-> Bud -opening up-> Bloom.
  Card: `Seed` / `waking up → Sprout · 20s`. Header: `Pod` / `being visited by the bee → Seed · 40s`.
  Feels: the most "friend" (they wake, stretch). Cons: "getting ready" is vague; "being visited" is longer than "pollinating".
  KC's "Germinating" is accurate but a gardener word (same issue as Unfurling), so not used; B/C say it plainly.

## Scoring (3 = best)
| | noun is a thing | in-progress | no verb/noun repeat | non-gardener | cute | slots fit |
|---|---|---|---|---|---|---|
| A | 3 | 2 | 3 | 3 | 1 | 3 |
| B | 3 | 3 | 3 | 3 | 2 | 3 |
| C | 3 | 3 | 3 | 3 | 3 | 2 |

## Recommendation
**C's seed-to-leafling verbs with B's plain "pollinating" and "opening" at the ends:** Pod -pollinating-> Seed
-waking up-> Sprout -stretching-> Leafling -getting ready-> Bud -opening-> Bloom. The weak spot is Leafling -> Bud
(no good word yet); worth a few more candidates from KC, e.g. "tucking in", "gathering up".

## Discussion
(none yet)

## Decision
Pending.
