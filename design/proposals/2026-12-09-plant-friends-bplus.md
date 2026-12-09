# Plant friends B+: one clean write-up

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's step 1 (2026-12-09): fold everything decided so far into one B+ write-up · [original proposal, critique and rounds 2–5](2026-12-09-plant-friends.md) · [currencies](2026-12-09-queue-and-currencies.md) · [caps draft](../progression/caps-draft.md) · [end-game ideas](../progression/endgame-ideas.md) · D24, D27, D29, D30 · [pacing rerun](../sim/2026-12-09-pacing-rerun.md)
**Brief:** none yet (KC's rounds 2–5 stand in). All numbers and names are `[PLACEHOLDER]`.

## Round 6 (2026-12-09)
KC's input is in [Discussion](#discussion). **Decided (recorded, not re-argued):** water is the
only mother limiter (tune numbers before any per-kind limit) · currency breeding nudges: open ·
hybrids of hybrids: yes.

### A. Choosing who naps
- **Default (casuals never touch it):** when water is short, the **newest** mothers nap first.
  A pairing in progress never auto-naps (it would stall a seed you're waiting for).
- **The control: one tap on a mother.** Her card has a 💧 / 😴 switch. Waking a mother when the
  water line is full opens one sheet: "Who rests instead?" with the drinking mothers' faces. Tap
  one. Done. No priority list to sort, no re-doing it every day: **your choice sticks.**
- **On the well:** `mothers 8 of 10 drinking`. Tap → the mother strip, nappers shown asleep.
- **Two looks, one rule** `[PLACEHOLDER: icons]`: 😴 *napping* (water short; wakes on her own
  when the well grows) and 🌙 *resting* (you chose it; stays until you wake her).
- Napping still costs nothing: no gift lost, no bond lost, stage keeps.
- Rejected: drag-to-sort priority list (a chore, min-max busywork); random napping (feels unfair).

### B. Gifts, petals, and currency fatigue
**What a gift is:** not a currency. It's a ripe bundle sitting on a friend or mother, like a ripe
crop. The sweep turns it into 🪙/🍯/📖 (your choice, as with Harvest to). A mother's gift can
instead be taken as a few line seeds. **Undefined:** gift size, and how it compares to a crop.

**What petals do** (friends in plots only, never mothers):
| petal | filled by | effect |
|---|---|---|
| 💧 drink | well water (a tap) | next gift visibly bigger |
| 🌱 soil | a compost scoop (from the heap) | next gift visibly bigger |
| 😊 company | a neighbour it likes, or a Sunny neighbour (free; it's placement) | next gift visibly bigger |
- Petals belong to the current gift; they don't reset by day. Filling them also raises bond.
- **Honest gaps:** how much bigger; what "a neighbour it likes" is per kind; whether all three
  doing the same thing is boring (likely yes; flavour lines must carry it, or 😊 should do
  something else). Bond's exact role (it reveals quirks) is thin.

**Everything the player would hold under B+, as written:**
| thing | today | B+ as written | fix |
|---|---|---|---|
| 🪙 coins, 🍯 honey, 📖 notes | held | held | keep |
| 💧 water | held (well) | held | keep |
| 🌱 compost scoops | heap stock (tech tree) | also fills petals | stays on the heap, never the top bar |
| gifts | - | felt like a 5th thing | a **state** on the plant, swept into 🪙/🍯/📖 |
| petals | - | felt like tokens | a **state** on the plant |
| line seeds | - | a held stack | shown only in that plot's seed picker, under her face ("3 left") |
| paired seed | - | an item | waits on the pair like a gift; tap pair → tap plot |
| honey treat, dye pot, study | - | sounded like items | **actions** on the pairing card, paid in 🍯 / 🪙 / 📖 |
| bond, personality, colour, stage | - | info | states, shown on the plant |

**Result: the top bar stays 🪙 🍯 📖 💧, the same four as today.** Everything else is something
you *see* on a plant or building, never something you count in a pocket.
- If testers still treat scoops as a 5th currency: fold 🌱 into 💧 (two petals: drink, company).

**Standing check, "currency fatigue"** (added to this write-up; suggest the PM adopt it project-wide):
every feature must answer "does this add something the player holds and counts?" Default answer:
**no**. Pay in 🪙🍯📖💧 or show it as visible state. A 5th pocket resource needs KC's sign-off.

### C. Colour tiers for hybrids (KC's idea): honest take
**Pros:** "that's a hybrid" readable at a glance, no text; pride (a magenta in a neighbour's
garden makes you ask *how?*); a natural ladder: plain → off → deeper; cheap if colour is a tint.
**Cons and pitfalls:**
- **Colour-blind readability:** maroon vs red, navy vs blue, magenta vs pink are near-identical
  for many players (~1 in 12 men). Tier can't live in hue alone → add a **shape cue** (a leaf
  edge or sparkle: none / one / two) `[PLACEHOLDER: UI designer]`.
- **Clash with the colour roll:** B+ rolls a colour (6) per seed. Fix: **each tier has its own
  palette**; seeds roll within their tier's palette, and the dye pot picks within it too.
- **Palette size and art:** ~6 + 6 + 6 = 18 colours. Fine as tints; costly if each kind × colour
  is hand-painted. Tints first.
- **Power:** keep colour **cosmetic**. If colour carried power, the dye pot becomes mandatory and
  colour-blind players are at a disadvantage.
- **Finiteness:** colour doesn't bound the set; the pairing rule does. Open-ended hybrid-of-hybrid
  with unique results: 45 level-1 → up to ~1,000 level-2 pairs, then more. That's a wiki, and
  art we can't make.
**Recommendation:** yes to colour tiers, with:
1. **Depth stops at level 2.** Three palettes = three tiers; "the deepest colours" is the top.
2. **Level 2 comes only from specific recipe pairs** (~10–15 hand-made `[PLACEHOLDER]`). Other
   hybrid × hybrid pairs make one parent's kind, new roll (never a failed pairing).
3. **The journal is the wiki:** a silhouette grid per tier ("4 of 12 deep-colour plants
   found"); 📖 study reveals a recipe. Set size: 10 + 45 + ~12, all in-game and findable.

### D. Neighbour influence
**Plainly:** in B+, it's **Grown friends in plots** whose personality reaches the plots beside
them. Mothers live in the mother garden, away from plots; their personality reaches crops only
through **line seeds**. That gives min-maxers a real choice: graduate her now (water upkeep,
pairing, line seeds) or keep her in the plot a while longer to shape her neighbours.
**Mothers by adjacency in the mother garden?** My pick: **no.** It's the quiet place with no
tasks; adjacency there turns it into a second layout puzzle (two gardens again). Pairing stays
tap-tap with any two mothers. Flavour only: mothers side by side chat.

**A plot touching two Grown friends:**
| option | skill | phone | verdict |
|---|---|---|---|
| **Player picks** | layout + pick | 1–2 faces in the seed picker | ✅ |
| Strongest wins | needs a strength number | math | ✗ |
| Both stack | solved checkerboard layout, power creep | busy | ✗ |
| Random | none; reads like a roll | fine | ✗ |
**Recommendation: player picks, and the pick sticks.** The planting sheet shows the neighbours'
faces (plus the seed's own personality if it's a line seed), the last choice preselected. The
plot wears a small badge ("Eager · from Pip"). **A crop has exactly one personality**, never two.
If both neighbours agree, there's nothing to pick. Skill lives in the layout, not the tap.

### Sim updates (in the sim list below)
Q3 is now uncapped only; flag same-kind stacks and fix with numbers. New Q5: layout payoff
(a good layout should be noticeably better than a random one, never mandatory).

### Questions for KC (round 6)
1. **Resting by choice:** can players rest a mother even when water isn't short, to free water
   for planting (my pick: yes, same switch)? Or only choose who naps when short?
2. **Hybrid depth:** stop at level 2, with ~10–15 hand-made recipe pairs for level 2?
3. **Colour tiers:** cosmetic only, tier palettes, plus a shape cue for colour-blind players. OK?

## Pitch
You still plant, harvest and sell. But any plant you like can be asked to stay. It gets a name and
a personality, keeps its plot for a while, gives gifts that wait for you, and grows up through
stages that each change what you do with it. A grown-up plant becomes a **mother**: she moves to
the mother garden, frees her plot, and from then on gives seeds of her line and can be paired with
another mother to make a new plant you've never seen. Fast plants grow up in a week, slow ones in a
couple of months. Nothing ever wilts, and it's one garden: the same plots, the same sweep, the same
three currencies.

## Core rules
1. **Crops stay.** Shop, planting, Harvest to, seed track: unchanged.
2. **"Let it stay" is a deliberate plot action** (like 🌾 Go to seed, D24). Harvest to never befriends. A ready plant can be harvested out for money *only until* it's named. After that, its exits are warm: graduate, porch, (later) rehome.
3. **Care only adds.** Wish petals appear on friends in plots only. Unfilled petals = a normal gift.
4. **Gifts wait like ripe crops.** One gift held, no daily reset, no streak.
5. **Nothing declines.** Not stage, bond, gifts, or mothers, even when water runs short (they nap).
6. **Each stage adds a verb, not a bigger number.**
7. **One game:** no friend-only currency or screen. Every gift lands in the Harvest to sweep.

## A plant's life
| stage | when (pumpkin) | personality | what you *do* now |
|---|---|---|---|
| **Crop** | day 0, ready in 5 min | a sprout, eyes shut | Harvest it (🪙/🍯/📖), seed it (🌾), or **let it stay** |
| **Friend** | days 0–7 | named ("Pip"); personality shown: *Eager* | Take its gifts; **fill petals** (💧 well water, 🌱 a compost scoop, 😊 a neighbour it likes); read mood lines; quirks appear as bond rises |
| **Grown** | days 7–21 | full size, its colour shows | **Plant around it:** its personality reaches the plots beside it (an Eager pumpkin makes its neighbours' next crop Eager). Layout becomes the game |
| **Mother** | ~day 21, you pick when | "I think I'm ready." | **Graduate** her: plot frees. She drinks water, gives a gift *or* seeds of her line, and can be **paired** |
| **Elder** | 1 year | keepsakes, full journal page | Pride only: a look and a story. **No power** |

**How timelines vary by kind** (friend → mother, `[PLACEHOLDER]`):
- **Fast** (radish, lettuce, sunflower, clover): ~1 week. The week-1 friend.
- **Medium** (pumpkin, rose, strawberry, most flowers): 2–4 weeks.
- **Slow** (herbs, giant pumpkin, night jasmine, trees): 1–3 months. Nothing longer.
- **Slow mothers aren't bigger, they do a different thing** (examples):
  - **Tree mother = nursery.** A pairing beside her offers 2 seeds; you keep the one you like.
  - **Night jasmine = night pollinator.** Her pairings always finish by the next morning visit.
  - **Herb mother:** her help (D29 `helps`) reaches every plant of her line, not just one pot's plots.
- Gifts and upkeep are the **same size for every kind** of mother, so the head start a radish gets buys nothing a tree can't match later.

## Friends and mothers
- **Befriending costs plot-time.** A friend's gifts are smaller than replanting crops in that plot would earn. You're investing weeks of a plot in a line, not getting free income.
- **The mother garden** is a quiet place: no petals, no tasks. Mothers' gifts join the same sweep. It grows a new bed as it fills (space, never a cost). Layout: UI designer's call (a strip at the garden's edge, not a 5th tab, would fit D30).
- **Each gift: currency or line seeds.** Sweep it to 🪙/🍯/📖, or tap her for a few seeds of her line. Line seeds grow ordinary crops that **carry her personality** (Generous radish seeds → bigger radish harvests). That's how a mother pays off: through the crops you plant.
- **Water upkeep:** each mother drinks a flat amount from the well's hourly flow, shown on the well: `+80/hr · mothers −30/hr`. Passive, nothing to manage.
- **Running short:** mothers that can't drink **nap** (gift paused, nothing lost). The newest naps first; the player chooses who naps with one tap (see Round 6, A).
- **Guard rail:** the well always keeps **half its flow for planting** `[PLACEHOLDER: share]`. Mothers past that line nap. The crop game can never be drunk dry.

### Capacity: recommendation (KC agreed in round 6: water is the limiter; tune numbers before any per-kind limit)
**Uncapped, flat upkeep per mother, half-flow guard. No rising cost per mother, no one-per-kind rule.**
- KC leaned uncapped, and water does the capping: mothers ≈ (half your flow) ÷ upkeep. The limit is a visible line on the well, not an invisible cost curve (critique #5).
- deep_shaft is uncapped (caps draft) and needed "a use for surplus water". Mothers are that use; the exponential cost lives on the well, where it's an ordinary build.
- One per kind would block breeding: min-maxers need two pumpkins with different personalities.
- The collection goal survives anyway: a "mother of every kind" page in the journal (pride).
- **Fallback** if the sim shows runaway or 30+ mothers feel like a counter: visible beds, a few at a time (a building knob), never a cost curve.

## Breeding and personalities
- **Pair two mothers** (tap, tap). Both skip gifts while they pollinate (the cost). A seed waits like a gift.
- **The seed is planted in a plot like any crop.** When it sprouts you see what you got: the egg hatch moment, inside the planting loop.
- **What a pair makes:** same kind → that kind, new roll. Two of the **10 start kinds** → one of **45 hand-made hybrids** `[PLACEHOLDER: names, art; start with ~6]`. ~~Hybrids pair only with their own kind (no hybrid-of-hybrid).~~ KC, round 6: hybrids of hybrids are OK; proposed shape in Round 6, C (level 2 from recipe pairs only, colour tiers). Other seed-track kinds: same-kind pairing only `[PLACEHOLDER]`.
- **Every seed rolls** a personality (6) and a colour (6). Kinds × personalities × colours = hundreds of combinations from a finite set.
- **Hybrids are sideways:** each takes one feature from each parent (radish × pumpkin: pumpkin-sized, ready in minutes, needs more water). Never strictly better than both parents.
- **Hybrids come only from pairing** (and hybrid mothers' line seeds). Never the shop, never the seed track, so "seed it or breed it?" can't arise (D29).

**Influencing the odds, never controlling them.** The pairing card shows *likely* / *could be*, never percentages:
- Parents' personalities are the likely outcomes. Two Eager parents → Eager likely.
- 🍯 **Honey treat** to one parent: her personality becomes much more likely.
- 🪙 **Dye pot** by the pair: a chosen colour becomes likely.
- 📖 **Study the pair** before pairing: shows the hybrid's silhouette and the likely list (the hint system).
- Tree nursery: 2 seeds, keep one.
- There's always a "could be anything" chance `[PLACEHOLDER: ~1 in 5]`. No real-money roll, ever.

**Personalities: best depends on the plant** (6, `[PLACEHOLDER: names, sizes]`; results shown on the packet, no math):
- *Eager* grows faster · *Generous* bigger harvest · *Thrifty* less water · *Sweet* more honey · *Curious* more notes · *Sunny* fills a neighbour's 😊 petal.
- **Pumpkin wants Eager** (5 min → ~4 min fits more pumpkins between visits). An Eager radish saves 3 seconds: charming, barely useful.
- **Radish wants Generous** (it's grown so fast that only size matters). **Potato wants Thrifty** (80 water a planting).
- **Lavender wants Sweet**, mint wants Curious. A "wrong" roll is still a real bonus, just a small one, and the quirk lines make every roll a character.

## A 5-minute check-in
1. **Look:** ready crops glow, friends and mothers with a gift bounce, a seed hatching shows a crack.
2. **Sweep:** one Harvest to pass takes crops, friends' gifts and mothers' gifts.
3. **Replant around friends:** neighbours they like, Grown friends' personalities on the plots beside them, line seeds where you want that personality.
4. **One friend moment:** fill a petal, read a line, graduate someone who's ready, or start a pairing.
5. **Maybe a new friend:** "Let it stay" on one ready crop.
6. Start a build or research, set the one pin. Done.

## How it fits D29
| | stays | changes | goes |
|---|---|---|---|
| **Seed track** | Relative → Trick → Heirloom; ~2 months; one source per *base* kind | Two deliberate plot actions now: 🌾 Go to seed (learn the kind) and 💛 Let it stay (raise an individual) | - |
| **Plant sources** | Shop + Relative steps | Pairing = an end-game second source, hybrids only | - |
| **Buildings** | all knobs, one builder slot | Well knobs get a lasting use (upkeep); compost scoops also fill 🌱 petals; porch pots knob `[PLACEHOLDER]` | - |
| **Research** | chapters, milestones, % boosts | none needed now; maybe later a 📖 chapter for study | - |
| **Earlier B+ drafts** | porch, stages, petals | every kind can be a friend | "a handful of long-lived friends only"; hand-written traits per kind (now 6 shared personalities + flavour quirks); cuttings (now line seeds); crossing in plots; mothers at year 1 |

## Currencies (roles kept, all game)
- 🪙 **looks:** decorations, dye pots (colour odds), a mother's keepsakes.
- 🍯 **makes:** honey treats (personality odds), hive crafts.
- 📖 **knows:** study a pair (hints), journal pages, quirks revealed sooner.
- Gifts and line-seed crops feed all three through Harvest to. Breeding gives each one a want that grows with the player.

## Critique issues → fixes
| issue (critique) | fix | residual risk |
|---|---|---|
| 🔴 Flat value vs timeline (#1) | Timelines 1 wk–3 mo; mothers same size for every kind; slow kinds differ in role | A role (nursery) may be wanted by all. Sim |
| 🔴 Flips D27 (#1) | Mother income per water < crops'; long crops still pay best | Generous radish line seeds could make radish strong. Sim |
| 🟠 Year-long trap (#1) | Elder = pride only | Some players never see it (fine) |
| 🟠 Content × every kind (#1) | 6 shared personalities; per kind = stage art + lines; ~6 hybrids first | Still many lines to write |
| 🟡 Dilution (#1) | Befriending costs plot-weeks and is deliberate | Duplicate radishes still feel samey |
| 🔴🟠 Paid / % porch (#2) | Full pause; upgrade logged 💰, not designed | Revisit in the monetization pass |
| 🔴 Endless vs hand-made (#3) | Finite kinds; combinations from personality × colour | 45 hybrids is big; ship few |
| 🟠 Discovery, power creep, one source (#3) | 📖 study hints; no failed pairings; sideways hybrids; hybrids only from pairing | Min-maxers will make a wiki (fine) |
| 🔴 Graduation deletes the choice; factory (#4, interaction) | Plot-weeks to befriend + water upkeep forever + half-flow guard | 12 radish mothers a week, if water allows. Sim |
| 🔴 Selling a named friend (#4) | Harvest-out only before naming | Negotiable per KC |
| 🟠 Conveyor feel (#4) | Weeks as a friend; layout around it; graduation is a moment | Real risk on fast kinds; test |
| 🟠 Invisible wall (#5) | The limit is a line on the well | Players may still ask "is one more worth it?" |
| 🟠 Two gardens, phone space (#6) | Mother garden: no tasks, same sweep, not a tab | UI designer to solve |
| 🔴 Many or felt | Plots hold the felt few; mothers are a quiet collection | 30+ mothers may read as a counter. Test |

## Still open / placeholders
- All numbers: timelines, gift and upkeep size, half-flow share, personality sizes, "could be anything" chance.
- Names: personalities, hybrids, stages.
- When the mother garden opens (proposal: when the first friend is ready, ~week 1).
- Rehome to a neighbour; terrain zones (later, as different friends and wishes, not more plots).
- Personality × Trick multipliers stack: show only results; sim the combined size.

## 💰 Monetization ideas logged
Added to `design/monetization-ideas.md`: mother-garden cosmetics; a paid rain barrel for upkeep;
extra porch pots. Already there: porch gifts while resting. Firm line applied here: treats, dyes
and study are earned in game, never sold.

## Smallest playable test
- **Slice (dev speed-up, phone):** radish (fast), pumpkin (medium); Let it stay; Friend with name, one petal (💧) and 2 personalities (Eager, Generous); Grown sharing its personality with neighbours; mother garden with the upkeep line on the well; line seeds; one pairing (radish × pumpkin → one hybrid) rolling personality + 3 colours.
- **Out:** porch, honey/dye/study nudges, slow kinds, elders, other hybrids.
- **Feelings:** Is "let it stay" a real choice? Does a mother garden of 5+ feel like friends or a counter? Is the hatch a delight? Does upkeep feel like a cozy trade or a tax? One garden or two?

## What the simulator should check
1. **Mother timelines:** radish / pumpkin / apple at 1 wk / 3 wk / 10 wk, flat gifts. Cumulative output at day 30/60/120 per profile: does one kind always win, or one always lose?
2. **Upkeep vs runaway:** mothers + uncapped deep_shaft. Share of income from crops vs mothers by month (crops should stay the bigger share for regulars), stock pile-up, and whether planting stays worth doing.
3. **Capacity (uncapped only, KC round 6):** uncapped + half-flow guard vs uncapped with no guard. Mothers owned at day 30/60/120 per profile; flag counts over ~20 `[PLACEHOLDER]` and same-kind stacks (e.g. 15 radish mothers). Fixes are number changes (upkeep, half-flow share), never a per-kind limit.
4. **Befriend vs crop:** is befriending ever always right or always wrong? Does it help casuals reach D19's 0.6×?
5. **Layout payoff:** with "one personality per crop, player picks between neighbours", how much does a good layout beat a random one? Target: noticeable, never mandatory `[PLACEHOLDER: ~10–20%]`.

## Standing checks
- **Currency fatigue** (KC, round 6): the top bar stays 🪙 🍯 📖 💧. Every feature must say whether it adds something the player holds and counts; the default is no (pay in existing currencies, or show it as visible state on a plant or building). A 5th pocket resource needs KC's sign-off.

## Questions for KC
*Round 1 questions below were answered in round 6; open ones are in Round 6 at the top.*
1. **Capacity:** uncapped with flat water upkeep and "the well keeps half for planting" (my pick), or one mother per kind?
2. **Breeding nudges by currency** (🍯 personality, 🪙 colour, 📖 hints): OK as the late want for all three?
3. **Hybrids:** only from the 10 start kinds (45), no hybrid-of-hybrid, only from pairing: OK?

## Discussion
### KC, round 6 (2026-12-09)
**Decisions:**
1. **Capacity:** water is the limiter. Multiple mothers of one kind are fine until proven broken.
   Adjust numbers before ever adding a per-kind limit.
2. **Breeding nudges as each currency's late-game want** (🍯 personality treat, 🪙 dye pot,
   📖 hints): open to the idea.
3. **Hybrids of hybrids are OK.** KC gets the finite-set concern but finds it fun.

**Asks:**
- A. "Can players choose which mothers don't get water if the max is reached? They should be
  able to."
- B. Are gifts and petals defined? What do they actually do? Worried about **currency type
  fatigue** (coins, honey, notes, water, petals, gifts, line seeds, treats, dye, compost…).
  Flagged as a concern to watch for.
- C. Hybrid colours: standard kinds get standard colours; hybrids (level 1) get off colours
  (maroon, navy blue, magenta, macaroni orange…); hybrid-of-hybrid (level 2) gets the next level
  of off colours, "or something like that". Wants feedback.
- D. Likes "mothers influence the plot next to them" as the control min-maxers use. "If two are
  next to one plot, do you pick one or random between the two?"

**Designer reply:** see [Round 6](#round-6-2026-12-09) at the top.

**KC, 2026-12-09 (round 7):**
- **Colour as a system, not unique art:** sprites have negative space that fills with the
  plant's colour (same for petals). Needs testing across permutations, but no unique art per
  colour. Opens the door to near-endless combinations: e.g. someone could build a mother garden of
  256 colours in rainbow order, a good visual to share (Reddit etc.).
- **Gifts randomized on reward,** with personalities or other effects influencing the drop rate
  (e.g. Eager 50/40/10%, Excited 10/10/80%). Petals could influence the odds too.
- Q1 (rest a mother when water isn't short): **yes.**
- Q2 (stop hybrids at level 2): **still considering options; not decided.**
- Q3 (colour-blind): may not be fully solvable when the intent is the whole colour spectrum;
  might be something we don't try to solve if going heavy on colour.

## Decision
**Partial (KC, 2026-12-09, round 6):** uncapped mothers, water is the limiter, tune numbers before
any per-kind limit; breeding nudges per currency: open to it; hybrids of hybrids: OK.
Everything else: pending.
