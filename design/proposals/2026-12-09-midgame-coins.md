# Coins in the mid game: making them matter past two weeks (open question #38)

**Date:** 2026-12-09 · **By:** game designer · **For:** KC (decides), PM (scope), simulator (tests)
**Status:** proposal; nothing decided.

**Brief:** none written for this one. KC's direction in [D53](../open-questions.md) and question #38
stand in for it. If the PM wants a proper brief, the intent is one line: "coins stay something
worth deciding about well past week 2, without slowing the first week."

Related: [pot-ladder sim](../sim/2026-12-11-pot-ladder.md) (where the pile-up was found),
[pot-time proposal](2026-12-11-pot-time.md) (D52's pot ladder, #39's cap), D19 (builds bound by time,
not coins), D24 (the harvest choice), D26 (coins buy physical things; study costs 🍯 + 📖), D27 (no
nerfs), [target audit](../progression/target-audit.md) (KC: all three currencies matter all game).

## The question
KC (2026-12-09): "I want coins to be meaningful for longer than just 2 weeks, that's way too short."
Direction (D53): numbers first. Change the prices of the coin sinks that already exist, and have the
simulator test them, before any new mechanic.

## What's true today (built game, `src/game/content.ts`)
**Where coins come from.** Water binds everyone, and a 1 h+ crop sells for about 12 🪙 per 💧. The
well's flow is about 20 💧/h at the start and 40 💧/h at 💧 Water 5, so selling everything earns
about 6k → 11k 🪙 a day. Seeds take about a quarter of that back. Casual and regular players earn
**about the same coins per day**, because the well, not visits, sets income.

**Where coins go:**
| Sink | Now | Total | Finite? |
|---|---|---|---|
| 🪨 Plots 2–12 (11 unlocks) | 10 → 1,800 🪙, 5 s → 16 h | ~5,000 | yes: the grid is 12 tiles |
| Well levels 1–12 | 60 → 7,010 🪙, 2 min → 48 h | ~18,700 | yes: 12 levels |
| Pots (D52, being built) | free, 150 → 1,200 cap | ~2,950 for 6 | by demand: the bot wants ~4 |
| Hive | 100 (95, D54) | 100 | one-off |
| Seeds | ~¼ of the sell price; fruit ½ of a first fruit's row | ~25% of income | **no**: the only sink that never runs out |
| Fruit seeds (bush, vine, trees) | 190 / 300 / 800 / 1,275 / 1,275 | per plant | yes: one per plot that holds a fruit |
| Almanac | 🍯 + 📖, no coins (D26) | — | — |

All the builds add up to **~27k 🪙, about 4–5 days of income.** The builder's time (about 8–9 days
of Well and plot jobs) is what actually runs out at days 12–16, not the coins.

**Two things the numbers show that matter for every option:**
1. **The Well past ~1 day of flow buys a number you rarely feel.** At 40 💧/h, level 8 (950) holds a
   whole day; levels 9–12 (1,190–2,325) only matter after more than a day away. Coins spent there
   are spent on something players may never notice. A sink has to buy something *felt* to make coins
   feel meaningful, not just spent.
