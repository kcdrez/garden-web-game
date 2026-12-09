# Plant friends: redesign the plant system?

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's intent below · parked "plants as friends" (D24 notes), [endgame-ideas](../progression/endgame-ideas.md) #1–3 · D24, D27, D29, D30 · [currencies](2026-12-09-queue-and-currencies.md)
**Brief:** none yet (KC's words stand in; the PM may add one)

**KC (2026-12-09):** "Redesign the plant system... more down the plant friend angle. Each plot has a plant. Plants have stats like happiness, soil and water. Every day collect a reward... a garden of tamagotchis... might give us better longevity?" Concern: "I don't want it to feel like two games."

**In 3 lines**
- KC is right about the gap: the sim shows the seed track done ~month 2 and 🍯/📖 piling up. Nothing in the game today *deepens*. Friends would deepen.
- Pushback on the wording: **stats that drain** and **"every day"** are the tamagotchi parts that break our rules. Keep the friend, drop the meters: care only adds, and gifts wait like ripe crops.
- Recommendation: **B, "One life"**. Crops and friends are the same plants at different points in one life. One game, not two.
- **Update after KC's follow-up:** C is out. Recommendation is now **B+** (B with C's life stages, a porch, and "let it stay" as a choice). See below.

## Critique of KC's ideas (2026-12-09)
*KC asked for a ruthless read before anything is folded in. Nothing here changes the design yet. Ideas 1–3 are from round 2, 4–6 from round 3 (see Discussion). Severity: 🔴 breaks the game or a rule · 🟠 serious, needs a design answer · 🟡 watch.*

### 1. Every plant can be a friend and a mother, each on its own timeline
- **Steelman:** one rule for every plant, and a new player meets a friend in week 1 (the radish), so the whole arc is felt early. That's a real hook, and it fills month 2.
- 🔴 **"Flat value per day" doesn't survive the timeline.** A radish mother starts giving in week 1; a year plant starts in month 12. At equal value per day, the radish has a 51-week head start that the slow plant never pays back. To be fair, the slow plant must earn far *more* per day, and then it's the best pick for anyone who stays. Either way one end of the timeline wins, and "unique abilities" only balance it if they're worth roughly the same, which brings back the hidden math.
- 🔴 **It flips D27.** D27 says short crops are the anti-stuck seed and long things pay best. A one-week radish mother makes the radish the best *investment*, not just the safety net.
- 🟠 **Year-long payoffs are a trap.** Most players won't be here at month 12. Anything that pays should mature within the months people actually play. A year goal works as pride (a look, a journal page), not as power.
- 🟠 **It undoes B+'s "a handful of friends, many crops".** Every kind now needs stages, traits and a signature verb. That's content times every kind in the shop, and a radish with a full personality arc is hard to write without it feeling thin.
- 🟡 **Friend dilution.** If every plot can become a friend, being a friend stops feeling special. Twelve named radishes don't feel like twelve friends.
- **Verdict: change, then test.** Keep "any plant can be befriended" (the week-1 radish friend is great). Narrow the mother timelines to weeks–a few months. Make slow mothers different in *kind* (what they give or unlock), not in amount. Run it through the economy model before building.

### 2. Porch fully pauses; later a paid or end-game upgrade gives ~10%, increasing
- **Steelman:** the full pause keeps the porch an honest choice ("who's in the garden this season?"), and the upgrade gives the end game something to grow.
- 🔴 **The paywall version breaks our monetization rule:** "no paying to escape pain the game created on purpose." The pause *is* the designed cost. Selling relief from it is exactly that.
- 🟠 **Increasing %s are a capped knob in disguise.** The caps draft keeps % boosts capped (at 100% the porch becomes a free plot). And each step erodes the porch choice it was meant to protect.
- **Verdict: keep the pause. Cut the paid version.** If an upgrade comes later, make it a different verb, not a %: porch friends tell stories, or slowly reveal a trait. That gives porch friends something to do without turning the porch into a second garden.

