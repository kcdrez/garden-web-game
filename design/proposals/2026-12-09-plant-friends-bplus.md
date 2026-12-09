# Plant friends B+: one clean write-up

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's step 1 (2026-12-09): fold everything decided so far into one B+ write-up · [original proposal, critique and rounds 2–5](2026-12-09-plant-friends.md) · [currencies](2026-12-09-queue-and-currencies.md) · [caps draft](../progression/caps-draft.md) · [end-game ideas](../progression/endgame-ideas.md) · D24, D27, D29, D30 · [pacing rerun](../sim/2026-12-09-pacing-rerun.md)
**Brief:** none yet (KC's rounds 2–5 stand in). All numbers and names are `[PLACEHOLDER]`.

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
- **Running short:** mothers that can't drink **nap** (gift paused, nothing lost). The newest naps first; swap who naps with a tap.
- **Guard rail:** the well always keeps **half its flow for planting** `[PLACEHOLDER: share]`. Mothers past that line nap. The crop game can never be drunk dry.

### Capacity: recommendation
**Uncapped, flat upkeep per mother, half-flow guard. No rising cost per mother, no one-per-kind rule.**
- KC leaned uncapped, and water does the capping: mothers ≈ (half your flow) ÷ upkeep. The limit is a visible line on the well, not an invisible cost curve (critique #5).
- deep_shaft is uncapped (caps draft) and needed "a use for surplus water". Mothers are that use; the exponential cost lives on the well, where it's an ordinary build.
- One per kind would block breeding: min-maxers need two pumpkins with different personalities.
- The collection goal survives anyway: a "mother of every kind" page in the journal (pride).
- **Fallback** if the sim shows runaway or 30+ mothers feel like a counter: visible beds, a few at a time (a building knob), never a cost curve.

## Breeding and personalities
- **Pair two mothers** (tap, tap). Both skip gifts while they pollinate (the cost). A seed waits like a gift.
- **The seed is planted in a plot like any crop.** When it sprouts you see what you got: the egg hatch moment, inside the planting loop.
- **What a pair makes:** same kind → that kind, new roll. Two of the **10 start kinds** → one of **45 hand-made hybrids** `[PLACEHOLDER: names, art; start with ~6]`. Hybrids pair only with their own kind (no hybrid-of-hybrid, so the set stays finite). Other seed-track kinds: same-kind pairing only `[PLACEHOLDER]`.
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
3. **Capacity:** uncapped + half-flow guard vs one per kind vs uncapped with no guard. Mothers owned at day 30/60/120 per profile; flag counts over ~20 `[PLACEHOLDER]`.
4. **Befriend vs crop:** is befriending ever always right or always wrong? Does it help casuals reach D19's 0.6×?

## Questions for KC
1. **Capacity:** uncapped with flat water upkeep and "the well keeps half for planting" (my pick), or one mother per kind?
2. **Breeding nudges by currency** (🍯 personality, 🪙 colour, 📖 hints): OK as the late want for all three?
3. **Hybrids:** only from the 10 start kinds (45), no hybrid-of-hybrid, only from pairing: OK?

## Discussion
*(KC's pushback and replies go here.)*

## Decision
Pending.