2. **Coin-paced ladders pace casual and regular players alike** (same income). That's kind to
   casual players (playing less isn't slower), but it means coins can't produce D19's spread; the
   builder's time and visits still do.

## Targets (for every option)
- **Days 0–4 unchanged for everyone:** plots 2–9, Well levels 1–7, the free pot and pots 2–4 keep
  today's prices. The first session and the first return are tested and liked.
- **Coins stay a choice into week 4:** on most check-ins from day 14 to day 28 (casual and regular),
  at least two coin buys are open and the player can't afford all of them at once.
- **Finish days** (the last thing coins can buy in the existing systems): regular ~day 26–28, casual
  ~day 28–35, active ~day 20–22.
- **Honest ceiling:** every existing sink except seeds is a finite ladder, so numbers can carry coins
  to about **day 30–35**, not further. See "Sinks that can't stretch" below.

## Options

### A. One long goal: the Well (numbers only)
- **Identity:** the Well becomes the big thing you save for in weeks 2–4.
- **How it plays:** only the Well's last levels get steeper; nothing else changes.

  | Well level | 7 | 8 | 9 | 10 | 11 | 12 |
  |---|---|---|---|---|---|---|
  | Now | 670 | 1,070 | 1,710 | 2,740 | 4,380 | 7,010 |
  | A `[PLACEHOLDER]` | 670 | 3,000 | 6,000 | 12,000 | 24,000 | 45,000 |

  Times unchanged (8 h → 48 h). Levels 8–12 total ~90k instead of ~17k.
- **Target:** casual and regular finish plots ~day 8–14 and pots as today; Well 12 at ~day 28–32;
  active ~day 20.
- **First week:** untouched for casual and regular (Well 8 lands when they already hold 12k+). For
  active players, Well 8 (~day 4–6) becomes a day or two of saving instead of a straight chain.
- **What the player feels:** anticipation of one big build ("two more days and the Well's
  deeper"), and pride when it lands.
- **Phase:** mid game. Replayability: low; it's one track everyone walks the same way.
- **Pros:** the smallest change (five numbers). Easy to read: one price, one goal.
- **Cons:** **saving, not choosing.** With plots and pots done, the Well is the only open sink, so
  there's nothing to decide between; it's a bar to fill. And it's the sink whose payoff is least felt
  (point 1 above): 45,000 🪙 for room you may never fill. Flips D19 for weeks 2–4 (coins bind, not
  time).
- **Size:** small.
- **Resembles:** any idle game's next big upgrade. Nothing ours about it; it's a baseline.

### B. Several things worth saving for, side by side (numbers only) *(recommended)*
- **Identity:** in weeks 2–4, each check-in offers two or three things you want, each buying
  something different, and coins decide which comes first.
- **How it plays:** the tails of four existing sinks rise so they land in the same weeks at
  similar prices:

  | Sink | Now | B `[PLACEHOLDER]` | Buys something felt |
  |---|---|---|---|
  | 🪨 plots 10 / 11 / 12 | 800 / 1,200 / 1,800 | 2,500 / 5,000 / 9,000 | room for a tree, or more long crops |
  | Well 8 / 9 / 10 / 11 / 12 | 1,070 / 1,710 / 2,740 / 4,380 / 7,010 | 2,000 / 4,000 / 8,000 / 14,000 / 22,000 | a longer night or weekend away |
  | Pots 5 / 6 / 7+ | 800 / 1,200 / 1,200 | 1,500 / 3,000 / 5,000 (cap) | herb reach (chives, mint) |
  | Fruit seeds: grapes / cherry / apple / lemon | 300 / 800 / 1,275 / 1,275 | 1,200 / 3,000 / 5,000 / 6,000 | a plant that stays forever |

  Build times unchanged. Blueberry (190) and everything before day 4 unchanged. Total raised ≈ 100k.
- **Why fruit seeds belong here:** a tree is a forever thing, like a plot or the Well, so pricing it
  like one is consistent with KC's "coins buy things that stay" line. It's also the most
  *plants-as-friends* sink: "I'm saving for the apple tree" is anticipation tied to a plant, not a
  bar. D16's dig-up still returns the seed if the tree hasn't fruited, so an expensive tree is never a
  trap.
- **Target:** plots 10/11/12 at regular ~day 10/14/18, casual ~12/17/22, active ~8/11/14. Well 12 at
  regular ~day 26–28, casual ~30–35, active ~20–22. Pots 5–6 and the first trees inside days 14–24.
  Seeds as now, always.
- **First week:** casual and regular untouched (they hold 12k–30k when these appear). **Active
  players feel it from about day 5:** plot 10 and Well 8 now compete for coins instead of chaining.
  That's the intended choice arriving early for them; the sim must check it doesn't idle their
  builder for long.
- **What the player feels:** "Plot or tree or Well?" A small, real decision most visits, answered by
  how you play: a long-gap player wants the Well, a tree grower wants plots and seeds, a honey player
  wants a mint pot. Pride in a garden shaped by what you chose first.
- **Phase:** mid game (days 8–30). Replayability: gardens diverge by order; two players at day 20
  have different gardens, not the same one at different points on a bar.
- **Pros:** numbers only, five tables. The only option that makes coins a *choice*, not just a
  wait. Leans on felt sinks (plots, trees, pots), not only the Well. No new rule, no new screen.
  Each button still shows one price (no player math).
- **Cons:** it's four tables to tune, and the choice only exists if the sinks are close in value per
  profile; if one is clearly best, it's a solved order (the sim must check). Tree prices change fruit's
  economics, which the strawberry sim (D54, S1) is looking at right now, so they must be tuned
  together. Pots 5+ are barely wanted today (#26: basil is worth ~0 while water binds), so the pot
  part may be dead weight until herb values change. Flips D19 for weeks 2–4.
- **Size:** small to medium (numbers only, but four ladders to tune together).
- **Resembles:** Hay Day-style rising expansion prices. Ours: the tails line up so they *compete*,
  and one of them is a plant you'll keep forever, not a building.

### C (bold). Coins pay for study too (numbers on an existing cost)
- **Identity:** coins, honey and notes all go into the Almanac, so the harvest choice stays three-way
  all game.
- **Breaks the shared assumption** of A and B: that coins only buy physical things (D26). The
  Almanac is the one existing system that already runs past the builds. Put a coin price on its
  later levels and coins matter as long as study does.
- **How it plays:** Almanac levels gain a 🪙 cost from level 3, except 🐝 Bees (honey only, the
  stay-and-watch track) and 🌿 Herbs 1 (the payoff that's already late for casuals):

  | Level | Soil 3 / Water 3 | Soil 4 / Water 4 / Herbs 2 | Soil 5 / Water 5 / Herbs 3 |
  |---|---|---|---|
  | 🪙 `[PLACEHOLDER]` | 2,000 | 7,000 | 18,000 |

  ~80k across seven levels. Builds keep today's prices (plus D52's pots).
- **Target:** the last Almanac level at regular ~day 25–30, casual ~day 30–35; builds still done by
  days 12–16.
- **First week:** casual and regular untouched. Active players reach Soil 3 / Water 3 early (days
  2–4) with a few hundred 🪙, so their research slot may wait a day for coins.
- **What the player feels:** each harvest feeds the same goal three ways ("I need 7,000 🪙 for Soil 4
  and 150 📖; these potatoes go to coins, those to notes"). "Builder or study first?" becomes a real
  coin choice between the two slots.
- **Phase:** mid game into the end game, as far as the Almanac goes. Replayability: medium; the
  order of chapters varies more because coins now tilt it.
- **Pros:** keeps D24's harvest choice alive, which is the target audit's real reason coins matter
  ("a dead choice on every plot" is the harm, not the pile-up). Lasts longer than any build ladder.
  One purse for two slots is a choice, not a passive effect.
- **Cons:** **reopens D26** (only KC can). Gating study on coins delays the milestone moments (trees,
  herbs, bigger batches) that carry "a new kind of play every few days"; that's the opposite of the
  week 1–3 feel we want, and the sim must show it doesn't. A third cost on every study card (more to
  read). Study ends too, so it moves the cliff, it doesn't remove it. Honey and notes still pile up.
- **Size:** small (a coin field on seven levels; the study card shows a third cost).
- **Resembles:** **OGame, closely** (#24): research and buildings drawing on the same resources is
  exactly its model. Our difference is that the purse is filled by a per-harvest choice, not by mines,
  but I'll be honest that this is the most OGame-shaped of the three.

## Number levers tried on paper and not chosen
- **Seeds as the sink (raise the seed share from ~¼).** It's the only sink that never ends, but it
  only holds "longer crops earn more per 💧" if it's uniform across all crops, which changes the first
  session (lettuce 2 → 3, carrot 5 → 7) and shrinks every harvest by the same share: a passive tax.
  At 35% it slows coin income about 13%. Not enough alone; listed for the sim as a control so it's
  tested, not just reasoned away.
- **Lower sell prices or the gift's 12 🪙 per 💧.** A nerf to what players already have (D27), and it
  dims the harvest moment. Not proposed.
- **More Well levels past 12.** Numbers only, but they'd buy capacity no one fills (point 1).

## Sinks that can't stretch without a mechanic (named, not designed)
- **Plots:** the garden is a fixed 12-tile grid. More plots past 12 is garden growth, which is
  undecided and a mechanic.
- **The Hive:** a one-off 100 🪙 build; its upgrades are 🐝 study. A coin ladder for the hive would move
  upgrades from study to builds, a rule change.
- **Pots past ~6:** their price stretches, but demand doesn't until herbs are worth more (#26:
  basil's numbers, not pot prices).
- **Anything past ~day 35.** Every coin sink except seeds is a finite ladder. KC's answer in the
  target audit ("all three currencies must matter in the end game") needs a lasting want: the B+ 🪙
  dye is the one already designed, and decorations, neighbour trade and wonders are in the brainstorm.
  That's a separate question; I'm stopping here.

## Recommendation
**B.** It's the only numbers-only option where coins become a *choice* and not a bar to fill, and it
leans on things players feel (a plot for a tree, the tree itself, herb reach) rather than only Well
capacity. It leaves days 0–4 alone, which protects the first session and the first return.

**Why not A:** it's the smallest change, but in weeks 2–4 it's one open sink, so coins are "saving",
not "deciding", and the payoff is the least felt. Keep it as the sim's baseline.

**Why not C, yet:** it's the one that lasts longest and keeps the harvest choice three-way, which I
like a lot. But it reopens D26, risks slowing the milestones that make weeks 1–3 feel new, and it's
the most OGame-shaped. If B's sim shows coins still pile up by day 21, C's coin costs on Soil 5 /
Water 5 / Herbs 3 alone (the latest levels, past the milestone weeks) are the next numbers to try
before any new mechanic.

## Pushback on the question
- **What KC wants (my read) is a live choice, not a smaller pile.** The pile itself is harmless; the
  harm is that from week 2 every harvest goes to 🍯 or 📖 without a thought. So the sim's success
  measure should be "two buys open and not both affordable" and "harvests still go to coins", not
  "coins held".
- **D19 changes either way.** D19 says time, not coins, binds builds. Any option here makes coins bind
  in weeks 2–4. I think that's right (time binding was a week-1 rule for the active player's chain),
  but KC should say so, and the PM should record it.
- **A target day is needed.** Numbers can reach about day 30–35. If KC wants coins to matter in month
  2 and beyond, that's a mechanic (the 🪙 dye is the nearest already designed), and it should be its
  own question once B's sim is in.
- 💰 A steeper coin economy makes **coin bundles** tempting later. Added to the monetization parking
  lot; the risk is that it becomes paying to skip a wait we built on purpose.

## For the simulator
Built game, days 0–42, casual / regular / active, 12 seeds each, D52 pots included (and D54 if built).
1. **Baseline vs A vs B vs C**, each with a scale knob k ∈ {0.5, 1, 1.5, 2} on its raised prices.
   Report the day each sink is finished, per profile, and the k that hits the targets above.
2. **"Coins are a choice"**: the share of check-ins on days 14–28 where ≥2 coin buys are open and the
   player can't afford all of them (target: most check-ins). Also 🪙 held at days 7 / 14 / 21 / 28 / 35.
3. **Solved order (B, C):** run two buy policies (cheapest first; Well first) and compare income at
   day 28. If one policy wins by more than a few %, report which sink is the solved pick.
4. **First week:** builder idle hours and research idle hours on days 0–7, per profile, against the
   baseline (target: no more than ~10% worse); day of Herbs 1, the first tree and Soil 5.
5. **Well felt value:** for each Well level, the share of check-ins where the well was full before the
   visit, per profile. A level that's never full for a profile is a sink that profile doesn't feel.
6. **Trees (B):** days for each tree to repay its seed against the crop it displaces (with D54's S1
   rule if adopted), and trees planted by day 28.
7. **Harvest routing:** share of harvests sent to 🪙 / 🍯 / 📖 on days 14–28 under each option.
8. **Control:** seed share 25% → 35% for every crop except the radish, alone and on top of B.

## Recommendation after the sim (2026-12-09)
Source: [midgame-coins sim](../sim/2026-12-09-midgame-coins.md). Target: amended D19 / D53. After
week 1, coins and the builder both bind and take turns, play style decides which binds more, and the
horizon is about day 30–35.

**The idea in one line: builder jobs are paced by time, builder-free buys are paced by coins.** The
probe shows the limit only alternates when both kinds of want are open at once. So the two levers go
on different sinks, not one scale on everything. The Well and plots get long build times and modest
prices. Trees and late study get the higher prices. Active players chain the builder and run out of
coins. Casual players miss build finishes and wait on the builder. That's "play style decides",
from numbers alone.

### 1. Price and build time together: candidate R (numbers only)
| Sink | Coins | Build time |
|---|---|---|
| 🪨 plots 10 / 11 / 12 | B k1: 2,500 / 5,000 / 9,000 | ×3: 24 / 36 / 48 h (now 8 / 12 / 16) |
| Well 8 / 9 / 10 / 11 / 12 | B k1: 2,000 / 4,000 / 8,000 / 14,000 / 22,000 | 36 / 48 / 72 / 96 / 120 h (now 12 / 16 / 24 / 36 / 48) |
| Fruit seeds grapes / cherry / apple / lemon | **B k1.5:** 1,800 / 4,500 / 7,500 / 9,000 | none (no builder) |
| Pots 5 / 6 / 7+ | B k1: 1,500 / 3,000 / 5,000 | none |
| Study: Soil 5 / Water 5 / Herbs 3 | 18,000 🪙 each (needs D26 reopened, see 2) | as now |

`[PLACEHOLDER: all R numbers, for the sim to tune]`. The Well 12 build is 5 days, not the probe's 6:
the probe's casual player waited on the builder too long. Plots 2–9, Well 1–7 and the free pot
through pot 4 stay as they are, so days 0–4 don't change. **Risk:** the active player reaches Well 8
around days 4–6, so a 36 h job lands at the end of their first week. The sim has to check their
builder idle time stays within +10%.

### 2. D26: try without it first, but I expect we'll need it
The sim showed B alone can't hold a regular player past about day 22. The only sinks without a
builder are trees and pots, and they run out. Candidate R **without** the study costs (R−) is the
D26-safe run. If it holds regular and casual to day 28 or later with a coin share of 15% or more, D26
stays closed. If not, here's the question for KC:
> **D26 (reopen?):** after week 3, nothing but study is left to spend on, so coins stop mattering
> unless study costs some. Should the last three study levels (Soil 5, Water 5, Herbs 3) cost 🪙 as
> well as 🍯 + 📖, about two days of income each?

### 3. Casual never short of coins, and visits with nothing to buy
- **Pushback: a casual player who is mostly limited by the builder is on target.** KC asked for play
  style to decide which limit is scarcer. The goal for casual players should be that coins bind
  *sometimes* (15% or more of visits on days 7–35), not half the time. The numbers fix is already in
  R: the builder-free sinks (trees, late study) get the higher scale. Those are the only things a
  casual player can't buy just by waiting for the builder. If 15% isn't reached, raise trees and the
  study costs to k2 (lemon 12,000, study 24,000). Don't touch the builder sinks.
- **Nothing to buy from day 25–29:** B k1.5 on the coin-paced sinks moves this to about day 29–31,
  per the sim. Whatever is left past day 30 is the horizon D53 accepted. A visit with nothing to buy
  still has planting, the harvest choice and friends. **The smallest mechanic, when content comes, is
  the 🪙 dye that's already designed (B+).** I'm stopping there.

### 4. Well levels 6–12 (numbers only)
They never matter because nobody in the sim is away long enough to fill them. They should become
**the builder's long jobs, priced modestly** (R above). Their capacity should be sized to time away
at full flow (40 💧/h), so each level buys something you can name:

| Well level | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|
| Capacity now | 950 | 1,190 | 1,490 | 1,860 | 2,325 |
| R `[PLACEHOLDER]` | 960 (1 day) | 1,440 (1½ days) | 1,920 (2 days) | 2,400 (2½ days) | 2,880 (3-day weekend) |

Levels 6–7 stay as they are (day 0–4 rule). This only pays off for players who sometimes take a day
or a weekend off, and the sim doesn't model them yet (run R4). A bigger well means "come back to
more", never "lose less": a full well just stops filling, and nothing decays. **Fallback if R4 still
shows no one feels it (numbers only):** end the Well at level 10 (2 days). Move its build time onto
plots 11–12 (48 / 72 h) so the builder still has long jobs.

### 5. Sim runs to confirm
All runs use the built game, days 0–45, casual / regular / active, 12 seeds, cheapest-first plus
Well-first.
- **R1, candidate R** (with study costs).
- **R2, R−** (no study costs, D26 kept).
- **R3, R at time ×2** (plots 16 / 24 / 32 h, Well 8–12 at 24 / 32 / 48 / 64 / 80 h). This checks
  whether a shorter stretch still alternates.
- **R4, R with an "away" variant of each profile:** one 24 h gap and one 48 h weekend per week, plus
  the new Well capacities. It reports the Well-felt row per level.

**Report for each run:** the limit split (a / b / c / d) on days 7–35 and the switches between
limits. Also: the last day with a coin choice of 50% or more, the share of visits with nothing to
buy on days 25–35, the first-week builder and research idle time, and the day of the active player's
Soil 5.

**Pass:** for regular and active players, coins and builder each bind on 15% or more of days, with 2
or more switches. Casual players: coins bind on 15% or more of days. The last day with a choice is
28 or later for casual and regular. Nothing to buy on fewer than 25% of visits before day 30. The
first week stays within +10%.

## Discussion
_(KC's pushback and replies go here.)_

## Decision
Pending.
