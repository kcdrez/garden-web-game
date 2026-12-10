# First-session choices: from a ladder to a fork (KC play, 2026-12-09)

**Date:** 2026-12-09 · **By:** game designer · **For:** KC, PM, simulator
**Brief:** no dedicated brief. The nearest is the [crop-mix pacing review (D27)](../briefs/2026-12-10-crop-mix-pacing-review.md),
first-hour stage ("should I plant X or Y today? has a real answer that depends on my check-in").
**Ask:** does the PM want a short brief for this one?
**Follows:** [first-hour crops](2026-12-11-first-hour-crops.md) (D54, D55, built) ·
**Sims:** [first-hour crops](../sim/2026-12-11-first-hour-crops.md), [option A re-check](../sim/2026-12-11-first-hour-option-a.md)
**Related:** D6, D8 (first-session flow), D14 (flowers and veggies play differently), D19, D20 (hive
"on the first return"), D27 (no direct nerfs), D32 (notes open with Soil 1 / Water 1).

> **Revised 2026-12-09 after KC's reply** (three-crop tutorial, the sunflower unlocks the hive). The
> current plan is the section [Revision 1](#revision-1-2026-12-09-kcs-three-crop-tutorial) below.
> Options A–C and the first run list are kept as the record; A's "sunflower opens the hive" survives,
> its "hive before the pumpkin" part doesn't.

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

---

## Revision 1 (2026-12-09): KC's three-crop tutorial

**KC's direction (2026-12-09):**
> "honestly i feel like from a ux perspective we just need 3 crops for tutorial, leading up to and
> including pumpkin. radish to showcase 'things grow and you can sell for money'. carrot to showcase
> 'things take longer but give bigger yield'. pumpkin 'you can walk away and thats fine'. 'yay you did
> it! heres the next thing to learn about: the hive'. i like the idea that the sunflower unlocks the
> hive. thats more thematic. pumpkin was kinda arbitrary. but i think should follow the above more or
> less unless designer disagrees"

I agree with the shape. It reframes KC's complaint well: the straight line was never the problem,
the problem was that it *looked* like free play. Call it a tutorial, keep it to three lessons, and
start the choices after it. That's D6 almost word for word ("the straight path ends when you harvest
the 5-minute crop"). Where I disagree it's on details, below.

### The flow
| Step | What happens | The lesson |
|---|---|---|
| 1 | 1 🪙, no seed (D35). Radish (seed 1, 10 s, 1 💧, sells 4). | Things grow; you sell them for coins. |
| 2 | Carrot (seed 5, 45 s, 3 💧, sells 20) once you've 5 🪙. | Longer, but worth much more. |
| 3 | Pumpkin (seed 24, 5 min, 8 💧, sells 95) once you've 24 🪙. | You can walk away; it waits. |
| End | First pumpkin harvested: "you did it" + **one sunflower seed as a gift**. The rest of the starting seeds open. | — |
| Next | The sunflower **blooms** (20 s after planting): a bee comes to it, and the Hive can be built. | Flowers feed the bees. |

Plots 2–4 (10, 30, 60 🪙) stay open during the tutorial: they're builds, not crops, and "spend coins
on more garden" is part of lesson 1. Rails 1B already draws the tutorial: with only three crops
unlocked, the dimmed "next" seed is the carrot, then the pumpkin. No new tutorial UI is needed for
the signpost.

### 1. Where lettuce, peas and the sunflower first appear
- **Sunflower:** the tutorial's last gift. The master gardener (D5) hands you one sunflower seed as
  the pumpkin comes in. It's in your bag, so it's revealed at once and brings the Flowers tab.
- **The hive opens when the first sunflower blooms** (is ready), not when it's planted or harvested.
  - Why not *harvested* (today's `unlockAfterHarvesting` field, zero code): with no hive yet, a
    ready sunflower has one place to go, so one tap **sells the very flower that called the bees.**
    That's the wrong first feeling.
  - Why not *planted*: works fine (it's 20 s earlier), but "the bees came because it bloomed" is the
    story, and the bloom is a thing the player sees.
  - A ready flower already waits forever with no decay, so the first sunflower can sit in bloom
    until the hive is built and be its first flower. The PM and artist decide how the garden says
    "leave it for the bees" (a bee resting on it, say) and whether that first tap asks instead of
    selling. Small rule change: one unlock condition (developer). If KC prefers zero code, *planted*
    is the fallback, not *harvested*.
- **Peas:** open at the tutorial's end, on the 2-minute row (below). They're the first new veggie
  after the tutorial and the "back in a couple of minutes" crop.
- **Lettuce: my pushback.** With KC's flow, lettuce has no job left. Its only identity was "the coin
  twin of the sunflower", and the sunflower already carries that choice itself: at harvest you sell
  it (6 🪙) or give it to the bees (D20 basket). Lettuce sells for 1 coin more. That's a
  "which is 1 better" pick, i.e. player math for nothing. Two ways:
  - **(a) Lettuce opens with the rest at the tutorial's end** (as built today, just later). Its
    one niche: when the hive is full, lettuce sells for 1 more than a sunflower would.
  - **(b) Lettuce leaves the starting seeds** and comes back later with its own identity (a D29
    seed-track Relative, or a later stage). One fewer new seed at the busiest moment of session 1.
  - **I lean (b), but let the sim decide** (run T4): if no policy and no profile plants lettuce
    after the hive is built, it goes. KC tuned lettuce 6 → 7 on 2026-12-09, so this is a real fork
    for KC, not something I'd do quietly.
- **Everything else** that is a `start` seed today (strawberry 34, onion, melon, potato) is also
  held until the tutorial ends. Otherwise rails 1B shows the **strawberry as the "next" seed during
  the pumpkin's wait** (you can hold 34 🪙 then), which breaks the three-crop tutorial. After the
  tutorial they reveal by price as now (rails 1B), not all at once.

### 2. How the first real choices start right after the tutorial
At the tutorial's end the player holds roughly the pumpkin's 95 🪙 plus change, a little water, and
one free builder. Three choices open at once, all with existing systems:
- **Builder: hive or more garden first.** The Hive (90 🪙, 10 min) and plot 5 (40 🪙, 10 min) both
  fit the coins; the one builder takes one. "Bees first, or one more plot first?" That's option B's
  fork from the first round, now in the right place.
- **Coins: hive, strawberry or seeds.** The strawberry (34) becomes affordable in the same moment;
  it's a plot-holder that pays on return, a rival to the hive for the pumpkin's coins.
- **Plot: here now or back soon.** Carrot (45 s), peas (2 min) and pumpkin (5 min), with water
  as the visible limit: a 5 💧 batch fits peas or a carrot, not a pumpkin (8). No division needed;
  it's "does it fit?".
- **Flower: honey or coins** starts the moment the hive is built: every ready sunflower asks
  bees or sell (D20). Before that, sunflowers wait in bloom.

Honest weak spot: the **straight stretch now runs ~8–10 minutes** (tutorial, then the obvious
hive), longer than D6's 5. I think that's fine because KC wants the hive pointed at ("obvious but
not forced", D7). The fork test moves accordingly: judge from the hive's build start onward, not
from minute 3.

A nice side effect: a player who leaves during the pumpkin's 5 minutes finishes the tutorial **on
their first return**, so for them the hive is literally "the new thing on return" (D20's wording).
A player who stays meets it in session 1 and the hive finishes while they're away. Both get an
arrival.

### 3. Numbers that change
| What | Today | Proposed | Why |
|---|---|---|---|
| Tutorial seeds | all `start` seeds | radish, carrot, pumpkin | KC's three lessons |
| Lettuce, sunflower, peas, strawberry, onion, melon, potato | `start` | open on first pumpkin harvested | one condition, the one the hive uses today |
| Lettuce | open | (a) as above, or (b) out of the starting seeds `[PLACEHOLDER: sim T4]` | see §1 |
| Gift | none | 1 sunflower seed at the tutorial's end | the bridge to the hive |
| Hive unlock | first pumpkin harvested | first sunflower ready | KC; bloom, not harvest (§1) |
| Hive cost / build | 90 🪙 / 10 min | **unchanged** (try 60 and 5 min in T3) | 95 ≥ 90: "the pumpkin pays for the hive", a comparison you can see; 10 min lands it on the first return |
| Peas | 1 min · 2 💧 · 18 🪙 · seed 5 | **2 min · 3 💧 · 28 🪙 · seed 7** (light row) | same water as a carrot, more coins, slower: readable at a glance; a raise, no D27 nerf |
| Starting tank | 24 💧 | 24, or `[28–30]` only if T2 finds stranding | the gift must be plantable |

Option A's hive at 40 🪙 / 5 min is withdrawn: it was there to pull the hive before the pumpkin.

The **water guard** is the number I'm least sure of. The pumpkin (8 💧) is now the tutorial's
finish line, and the gift sunflower needs 1 💧 after it. A player who spends the tank on radishes
and plots could reach 24 🪙 with fewer than 8 💧 and wait 15+ minutes for a batch to finish the
tutorial. That's not a punishment, but it's a stall at the worst moment. Numbers first: tank size.

### 4. The "you did it" moment
Small, in the garden, from the master gardener (D5), no reward screen:
- The first pumpkin comes in. The gardener says one line that names what you learned and hands you
  something: *"You left it and it waited for you. That's gardening. Here, the bees will love this."*
  One **sunflower seed** lands in your bag.
- That's the whole beat. The gift *is* the "next thing": it points at the hive without a menu.
- The second beat follows on its own 20 s later: the sunflower blooms, a bee finds it, the Hive
  appears as something you can build. Surprise and delight from the garden, not from a banner.
- PM and artist own the screen, the copy and the bee.
- Opinion for the PM, not my lane: the pumpkin's 5 minutes is the natural, one-time place to offer
  "tell me when it's ready" (opt-in, never nagging).

**Resembles:** every farming game opens with a few guided crops (Hay Day's wheat and corn, Stardew's
parsnips). What's ours: each crop teaches a *time* lesson (now, longer, away), and the tutorial ends
with a gift seed whose bloom calls in the next system, rather than a level-up or quest reward. If
the gardener's line turns into a quest log, it becomes Hay Day; keep it one line and one seed.

### 5. Earlier decisions this touches
**KC should see:**
- **D14** ("the tutorial mixes them [flowers and veggies]"). The tutorial is now all veggies; the
  first flower arrives at its end (~minute 7), still day 1. This is a consequence of KC's call,
  so it's a record update, but D14 is KC's.
- **Lettuce, option (b)** in §1 is the only real fork here for KC (after the sim).

**Record updates for the PM (no question for KC):**
- **D6:** restored almost exactly; step 4's "5 minutes, siesta" is the pumpkin.
- **D8:** superseded (its well-upgrade step and "first choice at step 6"). D11 "first build is the
  well upgrade" was already overtaken by D18 and stays so.
- **D20:** "the hive unlocks on the first return" becomes "on the first sunflower's bloom, right
  after the tutorial"; leavers still meet it on return.
- **D29:** untouched. The sunflower as the first flower fits its seed track (lavender as its
  Relative later).
- **D39 / rails 1B:** no change; the "next" seed draws the tutorial path by itself once the other
  seeds are held. Tabs appear when the gift sunflower arrives (second kind).
- **D43:** untouched. The tutorial's end isn't research, so the opened seeds reveal by price (rails
  1B), except the gift, which you own.

### Runs for the simulator (Revision 1)
Built-game sim (`tools/firsthour.ts`), changes patched in the sim only, as §3. Same profiles (stays
and taps, 5-min checker, 30-min checker, plays 10 min and leaves). Value as before (D27: 4 🪙 = 1 📖 =
0.8 🍯).

- **T1, the tutorial as KC wrote it.** Policies inside the tutorial: *follow the rails* (next seed),
  *radish spammer*, *plots first* (buys plots 2–4 before the pumpkin). Report: minute the pumpkin is
  planted and harvested, coins and 💧 at the tutorial's end. Target: pumpkin planted by ~minute 2–3.
- **T2, water guard.** Does any policy reach 24 🪙 with fewer than 8 💧, or finish the tutorial
  with 0 💧 (the gift sunflower can't be planted until a batch)? If yes, try tank `[28]` and `[30]`
  and report the smallest that fixes it, and whether session 1 still ends dry with timers running
  (D9).
- **T3, the post-tutorial fork.** From the tutorial's end to 30 min, 2 h and day 1. Policies:
  *hive first*, *plot 5 first*, *strawberry first*, *pumpkins only*. Fork test: best within
  ~10–15% of the second, and profiles prefer different ones? Hive `[90 / 10 min]` (as is), then
  `[60 / 10 min]` and `[90 / 5 min]` only if one policy wins everywhere.
- **T4, crop picks after the tutorial.** With peas at 2 min · 3 💧 · 28 🪙 · seed 7: per profile,
  which of sunflower, carrot, peas, pumpkin (and lettuce) get planted in the first hour after the
  tutorial, especially with 5 💧 batches. Does carrot vs peas split by profile? **Is lettuce planted
  by anyone once the hive is built?** (Decides lettuce (a) or (b).)
- **T5, R16 check.** When does the first Soil 1 / Water 1 finish (notes and friends) in this flow?
  Still a check-in after the hive, not the same sitting?

**Which runs from the first list still matter** (the one the other simulator is on now):
- **Run 1 (baseline as built): keep.** It's the comparison for T1–T4.
- **Run 6 (B: pumpkin key kept, plot 4 build 2 min, peas 2 min): keep, it's the closest to the new
  flow** (the hive opens right after the pumpkin). Its "is plot 4 always right vs the hive?" answer
  feeds T3 directly. (Its "plot 4" counts extra plots: the 40 🪙 one, which Revision 1 calls plot 5
  counting the starting plot.) Note its plot build was 2 min; T3 uses today's 10 min.
- **Run 4 (A3 peas row): partly.** The carrot vs peas split by profile carries over; the hive timing
  around it doesn't. Fine to finish, but T4 is the one that counts.
- **Runs 2, 3, 5 (A1, A2, R16 on A3) and 7 (C): no longer needed.** They test a sunflower available
  from minute 0 and a hive before the pumpkin. Stop them if they haven't started.

### Recommendation (Revision 1)
Take KC's three-crop tutorial as written, with: the hive opening on the sunflower's **bloom**; one
gift sunflower seed as the "you did it"; all other starting seeds held until then; peas on the
2-minute row; hive numbers unchanged (the pumpkin pays for it). Run T1–T5. Decide lettuce after T4,
leaning toward taking it out of the starting seeds. Size: small (one unlock condition on a few
seeds, the hive's condition, a gift, one crop row; the gardener's line and the bee are PM/artist).

## After the sim (2026-12-09): hand-off, T4, lettuce
**Sim:** [first-session choices](../sim/2026-12-09-first-session-choices.md). T1 works (the pumpkin
pays for the hive), T3 passes (plans within 2–8%, the winner differs by profile), T4 fails.

### 1. Tutorial hand-off (final)
Revision 1 as written: the three tutorial seeds; everything else held until the first pumpkin; the
gift sunflower; the hive opens on its **bloom**; hive 90 🪙 / 10 min; tank 24; peas 2 min · 3 💧 ·
28 🪙 · seed 7; lettuce out (§3). Plus one change:
- **The gift sunflower comes with 1 💧** `[PLACEHOLDER: 1 💧, sim-tested]`. The gardener hands you
  the seed and a splash of water. The hive then lands at 0:17 instead of 0:25 for anyone who's there
  for the harvest.
- **Why not the gardener planting it:** the 1 💧 is a number, with no new rule (KISS), and the player
  plants their first flower themselves. That's the caring moment we want the tutorial to end on.
  The weak spot is honest: a player could spend that drop on a radish. With lettuce out, the radish
  is the only other 1-💧 seed, and the gardener has just pointed at the sunflower, so I expect it to
  be rare. **Fallback, if playtest shows it:** the gardener plants the gift in the pumpkin's plot.
- **For the PM, not mine to settle:** plots bought during the tutorial (a 30–45 min stall), and the
  hive's coins being spent before the hive appears. My one note: both are fixed by the screen saying
  what's coming (the pumpkin as the "next" goal, the hive shown as "coming"), not by new numbers.

### 2. T4: crops that do different jobs
**The cause:** from minute ~4, water is the only limit for every profile, the stayer included. When
one limit binds for everyone, one ranking (coins per 💧) decides every pick, and price is the only
difference you can see. The values are already close (4–6 picks within 5%), so this isn't a solved
pick in value. The crops just don't *feel* different. Close values are fine. What's missing is a
job each card shows plainly.

**The jobs, using what exists:**
| Crop | Job | What the player sees |
|---|---|---|
| Sunflower | honey | bees or sell, at every harvest (D20) |
| Carrot | **here now**: most coins per minute | ready in 45 s |
| Peas | **back soon**: more coins for the same water, slower | 2 min, same 💧 as a carrot |
| Pumpkin | **time away**: the most per 💧, waits for you | 5 min |
| Notes | not a job: notes are the water drunk, the same per 💧 for every crop | — |

These jobs only split by profile if **different players hit different limits.** Today everyone hits
water. **The smallest fix is one number: the early refill rate** (Well L0). With more water per
minute, a player who stays is limited by plots and time, so the fast carrot wins for them. A
player who's away is still limited by the tank over the gap, so peas and the pumpkin win for them.
Each card's job then pays off for the player it suits, with no new rule. The same lever should also
take the edge off "pumpkins only" for frequent players, since the pumpkin is slow per plot.

**Sim runs for later** (numbers only): Well L0 refill ×1.25 / ×1.5 / ×2, same profiles. Report:
does carrot vs peas vs pumpkin split by profile; does "pumpkins only" stop leading for frequent
players; does session 1 still end dry with timers running (D9); does Water 1 still feel worth it.
**If no rate passes:** the set-aside "peas feed the soil" (as a D29 Trick) is the fallback, with
the rates tried named.

**Timing: T4 can wait until after the tutorial ships.** KC's complaint was the tutorial ladder, and
the tutorial plus T3 fix that. T4 is a feel issue among close values, and it belongs with the
crop-mix pacing stage (D27 brief). Ship the tutorial, let KC play it, then run the refill-rate check.

### 3. Lettuce (for KC, one line)
**Take lettuce out of the starting seeds (b):** it costs at most 2% for every profile, the sunflower
carries the sell-or-bees choice alone, and lettuce can come back later with a job of its own.

## Which three crops? (2026-12-10)
**KC (2026-12-10), after approving the tutorial:** "for later (or now if its easy), the specific
crops in the tutorial. these are fine but if theres something more thematic that would be ideal."
Not urgent. No new brief; same parent as above. Rule for every option: crops swap **numbers and
roles only**; the three tutorial rows (10 s · 1 💧 · sells 4 · seed 1; 45 s · 3 💧 · 20; 5 min ·
8 💧 · 95) stay exactly as sim-tested.

**What each set must do:** read as its lesson at a glance (small and quick, longer and bigger, big
and patient), feel like a first garden bed, and lead into the gift sunflower and the bees.

### Option A: keep radish, carrot, pumpkin
- **Identity:** the classic first bed: a red root, an orange root, a big orange gourd.
- **How it plays:** as built. Nothing moves.
- **What the player feels:** "I know these." Radish is every gardener's real "ready in three weeks"
  crop, so *quick* reads true. The size climb is visible in the emoji themselves.
- **The bee link (already there, unused):** pumpkins need bees; their big flowers are pollinated by
  them. The gardener's gift line can say so: *"Your pumpkin's flowers needed the bees. Here's
  something to bring more."* That makes pumpkin → sunflower → hive a story, not an arbitrary key.
- **D29:** pumpkin already has its end point in the roster (giant pumpkin 🏆, a natural Heirloom).
  Radish and carrot are root lines; their Relatives (beet, parsnip) can come later.
- **Pros:** zero work; the strongest at-a-glance size climb; real-garden truth in each lesson.
- **Cons:** "radish, carrot, pumpkin" is the most common farming-game opener (Stardew's parsnips,
  Hay Day's wheat); ours differs in the lessons and the gift, not the crops. **One risk to check:**
  🫜 is a new emoji (Unicode 16, 2024). On older phones it may show as an empty box, on the very
  first plot. I can't check rendering from here.
- **Size:** none (plus one gardener line, PM's copy).

### Option B: lettuce, carrot, pumpkin ("leaves, roots, the big one")
- **Identity:** a leaf, a root, a fruit: three kinds of plant, smallest to biggest.
- **How it plays:** lettuce takes the radish's row and its "1-coin seed" role (D35's first tap buys
  lettuce). The radish leaves the starting seeds and waits for a D29 slot (a carrot Relative, say).
  Carrot and pumpkin don't move.
- **What the player feels:** a salad bed, then soup. Baby lettuce really is the fastest thing in a
  real garden, so *quick* still reads true; three different shapes in three lessons.
- **Pros:** 🥬 has rendered everywhere since 2018, so no risk of an empty box on the first plot;
  gives lettuce, which we just cut for having no job, the clearest job in the game; each lesson is
  a different kind of plant, which hints that the garden is wide.
- **Cons:** a green leaf is a weaker "small" than a little red radish (🥬 draws as a big head);
  KC's own lesson wording names the radish; D35 and the copy say "radish" (text changes only).
- **Size:** small (move one row's numbers, an unlock flag, copy).

### Option C (bold): the Three Sisters, then the fourth
- **Identity:** beans, corn and squash, the old companion bed, and the sunflower that traditionally
  grew beside them as the "fourth sister".
- **How it plays:** beans 🫘 take the radish's row, corn 🌽 the carrot's, pumpkin stays. Today's
  beans (2 min, thirsty, Almanac) and corn (2 h, Soil 1) slots go to the radish and carrot, or stay
  empty until D29. The gift sunflower then closes the set instead of arriving from nowhere.
- **What the player feels:** the plants belong together; the tutorial is a bed of friends, which is
  the game's heart. The breaks-an-assumption part: the three aren't picked for their lesson alone
  but as one family, and the bees arrive through the family's fourth member.
- **Phase / replay:** gives D29 a ready theme (companion lines later), but **no companion rule now**;
  that would be a new mechanic, and KISS says no.
- **Pros:** the most thematic by far; the sunflower link is real, not invented.
- **Cons:** the biggest shuffle (four crops move rows, corn leaves Soil 1); 🫘 draws dried beans,
  not a plant, and corn as a 45-second crop is untrue to anyone who has grown it; the story only
  lands if the game tells it, and it's Indigenous growing knowledge, so the PM should check how we
  name and credit it before using the name. Without the name it's just three crops.
- **Size:** small in code, medium in care (copy, credit, re-checking the later rows that moved).

### Recommendation
**A, keep radish, carrot, pumpkin, and use the pumpkin's real need for bees in the gardener's gift
line.** The current set is already the best at-a-glance read, and the bee line makes it thematic at
the cost of one sentence. **Before settling, check 🫜 on KC's phone and an older Android.** If it
shows as a box anywhere we care about, switch to **B** (lettuce takes the radish's row): a
rendering fix with a bonus, not a theme change. C is the lovely one, but it's thematic on paper and
untrue in the plot (45-second corn), and it moves the most for the least read.

**Pushback on the question:** "more thematic" is worth one line of the gardener's copy, not a crop
reshuffle. The crops teach; the words around them carry the theme.

## Discussion
- **KC, 2026-12-09:** three-crop tutorial (radish, carrot, pumpkin), "you did it, next: the hive",
  the sunflower unlocks the hive (quoted in Revision 1).
- **Designer, 2026-12-09:** agreed; see Revision 1. Pushback: open the hive on the sunflower's bloom,
  not its harvest (or one tap sells the flower that called the bees); lettuce likely has no job left
  (sim T4 decides); the other starting seeds, strawberry included, must be held during the tutorial;
  the straight stretch grows to ~8–10 min, which I think is fine.
- **Designer, after the sim (2026-12-09):** hand off Revision 1 with a 1 💧 gift (the gardener
  planting it is the fallback); lettuce (b); T4 waits for the crop-mix stage, where the first thing
  to test is the early refill rate. See [After the sim](#after-the-sim-2026-12-09-hand-off-t4-lettuce).
- **KC, 2026-12-10:** approved the tutorial; asked whether the three crops could be more thematic
  (not urgent).
- **Designer, 2026-12-10:** keep radish, carrot, pumpkin (A) and tell the pumpkin's real need for
  bees in the gift line; check that 🫜 renders, and use lettuce in its place (B) if it doesn't. See
  [Which three crops?](#which-three-crops-2026-12-10).

## Decision
**KC, 2026-12-10:** Revision 1 with the hand-off. Lettuce out of the starting seeds, option (b)
(D61). The tutorial is veggies only, radish → carrot → pumpkin; at its end the master gardener
gives a sunflower seed with 1 💧, and its bloom opens the hive (D62; D6 restored, D8 superseded,
D14 amended, D20 reworded). More thematic tutorial crops are a later question (#42), not blocking.
**PM, KC can override:** peas on the 2-minute row ship with it (D63); plots 3–4 open at the
tutorial's end (D64); the hive is shown coming and the first bloom never sells in one tap (D65).
T4 (refill rate) goes to the crop-mix stage. [Brief](../briefs/2026-12-10-tutorial.md).
