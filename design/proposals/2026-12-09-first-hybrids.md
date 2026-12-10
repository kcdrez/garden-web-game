# The first hand-made hybrids (draft for B+ test 2)

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**Brief:** [B+ playable test](../briefs/2026-12-09-bplus-playable-test.md) (test 2: radish × pumpkin, the hatch). No hybrid brief of its own; KC's request below stands in.
**From:** [B+ write-up](2026-12-09-plant-friends-bplus.md) ("Breeding and personalities", "Colour", tiers as finishes) · [test plan](../plans/2026-12-09-bplus-playable-test.md) §2 test 2, §4 hybrid placeholder · [tech tree](../progression/tech-tree.md) (the 10 start kinds, Tricks) · [plants.md](../plants.md) · `src/game/content.ts`
All numbers and names are `[PLACEHOLDER]`.

## The question
KC (2026-12-09): draft the first hand-made hybrids so test 2 isn't waiting on design. About 6, including radish × pumpkin. Identity first, numbers second, names last. Each one takes one feature from each parent, is never strictly better than either parent, and comes only from pairing. Check that none is a solved pick against the start kinds or each other. Say how a player learns that a pair exists. Flag anything that depends on KC's open "depth beyond level 2" call.

**Given (decided):** two of the 10 start kinds make one of 45 hand-made hybrids. Hybrids of hybrids: yes (KC, round 6). Level-1 hybrids have the two-tone finish. The colour is a blend of the parents' colours. The personality is rolled (a parent's is likely, about 1 in 5 "could be anything").

**The 10 start kinds** (D29, same numbers as `content.ts`): 8 veggies (radish, lettuce, carrot, peas, pumpkin, onion, melon, potato), **1 flower** (sunflower), **1 fruit** (strawberry), **no herb**. So "flower × herb" can't happen at level 1. Every cross-kind pair has to go through sunflower or strawberry.

## How hybrids stay sideways: three ways to frame the set
The six hybrids below use a mix of A and B. C is the bold option, where hybrids stop being crops at all.

**A. Extremes on the existing curve (numbers only).** A hybrid is the garden's best at one number and the worst at another (for example best coins per minute and worst coins per water). It uses only the stats a plant already has.
- *Feels:* a clear "this one's for *that* moment".
- **+** No new rules at all; easy to check that it isn't solved. **−** Veg × veg pairs only have two directions (fast and thirsty, or slow and light), so of the 28 veg × veg pairs, most would look alike.
- *Resembles:* the light and thirsty variants. *Different:* it goes past the variant grid, to points no base kind reaches.

**B. Crossing kinds (existing behaviours, combined).** A hybrid joins two kinds' existing behaviours: a flower that regrows like a fruit, a melon that climbs like a pea (a D29 Trick), a veggie with lettuce's cut-and-come-again.
- *Feels:* "a plant I've never seen", which is the point of the hatch.
- **+** Strongest identities, and they use rules that already exist (fruit regrowth, the hive, D29 Tricks). **−** Some of those rules aren't built yet (Tricks). A crossed behaviour can make a plant better than a seed-track plant (checked below).
- *Resembles:* Stardew Valley's regrowing and trellis crops. *Different:* the behaviour belongs to a plant you bred from two named mothers. Each hybrid's kind is fixed per pair and shown, never hidden genetics.

**C. Bold: hybrids aren't crops.** A hybrid seed sprouts as a friend straight away. It can't be harvested or sold. Its worth is gifts, line seeds, pairing and looks.
- *Feels:* pure "a friend you made".
- **+** It can never be a solved crop pick, and the gift formula can't inflate (see Risk 1). **−** It breaks "plant it like any crop" and test 2's plan. Hybrids stop opening choices across the garden and become a collection.
- **Size:** small (it removes work).
- **Not recommended.** I'd keep it in reserve if A and B can't be balanced.

**Recommend A + B as drafted below.** I'd hold C in reserve.

## The six
All six follow one rule: **each hybrid is best at one thing and clearly worse at another, and players can see both on the packet** (for example `🎃 size · ready in 2m · 💧 32, very thirsty`). No hybrid is sold in the shop or found on the seed track. You get one from pairing, then more from her line seeds once she's a mother.

