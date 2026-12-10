# First-session choices: from a ladder to a fork (KC play, 2026-12-09)

**Date:** 2026-12-09 · **By:** game designer · **For:** KC, PM, simulator
**Brief:** no dedicated brief. The nearest is the [crop-mix pacing review (D27)](../briefs/2026-12-10-crop-mix-pacing-review.md),
first-hour stage ("should I plant X or Y today? has a real answer that depends on my check-in").
**Ask:** does the PM want a short brief for this one?
**Follows:** [first-hour crops](2026-12-11-first-hour-crops.md) (D54, D55, built) ·
**Sims:** [first-hour crops](../sim/2026-12-11-first-hour-crops.md), [option A re-check](../sim/2026-12-11-first-hour-option-a.md)
**Related:** D6, D8 (first-session flow), D14 (flowers and veggies play differently), D19, D20 (hive
"on the first return"), D27 (no direct nerfs), D32 (notes open with Soil 1 / Water 1).

## The question
KC, after playing main on 2026-12-09:
> "lettuce is barely needed, and carrot/pea is barely a choice. pumpkin is the only gate so i find
> myself just doing radish > radish > carrot > carrot > pumpkin > hive."

The sim said "every rung gets a moment" (D55). KC's play says a crop getting *planted* isn't the same
as a crop being *chosen*. The first 15–30 minutes are a straight ladder, which breaks "no solved
best picks".

**KC's direction that applies:** KISS (numbers before mechanics, sim-tested); choices over passive
effects; no player math; identity first; OGame as inspiration only.

## Why it's a line (diagnosis)
1. **One gate, and everything hangs off it in series.** Pumpkin harvested → hive (90 🪙) → honey →
   Bees 1 / Soil 1 / Water 1 → notes and friends. Session 1 has exactly one goal, so the best route to
   it is the only route.
2. **One currency until the gate.** Before the hive, coins are the only thing a harvest makes. The
   sunflower's whole identity (honey) doesn't exist yet, so it's a lettuce that sells for 1 less. D14
   ("flowers and veggies play differently from day 1") isn't true for the first ~20 minutes.
   (Notes, when they open, are the water a crop drank, the same per 💧 for every crop, so notes will
   never tell crops apart either. That's fine; just don't expect notes to fix this.)
3. **Crops sit on one curve.** Every veggie comes from the same BASELINE row: longer = more per 💧,
   less per minute. With one goal, "the dearest seed I can afford" is right every time. That's a
   ladder by construction.
4. **Carrot vs peas is real only on paper.** Carrot 45 s · 3 💧 · 20 🪙; peas 1 min · 2 💧 · 18 🪙.
   Peas win per 💧 (9 vs 6.7), carrot per minute. But the cards look almost the same (15 s, 1 💧,
   2 🪙 apart), and telling them apart is division: player math. So it reads as "two copies".
5. **Nothing else competes for the first 100 coins.** Plots 1–3 (10, 30, 60) are "always buy".
   A Well level does nothing in session 1 (the 24 💧 tank never nears 160). The strawberry (34) is a
   side bet. So the hive has no rival.
6. **Water binds, but only as a pause.** The tank lasts to minute 3–4; after that each batch of 5 💧
   asks "what's the best thing 5 💧 buys?", which is the same ranking again.

**What's fine:** D6 wants the *first 5 minutes* to be a straight path. Radish > radish > carrot is
that path working. The problem is that the ladder never opens into a fork after it; the hive is just
the next rung. **Target: a real fork from about minute 3–5 onward.**

**The fix in one line:** crops become choices when they point at *different goals*. Today there's one
goal, so the fix is a second goal that's live at the same time, using systems that already exist.

---

## Option A: Two doors at minute five (numbers and data only)
- **Identity:** from minute ~3 you can work toward the bees *or* toward a bigger garden, and the
  crop you plant says which.
