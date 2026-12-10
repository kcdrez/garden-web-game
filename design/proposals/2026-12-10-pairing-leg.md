# The pairing leg: its times, and what a same-kind seedling is (#64)

**Date:** 2026-12-10 · **By:** game designer · **For:** KC (via the PM) · **Status:** proposal, KC decides
**Brief:** no brief of its own. The framing in the [feedback log, batch 19, "#183 and #184 for the game designer"](../ui/2026-12-09-kc-feedback-l3.md)
stands in for one (question [#64](../open-questions.md), D124). Related: [first hybrids](2026-12-09-first-hybrids.md) (D34),
[test 2 pairing and hatch](2026-12-10-test2-pairing-hatch.md) (D104, D105), [B+ write-up](2026-12-09-plant-friends-bplus.md),
[tech tree](../progression/tech-tree.md) (D29), [test plan Step 8](../plans/2026-12-09-bplus-playable-test.md).
All numbers are `[PLACEHOLDER]` until the simulator runs below.

## The question
KC, after test 2:
- "I feel like hybrids should take longer to grow? It's a later game feature so the same pumpkin + pumpkin hybrid
  should be more than just a pumpkin? Same with growing/maturing. I feel like time table should be longer on
  everything for this leg of the system"
- "The 1 minute pollinate feels negligible. I feel like it should be a wait and come back action"

**Update from KC (2026-12-10, after the PM's 60× check):** "i think its a test speed then". At 60× (12 real minutes)
pollinating felt like "come back later". So the 12 h design time is about right, and the problem was the ÷720 test
pace. "Longer on everything" is mainly about the two timers that weren't slow enough to begin with: the hybrid
**crop** (1 real minute, faster than a pumpkin's 5) and a hatched plant's **stages** (a radish's). Small correction
to the framing: the stages *are* paced (`BPLUS_PACE.friendStages`, ÷720); what's wrong there is the design number (a
radish's), not the pace. Only the crop runs on real time.

Asked for: (1) a time table for the whole leg and where it opens in D29; (2) what a same-kind seedling gives that a
shop pumpkin doesn't (2–4 options, one bold, sideways); (3) the test pace for future plays with pairing.

Out of scope: level-2 hybrids, new kinds, the Well's numbers.

---

## 1. The time table

### What each step is for
The leg is a chain of come-back beats, and each one should be longer than the one before it. That way the leg feels
like it's growing up, not like one long timer:

| step | today (design) | **proposed** | the beat |
|---|---|---|---|
| pollinating | 12 h | **12 h (unchanged)** | "start it tonight, see who hatched in the morning" |
| cost while pollinating | each parent skips one gift | **unchanged** | the only cost (no punishment) |
| hybrid crop (radish × pumpkin) | 1 min real · sells 95 · 💧 16 | **1 h · sells 380 · 💧 64** | "come back in an hour and decide: sell or keep" |
| hatched hybrid kept: to Grown | 56 h (a radish's) | **14 d** | half a month of gifts with a plant no shop sells |
| hatched hybrid kept: to Rooted | 7 d (a radish's) | **28 d** | slower than either parent (pumpkin is 21 d) |
| same-kind seedling kept | its kind's stages (D105) | **its kind's stages**, unless §2's S3 is picked | a pumpkin is a pumpkin's pace |

**Why pollinating stays at 12 h.** KC's own 60× check says the length works, and 12 h is the game's natural
"twice a day" rhythm (gifts are 12 h too). Making it 24 h would double the gift pause (each parent skips two gifts)
for no feeling KC asked for. I'd keep one lever in reserve: the B+ design gives night jasmine "her pairings finish by
the next morning" as a slow plant's power. At 12 h that's already true for everyone, so when night jasmine's power is
designed it needs a different job (for example, a night jasmine pairing doesn't pause her gift). Flagged, not
decided here.

**Why the hybrid crop goes to 1 h and 4× a pumpkin.** D34 gave radish × pumpkin the identity *"a pumpkin in a
hurry"*: the best Coins per minute and the worst Coins per Water. That identity was set on the early ladder (minutes),
but the pairing leg happens around week 3, when the garden's ladder is hours (onion and melon 1 h, corn 2 h, potato
8 h). I keep the identity and move it up the ladder: **"a corn-sized harvest in an hour, and it drinks like a
patch."**

| crop | grow | 💧 | sells | Coins per Water | Coins per hour |
|---|---|---|---|---|---|
| melon | 1 h | 20 | 240 | 12 | 240 |
| onion | 1 h | 10 | 168 | 16.8 | 168 |
| corn | 2 h | 30 | 380 | 12.7 | 190 |
| cucumber | 15 m | 18 | 176 | 9.8 | 704 (if replanted on time) |
| **hybrid crop** | **1 h** | **64** | **380** | **5.9 (worst)** | **380 (best of the hourly row)** |

It's still sideways: the best of the hourly crops per hour and the worst per Water. It isn't a solved pick for a
second reason too: **you get one seed per 12 h pairing** (and later 3 per tap from a rooted hybrid's pouch, instead of
a gift). At that supply the crop's economy barely matters. What matters is the feel: the seedling grows up on the bed
for an hour, so there's a second come-back before the sell-or-keep moment. Today that moment comes 60 seconds after
planting.
*Honest overlap:* the cucumber, replanted every 15 minutes, beats it per hour for a player who stays. That's fine;
hurry at the hour scale is for a player who comes back hourly.

**Why a kept hybrid takes 14 d → 28 d.** Today it grows up on a radish's clock (7 d), so the rarest plant you can make
is the quickest to root. Slower than its slowest parent makes it the leg's "big" plant, and it sits inside the B+
design's "level-1 hybrids: medium, 2–4 weeks" (first-hybrids recommendation). One number per hybrid, not a formula
the player has to work out. Longer stages also mean more gifts while it's kept in its plot (a gift every 12 h), so the
longer wait never takes anything away. It does cost plot-time, the same trade every Keep already makes.

### Where it opens in D29
**No gate of its own. Pollinating opens when the Meadow has two awake rooted plants**, which is visible state. The
stage times already put it where KC wants it, later in the game:

| moment | regular player (Keep opens on the first return, D32) |
|---|---|
| first rooted radish | ~day 7 |
| **first pairing possible (same-kind, radish × radish)** | ~day 7–9 (two rooted radishes) |
| **first hybrid possible (radish × pumpkin)** | ~day 21–22 (the first pumpkin roots at 21 d) |
| hybrid crop ready, sell or keep | +12 h pollinating, +1 h crop |
| first rooted hybrid | ~day 50 |

That lines up with the tech tree's targets: week 1 is "long timers" (builds and studies 4–12 h), week 3 sits around the
Trees milestone, and a rooted hybrid around day 50 arrives just as D34's level 2 (a neighbour's rooted plant) would
open. So the leg spans mid game into the start of the end game without being placed by hand.

**In D29's slices:** the leg belongs in the slice that moves the Meadow and Keep onto D29 (slice 2 or later, the PM's
call; D124: not slice 1). Nothing in slice 1 depends on it.
*Rejected:* gating pollinating on a 🐝 Bees study (on theme, since a bee does it, D111). But it makes the plant track
wait on research, D29's mix-up in reverse (the same reason D76 rejected gating seeding on Bees), and the stage times
already gate it.

### Against the rest of the ladder

| timer | length |
|---|---|
| a gift | 12 h |
| **pollinating** | **12 h** |
| the last plots (D99) | 8 h / 12 h / 16 h |
| builds and studies, week 1 (tech tree) | 4–12 h; cap 36 h |
| seed heads | Relatives up to 48 h; Heirlooms up to 96 h |
| **hybrid crop** | **1 h** (the hourly row) |
| keep a pumpkin | 7 d → 21 d |
| **keep a hybrid** | **14 d → 28 d** (the longest keep, below the B+ design's slow kinds at 1–3 months) |

Nothing in the leg sits outside the game's range. Pollinating matches the gift and the late plots, the crop matches the
mid-game hourly crops, and the hybrid's keep sits between a pumpkin's and the trees'.

---

## 2. What a same-kind seedling gives that a shop pumpkin doesn't

Today pumpkin × pumpkin gives a pumpkin crop with a new colour and a rolled personality. That's twelve hours of two
paused gifts for something the shop sells for 24 Coins, apart from the looks. KC wants it to be more than a pumpkin and
on the longer side, with no solved pick.

### S1 · A bred variety: slow, big and light on Water (numbers only)
- **Identity:** the family's own pumpkin, a heavier, slower one that no shop sells.
- **How it plays:** a same-kind seedling grows as its kind's bred variety, with one rule for every kind: **3× the
  grow time, 2.5× the harvest, 1.5× the Water.** The packet shows the plain values (`ready in 15m · 💧 12 · 🪙 238`),
  so you compare by eye with the shop packet next to it. If you keep it and it roots, its line seeds grow the variety
  too.
- **What the player feels:** "our pumpkins are better for my kind of day," which is pride in a line.
- **Phase:** mid game. Replay: each kind's variety suits a different rhythm (a bred radish is a 30-second crop, a bred
  potato is a whole day).
- **Pros:** no new rule (crop numbers only); sideways (per minute 0.83× the shop kind, per Water 1.67×, so it's better
  for away or Water-short players and worse for players who stay and replant); longer, as KC asked.
- **Cons:** it's a stat variant, so the identity is thin. It overlaps D29's Tricks `big` and `dry` (also "slower,
  bigger, lighter"). *Resembles:* Stardew's quality tiers. The difference is that it comes from two parents you chose,
  and it's never strictly better. Honestly, the difference from our own Tricks is small: a Trick is a planting option,
  and a variety is a plant with a family.
- **Size:** small.

### S2 · True breeding: the only way to colours the shop never rolls
- **Identity:** pairing within a kind walks the colour past where that kind normally goes (a pale pumpkin, a deep
  violet radish).
- **How it plays:** shop plants roll inside their kind's band (± 20° today). A same-kind blend may land **outside the
  band, one step past the parents' midpoint, away from the kind's natural hue** `[PLACEHOLDER: up to 8° per
  generation]`. Their line seeds keep it, so a family drifts further with each generation. The seedling's card says
  `A colour no shop sells` when it lands outside the band.
- **What the player feels:** craft and pride over generations (KC, round 6: "standard → off colours → next level").
  Surprise at the hatch.
- **Phase:** mid to end game; endless replay for colour players and the Meadow picture.
- **Pros:** looks only, so it can never be a solved pick; it uses the existing blend code; it gives same-kind pairs a
  reason that cross-kind pairs don't have.
- **Cons:** it's still "only colour", which is close to what KC called not enough; players who don't care about looks
  get nothing. The B+ late-game dye reaches the full range, which would undercut it (the dye would have to come later or
  stay in band). *Resembles:* Animal Crossing's colour breeding. The difference is that nothing is hidden: the drift
  direction is visible, and parents steer it.
- **Size:** small–medium.
- 💰 Logged (see below).

### S3 · Bold: the seedling can grow up in the Meadow, beside its parents
- **Breaks:** "a seedling is a seed you plant." (This is the test 2 proposal's H3, offered here as a choice, not a
  replacement.)
- **Identity:** a same-kind pairing makes a new member of the family. A cross-kind pairing makes a new plant for your
  garden.
- **How it plays:** at the hatch, the seedling's card has two buttons: `Take the seedling` (to your seeds, as today) or
  **`Grow up here`**. Grow up here: the player names them, they take a Meadow spot next to their parents, and the
  clearing frees for the next pairing. They grow up on the Meadow's own clock, **1.5× their kind's stages** (a pumpkin:
  10½ d to Grown, about 31 d to Rooted). **No plot is used, they give no gifts until Rooted, and they don't drink until
  Rooted.** Once Rooted, they're like any rooted plant. One rule for every seedling, hybrids included (a hybrid also has
  its crop option, so its choice is a three-way one).
- **What the player feels:** a Meadow that raises its own. Each visit they're a little taller between the two plants
  that made them ("they've got Pip's colour and Moss's stubbornness"). Anticipation without a chore: nothing to tend,
  nothing to lose.
- **Phase:** mid game into end game. Replay: every same-kind pair becomes a choice ("my plots are full, let them grow
  up here" against "I want their gifts while they grow, take them to a plot"), and the Meadow fills with families
  rather than single plants.
- **Pros:** it's literally more than a shop pumpkin: the only plot-free path to a rooted plant. It's longer, as KC
  asked. It's sideways: the plot route gives about 40 gifts and the Grown stage's plot verbs (Grown influence, when it
  comes) and roots sooner; the Meadow route frees a plot for weeks but gives nothing until it roots, and roots 50% later.
  Plot-short players lean Meadow and gift-hungry players lean plot, so neither is solved (the sim checks it). It also
  fixes test 2's "the clearing is busy" bottleneck for same-kind pairs.
- **Cons:** a new rule (a Meadow growing state, its art at small sizes, the Meadow spot appearing early). Risk of a
  solved pick if plot-time is worth much more than gifts for most profiles (the round-12 sim says plots bind for
  casuals and regulars), so the numbers (1.5×, no gifts) need the sim. *Resembles:* raising young in creature games
  (a daycare, a pet). The difference is that there are no needs, no meters and no neglect. They grow on their own
  clock, and the choice is only where they grow up.
- **Size:** medium.

### S4 · Combine S1 and S2? Not offered
Stacking a variety and an off-colour on every same-kind seedling would be "more" by piling up. I'd rather pick one
identity.

---

## 3. The test pace

- **Pollinating: ÷60** (12 h → 12 min). KC's check showed that's "come back later" inside one play session. It's
  already a choice on the dev `Pairing` row (1× / 60× / 720×), so **no new control**. Recommend making ÷60 the default
  for pairing in the next play that includes it.
- **Kept plant's stages: stay ÷720** (the hybrid's 14 d / 28 d → 28 / 56 min; a pumpkin's 21 d → 42 min). At ÷60 a
  hybrid would take 11 real hours to root, too long for a play.
- **Hybrid crop: real time, like every crop** (1 h). In a play, KC plants it, does something else, and uses `Skip +1h`
  if they want the sell-or-keep moment sooner. I don't recommend pacing one crop differently from the others; the
  crop-versus-kept comparison only feels true if crops run on real time (plan §4).
- **S3's Meadow growing**, if picked: paced with the stages (÷720).
- **The lesson for the PM:** a pace isn't one number for "B+". It's one per beat: what should feel like *stay*, *leave
  the screen* and *come back another day*. At ÷720 every 12 h beat collapses into "stay".

---

## Recommendation
1. **Times:** pollinating stays **12 h** (the cost is unchanged, one gift each); hybrid crop **1 h · 💧 64 · sells 380**
   ("a corn-sized harvest in an hour, thirsty"); a kept hybrid **14 d → 28 d**; same-kind seedlings keep their kind's
   stages. **No gate:** pollinating opens with two awake rooted plants (~day 7 same-kind, ~day 21 cross-kind), placed in
   the D29 slice that brings the Meadow over.
2. **Same-kind seedling: S3, "Grow up here".** It's the only option that is truly more than a pumpkin without being
   better at a number, it's the most garden-native (family, not stats), and it puts the leg's long wait where KC wants
   it, in the growing up. S1 is the KISS fallback if KC wants no new rule; S2 is a later colour layer that works with
   either.
3. **Test pace:** Pairing ÷60 by default for the next pairing play; stages stay ÷720; the crop runs on real time.

**Pushback on the question.** "More than just a pumpkin" can be read as "a better pumpkin". Every way of making a
same-kind seedling *better at the crop's numbers* either repeats D29's Tricks or becomes the obvious pick, because
pairing is free apart from the gift pause. I think what's missing isn't a stronger crop but a reason to *want this
particular plant to stay*. That's why I lean S3 over S1.

## Simulator runs that would confirm it
1. **Hybrid crop check** (`tools/progression/`, days 14–60, casual / regular / active): with the crop at 1 h · 💧 64 ·
   380, and line seeds at 3 per tap from a rooted hybrid, is it ever the best plant per check-in for any profile, and
   does it beat the cucumber, melon or corn rows? Fallback numbers if it does: 💧 80, or sells 320.
2. **Leg timeline:** when the first same-kind pairing, the first hybrid and the first rooted hybrid land per profile
   (targets about day 8, day 22 and day 50), with keeping opening at D32's Soil 1 / Water 1.
3. **S3's route split** (if KC leans S3): a pumpkin seedling via a plot (21 d, gifts) against the Meadow (1.5× stages,
   no gifts, no plot). Report the value by day 60 for each profile, and how often each route is the better one. Target:
   neither route wins for every profile. Numbers to try if one wins: Meadow 1.25× / 1.5× / 2×; Meadow-raised giving
   half gifts from Grown.

## 💰 Logged in `monetization-ideas.md`
- Off-colour seed packs (S2): a fixed, shown off-colour seed of a kind you already grow, never random.

## Discussion
*(KC's and the PM's pushback, and replies.)*

## Decision
Pending.