### 3. Crosses are endless: new kinds (A×B→C, C×A→D, …), a second plant source
- **Steelman:** the end game never runs out, and discovering a new plant is the purest "surprise and delight" moment we have.
- 🔴 **"Endless" and "hand-made kinds" can't both be true.** Every kind needs art, a name, a role, traits and verbs. Endless means procedural: generated names and art, and variety you stop noticing after the tenth. Hand-made means finite, and then it's a big tree, not an endless one.
- 🟠 **Discovery without a wiki.** With dozens of pairs, players either guess blindly (lots of slow failed crosses, which feels like punishment with real-time timers) or look it up (the fun moves off the phone into a spreadsheet). Hints are needed, and hints are content too.
- 🟠 **Power creep.** If C×A must beat A and C to be worth a cross, every generation outclasses the last and old friends become obsolete. That's the "swap your old friend for an efficient one" problem B+ worked to avoid.
- 🟠 **It breaks D29's one source per kind** (KC knows; it's deliberate). The cost: "seed it or cross it?" confusion comes back unless crossed kinds can *only* come from crosses.
- **Verdict: change.** Endless *varieties* (colour + inherited traits, generated) on top of a finite set of hand-made crossed *kinds* (10–20 `[PLACEHOLDER]`), each hinted on a parent's packet ("the rose keeps leaning toward the clover"). Crossed kinds are sideways (new verbs), never strictly better.

### 4. Graduated area: friends grow in plots; harvest out for money or let them mature; mothers move out, freeing the plot
- **Steelman:** it solves "my garden is full of friends" without a cull, and graduation is a lovely milestone moment.
- 🔴 **It deletes B+'s core choice.** "Let it stay" cost a plot for months; that was the whole tradeoff. If maturity frees the plot and the mother gives forever, letting it grow is always right. The porch dilemma also goes away, since nobody waits for a plot.
- 🔴 **With idea 1 it's a factory.** Plant 12 radishes, a week later 12 mothers graduate, repeat. Income grows every week at no ongoing plot cost. The sim already shows coins, honey and notes piling up with nothing to spend them on.
- 🔴 **"Harvest out for money" turns a named friend into cash.** KC asked earlier "do I kill plants to make room?" and the answer was "never". Selling a friend you named is that cull, with a price tag.
- 🟠 **Conveyor feel.** Plot → mature → move out → replant is a production line. The plot stops being a friend's home and becomes a nursery bed.
- **Verdict: change.** "Harvest out" only *before* a plant becomes a friend (the first-harvest choice in B+). After that the exits are the warm ones: porch, cutting, rehome. Graduating must keep a cost: a limited number of homes (see 5), or a mother that gives less than it did in the plot and is kept for its lineage verbs (cuttings, crosses).

### 5. Graduated-area capacity: uncapped with OGame-style exploding costs, or one per variety
- **OGame check:** roughly right. Mines have no max level and costs grow exponentially, so high levels are simply never worth it. But players settle "is the next level worth it?" with payback calculators, which is player math, and the right answer is solved.
- 🟠 **Uncapped + exponential cost = an invisible wall.** The player can't see where "worth it" ends, so they hit it by feel, which reads as "the game got stingy". Coins already run away (sim), so the wall moves wherever the income is.
- 🟠 **One per variety + endless crosses = uncapped anyway.** The two ideas cancel out unless crossed kinds are finite (idea 3).
- 🟡 **One per variety is good on its own:** a visible collection goal ("a mother of every kind"), no math, and each mother is unique, which fits friends.
- **Verdict: one per kind beats uncapped.** If more room is wanted, add visible spaces (a new shelf, a new bed), a few at a time, not a cost curve.