- **How it plays:** three changes, all existing fields in `content.ts`, no new rule:
  1. **The hive opens on the first sunflower, not the pumpkin:** `HIVE.unlockAfterHarvesting`
     `[pumpkin → sunflower]`. The bees come to a flower, which is also the more natural story.
  2. **The hive gets cheaper and quicker:** cost `[90 → 40 🪙]`, build `[10 → 5 min]`. It arrives
     around the carrot rung instead of after the pumpkin.
  3. **Peas move to the 2-minute row:** grow `[1 → 2 min]`, light variant, so `[3 💧 · 28 🪙 · seed 7]`.
     Now the card comparison is simple: **same water as a carrot, more coins, slower.** Carrot is "I'm
     here", peas are "back in a couple of minutes". It's a raise (18 → 28), so no D27 nerf.
  - From minute ~3 there are two doors, and the one builder can only open one at a time:
    - **Honey door:** sunflowers → hive → 🍯 → Bees 1 (clover, lavender) or the 1-hour Soil 1 /
      Water 1 (notes, friends).
    - **Coin door:** lettuce, carrot or peas → pumpkin → plot 4–5 (40, 80) and the strawberry.
  - Crop roles that follow: **sunflower vs lettuce** = honey or coins (the cleanest fork in the
    game, and lettuce finally has a reason to exist). **Carrot vs peas** = here now or back soon.
    **Pumpkin** = the D6 "siesta" crop and the road to plots, no longer a key.
- **What the player feels:** "Do I want the bees now or another plot first?" A small, honest
  decision that's mine. Delight when the bees arrive because I planted a flower.
- **Phase:** early (minutes 3–30). Replayability: a second play-through can go the other door
  first and the garden feels different for its first hour.
- **Pros:** numbers and data only. Uses the hive, plots, strawberry and research that exist. Makes
  D14 true from minute 3. Fixes all three of KC's complaints (lettuce, carrot/peas, the single gate).
- **Cons:**
  - **Risk: it's just a new ladder** (radish → sunflower → hive → …). That's the sim's main question:
    are both door orders within ~10–15% of each other, and do profiles prefer different ones?
  - It moves away from D20's wording ("the hive unlocks on the first return"). The build already
    puts the hive in session 1 through the 5-minute pumpkin, so this is a smaller step than it reads,
    but D20 is KC's.
  - Research starts ~10 minutes sooner for a honey-first player; R16 timed notes and friends to land
    a check-in after the hive. Soil 1 / Water 1 still take 1 h, so that should hold. Sim checks it.
  - A player who never plants a sunflower never sees the hive. The rails/seed tray need to point at
    it ("the bees would love this"): PM and artist.
  - Hive-unlock copy that names the pumpkin needs a word change (developer).
- **Resembles:** the early "which building first" fork of most builders (OGame's mines vs. research
  lab included). What's different: the fork is chosen *in the soil*. You don't pick a menu node;
  you plant a flower or a carrot, and the garden follows.
- **Size:** small (three numbers, one data field).

## Option B: Keep the pumpkin key, sharpen the coin door (numbers only)
- **Identity:** the hive stays the pumpkin's reward (D20 as is); the fork is "hive or another plot"
  for the builder, plus the peas row.
- **How it plays:** hive unchanged (pumpkin, 90 🪙). Plot 4 build `[10 → 2 min]` so it's reachable at
  the same moment as the hive and competes for the same coins and the one builder. Peas `[1 → 2 min]`
  as in A.
- **What the player feels:** "Hive or plot first?" at minute ~6–8. Carrot vs peas reads as a choice.
- **Phase:** early.
- **Pros:** smallest change; respects D20 exactly.
- **Cons:** **doesn't fix lettuce** (the sunflower still has no job until the hive, so lettuce stays
  its better twin). Plot 4 may simply always be right (more plots compound), which is a new solved
  pick, not a fork. The single key (pumpkin) remains, so KC's line becomes "... > pumpkin > plot >
  hive", still a line. I'd only pick this if KC wants to keep D20 literal.
- **Resembles:** same build-order fork as A, with less behind it.
- **Size:** small.

## Option C (bold): The bees find you
- **Identity:** breaks the assumption A and B share, that a gate is bought with coins or a harvest.
  The hive isn't bought; **bees come to a garden in bloom.**
- **How it plays:** when `[3]` flowers are in bloom at once (ready and not yet picked), the bees
  arrive and the hive costs a token `[20 🪙]` to set up. The price is *plot time*: three of your first
  3–4 plots holding sunflowers instead of earning. The garden shows it plainly: three sunflowers open,
  a bee or two drifting over. No math: you can see the count.
- **What the player feels:** wonder. "I grew flowers and the bees came." The first time the garden
  answers what you grow, and the purest "plants that feel like friends" moment of session 1.
- **Phase:** early. Replayability: the same idea could later bring other visitors (butterflies at
  Bees 4, birds to the orchard), each a garden state, not a price. That's a thread for later, not this
  fix.
- **Pros:** the fork is felt, not computed: coins now, or let flowers stand and wait for bees.
  Garden-native. Makes flowers matter before honey exists.
