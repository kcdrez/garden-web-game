# Review: is the game too crowded, too thin, or about right? (2026-12-10)

**By:** product manager · **For:** KC (reads first, then decides) · **Status:** analysis only. Nothing in the backlog
or the decision log has changed.
**KC's question:** "do we have too many mechanics crammed into too short time competing for resources, including play
attention. or are they spaced out enough over time. similarly, is this a good amount of complexity or too much."
**Built state:** main at 254fd5b plus the Hybrids tab (D165) in build. Real-time pace by default (D156).
**Sources:** [intended path](../proposals/2026-12-10-intended-path.md), sims: [well and unlock timing](../sim/2026-12-10-well-and-unlock-timing.md),
[spread C levers](../sim/2026-12-10-spread-c-levers.md), [herb snip](../sim/2026-12-10-herb-snip.md),
[seeding choice](../sim/2026-12-10-seeding-choice.md), [pairing leg](../sim/2026-12-10-pairing-leg.md); `src/game/content.ts`,
`src/game/harvestChoices.ts`; the [tech tree](../progression/tech-tree.md) for what's planned; one phone screenshot walk
(the dev presets at 390×844).

**How sure this is:** the bots measure *when* things arrive and *what binds*. They can't measure fun. Every "feels"
below is my best guess, and days marked *guess* have no sim behind them.

## In short
- **Total amount: about right. Spacing: wrong.** The game has roughly a month of built content, but it doesn't
  arrive evenly. About 60% of the new things to learn (~27 of ~45) land in a regular player's **first two days**. Then there's a bump
  around **days 8–10** (the Meadow), then a long thin tail with almost nothing new.
- **Day 1 asks a regular player to learn about 22 new things** across ~4 visits: 5 places, 4 currencies, 2 job slots,
  and up to 4 choices on one ready plot. Session 1 is fine (the tutorial teaches it one thing at a time). The three
  visits after it are the crowded part.
- **Most mechanics earn their place.** Three don't yet: **herb pots and snipping** (a help that's worth ~0 to most
  players, plus a free-money chore), **going to seed as built** (the sim says it isn't a choice, and clover never
  pays), and the **two Bees knobs** (passive % rows). And **coins stop being a limit from day 2**, so "Sell" is rarely
  a felt choice.
- **A check-in turns into a to-do list around day 3.** Once 📖 notes open, no ready plot is one tap any more. At 12
  plots that's about 50 taps in a 5-minute visit (my estimate from the code).
- **The planned pipeline doesn't fit the current early game.** D29 slice 2 as drafted would add more to days 1–3.
  The empty tail (days 11–30) is where the next systems, including neighbours, should go.

## 1. The unlock timeline
In the intended path's order. **Fast** = active (hourly check-ins); racers track active players within a day.
**Median** = regular (4 check-ins a day). Casual = 2 a day, for contrast. Ranges for research unlocks span the two
orders the sim brackets (kinds first ↔ cheapest first): the sim found that order moves these by 5–10 days, more than
any price.