### 6. Two gardens (plots + matured area), and later terrain zones
- **Steelman:** OGame's colonies show that depth can be optional: casuals run one planet, hardcore players run many.
- 🟠 **The OGame analogy is weaker than it looks.** In OGame more planets is strictly more output, and in a competitive game falling behind *is* the game. Here, if the second garden earns, the "optional" path becomes the expected one once neighbors compare gardens. Optional only holds if extra areas give *different* things, not more of the same.
- 🟠 **Phone space.** D30 has four tabs and a garden that's always visible. A second garden means a fifth place or a sheet. Zones on top of that make three or more.
- 🟡 **Two is fine if the second asks for no decisions.** A place you visit, whose gifts land in the same Harvest-to sweep, is one garden with a porch, not two games.
- **Verdict: keep two only if the graduated area is "look, don't manage". Zones: test first,** and each zone should offer different friends and wishes, not more plots.

### How the ideas interact
- 🔴 **Runaway loop:** 1 (fast mothers) + 4 (plot freed) + 5 uncapped + 3 endless = income that grows without limit and no choice about whether to keep a friend. Any one of these alone is manageable; together they rebuild the "piles of 🍯/📖" problem the friends were meant to fix.
- 🔴 **Many or felt, not both.** Friends are either few (each one known and named) or many (an economy you sweep). Every idea here pushes toward many. If one tap collects 40 mothers, they're a counter, not friends. If it's 40 taps, it's a chore.
- 🟠 **Transaction creep.** Harvest-out for money, a mother output that scales with time, a paid porch: each one makes the friend a yield. The heart of the game is the opposite.
- 🟡 **Scope.** Ideas 1, 3 and 6 are each big. Together they're the whole end game, before the week-1 friend loop has been felt on a phone.

### What I'd build first
1. **Economy model (simulator, one run):** 3 plants, mother at 1 week / 1 month / 3 months, flat value per day vs a payback-equalized rate; graduated area capped at 3 vs one per kind vs uncapped. Read cumulative output at day 30/60/120 and whether one plant wins every profile. That answers ideas 1, 4 and 5 before any art.
2. **Phone slice:** radish + strawberry friends (dev speed-up), mother stage, a 3-spot shelf. Feelings to test: does harvesting a named radish feel bad? Does the shelf feel like friends or a counter? Is a second place one garden or two?

### Questions for KC
1. Once a friend graduates and frees its plot, should keeping it still cost something? If not, "let it stay" is always yes.
2. Should "harvest out for money" exist only *before* a plant becomes a friend (named), or after too?
3. Endless crosses: procedural varieties (truly endless, never hand-written) or hand-made kinds (finite, discoverable)? Endless *and* hand-made isn't possible.

## Follow-up (2026-12-09): depth, getting plants, making room
*Answers KC's questions in Discussion. Numbers and names are `[PLACEHOLDER]`.*

### 1. What "keep planting and harvesting" means
- **C is out as written.** It removes the shop and the plant-harvest-replant loop, which is exactly what KC wants to keep. A C "with crops" just turns into B.
- **B stays, made deeper (B+).** It takes C's best parts: life stages, cuttings and the porch idea. Changes to B:
  - **Friends are chosen, not automatic.** After its first harvest, a long-lived plant asks "harvest me out, or let me stay?" A rose can be this week's crop *or* a friend for a year. That's the invest-or-use choice.
  - **Wish petals only on friends** (this answers my old Q3). Crops stay quick and clean.
  - **A handful of friends, many crops.** The shop keeps all its kinds. Depth lives in the *individual* friend, not in the number of kinds.