- **Cons:** **a new rule**, so per KISS it's a fallback if A's numbers fail, not a peer. With only 3–4
  plots at minute 3, "3 in bloom" may be all your plots, which is forced, not a choice (tune: `[2]`).
  Holding ready crops unpicked is a new habit for players. Risk of a new solved first step (everyone
  does it first).
- **Resembles:** Viva Piñata (visitors drawn by garden conditions) and Neko Atsume (set out a thing,
  visitors come). Honest difference: here it's one gate opening a workshop, not a collection loop.
  If it grew into many visitors, the Viva Piñata likeness would get strong; I'd keep it to bees.
- **Size:** small to medium (one unlock rule, a little animation).

### Considered and set aside
- **Peas feed the soil** (crop rotation: a plot that grew peas grows its next crop faster). Real
  garden knowledge and a strong carrot/peas fork, but a new mechanic. Fallback only if the peas
  2-min row doesn't split carrot and peas. Could live in D29 as the peas' Trick instead.
- **Master gardener errands** ("bring me 3 lettuces"). An order board: Hay Day's core loop. Not ours.
- **A smaller Well L0 so the upgrade matters.** Water that stops at a low cap for a returning player
  reads as loss. Out.

---

## Recommendation
**A, tested first; C only if A turns out to be a new ladder.** A answers all three of KC's notes with
three numbers and one data field, it makes the sunflower mean something from minute 3 (D14), and the
fork is chosen in the soil, not in a menu. B keeps D20 literal but leaves lettuce dead and the single
key in place.

If KC wants to keep the hive on the pumpkin (D20), the peas row change still stands on its own.

**Pushback on the question:**
- **The first 5 minutes should stay a line** (D6). "Radish > radish > carrot" is the rails working.
  What's missing is a fork *after* the rails. Judge fixes from minute 3–5, not from minute 0.
- **"Every rung gets a moment" was the wrong test,** and I proposed it. A crop that one bot plants for
  30 seconds isn't a choice. New test for the sim: at a decision point, **two or more picks within
  ~10–15% of the best, and different profiles prefer different ones.**
- **Lettuce:** if A isn't taken, I'd stop tuning lettuce. Its only possible identity is "the coin
  twin of the sunflower", which only means something once honey is live early.

## Runs for the simulator
Built-game sim (`tools/firsthour.ts`), numbers patched in the sim only. Profiles as before (stays and
taps, 5-min checker, 30-min checker, plays 10 min and leaves). **Add two goal policies:** *honey
first* (sunflowers to the hive, then research) and *coins first* (climb to pumpkin and plots, hive
later), plus the existing priciest-seed (KC's play) and a mixed one.

**Fork test** (for every run): at 30 min, 2 h and day 1, is the best policy within ~10–15% of the
second? Do profiles pick different policies? At minutes 3–10, which crops does each policy plant,
and are sunflower *and* lettuce, carrot *and* peas each planted by some policy in that window?
Value: D27's equal value (4 🪙 = 1 📖 = 0.8 🍯), plus time to Bees 1 done and Soil 1/Water 1 started.

1. **Baseline (as built).** Confirm KC's line and give the fork-test numbers to compare against.
2. **A1:** hive unlocks on the sunflower; cost 90, build 10 min. (Does the gate alone open a fork?)
3. **A2:** A1 + hive cost `[40]` (and `[60]`), build `[5 min]` (and 10). Main question: do honey-first
   and coins-first land within 10–15%, and split by profile? Does the priciest-seed policy still
   reach the hive (the old trap)?
4. **A3:** A2 + peas `[2 min · 3 💧 · 28 🪙 · seed 7]`. Do carrot and peas split by profile (stayer
   carrot, 5-min checker peas)? Does anything die (peas vs pumpkin per 💧: 9.3 vs 11.9)?
5. **R16 check on A3:** when does the first Soil 1 / Water 1 finish (notes and friends)? Still a
   check-in after the hive, not the same sitting?
6. **B:** pumpkin key kept; plot 4 build `[10 → 2 min]`; peas as in A3. Is "hive or plot 4 first" a
   fork, or is plot 4 always right?
7. **Only if A2/A3 fail the fork test:** C, hive at `[3]` (and `[2]`) flowers in bloom, cost `[20]`.
   Report whether "let flowers stand" ever beats "climb coins" for some profile, and say which A
   numbers were tried before.

Not needed: the strawberry (D54 is built) and the light variant (later crop-mix stages).

## Discussion
(KC's pushback and replies go here.)

## Decision
Pending.