### 1. Radish × Pumpkin (veggie × veggie): *a pumpkin in a hurry*
- **Identity:** a full-size pumpkin that's ready in minutes, and drinks like a whole patch.
- **Features:** pumpkin's **size** (sells like a pumpkin) · radish's **hurry** (minutes, not 5).
- **Trade-off:** the thirstiest crop in the garden for what it earns: the worst coins per water of any plant. In a water-short garden it's a bad pick. With a brimming well and you at the screen, nothing turns water into coins (or 📖) faster.
- **Who:** an active player at a full well. "The well's about to spill, I'm here, let's go."
- **Feels:** a mischievous rush; she gulps the well and hands you a pumpkin.
- **Numbers:** veggie · grow `[2 min]` · water `[32]` (×4 pumpkin) · sells `[95]` (pumpkin's) · 📖 `[32]` (= water, D29 rule) · no shop seed.
  - **This changes plan §4** (1 min, ×2 water = 16). At 16 water it earns about 5.9 coins per water and 95 per minute. That beats radish and matches lettuce and carrot per water while earning 4× as much per minute, so it's strictly better for anyone who's present. At 32 water it drops to 3.0 per water, below every start kind.
- **Best personality:** Generous (it's already fast) vs Eager (even faster bursts); no solved pick.
- **Build needs:** a crop entry only. **Test 2 ready.** Size: small.
- **Working name:** `[PLACEHOLDER: Zoomkin]`

### 2. Pumpkin × Sunflower (veggie × flower): *a pumpkin blossom the bees can't finish*
- **Identity:** a big gold blossom that fills a hive slot with honey, but the bees take their time.
- **Features:** pumpkin's **size and timing** (5 min, one bloom = lots of honey) · sunflower's **way to the hive** (it's a flower).
- **Trade-off:** the most honey per hive slot of any early flower, but the bees are slowest on it (honey per hive-minute is the worst), and it sells poorly.
- **Who:** a player who fills the hive and leaves. Five blossoms are about 50 🍯 queued, where five sunflowers are 5.
- **Feels:** coming back to a hive that kept working: "the bees were busy all evening."
- **Numbers:** flower · grow `[5 min]` · water `[8]` · sells `[24]` · honey `[10]` · hive `[15 min]` · 📖 `[8]`.
- **Build needs:** a flower entry. To pair it, sunflower must be befriendable. **Test 2 candidate.** Size: small (plus sunflower as a friend kind: colour range, SVG, timeline).
- **Working name:** `[PLACEHOLDER: Honey Gourd]`

### 3. Sunflower × Strawberry (flower × fruit): *a sunflower that turns to face you again*
- **Identity:** plant it once and it blooms again and again for the bees, with no water after planting.
- **Features:** sunflower's **honey** · strawberry's **regrowth** (plant once, pick again).
- **Trade-off:** each bloom is small (less honey than one lavender), and it holds its plot for good.
- **Who:** a water-short honey player who drops by every half hour or so.
- **Feels:** loyalty: a small, steady sweetness that's always there.
- **Numbers:** fruit-flower · first bloom `[15 min]` · then every `[30 min]` · water `[12]` once · each bloom: honey `[2]` (hive `[2 min]`, sunflower's rate) or sells `[8]` · 📖 `[4]`. Blooms don't pile up, the same as fruit today.
- **Build needs:** a fruit whose picks can go to the hive. It combines two code paths that both exist. Size: small–medium.
- **Working name:** `[PLACEHOLDER: Encore]`

### 4. Potato × Strawberry (veggie × fruit): *a patch you dig every morning*
- **Identity:** a potato that grows back overnight. Dig it in the morning (or evening) and it's there again next time.
- **Features:** potato's **overnight scale** · strawberry's **regrowth**.
- **Trade-off:** each dig is under a third of a potato's worth, and it holds its plot for good. Water and seed are paid once.
- **Who:** a twice-a-day visitor who's short on water or coins for seeds.
- **Feels:** a quiet morning ritual with anticipation and no penalty: digs don't pile up and nothing is lost if you skip.
- **Numbers:** fruit · first dig `[8 h]` · then every `[12 h]` · water `[80]` once · each dig sells `[300]` · 📖 `[27]` (fruit rule, water ÷ 3).
- **Build needs:** a fruit entry. Size: small.
- **Working name:** `[PLACEHOLDER: Morning Spud]`

### 5. Lettuce × Onion (veggie × veggie): *an onion that grows back when you cut it*
- **Identity:** a scallion. Cut it and it comes back once, free.
- **Features:** onion's **hourly timing and light water** · lettuce's **cut and come again** (its D29 Trick, `regrow_once`).
- **Trade-off:** the first cut is worth less than an onion, and the second cut needs a second visit. It's more per water and less per plot-hour.
- **Who:** an hourly check-in player who's short on water.
- **Feels:** a small "it came back!" surprise.
- **Numbers:** veggie · grow `[1 h]` · water `[10]` · sells `[140]` · then regrows once in `[30 min]` for `[70]` with no water.
- **Build needs:** D29's `regrow_once` (not built). Size: medium.
- **Working name:** `[PLACEHOLDER: Comeback Onion]`

### 6. Peas × Melon (veggie × veggie): *a melon that climbs over a friend's plot*
- **Identity:** a melon on a trellis that shares a plot with another crop. Two plants, one bed.
- **Features:** peas' **climbing** (D29 Trick, `shares_plot`) · melon's **hourly, juicy value**.
- **Trade-off:** it sells for less than a melon and can only go in a plot that's already growing something. It never has a plot of its own.
- **Who:** a player limited by plots, with water to spare. The round-12 sim says that's most casual and regular players.
- **Feels:** companionship: plants keeping each other company, which fits "plants that feel like friends".
- **Numbers:** veggie, climber · grow `[1 h]` · water `[20]` · sells `[190]` (0.8× melon, the climber rule).
- **Build needs:** D29's `shares_plot` (not built; two crops in one plot is a real UI and rules change). Size: medium–big.
- **Working name:** `[PLACEHOLDER: Trellis Melon]`

**Kind spread:** veg × veg ×3 (1, 5, 6), veg × flower (2), veg × fruit (4), flower × fruit (3). Nine of the ten start kinds are used. Carrot is left for later pairs.
**Playstyles:** active (1) · fill the hive and leave (2) · half-hourly honey (3) · twice a day (4) · hourly (5) · plot-limited (6).

## Solved-pick check (for KC and the sim; players never see this)
Gross coins, since hybrids have no shop seed. "Per minute" = coins per plot-minute if replanted on time (a present player). "Per visit" = what one plot gives an away player per 12 h visit.

| plant | grow | water | sells / honey | coins per water | per minute | per visit | 📖 | note |
|---|---|---|---|---|---|---|---|---|
| radish | 10s | 1 | 4 | 4 | 24 | 4 | 1 | |
| lettuce | 20s | 1 | 6 | 6 | 18 | 6 | 1 | |
| sunflower | 20s | 1 | 6 / 1🍯 (1 min hive) | 6 · 1🍯 | 18 | 6 or 1🍯 | 1 | |
| carrot | 45s | 3 | 18 | 6 | 24 | 18 | 3 | |
| peas | 1m | 2 | 18 | 9 | 18 | 18 | 2 | |
| pumpkin | 5m | 8 | 95 | 11.9 | 19 | 95 | 8 | |
| onion | 1h | 10 | 168 | 16.8 | 2.8 | 168 | 10 | |
| melon | 1h | 20 | 240 | 12 | 4 | 240 | 20 | |
| potato | 8h | 80 | 1070 | 13.4 | 2.2 | 1070 | 80 | |
| strawberry | 15m, then 5m | 12 once | 33 a pick | free after planting | 6.6 | 33 | 4 | |
| **1 hurry pumpkin** | 2m | 32 | 95 | **3.0 (worst)** | **47.5 (best)** | 95 | 32 | best at a full well, worst when water's short |
| *plan §4 version* | *1m* | *16* | *95* | *5.9* | *95* | *95* | *16* | *beats radish and carrot on both: solved* |
| **2 pumpkin blossom** | 5m | 8 | 24 / 10🍯 (15 min hive) | 3 · 1.25🍯 | 4.8 | 24 or 10🍯 | 8 | most 🍯 per hive slot, slowest bees |
| **3 reblooming sunflower** | 15m, then 30m | 12 once | 8 or 2🍯 a bloom | free after planting | 0.27 | 2🍯 | 4 | 🍯 with no water, small blooms |
| **4 morning patch** | 8h, then 12h | 80 once | 300 a dig | free after planting | 0.42 | 300 | 27 | potato gives 1070 a visit for 80 water and a 268 seed |
| **5 scallion** | 1h (+30m) | 10 | 140 + 70 | 21 | 2.3 | 140, then 70 | 10 | onion: 16.8 per water, 2.8 per minute |
| **6 trellis melon** | 1h | 20 | 190 | 9.5 | needs no plot | 190 | 20 | melon: 12 per water, needs a plot |

**Against each other:** 1 and 2 both want a pumpkin mother but serve different currencies and rhythms. 3 and 4 are both perennials, at 30 min vs 12 h, and 🍯 vs 🪙. 5 and 6 are both hourly, one for short water and one for short plots. None beats another on every column.

**Against seed-track kinds** (checked so hybrids don't make later plants pointless):
- 2 vs rose (8🍯, 12 min hive, 1 h, sells 150): the blossom grows faster with more 🍯 per slot; rose sells far better.
- 4 vs lemon (24 h first fruit, 375 every 8 h, 240 water) and apple (210 every 4 h): the patch starts sooner and costs less water but gives less per visit than lemon, and less per day than apple for 4-hourly visitors.
- I tested 4 at 400 a dig: it beat lemon outright, so 300.
- 3 vs lavender (3🍯 for 2 water): for an away player the rebloomer wins per water and loses per visit (2🍯 vs 3); lavender keeps its quick-hive role.
- 6 has the same strength as D29's climber Trick on peas, beans and cucumber. It isn't a new risk, but see Risk 3.

## Risks
1. **Gift inflation (affects test 2 if hybrids can be friends).** The test's gift portion is 0.1 × (gift interval ÷ her kind's grow time) × her kind's value, so it rewards fast, valuable kinds. A hurry-pumpkin friend would give about **2.5× a pumpkin's gift**, which makes befriending it a solved pick. The formula has no answer for perennials (3, 4).
   - **Numbers-only fix:** each hybrid takes its gift value from a named parent `[PLACEHOLDER: the higher-value parent's, e.g. hurry pumpkin → pumpkin's]`, one number per hybrid.
   - Open question #27 (gifts tracking the player's income) would remove this.
   - For test 2, simplest: hybrids can't be asked to stay yet, or use the pumpkin's gift.
2. **Veg × veg runs out of identities.** With today's stats, veg × veg only has two directions (A). So 28 of the 45 pairs would feel alike unless they borrow D29 Tricks (5, 6), which makes Tricks a dependency of hybrids. This is a question for KC, below.
3. **Scarcity is doing some of the balancing.** Hybrid seeds come only from pairing and line-seed taps `[3 per tap, pouch 5]`. If seeds ever got plentiful (a shop, generous free drops), 6 everywhere becomes a solved pick for plot-limited, water-rich players. Keep "only from pairing".
4. **Two hybrids need D29 Tricks that aren't built** (5, 6). Hybrids 1, 2 and 4 need only today's rules; 3 combines two of today's code paths.

## How a player learns a pair exists (no lookup table)
- **The pairing sheet shows it.** Tap a drinking mother. Every other drinking mother she can pair with lights up, each with a small seed showing what the pair would make:
  - **same kind:** `a new radish`;
  - **a pair with a hybrid:** `✨ ?` (unknown);
  - pairs with no hybrid yet aren't lit, while only 6 of the 45 exist.
  
  So the moment you own two mothers of different kinds, the garden itself tells you something new is possible.
- **📖 Study the pair** (as designed) turns the `?` into the hybrid's **silhouette** and shows the personality odds. What the hybrid *does* stays a surprise until the hatch. Then its packet says it in plain words (`🎃 size · ready in 2m · very thirsty`).
- **After the first hatch**, the pairing sheet shows that pair's hybrid face instead of `?`, and the journal keeps a page with both parents' faces. That's a record of what you found, never needed in the moment.
- **Test 2:** study is out, so the radish × pumpkin pair simply shows `✨ ?` and you pair to find out.

## What depends on KC's "depth beyond level 2" call
1. **How level-2 results are chosen.** If they're made by a rule rather than by hand, each level-1 hybrid's two features need to be clean tags (they're written that way above: *size, hurry, hive, regrowth, overnight, cut-again, climbing, light*).
2. **A feature must carry its cost.** A level-2 made by rule could pick two upsides: hurry (1) + regrowth (3/4) = a 2-minute perennial. That's a solved pick and a compulsive tap toy. If level 2 is made by rule, each feature has to come with its cost (hurry comes with thirst), or level 2 needs hand-made results.
3. **Hybrid × start-kind pairs** (for example hurry pumpkin × radish): level 2, same-kind only, or nothing? 6 hybrids × 10 start kinds = 60 pairs, plus 15 hybrid × hybrid. Hand-making all of them is big.
4. **Finish:** two-tone for these six is settled; shimmer for level 2; deeper is open.
5. **Social:** the brainstorm says "hybrids are social-only" and "legendary multi-step hybrids that need several neighbors". B+ pairs solo. Level 2+ could be where neighbours come in, which would also cap the hand-made count. Worth deciding together.

None of this blocks test 2. It only needs hybrid 1, and maybe 2.

## Recommendation
- **Test 2: radish × pumpkin as hybrid 1, at `[2 min · 32 water · sells 95]`, not plan §4's numbers** (those make it strictly better than radish and carrot).
- **Optional second pick for test 2: pumpkin × sunflower (2).** It's the cheapest way to test style B (a new behaviour) next to style A (a numbers extreme). It also gives the test a real choice ("which two mothers do I pair?" with 3 kinds instead of 2), and it uses the hive that already exists. Cost: sunflower becomes befriendable (colour range, SVG, timeline). I'd add it only if test 2's scope allows; radish × pumpkin alone still tests the hatch.
- **Hybrids can't be asked to stay in test 2**, or they use the pumpkin's gift value (Risk 1).
- Friend → mother timeline for hybrids: all level-1 hybrids **medium** `[PLACEHOLDER: 2–4 weeks]`. That's one number, and they're end-game plants.
- 💰 Logged: buying a hybrid seed you've already hatched (not random). Risks are in `monetization-ideas.md`. Not designed around.

**Pushback on the question:** "45 hand-made hybrids" assumes every pair deserves its own plant. With 8 of 10 start kinds being veggies, I'd rather have **fewer, sharper hybrids (say 15–20)** and leave the other pairs unlit, than 45 where half feel like variants. Each unlit pair would be a "not yet" rather than a dud. Your call; the six above work either way.

## Discussion
*(KC's pushback and designer replies go here.)*

### 2026-12-11 · Designer works through the open questions (delegated by KC)
KC handed over four questions before test 2. Settled where design can settle them; the calls only KC can make are listed at the end.

**Q1. Test 2 scope: settled, radish × pumpkin alone.**
- The brief scopes test 2 to radish and pumpkin and lists "extra hybrids" as out. Test 2 asks one thing: *does a hatch feel like a surprise worth waiting for?* One hybrid answers that.
- Pumpkin × sunflower hides a second feature (sunflower as a friend kind: colour range, SVG, timeline). It moves to test 3, and only if the hatch lands.
- Numbers stay `[2 min · 32 water · sells 95]`.
- **The hatchling can be asked to stay** and uses the pumpkin's gift value (Risk 1's numbers-only fix, one number). Keeping the plant you hatched is the emotional payoff the test is looking for. Blocking it would cut the test short.

**Q2. How many hybrids: the real question is what a pair with no hybrid does.**
- **A. All 45 hand-made.** **+** Every pair is a discovery. **−** About half the veg × veg pairs would be variants of each other (Risk 2). Big.
- **B. About 16 hand-made, other pairs unlit** (my first pushback). **+** Every hybrid is sharp. **−** An unlit pair is a dead end on the pairing sheet, and "not yet" reads as a promise.
- **C. About 16 hand-made, and every other pair makes a colour cross (recommended).** You get a seed of one parent's kind (the sheet shows `🎨 a radish or a carrot`) in the blended colour, which is already decided for hybrids. No new rule.
  - **+** No pair is ever a dud and the sheet is never dark. `✨ ?` stays special. Collecting colours across kinds is a gentle side goal.
  - **−** The sheet shows two kinds of result. Colour crosses are cosmetic only, so some players won't care. Small.
  - *Resembles:* Animal Crossing's flower colour crosses. *Different:* nothing is hidden or random. The colour is a visible blend of two named mothers, and the sheet shows the outcome before you pair.
- Suggested split for the ~16 `[PLACEHOLDER: count]`: veg × veg 8 (see Q4), veg × fruit 4, veg × flower 3, flower × fruit 1.
- 💰 Logged: a "new pairs" pack (permanent, shown up front). The main risk is a locked pair on the pairing sheet reading as an upsell.

**Q3. Depth beyond level 2.**
- **Hand-made, not rule-made.** Rule-made level 2 (6 × 10 + 15 = 75 results built from tags) only buys coverage, and colour crosses already give that. It costs a lot:
  - Players end up adding tags in their heads, which is player math.
  - The best tag combo gets solved by the community.
  - Results read as stat soup rather than plants with an identity.
- **"A feature carries its cost" becomes a writing rule** for every hand-made hybrid. All six already follow it. It's a checklist, not a mechanic: the packet always shows the upside and the cost together.
- **Hybrid × start kind:** a colour cross by default, the same rule as Q2. Only a few hand-made level-2 "story pairs" exist `[PLACEHOLDER: 4–6]`, with the shimmer finish.
  - This doesn't break hybrid scarcity: pairing is slower than her own line seeds.
- **Level 2+ is where neighbours come in (recommended).** Level 1 stays solo (B+ as built). A level-2 pairing needs one mother from a neighbour's garden. Both gardens get the seed, and nobody gives anything up. A level-3 "legendary" needs mothers from two or more neighbours.
  - This is the brainstorm's own idea (W5, "legendary multi-step hybrids that need several neighbors"). It caps the hand-made count, and it puts warmth with neighbours into the mid-to-end game.
  - **−** Level 2 waits until neighbours are built. Solo players would never see shimmer. Fallback: D1's NPC neighbour can lend a mother.
  - *Resembles:* trade evolutions (Pokémon). *Different:* nothing changes hands, both players keep the result, and the hybrid carries both gardens' mothers.
- Pushback, lightly: hybrids of hybrids (round 6) stands, but I'd keep it to a few story pairs, not a ladder of generations.

**Q4. Veg × veg identity: depending on Tricks is acceptable, with one rule.**
- **Rule: a veg × veg hybrid carries one parent's Trick onto the other parent's body.** For example, "an onion that cuts and comes again, because lettuce can." It reads in one line with no math, and it's the only way to get that plant. A start kind only ever learns its own Trick.
- Pairs whose parents share a Trick (pumpkin × melon both `big`, onion × potato both `dry`) get no hybrid; they make a colour cross.
- That gives about 6 Trick carriers, plus 2 numbers extremes: hurry (fast and thirsty, hybrid 1) and its opposite (slow and very light on water). That's the 8 veg × veg in Q2.
- **The dependency is lighter than it looks.** The start veggies have 6 Tricks between them. `baby`, `big` and `dry` are only multipliers on a crop entry. Only `cut_again`, `self_sow` and `climber` need new rules, and those hybrids ship when their Trick does.
- **Weak spot:** a multiplier Trick can make a plainly worse plant (carrot × pumpkin "baby pumpkin" earns 15 per minute against the pumpkin's 19 at the same water). Each one needs the same solved-pick check as the six before it's kept.
- Without Tricks, the options are numbers extremes only (2 identities) or fixed personalities (passive, against KC's taste). Neither gives 8 distinct veg pairs.

**Calls only KC can make** (the rest above is settled by design unless KC overrides):
1. **A pair with no hybrid:** colour cross (recommended), unlit, or all 45 hand-made. Also the rough count: ~16.
2. **Level 2+ needs a neighbour's mother** (recommended), with an NPC neighbour as the solo fallback. Level 2 is hand-made only, a few story pairs.
3. **Veg × veg = carry one parent's Trick onto the other** (recommended), which accepts Tricks as a dependency for 3 of them.
4. *(Confirm only)* Test 2: radish × pumpkin alone, and the hatchling can stay, using the pumpkin's gift.

## Decision
KC, 2026-12-11 (D34 in `open-questions.md`): colour cross for pairs without a hybrid (~16 hand-made); level 2+ needs a neighbour's mother; veg × veg carries one parent's Trick; test 2 is radish × pumpkin only, and the hatched plant can stay on the pumpkin's gift value.