### 2. A worked life: one rosebush
| when | personality (what you see) | mechanics (what changes in what you *do*) |
|---|---|---|
| **Day 1: newcomer** | Tiny, two leaves, eyes closed. First line: "...oh. Hello." | It's a crop at first: it blooms and you harvest it (🪙/🍯). After that first bloom it asks to stay. **You choose its home**: it will keep this plot, so *where* you plant it matters. |
| **Week 1: young** | Opens its eyes, leans toward you, and makes small remarks ("the bees tickle"). It gets a name (you name it or keep its suggestion). | It **blooms on a timer**, and the bloom waits like a ripe crop. **Petals appear** (💧🌱😊): spend well water on its drink *or* on one more crop. At bond 1 its **first trait** shows, e.g. *"hums with a flower next door"*: you start planting flowers beside it. |
| **Month 1: grown** | A full bush with its own colour, and it remembers things ("rain again! lovely"). A second trait appears, sometimes a quirk (*"shy: loves a corner"*). | **Two new verbs.** (a) **Blooms or hips:** pick the bloom now (🪙/🍯) or let it fade to hips (📖, plus a seed head toward its Relative step, the apple). (b) **Take a cutting:** you get a young rose that keeps one trait you choose. That's how you get a *second* rose that's still *this* rose's line. |
| **Month 3+: old friend** | Climbs a trellis, greets you first, comments on its neighbours ("the new lettuce is nervous"), and has seasonal moods. | **It shelters its neighbours:** plants next to it start with the 😊 petal already filled (visible: a little heart on their plot). You start **building the crop layout around it.** Two old friends side by side can now **cross** (end game). |
| **Year 1: elder** | A one-of-a-kind look (its colour from crosses, plus a keepsake from each season), and its journal page is full of its story ("bloomed the day you built the hive"). | **Mother plant.** Its cuttings start at *young* with two traits you pick. **Neighbours can ask for a cutting**, so your rose's line spreads round the street with your name on it. |

Rules this keeps: no decline ever, care only adds, gift size shows as visible blooms (no math), and each stage adds a *verb*, not just bigger numbers.

### 3. Depth model (every friend)
- **What grows:** life stage (look, plus one new verb per stage) · bond (only rises, through gifts taken and petals filled) · traits (3–4 per friend, one revealed per bond step) · gifts (one kind, then a choice of two) · abilities (cutting → shelter → cross → mother plant) · looks (size, colour, seasonal keepsakes).
- **Each kind has its own verbs:** rose = blooms/hips and company; lemon = slow, big coin gifts and a "zest" that boosts a neighbour's next harvest; mint = 📖 and it spreads into the next plot if you let it. So different kinds are different, not better or worse versions of one another.
- **Why your rose isn't my rose:**
  1. **Traits:** each friend gets its own hidden set when it sprouts, revealed over time.
  2. **Lineage:** cuttings carry traits you chose, and crosses add colour and a parent's trait.
  3. **Placement:** traits react to neighbours, so every layout brings out different things.
  4. **History:** its name, and the journal of what happened in *your* garden.

