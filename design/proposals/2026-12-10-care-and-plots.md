# Care, again (#55), and one plot ladder for all 11 plots (#56)

**Date:** 2026-12-10 · **By:** game designer · **For:** KC, PM, simulator · **Status:** proposal (KC decides)
**Questions:** [#55, #56](../open-questions.md) · **Feedback:** KC batch 15, #136, #139, #140, #142, #144 in
[kc-feedback-l3.md](../ui/2026-12-09-kc-feedback-l3.md) (Batch 15, and "#55 (reopens #46)")
**Brief:** none for either question. The PM's batch 15 triage and the #55 / #56 entries in the open questions stand
in for one. For care, the B+ test brief's success line still applies
([2026-12-09-bplus-playable-test.md](../briefs/2026-12-09-bplus-playable-test.md)): *"Keeping a plant feels like a
choice, not a chore or a must."* For plots, the closest is the
[crop-mix pacing brief](../briefs/2026-12-10-crop-mix-pacing-review.md) (first hour, sessions). **PM: a one-paragraph
brief for #56 would help the simulator; the ask below is written so it can run without one.**
**Related:** [meadow tweaks](2026-12-10-meadow-tweaks.md) (C1–C3, F1–F3), [care sim](../sim/2026-12-10-care.md),
[B+ write-up](2026-12-09-plant-friends-bplus.md) (Gifts and petals, Colour), [first hybrids](2026-12-09-first-hybrids.md),
[friends words](2026-12-11-friends-words.md) (D50's voice), [pot time](2026-12-11-pot-time.md) (D52).

---

## Part 1: what is care *for*? (#55)

### KC's direction
- "6 water still feels negligible especially after a couple of well upgrades. I still feel like it should scale or
  something. Still feels like an obvious choice to always do with minimal consequences."
- "'Until their gift ripens: bigger, more 🍯.' This is unclear. Sounds like guaranteed honey but just changes the ratio
  for the next drop and then goes back to normal."
- "Care feels weird that it disappears when you go to the meadow. I get it from a design, but as a user it's odd. The
  whole care thing feels like a miss to me tbh. I like the idea but maybe we need to revisit it or something."
- "'Gift size: 7 portions' this still seems to have no meaning to a user." (D93 fixes the size line.)

### What went wrong, plainly
1. **Care's payoff is a currency, so it's a sum, and sums get solved.** Any "pay X, get a bigger gift" is either worth
   it (always yes) or not (always no) for a given player. The sim tried twelve number points (C1, C2) and none made one
   player say yes on some visits and no on others ([care sim](../sim/2026-12-10-care.md)). KISS is satisfied: the
   numbers were tested before this rule change.
2. **Water was the wrong thing to pay with.** It's the one resource that gets abundant as you grow, so a flat price
   goes free (KC's point 1), and a scaled price reads as inflation. In the Meadow a plant **already drinks** from your
   well every hour, so a water care there would charge for water twice. That's the real reason care stopped at the
   Meadow, and why no water care can follow them there.
3. **The honey tilt is odds, and odds don't fit on a button** (KC's point 2). After the Almanac (~day 14) honey has no
   use in v2, so the tilt is worth nothing late anyway.
4. **Care was about the gift, not about the friend.** Care in a friendship is attention that changes *them*, and they
   answer. Ours changed a bundle's size by about 20%, which nobody can see.

All options below **remove water care**. Water stays the Meadow's upkeep (one meaning: drinking from your well), plus
the fruit's drink. The gift goes back to its base size (`Gift size: 192 🪙, or 16 🍯, or 16 📖`, D93), which the sim
already checked against a plot (0.46 / 0.51 / 0.62×, under round 12's line).

### Checklist used for every option
(1) bed **and** Meadow, or a visible, fair stop · (2) not solved for one player across visits · (3) says plainly what
it does · (4) effects in 🪙/🍯/📖, never portions · (5) skipping never costs anything · (6) no deeper honey shortcut
(#32).

---

### Option A: one wish per gift (the plant asks; you choose)
- **Identity:** your friend tells you one small thing they'd love before their next gift, and you decide whether to
  give it.
- **How it plays:** each friend or mother has **one wish per gift**, said in their voice (D50) in their details:
  `"I'd love a 🥕 carrot."` Wishes only use things already in the game:
  - **a harvest** of a crop you're growing now. When that crop is ready, its harvest gets a third choice beside the
    usual: `💛 Give to Pip`. This works for a Meadow plant too: the carrot is ready in the bed, Pip is in the Meadow,
    and the harvest goes to them.
  - **a drink**, priced at `[20 min]` of your well's flow (shown in 💧). Bed only: Meadow plants already drink.
  - **a neighbour**, bed only: `"Could a 🌻 grow beside me?"` It's granted when one is ready next to them.
  Granting it makes **this gift** bigger by a stated amount, the same for every wish:
  `This gift: +48 🪙, or +4 🍯, or +4 📖 (whichever they bring)` `[PLACEHOLDER: +1½ portions' worth]`. The odds don't
  move. A new wish comes with the next gift. An ungranted wish simply changes then, with no sad line and no mark.
- **What the player feels:** "Pip wants a carrot. I've got a spare one, sure." Then, another day: "They want my only
  pumpkin, and I need those coins. Not this time." Being asked by a friend, and sometimes saying yes because you can.
- **Phase:** early (a young friend's first verb), mid (mothers' wishes link the Meadow to the bed), late (wishes draw
  on long crops, so they stay real asks). **Replayability:** what's asked changes every gift and depends on your
  garden, so no two weeks feel the same.
- **Checklist:** (1) yes, with harvest wishes crossing places · (2) **the strongest of the three**: the reward is
  fixed and the cost changes each wish, so one player says yes to some wishes and no to others · (3) plain: one gift,
  this size · (4) yes · (5) yes · (6) better than today: no honey tilt. A bigger gift still holds honey at the
  personality's odds, which the sim must watch.
- **Pros:** it's a real per-visit choice, and the only option where the *same player* has a different right answer on
  different days. It scales by itself: wishes draw on what you grow now, and the reward follows the gift. It's warm:
  the friend asks you for something.
- **Cons:** **a new mechanic, medium size:** a wish picker (which crops count), a third harvest choice, and a link from
  the bed to the Meadow. **The to-do risk:** eight plants with eight wishes is a chore list. Wishes must live only
  inside a plant's details (no badges, no rail count). If #57 (speech in the Meadow) lands, at most one plant voices a
  wish per visit. D19 had a soft no on "tending" (growing crops asking for care for a bonus). This is for friends,
  not crops, but it's close, so KC should know. It needs a sim (the wish pool against the fixed reward).
- **Resembles:** villager requests in Animal Crossing, Stardew's help-wanted board, a Tamagotchi's needs.
  **Different:** a wish never times out or sours, ignoring it costs nothing, the payoff is shown in plain numbers before
  you choose, and a harvest can travel from the bed to a friend in the Meadow.
- **Size:** medium. Sim needed.

### Option B: surprise me, or ask (certainty against size)
- **Identity:** while their gift ripens, you can tell them what you need. Asking costs part of the gift; a surprise
  doesn't.
- **How it plays:** one small control in their details while the gift ripens, in bed and Meadow alike:
  `🎁 Surprise me` (the default: the personality's roll, full size) or `Ask for 🪙 / 🍯 / 📖`. Both sides are shown as
  plain amounts: `Surprise: 192 🪙, or 16 🍯, or 16 📖 (mostly 🪙 and 🍯)` against `Ask for 📖: 8 📖`
  `[PLACEHOLDER: ½ of the gift]`. The choice sticks until you change it.
- **What the player feels:** a friend who listens. "I need notes for the Almanac. Pip, could you bring notes this
  time?" On other days, the fun of not knowing.
- **Phase:** early to mid, while currencies bind one at a time. Late, "surprise" wins on value, and the choice turns
  back into a little gamble you enjoy.
- **Checklist:** (1) yes, the same control everywhere, even while resting · (2) yes on value: surprise is worth more,
  and asking is right only when one currency holds you up · (3) the plainest of the three: "for sure" against
  "surprise" · (4) yes · (5) yes, the default is today's gift · (6) **at risk:** asking for 🍯 at ½ gives 0.5 of a gift
  in honey against Eager's 0.4. That's a small rise for honey-askers, and at ⅔ it's bigger. The sim sets the price.
- **Pros:** small (one rule, one control). It fixes KC's "sounds like guaranteed honey" by offering a real guarantee
  next to a real surprise. It never charges water. It can absorb the pouch's P3 later (the bold option in the meadow
  tweaks, `Next: gift | seeds`) into one "next gift" control.
- **Cons:** **it isn't care.** It's the plant caring for you, a setting rather than an act, and the heart is thin.
  Early on, honey binds for casual and regular players (sim §2), so for them "ask for 🍯" may be the answer on most
  weeks-1–2 visits. That's solved-ish early. It also trims the surprise the B+ gift was built around.
- **Resembles:** choosing a reward type in many idle games. **Different:** the trade (certainty for size) is shown as
  two amounts side by side, and it comes from a named plant, not a menu.
- **Size:** small. Short sim (ask price ½ or ⅔ against the #32 share).

### Option C (bold): care shapes who they become, not what they give
- **Breaks the assumption** A, B and every option since round 12 share: that care has to change the gift. Here it
  never touches the economy.
- **Identity:** caring for a plant changes the plant. Slowly, visibly and for good, and their seeds carry it on.
- **How it plays:** once per gift, a friend or mother can be cared for one of two ways
  `[PLACEHOLDER: names and icons last; not ☀️ or 🌙, which now mean Awake and Resting]`:
  - **a cool rinse**: their colour grows a step **richer and deeper**;
  - **time in the light**: their colour grows a step **softer and lighter**.
  It's free. The plant answers in a line (D50's voice, replacing `watered`): `"Ooh, I feel brighter!"`. Their
  details show a small swatch strip, with where they are now and where one more step goes, inside what their kind
  can reach. **Line seeds carry their colour, and pairing blends it** (both already decided), so caring for two
  mothers before you pair them shapes the hatchling. Their gift is unchanged, and the card says so:
  `Care changes how they look, not their gifts.`
- **What the player feels:** "I raised Pip into this deep red." Pride in someone who's yours, and anticipation:
  "if I soften both of them, the hatch should be pastel." A friend who visibly changes because of you.
- **Phase:** early (a young friend's first verb: you see it work the first time), mid (mothers, line seeds, test 2's
  pairing), late (the canvas and pictures: you raise the colours you need, and dye stays the exact, late tool).
  **Replayability:** no two gardens end up the same shade. It scales in meaning, not price: the more lines and pairs
  you have, the more each care carries.
- **Checklist:** (1) **the same in both places, and it matters most in the Meadow**, where line seeds and pairing live.
  One visible stop: a resting or napping plant's gift is paused, so their next care waits too (`Care again when they
  wake`) · (2) there's no value to solve. "Which way" is taste, and the right answer changes with each pair you're
  planning · (3) the plainest of all: one step, no odds · (4) **no 🪙/🍯/📖 effect, said plainly** (see the pushback
  below) · (5) skip it and their colour stays as it is · (6) **the cleanest #32 fix**: care stops making honey at all.
- **Pros:** it ends the "is it worth it?" sum for good, so it can't drift free as the well grows. It's garden-true:
  light and soil really do change a flower's shade (hydrangeas). It gives test 2's hatch something you shaped. It uses
  state the game already stores (every plant's hue, saturation and brightness), and the voice lines already exist.
- **Cons:** **a player who only plays the economy may ignore it**, and then young plants' one verb is optional. That's
  close to P3, which D50/D51 rejected, though here the verb is there for anyone who wants it. KC asked for
  "consequences". These are permanent and inherited, but not economic, and KC may feel that's still too light. Steps
  must be visible on a small sprite (the artist sets the step size). Some kinds have little room: the pumpkin's
  brightness band is only 74–90 (soil clearance, #58), so its steps lean on saturation. It overlaps the late-game dye
  a little: care is slow, free and limited to shade, while dye is exact and covers any hue, so dye keeps its job.
  Colour-blind players see light and deep more easily than hue, which is why the axis is shade, not hue.
- **Resembles:** hydrangeas (real life), care shaping a Tamagotchi's growth, colour genes in Animal Crossing's flowers.
  **Different:** there are no hidden genes and no care mistakes. One visible slider, moved by a verb you choose,
  carried on through seeds you can plant.
- **Size:** small to medium (one rule on stored colour, two buttons, a swatch strip, voice lines; the artist sets the
  step). No sim needed for value. One check that the friend-vs-plot line holds with the gift at its base size (already
  measured).
- 💰 Logged: extra cosmetic care kinds (for example one that nudges hue, not only shade).

### Not re-offered
- **Water care scaled to the well (C1), steer only (C2):** tested, none passed ([care sim](../sim/2026-12-10-care.md)).
- **F1** (built): drifts free, as predicted. **F2** (share a harvest → 📖, one care per gift): I'm withdrawing it as
  my after-test-2 pick. It still rests on a flat water price and odds, and it doesn't reach the Meadow. Option A keeps
  its best part (a harvest as a gift). **F3** (care shortens their stages): mothers have no stages left, so it can't
  reach the Meadow, and it rushes plants toward a full Meadow.
- **P3, no care at all:** stays the floor, rejected in D50/D51.

### Recommendation for #55
**C (bold), with A as the alternative if KC wants care to touch the gift.**
- C is the only option that passes all six checks without a sim, and the only one that can't become a solved sum later,
  because no sum is left. It answers "what is care *for*?" directly: you shape a friend, they answer, and the shape
  lives on in their line and their hatchlings. It turns the Meadow from where care stops into where care matters most.
- A is the better choice if KC's "minimal consequences" means economic stakes. It's the only option with a real
  yes-today, no-tomorrow choice for one player. It costs more (medium plus a sim), and it carries a to-do risk that
  has to be designed out.
- B is the small fallback. It's clear and cheap, but it's a setting, not care.
- C and A aren't exclusive. C could be care, and A could later be how friends ask for things (it fits #57's one
  greeting per visit). I'd build C first and see if anyone misses economic care.

### Test 2: hide care? (the PM's lean)
**I agree with (b): hide care for test 2 behind a flag.** Test 2 asks one question (is the hatch a delight?), and a
verb KC already calls a miss adds noise to it. At ÷720, the "nothing to do" days are minutes. Hide the whole thing:
the Care box, the honey tilt, the `watered` voice line, and the size line's watering sub-line (D93 shows the base size
only). Add one observation to the test notes: *with no care, did a young plant feel like it had nothing to do?* That
answers D50/D51's worry with play instead of argument.
**One caveat:** if KC picks C, it's the one care that feeds test 2's own question (the hatchling's colour comes from
the mothers you shaped). Ride it along only if the developer calls it small. Don't hold the hatch for it.

### Pushback on the question itself
- **"Show its effect in 🪙/🍯/📖"** assumes care has an economic effect. I think that assumption is the bug: every
  economic care has been a sum, and sums get solved. C meets the rule by saying plainly that there's none.
- **"Doesn't deepen #32"** is only fully met when care doesn't grow the gift. A and B shrink care's honey compared with
  today but don't remove it. C does.

---

## Part 2: one plot ladder for all 11 plots (#56)

### KC's direction
"Clear plot timings feel weird. 10s, 20s, 45s, then boom 10m 30m. Check with designer and sim for all unlock levels."

### What's wrong today
`5s/10 · 20s/30 · 45s/60 · 10m/40 · 30m/80 · 1h/150 · 2h/300 · 4h/500 · 8h/800 · 12h/1,200 · 16h/1,800`
- **The time jumps 13×** from plot 4 to plot 5 (45s → 10m), after steps of 4× and 2×.
- **The price dips:** the 10-minute plot costs less (40 🪙) than the 45-second one (60 🪙).
- **Since D64, plots 3 and 4 open after the tutorial,** when 20s and 45s finish before you notice the builder took
  them. They were set as session-1 builds you watch (D18). That job is gone.

### What each step is for
The garden has a natural seam already: **plots 2–6 are the starting fence; plots 7–12 open with 🌱 Soil 2.** The
ladder should read **seconds in the tutorial, minutes inside the first fence, hours past it**, with the jump to hours
landing on the fence, where the player already expects a new chapter.

### The ladder `[PLACEHOLDER: all numbers until KC picks]`
| plot | time | 🪙 | belongs to | beside it (same builder) |
|---|---|---|---|---|
| 2 | **10s** (was 5s) | 10 | the tutorial: you watch the builder finish (D64 lesson 1) | |
| 3 | **1m** (was 20s) | **25** (was 30) | right after the tutorial: you plant while it builds | Well 1 (2m · 60) |
| 4 | **3m** (was 45s) | **45** (was 60) | session 1: it finishes before you leave | Well 1 |
| 5 | 10m | **70** (was 40) | the last build of session 1, or the 5-minute checker's first check | Hive (10m · 90), Well 2 (10m · 60) |
| 6 | 30m | **110** (was 80) | the hourly returner's "start before I leave"; the last plot in the first fence | Well 3 (30m · 100) |
| 7 | 1h | **180** (was 150) | the first plot past Soil 2 (day 1–2) | Well 4 (1h · 160) |
| 8 | 2h | 300 | an afternoon | Well 5 (2h · 260) |
| 9 | 4h | 500 | an evening | Well 6 (4h · 420) |
| 10 | 8h | 800 | overnight | Well 7 (8h · 670) |
| 11 | 12h | 1,200 | days 3–7 | Well 8 (12h · 1,070), pots (cap 1,200, D52) |
| 12 | 16h | 1,800 | days 3–7 | Well 9 (16h · 1,710) |

- **Times** climb about ×3 through the minutes (1m, 3m, 10m, 30m), about ×2 through the hours, then flatten at the top.
  The one big jump (30m → 1h) is the Soil 2 fence.
- **Prices** climb about ×1.6 every step and never dip. Plots 8–12 are unchanged, so the pots (D52 caps at the 12-hour
  price) and the Well's pairing stay as they are. Plots 2–6 cost 260 🪙 in total, against 220 today: a little more,
  spread so no step feels like a bargain or a wall.
- **Three 10-minute builds sit side by side** (plot 5, the Hive, Well 2), each 60–90 🪙. That's a real "what does
  the builder do first?" at the end of session 1: more garden, honey, or water. The sim should check none of them is
  always first.
- **Only plots change.** The Well and the pots are untouched (KISS). One flag for the sim, not a proposal: Well 1 and
  Well 2 both cost 60 🪙, a flat step in the Well's own ladder.

**What the player feels:** each new plot is a small wait you can see (a minute, three minutes) before you leave, and
then a "start it before bed" build once you're past the fence. Nothing finishes before you notice, and nothing gets
cheaper as it gets slower.
**Phase:** early game (plots 2–6, the first day) and early-mid (7–12, the first week). Replayability: none on its own.
It's pacing, so it should go unnoticed.
**Pros:** numbers only. One clear rule (seconds, minutes, hours, split at the fence). It fixes the dip and gives plots
3–4 a job again.
**Cons:** session 1 gets slightly slower and dearer (plot 4 lands about 2 minutes later). Plot 5 at 70 🪙 is now close
to the Hive at 90, so a coin-short player may delay the hive. The sim must check that. 10s for plot 2 changes the
tutorial's pace by 5 seconds (the tutorial sims T1/T2 should still pass).
**Resembles:** OGame's build ladder, as the whole timer system does (#24). **Different:** the steps follow the
garden's own fences and sessions, not a formula.
**Size:** small (numbers in `PLOT_UNLOCKS`).
💰 Logged: a second builder. It's in the parking lot with its risks, not designed around.

### Simulator run for #56
**Model:** the built game through `src/game/` with the tutorial (as in the first-session and first-hour sims),
days 0–7.
**Profiles:** 5-minute checker, hourly, daily (casual), plots-first.
**Ladders:** (1) today's; (2) the one above; (3) a variant with plots 3–4 at `[2m, 5m]` and the same prices, to test
whether 1m and 3m are still too short to notice.
**Report, per profile and ladder:**
1. When each plot is bought and finished (clock time, and which session), against its row in the table.
2. For each step, what it waited on: coins or the builder.
3. When the Hive, Wells 1–4 and Soil 2 land, compared with today; which of the three 10-minute builds goes first.
4. Builder idle share in session 1, session 2, and days 1, 3 and 7.
5. D9 and D18: does session 1 still end dry with timers running? Does plots-first run dry before the hive?
6. Plots owned at days 1, 3 and 7.
**Pass:** every step after the tutorial lasts long enough to plant something while it builds (≥ 1 min), and is bought
within one session of its row for the 5-minute and hourly profiles; no profile gets the Hive or Well 1 more than
`[10 min]` later than today; plots at day 7 within one of today's; no price dips. If (2) fails only on coins, try
prices before times. If (3) beats (2) on "noticed" without delaying the Hive, take (3).

---

## Follow-up to #55: permanent care (KC, 2026-12-10)

*Input for KC's thinking, not a pick.* KC liked C's hue nudge and asked whether care could also make a plant
**permanently stronger**, with real-world cares as the identity: music or singing, fertiliser, weeding and pests.
That was the original design's spirit (a petal, a bigger harvest), and it fits "doing something nice to your plant".

### The risks, plainly
- **Stacking compounds.** A care that improves *every* future gift pays back more the earlier you do it. A plant that
  stays for weeks, or forever as a mother, pays back any price, so "care early, always" becomes the solved pick.
- **Kept plants overtake plots.** A friend earns 0.46 / 0.51 / 0.62× a crop plot with no care. Uncapped permanent care
  crosses round 12's 1.0× line, and then keeping becomes a must, not a choice.
- **The honey shortcut (#32).** Any bigger gift holds honey at the personality's odds, so permanent size means
  permanent Meadow honey without flowers.
- **Caring for everything.** If care is cheap and permanent, every plant gets every care, and it turns into a chore
  list instead of a choice.

**The way through:** cap it, and make the choice *which*, not *whether*. If every plant gets a few cares in their life
anyway, the decision is what each plant becomes.

### R1: care rings, one per stage, each a different trait (recommended for KC to weigh)
- **Identity:** three times in a plant's life you pick how to care for them, and it shapes what kind of friend they
  are for good.
- **How it plays:** a plant earns one **care ring** at each stage: Friend, Grown, Rooted. That makes 3 in their life,
  and the rings show on their card. Each ring is one of three cares, each growing a different trait:
  - 🎵 **singing**: their gifts come sooner `[PLACEHOLDER: every 10 h, not 12 h]`. Good if you visit often.
  - 🌱 **fertiliser**: each gift is bigger, shown as `+24 🪙, or +2 🍯, or +2 📖`. Good if you visit once a day. A gift
    holds while it waits, so a faster gift is worth nothing to a daily player.
  - 🐛 **weeding**: more line seeds `[PLACEHOLDER: +1 seed per take, or a bigger pouch]`. Good if you breed and plant
    their line.
  A ring costs **one gift**: that cycle they put their energy into growing, so no gift comes (`Pip will skip this
  gift to grow`). That cost scales by itself, because gifts follow the Well. It also makes timing a choice: "not now,
  I need that honey."
- **Feels:** "Pip's a singer, Bean's well fed." Pride, and three meaningful moments in a plant's life rather than a
  button on every visit.
- **Fixes the risks:** the cap ends compounding at 3. The sim sizes the rings so a fully ringed plant stays under 0.9×
  a plot. No ring touches the odds, so there's no honey tilt, but fertiliser and singing still add honey at the
  personality's odds, which the sim watches. "Care for everything" is fine here: it's three moments per plant, and each
  plant took weeks of a plot.
- **The honest weak spot:** *whether* to fill a ring is close to always yes (a single skipped gift buys a lasting
  trait). The choice lives in *which* trait and *when*. It works in the bed and the Meadow alike, since the Rooted ring
  is earned in the Meadow.
- **With C's hue nudge:** they're separate verbs. The nudge stays the free, everyday care, once per gift. Rings are the
  rare, big cares. Keep looks and traits apart, so nobody has to pick a trait they don't want to get a colour they do.
- **Size:** medium. **Needs a sim:** ring sizes against the 0.9× line, payback per profile (is singing ever right for
  a daily player?), and the honey share.

### R2: one coming-of-age care (the stage-up between Grown and Rooted)
- **Identity:** before they put down roots, you choose what they'll be good at for life.
- **How it plays:** R1's three cares, but only **one**, chosen as the step from Grown to Rooted (it replaces the plain
  "move to the Meadow"). It's free, because it's a milestone, not a purchase. C's hue nudge covers every visit before
  and after it.
- **Feels:** a graduation. "What will Pip grow up to be?"
- **Pros:** the simplest version. With no stacking there's nothing to compound, and the power is easy to cap. The trait
  shows mostly in the Meadow, where KC felt care disappeared.
- **Cons:** a young plant's only verb is the hue nudge until then. And it's one choice per plant, not a recurring one.
- **With C:** the hue nudge is the daily care; this is the one big one.
- **Size:** small to medium. **Sim:** short (one trait's size against the 0.9× line, and the honey share).

### R3: health that grows with every care (KC's idea, uncapped in spirit)
- **Identity:** every care (a song, a feed, a weeding) makes them a little healthier, and healthy plants give more.
- **How it plays:** each care, once per gift, fills a visible **health** bar. It never drops. Each step makes every
  future gift a little bigger. To keep it from running away, the bar has an end `[PLACEHOLDER: 10 steps]`.
- **Pushback:** it's R1 with ten small identical steps instead of three different ones, so it has no "which": every
  care is the same "yes". Payback is guaranteed, so it's the most solved of the three. It also adds the most honey,
  and it makes caring for every plant on every visit the best play: the chore list. I'd only take it if the steps are
  free and tiny, and then it's close to the "duh" KC started with.
- **With C:** the nudge could ride on the same tap (a song softens, a feed deepens), but then looks and power are tied
  together.
- **Size:** small. **Sim:** yes (cap and step size against 0.9×; honey share).

### Where I land (input only)
**C's hue nudge plus R1's rings** gives care both halves KC is after. Every gift there's a free care that changes how
they look. Three times in their life there's a care that changes what they're like, chosen by trait. R2 is the smaller
version of the same idea if R1 feels like too much. R3 is the literal ask, and I think it brings back the solved pick.
Whatever KC leans toward, the simulator should size it before it's built, and none of it needs to hold up test 2.

## R1 revised after the care-rings sim (2026-12-10)

**KC chose R1 with the hue nudge (D97).** The [care-rings sim](../sim/2026-12-10-care-rings.md) found four faults in
R1 as I wrote it. The identity stays (real-world cares that make a plant stronger for good, plus the free hue nudge
each gift). The traits change.

**What the sim showed, and what follows from it**
1. **Singing ("gifts come sooner") can't be fixed with a size.** A gift waits once it's ripe, so "sooner" only pays
   when it moves a gift across one of your check-ins. It's worth +52% or nothing depending on a daily rhythm you can't
   see, and ±20% on its size flips the pick. That fails "says plainly what it does". **Singing needs a different
   trait.**
2. **Weeding (more line seeds) is a trap** for anyone who doesn't take seeds, and seeds only come once a plant is
   Rooted.
3. **Three different cares and no repeats** leaves only the order to choose. Repeats with one dead and one rhythm-bound
   trait leave each profile a solved plan (daily 🌱🌱🌱, active 🎵🎵🎵).
4. **Rooted plants:** no useful size keeps the active player under 0.9× a plot in the Meadow. Unringed they're already
   at 0.75×.

### The revised rings (recommended)
Three rings in a life (Friend, Grown, Rooted), each costing one gift, as before. **Repeats allowed.** Every effect is
on every future gift, and the card says it plainly, in the units you hold:
- 🌱 **Fertiliser: bigger gifts.** `Every gift: +19 🪙, or +2 🍯, or +2 📖 (whichever they bring)`
  `[PLACEHOLDER: +10% of the gift; grows with the Well]`. The same as the sim's size.
- 🎵 **Singing: they talk back, and you learn.** `Every gift also brings +2 📖` `[PLACEHOLDER: about 8% of the gift,
  a little under fertiliser because it's certain]`. That's on top of the roll, whatever the roll gives. It's smooth
  (the same on every gift, any rhythm), and it's the 😊 company petal's old job (📖) in a new voice.
- 🐛 **Weeding: a stronger line.** **Offered only on the Rooted ring**, and labelled for what it does:
  `For planting Pip's line: +1 seed each time you take seeds, and +1 room in the pouch.` Before Rooted it isn't
  offered, so it can't be a trap. A player who never takes seeds just picks 🌱 or 🎵 there.

**Why no profile has a solved pick now:** 🌱 and 🎵 are worth about the same, they don't depend on rhythm, and the
difference is **what they bring**, which you can see. Fertiliser grows what the plant already gives. Singing adds
notes the plant may rarely give. On an Eager plant (`gifts mostly 🪙 and 🍯`, 10% 📖), singing fills a gap. On a
Generous plant (already a mix), fertiliser is the plain choice. The answer depends on the plant's personality and on
what you're saving for, both visible. A player with five plants will likely ring them differently.
**#32:** singing adds 📖, not 🍯, so a singer moves the Meadow's honey share *down*. Fertiliser adds honey only at the
personality's odds, which the sim measured at −4 to +5 points by day 14.
**With the hue nudge:** unchanged. It's the free care once per gift, kept apart from the rings, so looks never cost a
trait.

### Two decisions the sim asked for
- **Repeats: yes.** Without them, everyone ends up with all three and only the order is left. With singing made
  smooth, repeats no longer run away (🎵🎵🎵 was the 1.2–2.1× overshoot), and weeding can't repeat because it only
  appears on one ring.
- **Rooted plants answer to a different line (PM and KC to confirm).** Round 12's 0.9× line exists because a friend in
  the bed takes a plot from crops. A Rooted plant doesn't: its cost is a cup of the Well's flow (upkeep), and the cups
  are already capped by the guard share. I propose the Meadow is held to the B+ write-up's own check instead: **crops
  stay the bigger share of income** (sim check 2), with all kept plants together under `[PLACEHOLDER: 40%]` of income
  for every profile at days 30 and 60. The bed keeps 0.9×. The alternative is fertiliser at about +4%, which the sim
  says reads too small (`+8 🪙, or +1 🍯`) and takes weeks to pay back. **That would turn the Rooted ring into a dud.**

### Alternatives, if KC prefers
- **R1c: keep "sooner" as singing, and let two gifts wait instead of one.** If the next gift starts ripening behind a
  ripe one (up to 2 held), "sooner" becomes a smooth rate, and the base gift's check-in edge (below) goes away too.
  **Cons:** a rule change, and it roughly doubles a once-a-day player's gifts (0.99 → about 2 a day), so the gift's size
  has to come down and the plot line has to be rechecked. It's bigger than R1 revised for the same feeling.
- **R1d: cap singing at one ring per plant** (the sim's option B) and keep "sooner". It's the smallest change, but the
  ring it keeps is still a rhythm lottery. **I don't recommend it.**

### Does the base gift's check-in edge need its own fix?
**Not now.** A 12 h gift that waits once ripe is the same deal as a 12 h crop: a twice-a-day player gets 0.88–1.17
gifts a day depending on their rhythm. The sim found a shorter gift only moves the edge. The difference from crops is
that you pick a crop's length and you can't pick a gift's. But the loss is small, nobody sees it, and test 2's ÷720
pace won't show it. With singing no longer "sooner", nothing in care leans on it. **If KC or play raises it**, numbers
come first: an 8 h or 24 h gift at the same value per day, to see if any rhythm stops losing. "Two can wait" (R1c) is
the rule fallback, only if no length works.

### Simulator run to confirm (no rush: care stays hidden in test 2)
`tools/progression/care-rings.ts`, days 0–60, the five profiles, Eager and Generous kept **separately** (not averaged).
- **Grid:** 🌱 `[7.5, 10]%`; 🎵 `[+1, +2 📖 per gift]` (report as % of the gift); 🐛 on the Rooted ring only; repeats
  allowed. Add a need-aware bot that rings toward its short currency.
- **Report:** best plan and runner-up per profile × personality; bed ÷ plot (pass under 0.9×); the Meadow as kept
  plants' share of all income (proposed pass under 40%, crops the bigger share); honey share at d14, d30 and d60
  against unringed; 🐛 at Rooted: payback for the breeder, and confirm no other profile's best plan takes it.
- **Pass:** for at least one profile, Eager and Generous have different best plans, and the runner-up is within about
  10% for everyone (no plan 25–37% ahead, as before).
- **Side check (if cheap):** gifts a day per rhythm for 8 / 12 / 24 h base gifts at equal value per day, and for
  "two can wait". This is only for a later edge fix.

## Questions for KC
1. **#55, what care is for:** C (care shapes who they become; my pick), A (one wish per gift; if care should touch the
   gift), or B (surprise or ask; small)?
2. **#55, test 2:** hide care behind a flag (the PM's lean; I agree), and let C ride along only if it's small?
3. **#56:** the ladder above (`10s · 1m · 3m · 10m · 30m | Soil 2 | 1h · 2h · 4h · 8h · 12h · 16h`), sent to the
   simulator against today's?

## Discussion
**KC (2026-12-10, on #55):** "c is best of them but id like to see if theres a mechanical value we can do in addition
or instead still but i also like the control of the hue nudge via care. id like to think about this for a minute. if
we call it care, it means youre doing something nice to your plant. playing music/singing, fertilizer, removing
weeds/pests are all real world cares. in real world, they will be healthier and eventually have more better bigger
harvests. that was the original design somewhat. what if care makes them permanently stronger? like a care action
means this and all future gifts are better/different?"
**Designer:** see "Follow-up to #55: permanent care" above (R1–R3, offered as input while KC thinks).

## Decision
- **#55:** R1, care rings with C's hue nudge (KC, 2026-12-10, D97). Traits revised after the
  [care-rings sim](../sim/2026-12-10-care-rings.md) (see "R1 revised"); sizes and the Rooted line pending the
  confirming run. Care stays hidden in test 2.
- **#56:** Pending.
