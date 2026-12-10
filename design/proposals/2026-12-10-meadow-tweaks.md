# Meadow tweaks after play test 1: the word for "drinking", care as a choice, the near-full pouch

**Date:** 2026-12-10 · **By:** game designer · **For:** KC, PM · **Status:** proposal (KC decides)
**Questions:** [#45, #46, #47](../open-questions.md) · **Feedback:** KC batch 13, #123, #125, #126 in
[kc-feedback-l3.md](../ui/2026-12-09-kc-feedback-l3.md#batch-13-kc-2026-12-10-on-main-e0f0211-with-the-tutorial-triaged-by-the-pm-below-as-116126)
**Brief:** there's no brief for this pass. The PM's batch 13 triage stands in for one (each row says what's
wanted), under the B+ test brief ([2026-12-09-bplus-playable-test.md](../briefs/2026-12-09-bplus-playable-test.md)):
*"Keeping a plant feels like a choice, not a chore or a must."* The plan says care (#125) and the pouch (#126) are
where "is it a real choice?" failed in test 1.
**Related:** [B+ write-up](2026-12-09-plant-friends-bplus.md) (gifts and petals, line seeds),
[friends words](2026-12-11-friends-words.md) (P2, "Water" vs "drink"),
[watering sim](../sim/2026-12-11-watering-worth.md), [first hybrids](2026-12-09-first-hybrids.md) (seed scarcity).

These are three small questions, and they get one answer each. **No new mechanic is needed for any of them.**
#45 is words. #47 is one rule that splits a gift. #46 starts with two number runs, and the bold option is only a
fallback.

---

## 1. A better word than "drinking" (#123, #45)

**KC:** "I don't love 'drinking'. Any better ideas?"

**Where the word lives today** (so each set is checked against all of them):
| place | today |
|---|---|
| the switch in their details | `💧 Drink` \| `🌙 Rest` |
| the Meadow's and the Well's rail status | `5 of 8 drink` |
| the cups line | `💧 5 of 8 drinking` |
| the kind line | `Eager radish · Rooted · 💧 Drinking` |
| D73's state line | `Drinking: 1 💧/hr from your well. Their gift keeps growing.` |
| the Well's More info | `Everyone in the meadow: 1 💧/hr each. Napping and resting cost nothing.` |
| Who rests instead? | `All 5 cups are taken. Pick one to rest so Pip can drink.` |
| next in line | `Next to drink when a seat frees: Pip.` |
| the wake toast | `💧 Pip drinks; 🌙 Bean rests.` |
| put down roots | `to the meadow · 5 of 8 drinking` and `They keep giving gifts there while they drink` |

**What I think is wrong with it:** "drinking" names the cost (water leaving your well), not what the plant is
doing for you. And since S1 the word means two things: a strawberry is `Picked · waiting for a drink` (a one-off
tap you pay), while a rooted plant is "drinking" (a steady state you never tap). Dropping it from the Meadow
leaves "drink" with one meaning, the fruit's.

**Napping and resting** stay in every set. KC approved the wake flow ("wake button/flow seems good"), and D50 gave
napping its line. **An honest weak spot:** they're near-synonyms. Today the emoji (😴 / 🌙) and the state line
("the well is short" / you chose it) keep them apart, not the words. I wouldn't change that now, but it's worth
watching in test 2.

### Set A: Awake · Napping · Resting (☀️ 😴 🌙)
- **Identity:** a rooted plant is awake (growing your gift), napping (the well can't keep everyone awake) or
  resting (you let them).
- **How it reads:**
  | place | words |
  |---|---|
  | switch | `☀️ Wake` \| `🌙 Rest` |
  | rail / cups | `5 of 8 awake` / `☀️ 5 of 8 awake` |
  | kind line | `Eager radish · Rooted · ☀️ Awake` |
  | state line | `Awake: 1 💧/hr from your well. Their gift keeps growing.` |
  | Well More info | `Everyone awake in the meadow: 1 💧/hr each. Napping and resting cost nothing.` |
  | Who rests instead? | `All 5 cups are taken. Pick one to rest so Pip can wake.` |
  | next in line | `Next to wake when a cup frees: Pip.` |
  | toast | `☀️ Pip is awake; 🌙 Bean rests.` |
  | put down roots | `to the meadow · 5 of 8 awake` and `They keep giving gifts there while they're awake` |
- **What the player feels:** a meadow of sleepy and wakeful friends. Awake means "busy making your gift", asleep
  means "paused, nothing lost". It's the same picture a child would draw.
- **Phase:** every phase where the Meadow exists. Later it sets up a day-and-night look for the artist (#49) for
  free.
- **Pros:** it matches the verb the game already uses. There's a `Wake Pip now` button, `wakeMother`, and "rests
  instead", so the switch becomes the Wake | Rest pair players already know. All three words are about the
  plant's state, so the set reads as one family. Every string fits where `drink` fits today. It frees "drink" for
  the fruit.
- **Cons:** "awake" says nothing about water, so the cost lives only in the state line and the Well's More info.
  A player could miss why awake plants slow the well (the cups line still shows it). All three states are about
  sleep, so napping and resting lean even closer together. ☀️ may collide with a future Sunny personality's
  mark (the artist picks the mark).
- **Resembles:** villagers who sleep at night in Animal Crossing. **Different:** here sleep is a resource
  state you steer (who's awake shares the well), not a clock.
- **Size:** small (copy and one emoji).

### Set B: Sipping · Napping · Resting (💧 😴 🌙)
- **Identity:** keep the water picture but make it gentle. They sip a little from your well.
- **How it reads:** switch `💧 Sip` \| `🌙 Rest`; rail `5 of 8 sipping`; kind line `· Rooted · 💧 Sipping`; state
  line `Sipping: 1 💧/hr from your well. Their gift keeps growing.`; Who rests `…so Pip can sip`; next `Next to sip
  when a cup frees: Pip.`; toast `💧 Pip is sipping; 🌙 Bean rests.`
- **What the player feels:** small and calm. A sip is a trickle, which is exactly the mechanic: a small, steady
  upkeep.
- **Phase:** as A.
- **Pros:** the smallest change of meaning. The cost stays visible in the word, so nobody wonders where the water
  goes. It fits the cups picture already on screen. It's the right fix if what bothers KC is the tone ("drinking"
  sounds heavy or grown-up) rather than the meaning.
- **Cons:** if what bothers KC is the meaning (the word names a cost), "sipping" names the same cost. "Sip"
  sits close to the fruit's "drink", so the two water verbs stay neighbours. The switch's `Sip` is a weak verb
  for a button.
- **Resembles:** nothing in particular. It's a word choice.
- **Size:** small (copy).

### Set C (bold): no word for the normal state
- **Identity:** a rooted plant is just *there*, growing your gift. Only a pause gets a word.
- **Breaks the assumption** that all three states need a label. Being in the Meadow already means "growing my gift
  from your well" (that's what Rooted is), so naming it again in every line is noise. The water moves to the well's
  side of the picture: the **cups** are the well's, and a plant either has one or doesn't.
- **How it reads:**
  | place | words |
  |---|---|
  | switch | one button instead of two halves: `🌙 Let Pip rest`; while resting, `☀️ Wake Pip` (the button that exists for napping today) |
  | rail | `5 of 8 cups`, or only the exceptions: `😴 2 napping` (nothing when everyone has a cup) |
  | kind line | `Eager radish · Rooted` · `… · Rooted · 😴 Napping` · `… · Rooted · 🌙 Resting` |
  | state line | `Growing your gift · 1 💧/hr from your well.` |
  | Well More info | `Each plant in the meadow with a cup: 1 💧/hr. Napping and resting cost nothing.` |
  | Who rests instead? | `All 5 cups are taken. Pick one to rest so Pip gets a cup.` |
  | next in line | `Next to get a cup: Pip.` |
- **What the player feels:** the normal state is calm and unlabelled, the way a garden is. A word appears only
  when something is different, so napping and resting stand out more than they do now.
- **Phase:** as A. The quieter rail matters most late, with 8–10 rooted plants, when "8 of 10 drink" is a number
  you read every visit for nothing.
- **Pros:** it removes the problem word instead of swapping it. The rail and kind line get shorter (good at 390).
  The cups picture, which is already drawn, carries the cost on the well where the water lives. Napping and
  resting become the only state words, so they read as exceptions.
- **Cons:** it's a layout change as well as copy. The two-half switch (D73 relies on it for "same place, words
  change") becomes one button, and the artist has to agree. "Cups" becomes a real game noun that players must
  learn (today it's only in Who rests instead?). A rail showing only exceptions changes length, which the rail
  may not like. Showing "2 napping" each visit must stay calm and never read as a to-do (no red, no badge).
- **Resembles:** the "only show exceptions" habit of good dashboards. **Different:** it's applied to plants'
  moods, not alerts.
- **Size:** small to medium (copy, plus one switch becoming a button; artist).

### Recommendation for #45
**Set A (Awake · Napping · Resting) as the test word.** It costs the least, it matches the Wake verb KC already
liked, and it frees "drink" for the fruit. Names come last, so it only has to be clear for test 2, not final.
Keep **C's rail idea** (`5 of 8 cups`, or exceptions only) in reserve for when the Meadow holds 8+ and the rail
starts to feel like a counter (feeling 4). Pick **B** only if KC's objection is the tone, not the meaning.

---

## 2. Is care a real choice? (#125, #46)

**KC:** "Giving extra water to a plant seems like 'yea duh I'll do that it's basically nothing'. Does it scale or
grow?"

**Today:** a young or Grown plant on a plot can be watered once per gift. It costs a flat `2 💧` and gives
+½ portion (a 7-portion gift becomes 7.5) and +20 weight toward 🍯. Mothers have no care.

**Why it's "duh":** the sim measured break-even or better for every profile (+1 / +22 / +23 💧-eq over two weeks,
under 1% of income). So the answer is always yes, and the stakes are too small to feel either way. **It also
scales the wrong way:** a gift grows with your well (0.8 h of flow), but the cost is flat. At `+40/h` the
watering pays 1.14× its cost on paper, against 0.57× at the start. The longer you play, the freer it gets, which
is the opposite of what KC asked.

**What would make it a choice?** One yes/no care with a fixed price is a choice only if the price is
**big enough to feel** (it competes with planting) and the gain **doesn't settle it on value alone**. Then the
honey lean is the reason to say yes, and that depends on what you're saving for, so there's no solved pick. Both
numbers-only options aim for that. They differ in whether watering still grows the gift.

### C1 (numbers only): care with weight, scaled to your well (recommended to run first)
- **Identity:** watering is a real drink, priced in your well's time, and the gift grows to match.
- **How it plays:** the cost is a share of your well's flow, shown as plain 💧 on the button (`Water · 7 💧`).
  The gift grows more (+1 or +2 portions instead of ½), and the honey lean stays. Set it so the water is worth about
  what it would have grown as crops. Then "should I?" comes down to "do I want honey next, or that carrot's water
  now?" Starting point: `[20 min]` of flow for `[+2]` portions (7 💧 at +20/h, 13 💧 at +40/h; the gift goes
  7 → 9 portions, +29%). On paper that's 0.69× the cost, which the sim's crop rate (0.6–0.9 💧-eq per 💧) should
  bring to about break-even.
- **What the player feels:** the button costs something you notice (about a carrot's water), and the bundle
  visibly swells (+29%, not +7%). Saying yes is care you chose. Saying no isn't neglect, because nothing declines.
- **Phase:** early to late. It answers "does it scale?" with yes: the cost and the bundle both grow with your well,
  so it never drifts into free.
- **Pros:** numbers only (the gift already reads the well's flow, W3, so the cost can read it the same way). It
  answers both of KC's questions: it's a choice, and it scales. "I cared and it grew" survives, and grows
  (round 12's pick over "petals steer, never grow").
- **Cons:** the price on the button rises as your well grows, which could read as inflation ("why does watering
  cost more now?"). The gift also says more, which helps. A bigger per-care gain needs a check against round 12's
  line (a cared-for friend never outearns a crop plot). With one care kind it should hold (sim). With three it may
  not, so recheck when 🌱 feed and 😊 company arrive. The honey lean gets heavier, which slightly feeds #32
  (Meadow honey instead of flowers).
- **Resembles:** fertiliser in many farm games (pay for a bigger yield). **Different:** what you get is a
  *steer* (toward honey) of equal value, not a free bonus, and nothing decays if you skip it.
- **Size:** small (numbers, plus one formula like the gift's).

### C2 (numbers only): care steers, it doesn't grow
- **Identity:** watering doesn't make the gift bigger. It decides what the gift leans toward.
- **How it plays:** `portions ½ → 0`, the honey lean `[20 → 40]`, cost stays `[2 💧]`. The button says
  `Water · 2 💧 · their next gift leans to 🍯`. The gift label flips (`Mixed` → `Mixed, more honey`), and that's
  the whole effect.
- **What the player feels:** a small steering wheel. "I need honey for the Almanac, so I'll water Pip." On a day
  you don't need honey, you skip it, and you lose nothing.
- **Phase:** early to mid, while currencies bind one at a time. Late, when you want everything, it fades.
- **Pros:** the clearest choice: whether to water depends only on what you want next, never on value. The
  cheapest change (one number). It doesn't push friends toward outearning crops.
- **Cons:** **it reopens a round-12 call.** KC picked "+½ portion per petal" over "petals steer, never grow". It
  doesn't answer "does it grow?": it says no, on purpose. A player who doesn't care which currency they get never
  waters, so their young friends are passive again (P3's worry). A 2 💧 steer still feels like "basically
  nothing", just a different nothing.
- **Resembles:** nothing close. Steering a random reward's kind without raising its odds of value is ours.
- **Size:** small (numbers).

### C3 (bold, fallback only): pick one care per gift
- **Identity:** care is never yes or no. It's *which*: water (🍯), feed (🪙) or company (📖), one per gift.
- **Breaks the assumption** C1 and C2 share, that care is a single yes/no. The B+ design always meant three
  care kinds ("petals"); test 1 built one, and **a lone care can only be a yes or a no**. With three, and one per
  gift, the choice is a direction, and the right answer depends on what you're short of.
- **How it plays:** 💧 water from the well, 🌱 feed from the compost heap, 😊 company from a neighbour they like
  (placement), as designed. Each adds the same +½ portion and its own lean. Only one per gift: the petal mark shows
  which one they had.
- **What the player feels:** "What does Pip need from me this time?" A small, personal decision every gift that
  is never wrong.
- **Phase:** mid game, once compost and placement exist. Replayability: different personalities plus different
  needs give different habits.
- **Pros:** a real choice with no solved pick, as long as the three currencies stay equal in value (D27). It's
  the design's own plan, not a patch.
- **Cons:** **a rule change, and it needs two care kinds that don't exist** (compost, placement), so it can't fix
  test 2. KISS says it waits until C1 and C2 have been run. "One per gift" also removes the "fill all three" goal
  the B+ write-up had.
- **Resembles:** choosing a gift for a villager (Stardew). **Different:** the plant gives to you, and you only
  shape *what*. Nothing is liked or disliked, and nothing is lost.
- **Size:** medium to big (two care kinds).

**Not re-offered:** P3, no care at all (rejected with D50/D51). It stays the honest floor if every option fails,
but young plants would have nothing to do for days.

### Recommendation for #46
**Run C1 and C2 on the simulator, then pick.** My lean is **C1**: it's the only option that answers both halves of
KC's question (a choice, *and* it scales), and it keeps the bundle growing, which is the feeling round 12 chose.
C2 is the fallback if C1 can't find a cost that is break-even for every profile without passing round 12's line.
C3 waits for compost and placement, and only if both number runs fail.

---

## 3. A seed take that doesn't fit the pouch (#126, #47)

**KC:** "Take all 192 coins or only one seed. I wonder if taking seeds is all of them but if it's going to fill
the pouch then the remainder can be the rest of the gift? Or is that just part of the choice. Seems feel bad."

**Today:** a ripe rooted plant offers `Collect` or `Or take 3 🎃 seeds`. With 4 of 5 in the pouch the button says
`Or take 1 🎃 seed`, and taking it gives up the whole gift. **Pushback on "part of the choice":** a choice where
one side is a trap isn't a choice, it's a gotcha. The button is honest about the count, but it never says what
you give up, and the trade (a whole gift for one seed) is three times worse than the normal one.

**Numbers first?** Pouch 5 → 6 doesn't help, because partial takes still happen after you plant one or two. A
pouch with no cap removes the edge, but the [first hybrids](2026-12-09-first-hybrids.md) proposal leans on seed
scarcity ("keep only from pairing", pouch 5), and the cap is a planned knob. So I don't offer it as an option.
`perTap 3 → 1` removes partial takes but makes every take "a whole gift for one seed". Numbers can't fix this
one, and these three were checked by reasoning. A sim can't tell how a trap feels.

### P1: offer seeds only when all three fit (the PM's lean)
- **Identity:** the seed button exists only when it's a full, fair trade.
- **How it plays:** 3 or more free slots: `Or take 3 🎃 seeds`. Fewer: the button is replaced by a quiet line,
  `Pouch nearly full · plant a 🎃 seed to make room` (the seed a link to the tray, D40).
- **What the player feels:** no trap, nothing to judge. "Plant some first, then come back."
- **Pros:** the simplest rule and the simplest screen. It nudges you to plant your line's seeds, which is their
  point.
- **Cons:** with 4 in the pouch you must plant **two** before you may take seeds. Meanwhile her ripe gift holds,
  and her next gift doesn't start until you collect. That's a soft push to collect the gift you didn't want, which
  turns "I'd like seeds" into a small chore. It's also a blocked option: the player wanted seeds and is told
  "not yet".
- **Size:** small.

### P2: seeds that fit, and the rest of the gift (KC's idea; recommended)
- **Identity:** a seed always costs a third of the gift, whatever's in the pouch.
- **How it plays:** the take fills the pouch, and the share for the seeds that didn't fit stays in the gift you
  get. With 1 free slot: `Take 1 🎃 seed + 128 🪙` (⅔ of 192). With 2: `Take 2 🎃 seeds + 64 🪙`. Full pouch: the
  button shows `Pouch full`, disabled, as today. Her next gift starts either way. The subline keeps
  `Pip's pouch: 4 → 5 of 5`. Rounding: the gift's share is rounded to the nearest whole (16 🍯 × ⅔ = 11 🍯), never
  below 1.
- **What the player feels:** nothing is ever wasted. Both buttons are fair, and the comparison is right there on
  them (`192 🪙` vs `1 🎃 seed + 128 🪙`). No maths: the game did the split and shows the result.
- **Phase:** mid to late game, when pouches fill. Test 2's hybrid seeds share the same pouch rule, so it matters
  more then.
- **Pros:** the take is never blocked and never a trap. The price of a seed stays the same everywhere, which is
  the "simple comparison" KC's rules ask for. It's KC's own instinct. One small rule in `takeLineSeeds`.
- **Cons:** the button can show two things (seeds + a smaller gift), so it's longer. The artist checks it at 390.
  The PM's concern holds in part: a gift of an odd size is one more number on screen. I think it's fine because
  both numbers are on the buttons, side by side. A gift's currency is rolled, so the share is ⅔ of 🪙 *or* 🍯 *or*
  📖, whatever it rolled. That's fine, since the full gift shows its kind beside it.
- **Resembles:** change from a shop. **Different:** nothing to note.
- **Size:** small (a rule and a label).

### P3 (bold): choose seeds before the gift ripens, not at collect
- **Identity:** a rooted plant's next gift is either a gift or seeds, set while it ripens. The sweep just
  collects.
- **Breaks the assumption** P1 and P2 share, that the choice happens at the ripe gift. The B+ write-up's own
  rule says choices come *before* the gift, and "the sweep just collects" (Gifts and petals). The seed tap at
  collect is the one exception. With a small switch on the rooted plant (`Next: 🎁 gift` \| `🌱 seeds`), the ripe
  bundle simply *is* seeds or a gift. If the pouch can't take all three when it ripens, P2's split applies
  automatically.
- **What the player feels:** "Pip's making me seeds this time." It's anticipation of a specific thing, and a
  full sweep collects everything in one pass, with no stop to decide per plant.
- **Phase:** mid to late, with many rooted plants (a sweep of 8 doesn't stop 8 times). It's good for test 2, where
  the hatch also asks you to plan ahead.
- **Pros:** it fits the B+ principle, removes per-plant decisions from the sweep, and makes the pouch case
  disappear as a moment.
- **Cons:** **it reopens KC's step 6 decision** ("when a mother's gift is ripe, the player picks the gift or 3
  seeds"). It adds a second switch to a details card that already has Wake | Rest (#49 is redesigning it). It also
  loses the small pleasure of deciding with the ripe bundle in front of you.
- **Resembles:** setting a crafting station's output (many sims). **Different:** it's a plant's gift, chosen
  ahead, and nothing is lost if you never touch it.
- **Size:** small to medium.

### Recommendation for #47
**P2, KC's idea.** A seed always costs a third of the gift, so the trade is always fair and never blocked. The
pushback on the PM's lean (P1) is that it turns wanting seeds into "plant two first", while her next gift waits.
P3 is the better long-term shape if a sweep with many rooted plants ever feels like a stop-and-decide chore. Watch
for that in test 2, not now.

---

## Runs for the simulator (only #46 needs one)

Base: the built game through `src/game/` as in `tools/progression/watering.ts` (days 0–14; add day 30 if cheap,
because the well grows and a flat cost drifts). Profiles casual / regular / active. One friend (pumpkin), one
care per gift. Mixed-label threshold at 12 (friends words, agreed).

**Bots (all runs):** *never* waters; *always* waters; *need-aware* waters only when 🍯 is the currency it's
furthest from for its next planned spend (Almanac chapter, hive upgrade).

**Run 1: C1, care with weight.**
- cost `[10, 20, 30]` min of the well's current flow, rounded to whole 💧 (report the 💧 at +20, +30 and +40/h);
- gain `[+1, +2]` portions; lean `[20]`;
- controls: today (`2 💧`, ½) and a flat `[6 💧, +1½]` (to show whether scaling matters).

**Run 2: C2, steer only.** portions `[0]`, lean `[20, 40]`, cost `[2, 4]` 💧.

**Report per grid point:**
1. net 💧-eq per watering (gift gain − crop loss), and the two-week total vs *never*, per profile;
2. *need-aware* vs *always* vs *never*: time to the next honey spend, and total 💧-eq;
3. friend vs plot with one care per gift (round 12's line: never over 1.0×; flag over 0.9×);
4. gift label flips at lean 40 (Eager and Generous, threshold 12);
5. share of 🍯 from friends vs the hive (the #32 watch).

**What "not solved" means (pass):** for every profile, net per watering sits between about **−25% and +10% of its
cost** (value alone never says yes), *need-aware* reaches honey spends sooner than *never*, and *always* doesn't
beat *need-aware* on total. Within C1, prefer the smallest cost that passes. If no C1 point passes without going
over 0.9× a plot, C2 is the answer. If neither passes, C3 is the fallback.

No sim needed for #45 (words) or #47 (P2 moves no value: a seed's price is the same as today's full take).

## Follow-up to #46 after the care sim (2026-12-10)

**Sim:** [2026-12-10-care.md](../sim/2026-12-10-care.md). No C1 or C2 point passes my band. The three profiles
value one watering 50–120 points apart. The need-aware bot waters like *always* for casual and regular players and
like *never* for active players. Honey has no use once the Almanac is done (about day 14). C2 loses 30–160% of its
cost, so it's out.

**Pushback on my own test.** The band asked for one cost that is value-neutral for *every* profile. That's
stricter than KC's rule. "No solved pick" means the best answer must depend on how you play (D18), and the sim
shows it already does: casual and regular players should water, active players shouldn't. What's still missing
is a reason for *one* player to say no on some visits and yes on others. That needs a second use for the water
or a second thing to want, and the simulator is right that no number supplies either.

**#32 is tied in.** At d30, one cared-for plant already gives 21–27% of all honey with no care, and 32–38% with the
most care (+2 portions). Any option that keeps care as "water → more 🍯" deepens the path that skips flowers.
That's another reason the long-term fix shouldn't be a bigger honey lean.

**A note on "a honey sink after the Almanac":** it's a v2 problem that D29 already solves. D29's research has about
160 levels and about 23k 🍯 (tech tree §5), against v2's 18 levels. Honey stops running out of uses once slice 2 lands,
so we don't need a new sink. Test 2 is still v2, but it lives inside the first fortnight, so this doesn't touch it.

### F1 (numbers only): ship flat `6 💧 / +1½` for test 2
- The only point inside the band for every profile at d14 (+11 / −20 / −28). The answer differs by play style,
  which is D18's test. 6 💧 is a cost you notice (3× today), and the bundle grows about 21% (7 → 8½ portions), which
  you can see. It doesn't scale (+45 / +28 / −5 by d30), but test 2 ends before that matters.
- **Feels:** less "duh" and more "worth it for me". Watch in play whether it feels like care or like a tax.
- **Size:** small (two numbers). **#32:** about today's level; no worse than what test 1 shipped.

### F2 (a rule, garden-native, C3 lite): a second care with something you already hold
- **Identity:** water leans the gift to 🍯; **sharing a harvest** with them leans it to 📖. One care per gift.
- **How it plays:** a kept plant's Care box offers `💧 Water · 6 💧` or `🥕 Share a harvest`. Sharing gives them a
  ready crop from the bed (one you'd otherwise sell, send to the Hive or turn into notes); it's composted at their roots.
  Same +1½ portions either way; only the lean differs. Both use what's already in the game (water, a harvest). No
  compost heap, no new currency.
- **Feels:** "What does Pip need this time?" Saying no to water now has a reason (I'm sharing a harvest instead),
  and the answer moves with what you're short of.
- **Pros:** it's the B+ design's own three-care plan, started early with things that already exist (D29 compost can
  take over later). It splits care's honey, which eases #32.
- **Cons:** a new rule; KISS allows it because the sim showed numbers can't do it. In weeks 1–2 honey is nearly
  always short (sim §2), so water still wins most early visits; the choice really opens from about week 2. "One per
  gift" needs a line of teaching.
- **Resembles:** feeding a pet in many games. **Different:** you're steering what a plant gives back, not filling
  a hunger bar, and nothing declines.
- **Size:** small to medium.

### F3 (bold): care grows the plant, not the gift
- **Identity:** watering makes them grow up sooner. That's the most garden-true thing water does, and it answers
  KC's "does it grow?" literally.
- **How it plays:** watering (`6 💧`, once per gift) takes `[6 h]` of design time off their stage to Grown and to
  Rooted. There's no lean and no extra portions; the gift is personality only.
- **Why "no" has a reason:** rooting sooner frees the plot but takes a cup in the Meadow. With the well's cups full,
  a plant that roots sooner naps. And a player who likes them in the bed has no reason to rush them. The answer moves
  with the Meadow's room and your plans, not with value.
- **Pros:** it removes care's honey entirely (the cleanest fix for #32). Watering now *shows*: they're bigger
  sooner. It scales, because later kinds have longer stages, so the same watering matters more.
- **Cons:** it drops the only way to steer a gift (KC chose "+½ portion per petal" in round 12, and the lean since).
  Rushing plants into a full Meadow could feel like a trap unless the Care box says `Meadow: 0 cups free`. The
  stage numbers need a sim against the friend-vs-plot line.
- **Size:** small (numbers on an existing timer, plus one rule).

### Recommendation
**Test 2 ships F1** (flat `6 💧 / +1½`); it needs no new rule. **After test 2, F2**, with F3 as the bold alternative
for KC. F2 keeps "care steers the gift", which is the B+ design, and splits the honey. F3 is the better answer if KC
felt in test 2 that the stages, not the gifts, are what make a kept plant feel alive. Either way, the long-term fix
is a second thing to want, not a better number.

## Questions for KC
1. **#45:** Awake (A), Sipping (B) or no word for the normal state (C)?
2. **#46 (after the sim):** flat `6 💧 / +1½` for test 2; after it, F2 (a second care: share a harvest → 📖) or
   F3 (bold: care shortens their stages instead of growing the gift)?
3. **#47:** P2, the split gift (KC's idea), over the PM's P1?

## Discussion
*(KC's pushback and replies go here.)*

## Decision
Pending.