| # | What the player meets (new things to learn) | Fast | Median | Casual | Source |
|---|---|---|---|---|---|
| 1 | Plant, harvest, sell, 🪙 coins, the seed shop | session 1, min 0–3 | same | same | built, D62 |
| 2 | 💧 Water: the well, a dry tank, refill over time | session 1 | same | same | built, D9 |
| 3 | 👷 The builder; plots 2–3 | session 1 | same | same | sim |
| 4 | The gift 🌻: a flower that waits for bees | end of session 1 | same | same | built, D65 |
| 5 | 🐝 Hive: 🍯 honey, flowers to the bees, hive slots | visit 1 (d1 07:08) | same | same | sim |
| 6 | 📖 Almanac: the research slot, 🐝 Busy wings and Rich comb | visit 1–2 | day 1 | day 1 eve | intended path *(not measured)* |
| 7 | Well upgrades (2 min builds) | hour 2 | d1 late eve | day 2 | sim |
| 8 | 📦 Boxes (a Hive build) | day 1–2 *guess* | day 2–3 *guess* | day 1–2 *guess* | the bot never buys it |
| 9 | 🍓 Strawberry: a plant that stays, and a 💧 drink for every pick | day 1 *guess* | day 1 *guess* | day 1–2 *guess* | start shop, D54 |
| 10 | 🌱 Soil 1 / 💧 Water 1 (1 h): **📖 notes as a harvest route**, 🌽 corn, bigger batches | hour 1–3 | d1, visit 2–3 | d1 eve–d2 | intended path |
| 11 | 💛 Let it stay: a friend, naming, a personality, a gift every 12 h with a currency pick | day 1 | day 1 | day 2 | sim |
| 12 | 🌱 Soil 2: the fence opens (plots 7–12) **and going to seed** (🪻 lavender, 🍀 clover) | day 1 | day 2 | day 3 | sim with D146's price; D160 |
| 13 | 💧 Water 2 → 🪷 water lily | day 1–2 | day 3–4 | day 4–8 | sim |
| 14 | 🌱 Soil 3 → 🫐 blueberry bush | day 2–3 | day 2–9 | day 3–16 | sim |
| 15 | A friend is Grown | day 3 | day 3 | day 3 | real days (56 h) |
| 16 | 🌿 Herbs 1: a pot, placing it on corners, basil's help, the snip; pots on the builder | day 2–3 | day 5–10 | day 6–19 | sim |
| 17 | 🍇 Soil 4, 🌾 Herbs 2, 🍋 Water 4 (new plants in known kinds; chives' water help is the only new rule) | day 3–7 | day 6–20 | day 10–44 | sim |
| 18 | 🌳 The Meadow: moving a friend, Rooted, Awake / Resting, 💧 upkeep, gift or line seeds | day 8 | day 8 | day 8–9 | real days (radish: 7 d) |
| 19 | Pollinating → a seedling, the Nursery, the seed tray, keep or plant it | day 8–9 | day 9–10 | ~day 10 | D129 (~day 8); *guess:* needs two radish friends kept on day 1 |
| 20 | The pumpkin friend moves; the first hybrid (radish × pumpkin), the Hybrids tab | ~day 22–23 | same | same | D129 (~day 22) |
| 21 | 🍒 🍎 Soil 5 trees | day 22–24 (D80's price, not built) | same | same | midgame-coins sim |
| — | **🪙 Coins stop limiting anything** | day 1–2 | day 2 (holds ~21k by day 7) | day 2–3 | spread C sim |
| — | **Nothing new to learn after this** | day ~7, apart from the Meadow leg | day ~20, apart from the Meadow leg | day 45+ | |

Friends (rows 15, 18–20) run on real days for everyone. That's the one track that is evenly spaced on purpose.

## 2. Density: where it bunches, where it's empty

### New things to learn, regular player
| Stretch | New things | What they are | Verdict |
|---|---|---|---|
| Session 1 (~7 min) | ~8 | rows 1–4 | **Fine.** The tutorial gives them one at a time. |
| Rest of day 1 (~3 visits) | **~14** | Hive, honey, hive slots, the Almanac, the research slot, 2 Bees knobs, Well upgrades, a strawberry's drink, 📖 notes, Let it stay, naming, a personality, gifts and their currency pick | **Too much.** About 4–5 new things a visit. |
| Day 2 | ~5 | the fence, plots 7–12, going to seed, lavender, clover, (Boxes) | Busy, but one theme (more garden). |
| Days 3–7 | ~1 a day | Grown, water lily, blueberry; herbs (4 things at once) if studied early | **About right.** The target shape. |
| Days 8–10 | **~8** | the Meadow, Rooted, Awake / Resting, upkeep, gift or line seeds, pollinating, a seedling, the Nursery and tray; plus herbs (4) for a player who studied cheapest first | **A second pile-up**, and it lands on Herbs 1 for many regular players. |
| Days 11–21 | ~0–1 | new plants in kinds you know; bigger numbers | **A gap.** Nothing new to learn. |
| Days 22–23 | 1–2 | the first hybrid | One good moment. |
| Day 24 on | 0 | counts only | **Empty** until more is built. |

For a fast player it's sharper still: everything outside the Meadow leg is learned by about day 3–7, so their days
8–21 hold only the Meadow.

**Shape:** a spike, a bump, then a desert. The design target (intended path, target audit) is "every visit something
new" on days 1–2, then "a new kind every 2–3 days". Day 1 overshoots it, and from day 11 nothing meets it.

### Where systems arrive together or fight over one resource
1. **Day 1, visits 2–4 (the worst one).** Four things compete at once:
   - **🍯 Honey:** the Bees knobs, Soil 1 / Water 1 and Soil 2 all want it, in one research slot. The sim says
     regular players are held by honey 96% of the time, and the *order* they pick moves every later kind by 5–10
     days. That's a big decision, and a brand-new player makes it on day 1 without knowing it's big.
   - **👷 The builder:** plots 4–6, the Hive, Well upgrades and Boxes.
   - **Plots:** Let it stay takes one of your 4–6 plots for **7 days** (radish) or **21 days** (pumpkin). It's the
     heart of the game, and on day 1 it costs a fifth of your garden. *Guess:* some players will refuse a friend just
     to keep the plot.
   - **Attention:** five places on the tab bar, two job chips. In the preset walk, one ready sunflower showed **four
     "New" choices in one popover** (Sell, Hive, Notes, Lavender). The preset squeezes this more than real play does,
     but real play gets within a day of it.
2. **Day 2: the ready plot reaches five buttons** (Sell, Hive, Notes, Go to seed, Let it stay). That's #50, still
   open. Going to seed also holds the plot for a whole gap for regular players (5–12 h, seeding sim).
3. **Days 8–10: the Meadow lands on Herbs 1.** Water gets its third and fourth sinks at the same time (planting,
   fruit drinks, Meadow upkeep, and later care), and the builder gets pots. Resting exists mainly to manage that
   water fight.
4. **Honey gates both the "make it better" track (Bees knobs) and every new kind.** One currency drives two
   different kinds of progress, so a player who likes their bees feels slower everywhere else.
5. **Coins have no job after day 2.** A regular player holds ~21k by day 7 and ~44k by day 14 (spread C sim).
   "Sell" stops being a choice, pot prices stop mattering, and one of the four currencies is dead weight until D80's
   28,000 🪙 levels are built.

KC's sunflower case (honey and seeding off the same plant, D160) was one example of pattern 1. Moving seeding to Soil 2
fixed that pair, but the pile-up around it is still there.

## 3. Complexity: does each mechanic earn its place?
"Choice" = a real decision with no solved best pick. "Passive" = a number goes up. "Chore" = taps without a decision.

| Mechanic | What it gives | Verdict |
|---|---|---|
| Planting and the crop pick | Real choice (time, water, coins; away vs around) | **Earns it.** The core loop. |
| 💧 Water and the well | The binding limit for everyone | **Earns it.** Well upgrades are a count that arrives at the wrong time (#82, parked). |
| 👷 Builder and plots | A real queue choice | **Earns it.** |
| 🐝 Hive and honey | Flowers vs crops; quick vs slow flowers for around vs away | **Earns it.** |
| 📦 Boxes | Room for away players | Fine, quiet. Same shape as the Well's "make bigger". |
| 📖 Almanac (the research slot) | The order is a real choice | **Earns it**, but the first choice matters too much for a day-1 player. |
| 🐝 Busy wings and Rich comb | 29 levels of % boosts | **Passive.** Two knobs where one would teach the idea. Candidate to start with one. |
| 📖 Notes as a harvest route | A gate for kinds | Earns it as a currency. Side effect: every harvest becomes a popover (§4). |
| 🪙 Coins | Real choice on day 1 | **Redundant from day 2** until D80's sinks are built. |
| 🍓 A fruit's drink per pick | A balance fix (D54) | **Mild chore.** Watch it in play. |
| 💛 Friends: stay, name, personality, gifts | The heart | **Earns it.** The gift's currency pick is light and good. |
| Personalities (Eager, Generous) | Identity, small perks | Earns it as identity. Don't load more rules onto them yet. |
| Grown | A marker | Passive. Waits on KC's Grown-stage call. |
| 🌳 Meadow, Awake / Resting, upkeep | A home, gifts, water use | The home earns it. **Resting is a water-management toggle**, partly automatic already (D161). Simplify if it nags. |
| Gift or line seeds | A real choice | Earns it, but it's the third "seed" idea a player meets (seeds, going to seed, line seeds). |
| Pollinating, seedlings, Nursery, hybrids | The heart's second act | **Earns it.** Many new words (Nursery, tray, seedling packet, keep). |
| Going to seed (as built) | A new plant in the shop | **Not a choice** (seeding sim: all bots within ~3%). **Clover never pays.** Lavender is a small honey-for-coins lever. It works as a *discovery* beat, not a decision. |
| 🌿 Herb pots and the snip | Basil's ×1.5 speed | **Weakest.** For check-in players the speed is worth ~0 (#26), so the snip is free money: a chore (46 snips a day for an active player). Placing pots adds a spatial layer and made the garden "visually busy" (KC, phase 2). |
| Care | (hidden) | Hidden is right (D95) until #55 gives it a job. |

**Earning their place (keep as is):** planting, water, builder and plots, the Hive, the Almanac's order, friends, the
Meadow, pollinating and hybrids. **Not yet:** herb pots and the snip, going to seed's choice, the second Bees knob,
coins after day 2. That's four things a player learns that don't yet give them a decision.

## 4. The attention budget: what a 5-minute check-in asks (regular player)
From the code: a ready plot is one tap only when it has one place to go (`oneTapUse`). Once 📖 notes open (Soil 1 /
Water 1, day 1), every crop has at least Sell and Notes, so **every harvest opens a popover**. There's no "harvest all"
and no "plant the same again". Tap counts are my estimates.

| Stage | What the visit asks | Taps, *estimate* | Feels like |
|---|---|---|---|
| Session 1 | plant, wait, sell, build a plot | ~15 over 7 min | **Cozy.** One thing at a time. |
| Day 1 (4–6 plots) | harvest and route each, replant, 1–5 flowers to the hive, a build, a study, read something new | ~20–25 | **Discovery.** Busy, but each thing is new. |
| Days 3–7 (12 plots, 1–2 friends, 5–6 hive slots) | 12 popovers and picks, 12 replants, hive, collect gifts and pick a currency, fruit drinks, a build, a study; pots and snips if Herbs 1 is in | **~45–60** | **A to-do list.** About one tap every 5–6 seconds, and most of them repeat a choice already made. |
| Days 8+ | the above, plus Meadow gifts (gift or line seeds per plant), Awake / Resting, pollinating, seedlings | ~55–70 | A to-do list with the heart buried in it. |

The problem isn't the number of choices. It's that the **same** choice (where does this carrot go?) is asked 12 times a
visit, so the interesting choices (who to pollinate, what to study, which friend to keep) sit inside a chore. A fix is
UI, not a mechanic: for example, a kind remembers where it went last time, or a ready row harvests in one sweep. That's
the designer's and the artist's call. It keeps the choice and drops the repeats.

## 5. The planned pipeline: where it should land
What's planned (backlog Next and Stretch, D29 slice 2, the tech tree, the brainstorm):
- **D29 slice 2:** categories and milestones; the Field building; Well knobs (Deep shaft, Slow spring, Overflow pond);
  Compost heap; Wildflower verge; Frames; the seed tray as a knob; **9 Tricks** (planting options) and **Heirlooms**
  across 101 seed steps; ~15 research knobs (Quick roots, Second picking, Keen eye, Thrift, Mulch, Pollinators, Strong
  scent, Quick regrow, Fair prices, Bargain seeds…); a 🧺 Market chapter.
- **Friends:** care rings (D97, #55), colour (open), the Grown stage (open), ~15 more hybrids, a hybrid tree, more
  personality traits.
- **Later:** endless garden (D135), terrain zones, neighbourhoods (visit, trade, help, social hybrids), web push.

**Where they should go:**
| Planned | Natural slot | Why |
|---|---|---|
| Tricks (planting options) | week 2 (days 10–20) | Real choices; they fill the gap. They also add buttons when you plant, so they need §4's fix first. |
| Heirlooms | weeks 3–6 | Pride and collection. Long heads (12 h+) suit the tail. |
| Compost, Verge, Well knobs, Market | weeks 2–4, one at a time | Counts and sinks. Market gives coins a job again. |
| Care rings | after the Meadow (day 10+) | A friend thing; it shouldn't land on day 1's pile. |
| More hybrids and the hybrid tree | days 22+ | Already there by D129's leg. |
| Neighbourhoods | from week 2–3 | Social is the brainstorm's end game. The tail has room; day 1 doesn't. |

**Does the early game leave room?** **No.** The tech tree's own targets add to it: "first return: Almanac, going to
seed, the first Relative within minutes", "~6 seed steps by the end of day 1", Water chapter at Almanac level 5. If
slice 2 ships on today's day 1, day 1 goes from ~22 new things to ~30. **Days 11–30 have plenty of room**, and that's
where the brainstorm's promise ("come back because you look forward to it") is weakest today.

## 6. Options
**A. Respace only (numbers and gates).** Move the Bees knobs, Boxes, Well upgrades and going to seed off day 1. Aim
for at most one new thing a visit on day 1, and a new kind every 2–3 days after. Move Herbs 1 into the empty days 11–20,
after the Meadow instead of on top of it.
- Pros: no feature is lost; small (gates in `content.ts`); fits D138's calendar work.
- Cons: leaves the four non-earners as they are; check-ins stay a to-do list.
- Size: small, plus one sim rerun of D138's calendar.

**B. Respace and trim the weak ones (recommended).** A, plus:
1. **Herb pots and the snip hide behind a flag** (as care did, D95) until #26 gives basil a job check-in players feel.
   They come back in week 2–3 as a reason to rearrange the garden.
2. **Going to seed starts as one discovery beat:** sunflower → lavender at Soil 2. Clover waits until slice 2 gives it
   a reason to be planted.
3. **One Bees knob first** (Busy wings or Rich comb, the designer picks); the second opens later, as a mid-game step.
4. **The designer and the artist fix the repeated harvest choice** (§4), so a check-in asks for decisions, not 12 of
   the same tap.
Then KC plays days 1–10 on a fresh real-time save.
- Pros: the first 10 days lose six things that don't give a decision (the four herb things, clover, one Bees knob),
  and three more (Bees, Boxes, Well upgrades) move off day 1, so day 1 goes from ~22 to ~19 and days 2–10 get
  lighter; the check-in gets shorter; slice 2 has room; nothing is deleted (code stays behind flags).
- **Honest limit:** day 1 stays fairly full. Its core four (the Hive, the Almanac, 📖 notes, the first friend) are
  all decided to land on day 1 (D26, D32, D62), and they're the right things. Only C spaces those out.
- Cons: hides work KC has seen and given notes on (herbs, clover); item 4 is a design pass, not a number; KC may like
  the herbs more than the sim does.
- Size: small for 1–3 (flags and gates), small to medium for 4.

**C. Bold: every new system comes through a friend.** Re-cut the first week around the heart. Day 1 is plants, water,
the builder, the Hive and **one friend**. The Almanac opens when your first friend is Grown (day 3: "Pip has been
watching the bees"). Going to seed opens when they move to the Meadow. Every new system after that is introduced by a
plant you know. Friends already run on real days for everyone, so the spacing comes for free and is the same for every
player type.
- Pros: the heart leads; spacing is even and fair across player types; fits "plants that feel like friends" and
  "identity first".
- Cons: reorders decided gates (D26 Almanac with the Hive, D32, D62, D160); it's core-direction territory, so it's
  KC's call; fast players would wait for days with coins piling up; medium to big, and a full sim rerun.

**D. Freeze and play.** No changes. KC plays a fresh real-time save for 3–5 days and notes every "what's this?" and
every chore.
- Pros: the only way to measure fun; costs no build time.
- Cons: KC's time; we already know from the sims where it'll drag.

### Recommendation
**B, with D as its test.** B is small, it takes out the things that don't yet give a decision, and it makes KC's
next play session a cleaner read of the core. B doesn't fully fix day 1 (see its honest limit). **So send C to the
game designer as a proposal for D29 slice 2's design pass**: whatever slice 2 adds should arrive through a plant where
it can, and land in days 10–30, not days 1–3. If KC likes C, it can also re-space day 1's core four then.

One rule for the pipeline, whichever option KC picks (PM proposal): **every new mechanic names the day it arrives for
each player type, and what it competes with (honey, plots, the builder, water, attention).** If it lands in days 1–2,
something already there has to move.

## What I'd need from KC
1. Is the diagnosis right in play: does day 1 feel crowded, and does a day-4 check-in feel like chores?
2. Pick A, B, C or D (or a mix). B's items 1–3 hide built features, so I want KC's yes rather than making it a PM call.
3. C reorders core onboarding around the heart, so if it appeals, it goes to the designer as a proposal for slice 2.