### 4. Getting more plants
- **Crops: unchanged.** The shop sells every unlocked kind, and the seed track (D29) unlocks new kinds.
- **Friend kinds: unchanged too.** A kind still comes from exactly one place: a parent's Relative step (D29). Once unlocked, its packet is in the shop like any crop.
- **Friend *individuals* can come from:** a shop packet (a fresh line) · a cutting (keeps a trait) · a neighbour's cutting (social, later) · a cross (later). These make *individuals and varieties*, not new kinds, so D29's "one source per kind" holds. Exception to decide: if crosses should make new kinds (KC's endless hybrid tree, idea #2), that's a deliberate second source for the end game (Q3).
- **Pacing:**
  - **Week 1:** 1–2 friends. Strawberry first (in the shop from the start), then rose, which comes from clover in days.
  - **Month 1:** 3–5 friends. The first herb friend, the first cutting, and the first tree opens (around week 2).
  - **Month 3+:** crosses, neighbour cuttings, and zone friends (a pond lily, a desert cactus).
  - **Year 1:** mother plants and sharing.

### 5. Making room, never killing
- **The porch** (a shelf of pots by the door): move a friend there to rest. It keeps its bond, traits, look and name, and says hello when you visit. It makes no gifts and its stage **pauses**; nothing drops. Bring it back any time a plot is free.
- **The choice stays because the porch is small:** 2 pots at first, more with a building knob `[PLACEHOLDER]`. Plots plus porch pots are always fewer than the friends you could have. So the question is "who's in the garden this season?", never "who dies?"
- **Other exits, all warm:**
  - **Cutting first:** before a friend rests, take a cutting so its line is never lost.
  - **Rehome to a neighbour** (later): it keeps growing in their garden, you can visit it, and it sends a postcard now and then.
  - **The journal page stays forever.**
- **No pressure to swap old for new:**
  - Old friends get **better**, not worse: the shelter, cutting, cross and mother-plant verbs only come with age.
  - A newcomer starts at day 1, so swapping a 3-month rose for a new apple tree costs you its shelter and crosses for months. That's a real tradeoff, not a cull.
  - Kinds don't sit on one efficiency ladder. An apple out-earns a rose in coins, but a rose isn't a coin plant.
  - Honest weak spot: a player chasing coins may still porch the rose. That's fine. It's a choice, and the rose waits happily.

### 6. One garden in a 5-minute check-in
1. **Look:** ready crops glow, and friends with a waiting gift bounce.
2. **Sweep:** one Harvest-to pass takes crops *and* friends' gifts.
3. **Replant around your friends:** this is where the friend game lives. Crops are the neighbours that friends' traits ask for ("a flower beside the rose"), and old friends shelter the crops next to them.
4. **One friend moment:** read a mood line, fill a petal if water allows, and maybe take a cutting.
5. Start a build or research, then done.
- **Guard rail (unchanged):** no friend-only screen or resource. Friends are plots that stay, and crops are plots that turn over. **Planting is the shared verb.**

### Questions for KC (follow-up)
1. **B+ as described** (let it stay as a choice, petals only on friends, life stages, porch)? Or something else?
2. **Porch:** OK that resting friends pause (no gifts, no stage progress, nothing lost)? Or should they give a small gift, which makes the porch less of a choice?
3. **Crosses:** make *varieties* of existing kinds (keeps D29's one source), or *new kinds* (your endless hybrid tree, a second source in the end game)?

## Two rules every option keeps
1. **Care only adds.** A plant's floor is today's plant. Care fills it *above* that. Skipping never wilts, shrinks or resets anything you earned.
2. **Gifts wait like ripe crops.** A friend holds one gift until you take it, then starts the next. No daily reset, no streak, no pile you lose by being away. (This is how fruit already works, `plants.md`.)

## A. Keep D29, add a light friend layer (baseline)
- **Identity:** the garden you have, plus faces and stories for the plants you know best.
- **5-minute check-in:** as today: harvest with Harvest to (🪙/🍯/📖), replant, pick seed heads, start a build or research. New: an Heirloom plant gets a face and a name, and 📖 writes its journal pages (the currencies proposal's placeholder).
- **Choices:** which plant to study next. Nothing else changes.
- **Longevity:** the journal adds a slow collection. Personality traits = journal pages. Hybrids and zones unchanged.
- **Currencies:** fit as already proposed (📖 finally has a late want).
- **Punishment-free:** trivially; there's no care.
- **Two-games risk: 2/5.** Mostly one game, but the journal lives in a tab, apart from the plots. It reads like a collection book, not friends.
- **Keeps:** everything (D29, D30, sim model). **Throws away:** nothing. **Size:** small.
- **Resembles:** a Pokédex or AC's museum: a book you fill. Ours fills from your own plants, but honestly the "friend" feeling is thin. Faces are not friendship.

## B. "One life": every plant is a friend; some lives are short ★
- **Identity:** every plant in a plot is an individual with a life. A radish lives an afternoon; an apple tree lives all year. What you harvest and what you keep are the same plants at different points.
- **How it plays:**
  - Every plant moves through **sprout → grown → settled**. Short-lived plants (most veggies and flowers) end at *grown*: you harvest or let them go to seed (D24/D29, unchanged).
  - Long-lived plants (fruit, herbs, trees, some flowers like rose) **settle in** after their first harvest. They keep the plot, make a gift on a timer (their regrow), and grow a **bond** that never goes down.
  - Every plant shows the same three **wish petals**: 💧 a drink, 🌱 fresh soil, 😊 company. Fill one and the next harvest or gift is visibly bigger (petals filled = gift size; no numbers to add). Petals belong to the current harvest, not the day, so nothing resets while you're away.
  - On a radish, petals are a small bonus you'll mostly skip. On a settled friend they're where the joy is. **One rule, felt differently by life length.**
- **5-minute check-in:**
  1. The garden shows who's ready. Friends with a waiting gift bounce a little.
  2. Harvest to 🪙/🍯/📖 as today; take friends' gifts in the same sweep (a gift goes to the same 🪙/🍯/📖 choice).
  3. Replant crops; choose any seed heads.
  4. Spend spare water: plant one more crop **or** give a friend a drink. (Water is the main limiter, D15, so this is a real trade.)
  5. Glance at a friend's wish (e.g. "would love lavender next door") and maybe act on it.
  6. Start a build or research; set the one pin. Done.
- **Choices (no solved pick):** water for a new crop or for a friend; which plot becomes a long-term friend (it gives the plot up for months); who sits next to whom (traits want certain neighbors, so layouts differ per garden).
- **Progression and longevity:**
  - Weeks: bond rises with each filled gift. Each bond step reveals a **personality trait** (KC's idea #3), a *preference*, not a stat: "hums when a flower is next door", "loves the rain batch", "shy: happiest in a corner". Each one is a placement choice, not a passive bonus.
  - Months: high-bond friends side by side can **cross** (KC's hybrid tree, #2): A × B → C, and C inherits one trait from each, so traits are the hybrid tree's variety without hand-writing every node. Solo vs social stays open.
  - **Terrain zones** (#1) become homes: the water lily friend wants the pond, a cactus friend wants the desert. A zone is a new set of friends with new wishes.
- **Currencies:** 🪙 looks: decorations a friend can enjoy (a bench fills 😊 for its neighbours; you choose which friend it sits by). 🍯 makes: honey treats as a friend's favourite gift. 📖 knows: notes reveal a trait sooner and write its journal page. Gifts feed all three.
- **Punishment-free:** petals start empty, not dropping; an unfilled gift is still a normal gift; bond only rises. Nothing to lose by being away a week.
- **Two-games risk: 2/5.** Same plot, same harvest sweep, same Harvest to, same water. The risk: if settled friends get their own screen or currency, it splits. Guard rail: **no friend-only resource and no friend-only screen** (a friend's card is just its plot details).
- **Keeps:** seed track (Relative steps still make new plants), buildings, research, harvest mode, one pin, D30 look (the plot gains a small face and 3 petals in the art slot). **Changes:** fruit/herbs/trees become settled friends (they already keep their plot); Heirloom becomes "a friend's line" (its seeds carry a trait). **Sim:** gifts are regrow (already modelled for fruit); petals add a water sink to model. **Throws away:** nothing big.
- **Size:** medium (petals + bond on every plot is small; traits and crosses are the big content, built later).
- **Resembles:** Hay Day / Stardew put crops and animals side by side as **two** loops. Ours is one loop: the animal *is* a long-lived crop. AC flowers cross by adjacency; ours cross by bond, and children inherit personality.

## C. The full tamagotchi garden (bold)
- **Identity:** a few plants, kept for months. No buy-plant-sell loop; friends' gifts are the whole economy.
- **How it plays:** ~6 plots, each with one friend. Friends grow through **sprout → young → grown → elder** over weeks. Each makes gifts on a timer; care (💧🌱😊) makes gifts bigger. New friends come from **cuttings** of your own friends or neighbours'.
- **5-minute check-in:** greet each friend (see its wish), fill wishes, collect gifts to 🪙/🍯/📖, start a build or research. Maybe 2–3 min with 6 friends.
- **Choices:** whose wish to fill with limited water; which friend to take a cutting from; where a new friend lives.
- **Longevity:** life stages, traits, crosses and zones carry all of it. Strongest attachment; but fewest things happening per visit.
- **Currencies:** gifts split three ways by friend type (flowers lean 🍯, veggies 🪙, herbs 📖). Fits, but the harvest choice gets narrower.
- **Punishment-free:** same two rules, but harder: with only 6 plants, "you didn't care for it" is very visible. Hard to keep cozy.
- **Two-games risk: 1/5** (only one system). The risk moves: **is it enough game?** The OGame timer feel shrinks to gift timers.
- **Keeps:** buildings, research, D30 look. **Throws away:** seed track (cuttings replace it), shop and selling, harvest mode as built, most of the sim model, D8's onboarding path (the radish tutorial). **Size:** big (a restart of the plant system).
- **Resembles:** Viridi (calm real-time succulents you water), Tamagotchi (we drop its neglect and death), Neko Atsume (check in, see who's happy, collect gifts). Ours adds bond, traits and crossing, but honestly C is the closest to "oh, this is X".

## Comparison
| | A layer | B One life ★ | C tamagotchi |
|---|---|---|---|
| Friend feeling | thin | strong for long-lived plants | strongest |
| Two-games risk | 2/5 | 2/5 (guard rail) | 1/5 |
| "Enough game" risk | low | low | high |
| Login-chore risk | none | low (gifts wait) | medium (care is the whole visit) |
| D29 / sim kept | all | almost all | little |
| Uses KC's end-game ideas | traits only | traits, crosses, zones | traits, crosses, zones |
| Size | small | medium | big |

## Recommendation: B
- It answers both of KC's points: friends give longevity (things deepen over months), and it's one game because a friend is just a plant that lives long.
- It fills the exact hole the sim found: something that keeps growing after the seed track ends, and a late want for 🍯 and 📖.
- It's D27's direction made warm: long-lived plants were already going to be our "mines". B gives them faces.
- Weak spot to watch: petals on 12+ plots could feel like a to-do list. If so, show petals only on settled friends.
- **Updated 2026-12-09, after KC's follow-up: B+.** Same core as B, plus:
  - "let it stay" is a choice after the first harvest
  - petals show only on friends
  - C's life stages, each adding a verb
  - the porch for making room

  C is out because KC wants to keep planting and harvesting. Details are in the Follow-up section near the top.

## Tiny playable test (a few days on a phone)
- **Slice:** in today's build, make **strawberry plus 2 new long-lived plants** (e.g. a rosebush and a potted lemon `[PLACEHOLDER: names, numbers]`) settled friends. Each gets: a face, 3 wish petals (💧 costs well water; 🌱 and 😊 are one tap each for now `[PLACEHOLDER: real sources]`), a gift that waits, a bond counter that only rises, and **one trait** revealed at bond 3 (e.g. rose "hums when a flower is next door": bigger gift with a flower beside it).
- **Out of scope:** crosses, zones, decorations, other traits.
- **Feelings to test:**
  1. Do I open the game to see *them*, more than my crops?
  2. Does it feel like one garden or two?
  3. After skipping half a day: does coming back feel nice, or like I owe them?
  4. Does the trait change where I plant things?

## Questions for KC
*(First round. Q1 and Q3 are mostly answered by the follow-up, and its three questions replace these. Q2 still stands.)*
1. Direction: **B** (one life), A (light layer) or C (full shift)?
2. Is "wishes that only add" OK in place of KC's happiness/soil/water stats that go up *and down*? I think draining stats can't be made cozy.
3. Should every plant show wish petals (one rule), or only long-lived friends (less busy)?

## Discussion
*(KC's pushback and replies go here.)*

**KC (2026-12-09), before picking a direction:**
- "If the shop goes away and there's only a handful of plants to pick from, we need real depth on each plant, and I don't see that yet. How is an early one-week-old plant different, in both personality and mechanics, from a month- or year-old plant? How and when do I get more plants? Do I kill plants to make room for more efficient ones?"
- "I still want to keep the garden feel of planting and harvesting if possible with the plant friends."

**Game designer:**
- Agreed on both. The original options showed the *system* but not a friend's *life*. That's the missing depth.
- Keeping planting and harvesting rules out C as written, so I've folded its best parts into B (now B+).
- The shop stays for crops. Friends are a handful of chosen long-lived plants, and each life stage gives them a new verb.
- Making room uses a small porch where friends rest (paused, never lost). Old friends get better with age, so keeping one is never an efficiency loss.
- Full answer: the "Follow-up (2026-12-09)" section near the top.

**KC, 2026-12-09 (round 2):**
1. **Likes the B+ direction.**
2. **Porch friends pause completely.** Maybe later an upgrade (paywall or deeper end game) lets
   them give gifts at ~10%, increasing. `[PLACEHOLDER: later]`
3. **Crosses: endless is the intention** (new kinds from crosses, KC's hybrid tree), not only
   varieties. This adds a second plant source in the end game, alongside D29's seed track.
4. **New idea: every plant can become a friend and a mother plant, each on its own lifecycle
   timeline.** E.g. a radish (day-1 crop) can become a mother plant within a week, a pumpkin in a
   month, a golden crop in a year (numbers arbitrary). Gift payout scales with the timeline.

**KC, 2026-12-09 (round 3):** "Before the designer folds this in, I want them to analyze my ideas.
Give pushback... be a ruthless analyst." New ideas:
4. **A graduated area for mature mother plants** (replacing or alongside the porch). Growing
   friends live in plots; at any point you can harvest a friend out for money, or let it grow to
   motherhood. Once mature it moves to the graduated area and frees the plot.
5. **Graduated-area capacity:** either uncapped, with upgrades whose cost gets "astronomically
   high" (like OGame mines: no upper limit, but eventually not worth it), or only one mother plant
   per variety (one radish, one corn...). KC leans uncapped.
6. **Two gardens (plots + matured area), and later terrain zones.** Is that too much? OGame has
   planets: the hardcore player manages many, the casual one or two; min-maxing exists but isn't
   required. "Can we do that too? Is both too many or okay?"

**Game designer:** critique of ideas 1–6 is in "Critique of KC's ideas (2026-12-09)" near the
top. Short version: the porch pause and one mother per kind hold up; fast mothers + a freed plot +
uncapped room make a runaway factory and remove the keep-or-not choice; selling a named friend
and a paid porch upgrade break earlier rules; endless crosses must be either procedural or
finite. Nothing folded in yet.

**KC, 2026-12-09 (round 4, answers to the critique):**
1. **Keeping a graduated mother costs persistent water**, drawn passively, so it isn't another
   plot to manage.
2. **"Harvest out for money" only before a plant becomes a named friend:** probably yes,
   negotiable.
3. **Crosses: finite varieties are OK, but near-endless *combinations*.** E.g. (numbers arbitrary)
   10 shop plants give 45 unique pair hybrids; each hybrid rolls a random personality and one of 6
   colours, so the combinations multiply. Like Pokémon egg breeding: casual players get fun random
   surprises; hardcore players can breed, mix and min-max toward the perfect combination.
4. **Monetization:** KC keeps raising paid ideas and wants them kept open as possible ideas, not
   shut down; the current rules may be too harsh. Asked whether a full monetization pass is
   planned once the game is complete.

**KC, 2026-12-09 (round 5):**
- **Personalities have mechanical value, with no one best for every plant.** A "solved"
  personality per plant is fine (competitive players seek the best; casual players think it's
  cute). E.g. a pumpkin wants personality A (shorter growth), a radish wants personality B (bigger
  harvest). The best pick depends on the plant, never one personality for all.
- **Breeding: ways to influence the odds, but not complete control.**
- **Monetization:** agents now log paid ideas in `design/monetization-ideas.md` instead of
  rejecting them; full pass later. Only firm line now: no paying for random rolls.

## Decision
Pending.
