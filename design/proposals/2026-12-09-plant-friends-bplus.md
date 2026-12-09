# Plant friends B+: one clean write-up

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's step 1 (fold everything decided into one B+ write-up), then rounds 6–8 · [original proposal, critique and rounds 2–5](2026-12-09-plant-friends.md) · [currencies](2026-12-09-queue-and-currencies.md) · [caps draft](../progression/caps-draft.md) · [end-game ideas](../progression/endgame-ideas.md) · D24, D27, D29, D30 · [pacing rerun](../sim/2026-12-09-pacing-rerun.md)
**Brief:** none yet (KC's rounds 2–8 stand in). All numbers and names are `[PLACEHOLDER]`.

**This pass (rounds 7–9):** colour is a blended tint; hybrid tiers are **finishes** · gifts are **one roll** for the whole bundle, tilted by personality and petals · gifts can **drop a free seed** · **layered disclosure** (label at a glance, exact odds one tap away) · rest a mother any time · dye pot leaning **nudge**. Old text: [Superseded](#superseded).

## Round 9 (2026-12-09)
**KC decided:** one roll for the whole gift · gifts can drop free seeds (KC's answer on line seeds) · dye pot: *probably* nudge (leaning, not final). KC's words: [Discussion](#kc-round-9-2026-12-09).

### 1. One roll per gift (decided, folded into the body)
- **Size** still comes from petals: `[PLACEHOLDER: 3 + 1 per filled petal]` portions.
- When the gift ripens, **one roll** on the gift odds picks its currency. The whole bundle is that currency: `🍯 ×4`.
- **The ripe gift shows what it is** (jar art, chip `🍯 ×4`). While it ripens, the chip shows the label (`mostly honey`). The surprise lands when you come back, not at the sweep.
- Petals do two jobs: a filled 💧 makes the gift bigger *and* more likely to be honey. So big gifts tend to land where you steered.
- **"No dud" holds for value:** every portion is worth the same at D27 rates. **It doesn't hold for need:** 5 notes when you wanted honey. That's the swing KC chose.
- **The real cost is drought.** Take a Curious plant (10% coins). The chance of 10 gifts in a row with no coins: about **1.5%** with 4 pieces rolled per gift, about **35%** with one roll per gift. That's fine *only because* crops cover needs (Harvest to picks the currency). Gifts stay a bonus, not a supply line.
- If the sim shows long droughts, fix it with a floor on base weights (`[PLACEHOLDER: no weight under 10]`) or through petals. Never with a pity timer or streak counter (banned).
- Hive full: a honey gift waits on the plant, whole, until there's room.

### 2. Free seeds: two models
| | (i) bonus seed on top | (ii) 🌱 as a 4th outcome |
|---|---|---|
| you get | the currency gift, plus *sometimes* a seed | a currency **or** seeds |
| no dud | holds: the seed is pure extra | breaks: seeds when your plots are full, or when you needed honey, feel like a miss |
| gift size | unchanged | unclear: does a 6-portion gift mean 6 seeds? That floods the picker |
| petals | unchanged | need a 4th petal, or seeds can't be steered |
| tables | +1 line (seed chance) | a 4th column for every personality |
| KC's one roll | adds a 2nd small roll (an honest tension) | keeps one roll |

**My pick: (i), a bonus seed.** It keeps every gift useful and leaves petals and tables alone. Its only cost is a second, tiny roll.
- **What drops:** a seed of *that plant's line*: same kind, its personality exactly, its colour ± the small shift. **Free seeds are line seeds** (one thing, not two). Friends and mothers both drop them. A hybrid drops hybrid seeds, which still come from a pairing lineage, so D29 holds.
- **The line-seed tap:** keep it for mothers (reliable, so min-maxers can plan around it). The drop is the surprise. (Q1)
- **Shop:** base seeds are cheap. A free seed is worth its personality and colour, not its coin price, so it only undercuts the shop at a high drop rate `[PLACEHOLDER: ~1 in 4 gifts]`.
- **Breeding:** seeds re-roll **colour only**. Personality is inherited; pairing stays the personality roll. **Selection:** plant 3 seeds and keep the closest shade, like real gardeners do. This could become the completionist's main source of colour re-rolls (see 4).
- **Plot pressure and currency fatigue:** seeds live in the seed picker under the plant's face ("3 left"), not in a new pocket. **Each line's pouch holds `[PLACEHOLDER: 5]`.** When it's full, no seed drops (the chip says "seed pouch full") and nothing is lost. This stops a hoard of 200 radish seeds.
- **Label:** the currency label is unchanged, plus `· 🌱 sometimes a seed` (the details show the %). The rule now uses "the lowest" outcome, so it covers 3 or 4 outcomes if KC picks (ii).

### 3. Dye pot (leaning: nudge)
The wording decides the hobby. Define "never past" as: **a shift that would overshoot stops on the swatch.** Then, once a line is within 4° of the target, an exact hit is likely (chance = (4° − gap) ÷ 4°). Without that rule, exact shades stay a lottery. I recommend the stop-on-swatch rule.

### 4. Random hue and completionists (honest critique)
- **One generation:** pair → seed → sprout (hours) → grow up to a mother so she can pair again (fast kinds 1 week, medium 2–4 weeks).
- **Reaching a target from the start hues:** about 3–5 generations of halving the gap, then a lucky last roll. Without the pot, landing in one of 256 shades (a ±0.7° slot) from a ±4° shift is about 1 in 6.
- **One exact shade ≈ 1–4 months of real time.** All 256, worked in parallel: **a year or more** for a dedicated player. That counts hue only, not saturation and brightness.
- **Verdict:** as written, it's a grind that only a hypothetical niche would love, and that niche needs a community that doesn't exist yet. The craft is good. The target is too sharp.

Options:
- **a. Journal colour wheel (a looser target):** a wheel of slices `[PLACEHOLDER: 72 slices of 5°]`. Any plant whose hue falls in a slice fills it. "Complete the wheel" becomes reachable, and exact shades stay a personal flex. Visible state, no math.
- **b. Free-seed selection** (from 2): more draws per generation, same craft.
- **c. Stop-on-swatch nudge** (from 3).
- d. A dye pot that sets the hue outright (late unlock): every completionist would use it, so shade breeding becomes a coin sink and a solved pick. Not recommended.
- e. A colour keeper that locks a hue: mostly unneeded. Mothers never decline, so a shade you find stays on her forever, and line seeds carry it ± the shift.
- f. Accept it as a niche goal: honest, but it makes the Reddit rainbow a dream for a handful of players.

**My pick: a + b + c.** Rough estimate: a 5° slice takes 2–3 generations, so **2–8 weeks per slice, with many slices in progress at once.** Long, but you can see the wheel filling. The sim checks this (Q7).
**Scope now: no.** The slice already leaves out the dye pot. One thing matters now: **colour should be visible at sprout.** It's the hatch moment, and it's what makes selection work later.

## Pitch
You still plant, harvest and sell. But any plant you like can be asked to stay: it gets a name and
a personality, gives gifts that wait for you, and grows up through stages that each change what you
do. Grown up, it becomes a **mother**: she frees her plot, gives seeds of her line, and pairs with
another mother to make a plant you've never seen, in a shade nobody else has. Nothing ever wilts.

## Core rules
1. **Crops stay.** Shop, planting, Harvest to, seed track: unchanged.
2. **"Let it stay" is a deliberate plot action** (like 🌾 Go to seed, D24). Harvest to never befriends. A ready plant can be harvested out *only until* it's named; after that its exits are warm: graduate, porch, (later) rehome.
3. **Care only adds.** Wish petals appear on friends in plots only. Unfilled petals = a normal gift.
4. **Gifts wait like ripe crops.** One gift held, no daily reset, no streak.
5. **Nothing declines.** Not stage, bond, gifts, or mothers, even when water runs short (they nap).
6. **Each stage adds a verb, not a bigger number.**
7. **One game:** no friend-only currency or screen. Every gift lands in the same sweep.
8. **Colour is cosmetic.** No mechanic ever depends on telling two hues apart.
9. **Numbers are opt-in.** Every hidden number has a glance label and a details view (see Layered disclosure).

## A plant's life
| stage | when (pumpkin) | what you *do* now |
|---|---|---|
| **Crop** | day 0, ready in 5 min | Harvest it (🪙/🍯/📖), seed it (🌾), or **let it stay** |
| **Friend** | days 0–7 | Named ("Pip"), personality shown (*Eager*). Collect gifts; **fill petals** to steer the next gift; read mood lines; quirks appear as bond rises |
| **Grown** | days 7–21 | Full size, colour fully shows. **Plant around it:** its personality reaches the plots beside it. Layout becomes the game |
| **Mother** | ~day 21, you pick when | "I think I'm ready." **Graduate** her: plot frees. She drinks water, gives gifts or line seeds, and can be **paired** |
| **Elder** | 1 year | Keepsakes, full journal page. Pride only, **no power** |

**Timelines by kind** (friend → mother): **fast** (radish, lettuce, sunflower, clover) ~1 week ·
**medium** (pumpkin, rose, strawberry) 2–4 weeks · **slow** (herbs, giant pumpkin, night jasmine,
trees) 1–3 months. Slow mothers aren't bigger, they do a different thing: **tree = nursery** (a
pairing beside her offers 2 seeds, keep one) · **night jasmine** (her pairings finish by the next
morning) · **herb** (her D29 `helps` reaches every plant of her line). Gifts and upkeep are the
same size for every kind, so a radish's head start buys nothing a tree can't match later.

## Friends and mothers
- **Befriending costs plot-time.** A friend's gifts are smaller than replanting crops there would earn: you're investing weeks of a plot in a line.
- **The mother garden** is a quiet place: no petals, no tasks, no adjacency (flavour only: neighbours chat). It grows a new bed as it fills (space, never a cost). Layout: UI designer (a strip at the garden's edge, not a 5th tab, fits D30).
- **Line seeds:** they grow ordinary crops that **carry the parent's personality** and her colour ± a small shift. That's how a mother pays off: through the crops you plant. Two sources: **(a) the tap:** instead of taking a mother's gift, tap her for a few seeds (a choice, never a roll; proposed, KC to confirm it stays alongside b); **(b) free drops (KC, round 9):** any friend's or mother's gift sometimes holds one seed of that plant's line, on top of the currency (designer's pick of model; see Round 9). Seeds re-roll colour only, so planting several and keeping the closest shade is a breeding tool. Shown only in the seed picker, under her face ("3 left"); each line's pouch holds `[PLACEHOLDER: 5]`, and when it's full no seed drops (nothing lost).
- **Water upkeep:** each mother drinks a flat amount from the well's flow: `+80/hr · mothers −30/hr`. **Capacity is uncapped** (KC, round 6): water is the limiter; tune numbers before any per-kind limit. **Guard rail:** the well always keeps half its flow for planting `[PLACEHOLDER: share]`; mothers past that line nap. Fallback if 30+ mothers feel like a counter: visible beds (a building knob), never a cost curve.
- **Napping and resting:** when water is short, the **newest** mothers nap first (😴, wakes on her own); a pairing in progress never auto-naps. Each mother's card has a 💧 / 🌙 switch: **rest her any time** (KC, round 7: yes, even when water isn't short, to free water for planting). Waking one when the line is full opens "Who rests instead?" with the drinking mothers' faces; your choice sticks. The well shows `mothers 8 of 10 drinking`. Napping and resting cost nothing: no gift, bond or stage lost.

## Gifts and petals
**A gift** is a ripe bundle on a friend or mother, like a ripe crop: never a currency, never held.
Its size is a number of **portions** `[PLACEHOLDER: 3 + 1 per filled petal]`, all in **one** currency.
When the gift ripens, **one roll** on that plant's **gift odds** picks 🪙, 🍯 or 📖 for the whole
bundle (KC, round 9). Portions of different currencies are worth the same at D27 rates, so no roll
loses value. A roll can still miss the currency you needed; crops (Harvest to) cover needs, and
gifts are a bonus. Sometimes a gift also holds a **free seed** of that plant's line `[PLACEHOLDER: ~1 in 4]`
(see Line seeds).

**Gift odds = personality weights + petal weights.** Each personality has base weights (sum 100);
each filled petal adds **+20** `[PLACEHOLDER]` to its own currency. Odds = weight ÷ total. Nothing
ever drops to 0%, and nothing needs clamping.
| personality (per-plant bonus) | 🪙 / 🍯 / 📖 base `[PLACEHOLDER]` | label |
|---|---|---|
| *Eager* (grows faster) | 50 / 40 / 10 (KC's example) | coins and honey |
| *Generous* (bigger harvest) | 34 / 33 / 33 | a bit of everything |
| *Thrifty* (less water) | 70 / 20 / 10 | mostly coins |
| *Sweet* (more honey) | 15 / 70 / 15 | mostly honey |
| *Curious* (more notes) | 10 / 10 / 80 (KC's "Excited" example) | mostly notes |
| *Sunny* (fills a neighbour's 😊) | 30 / 30 / 40 | a bit of everything |

| petal | filled by | tilts toward | why it fits |
|---|---|---|---|
| 💧 drink | well water (a tap) | 🍯 honey | water → nectar |
| 🌱 soil | a compost scoop (stays on the heap) | 🪙 coins | a sturdy, saleable plant |
| 😊 company | a neighbour it likes, or a Sunny neighbour (placement, free) | 📖 notes | it chats; you learn |
Example: Eager + 💧 → 50 / 60 / 10 of 120 = 42% / 50% / 8%; the label flips from "coins and
honey" to "honey and coins", and the bundle gets one portion bigger. Filling petals also raises bond.
Mothers have no petals: their odds are personality only.

**Where the choices are:** *before* the gift (which personality to keep or breed, which petals to
fill, who to plant beside whom), never at the sweep. **The sweep just collects:** any Harvest to
pass (🪙, 🍯 or 📖 picked) also takes every ripe gift as rolled; with no mode picked, tapping a
gift plant collects it. The mode steers crops only (D24 unchanged). While a gift ripens, its chip
shows the label, like D24's gain chips (`🎁 mostly honey`); once ripe, it shows what it is
(`🍯 ×4 · 🌱`). If the hive is full, a honey gift stays on the plant, whole and still bouncing,
until there's room; nothing is lost.
- **Not gambling:** no payment, every outcome useful, odds always shown, no streaks or pity timers. If droughts run long (one roll swings more than pieces did), the fix is a floor on base weights or petals, never a pity counter.
- **Trade-off to test:** personalities now have two jobs (a per-plant bonus and a gift tilt). Where possible the two point the same way (Sweet, Curious), so it reads as one idea; Eager, Thrifty and Generous don't. If testers can't hold both, drop the per-plant bonus for mothers or make the tilt follow the bonus.

## Breeding and personalities
- **Pair two mothers** (tap, tap). Both skip gifts while they pollinate. A seed waits like a gift; plant it like any crop; when it sprouts you see what you got (the hatch moment).
- **What a pair makes:** same kind → that kind, new roll. Two of the **10 start kinds** → one of **45 hand-made hybrids** `[PLACEHOLDER: start with ~6]`. **Hybrids of hybrids: yes** (KC, round 6); **depth beyond level 2 and how level-2 results are chosen: still undecided** (KC considering). Other seed-track kinds: same-kind only `[PLACEHOLDER]`.
- **Hybrids are sideways:** one feature from each parent (radish × pumpkin: pumpkin-sized, ready in minutes, thirstier). Never strictly better. Only from pairing, never the shop or seed track (D29).
- **Personality roll:** parents' personalities are likely; 🍯 **honey treat** makes one parent's much more likely; a "could be anything" chance `[PLACEHOLDER: ~1 in 5]`. 📖 **study the pair** shows the hybrid's silhouette and the odds. Tree nursery: 2 seeds, keep one. No real-money roll, ever.
- **Best personality depends on the plant:** pumpkin wants Eager (more pumpkins between visits), radish Generous, potato Thrifty, lavender Sweet, mint Curious. Now the gift tilt pulls too: a Curious pumpkin grows slower but brings notes. That's a real choice, not a solved pick.

## Colour: a tint system
**Art:** each sprite has negative space (body and petals) filled with the plant's colour. No unique
art per colour; test the fill across the whole spectrum on every sprite.
**A colour is three numbers:** hue (0–359°), saturation and brightness (0–100), shown as a swatch.
**Where colours come from:** shop and seed-track plants roll near their kind's natural hue (radish
red, sunflower yellow, lavender purple…) `[PLACEHOLDER: ± 20°]`. Pairing blends:
1. **Hue = the midpoint of the parents' hues the short way round the wheel, ± a small random shift** `[PLACEHOLDER: up to 4°]`. Red (0°) × yellow (60°) → orange (30°) ± 4°. Exactly opposite hues: either way round, 50/50.
2. **Saturation and brightness = the parents' average, each ± a small shift** `[PLACEHOLDER: up to 3]`, kept inside a readable band `[PLACEHOLDER: brightness 25–90]` so no plant vanishes into black or white. Pastel × pastel stays pastel.
3. **🪙 Dye pot** (an action on the pairing card; KC leaning toward this nudge, round 9, not final): pick a swatch. The shift still happens but always **toward that swatch, never past it**: a shift that would overshoot **stops on the swatch** (proposed definition), so a line within 4° of its target is likely to land on it. Patient players walk a line generation by generation toward an exact shade.
Line seeds' crops (tapped or dropped) take the parent's colour with the same small shift; no dye pot.
**Completionist target** (proposed, Round 9 §4): a journal colour wheel of slices `[PLACEHOLDER: 72 × 5°]` that fills as you grow hues, so "complete the wheel" is reachable; exact shades stay a personal flex.

**Tiers are finishes, not hues** (readable without colour vision; looks: UI designer) `[PLACEHOLDER]`:
**plain** (base kinds) · **two-tone** (level-1 hybrids: a second fill region in a lighter or
darker shade of the same hue, readable by contrast alone) · **shimmer** (level 2: a slow sparkle;
a static sparkle mark under reduced motion). If KC goes deeper than level 2, the ladder can add a
finish or stop at shimmer; either works with the tint system.
**Accessibility (KC, round 7):** full colour-blind support may not be solvable for a whole-spectrum hobby; accepted *because colour carries no gameplay*. Tier, kind and personality never rely on hue; details name the colour (`hue 31° · warm orange`).

## Neighbour influence
**Grown friends in plots** pass their personality to the plots beside them (and with it, that crop's flavour of bonus); mothers reach crops only through line seeds. The min-maxer's choice: graduate her now, or keep her in the plot to shape neighbours. **A plot touching two Grown friends: the player picks, and the pick sticks** (planting sheet shows the faces, last choice preselected; badge "Eager · from Pip"). One personality per crop. Rejected: strongest wins (a number), both stack (solved checkerboard), random.

## Layered disclosure
**The pattern:** every hidden number has two layers. **Glance:** a friendly label, art and plain
words, enough to play well. **Details** (a "more info" tap on the card): the exact numbers and how
each factor moves them (`Eager 50/40/10 → +💧 → 42/50/8`). No decision ever *needs* the details;
tutorials never point there. Min-maxers get their spreadsheet inside the game; everyone else never
sees a percentage.
**Why not leave it to data-mining:** a browser game is data-mined in a week anyway. Hidden numbers don't stay hidden; they move the best play to a wiki tab (outside the cozy game, stale after we retune) and casual players feel others know secret rules. Shown odds also keep random gifts honest: nothing works like a hidden-odds machine.
**Gift label rule** (implementable; thresholds `[PLACEHOLDER]`). Round each odd to a whole %, sort
high to low as A ≥ B ≥ … (ties in the order 🪙, 🍯, 📖, 🌱); C is the third and L the **lowest**
(with three outcomes, L = C). Take the first rule that fits:
1. A ≥ 60 → **"mostly A"** ("mostly honey")
2. C ≤ 15 → **"A and B"** ("coins and honey")
3. A − L ≤ 15 → **"a bit of everything"**
4. otherwise → **"a bit of everything, extra A"**; if A − B ≤ 5, **"…extra A and B"**
**Seed suffix** (model i, recommended): if the plant can drop a seed, add `· 🌱 sometimes a seed`;
if its pouch is full, `· seed pouch full`. With model (ii), 🌱 is just a 4th outcome in the rule above.
Every case falls into one rule; label and details use the same rounded numbers, so they never disagree.

**Where it applies:**
| thing | glance | details |
|---|---|---|
| gift contents | label while ripening; what it is once ripe (`🍯 ×4 · 🌱`) | odds, base + each petal's shift; seed chance; pouch count |
| gift size | bundle art grows | portions (base + per petal), value per portion |
| breeding (personality) | *likely* / *could be* faces | % per outcome; honey treat's change; "could be anything" % |
| breeding (colour) | a swatch strip of possible shades | midpoint, shift range, dye pot's direction |
| personality bonus | "grows faster" on the packet | `5:00 → 4:00`, stacked with Trick multipliers |
| neighbour influence | plot badge "Eager · from Pip" | which neighbours qualify, effect size |
| water and napping | `mothers 8 of 10 drinking` | upkeep per mother, half-flow line, who naps next |
| stage timing, bond | "I think I'm ready", mood lines | days to next stage; bond to next quirk |
| a plant's colour | the plant itself | hue / saturation / brightness, colour name |

## Currency fatigue (standing check)
Every feature answers "does this add something the player holds and counts?" Default: **no**: pay in 🪙🍯📖💧 or show it as state; a 5th pocket resource needs KC's sign-off. **This pass adds none:** gifts pay in existing currencies; free seeds live in the seed picker under the plant's face, capped per line (no new pocket, no top-bar count); finishes, colours and odds are state; dye pot, honey treat and study are actions paid in 🪙/🍯/📖. Scoops stay on the heap (fold 🌱 into 💧 if testers count them); line seeds live in the seed picker; a paired seed waits on the pair. **The top bar stays 🪙 🍯 📖 💧.** Roles: 🪙 **looks** (decorations, dye pot, keepsakes) · 🍯 **makes** (treats, hive crafts) · 📖 **knows** (study, journal, quirks sooner).

## A 5-minute check-in and D29
**Check-in:** look (crops glow, gift plants bounce with "mostly honey", a seed cracks) → one sweep takes crops (to the picked currency) and every gift (as rolled) → replant around friends → one friend moment (fill a petal, graduate, pair) → maybe "Let it stay" → a build or research, one pin.
**D29:** seed track, shop, buildings, research stay. Two deliberate plot actions (🌾 Go to seed, 💛 Let it stay); pairing is an end-game second source, hybrids only; well knobs gain a lasting use (upkeep); porch pots knob `[PLACEHOLDER]`.

## Smallest playable test
- **Slice (dev speed-up, phone):** radish, pumpkin; Let it stay; Friend with name, the 💧 petal and 2 personalities (Eager, Generous) with random gifts, chip label and details view; Grown sharing personality; mother garden with upkeep on the well; line seeds; one pairing (radish × pumpkin → one hybrid, two-tone) with blended tint colour.
- Colour visible from sprout (the hatch moment; also what makes seed selection work later).
- **Out:** porch, honey treat, dye pot, study, slow kinds, elders, other hybrids, level 2, free seed drops (add once one-roll gifts feel right), journal colour wheel.
- **Feelings:** Is "let it stay" a real choice? Do random gifts feel like a nice surprise or noise? Does anyone open the details view, and do casuals ignore it happily? Does a mother garden of 5+ feel like friends or a counter? Is the hatch (and its colour) a delight?

## What the simulator should check
1. **Mother timelines:** radish / pumpkin / apple at 1 / 3 / 10 weeks, flat gifts: does one kind always win or lose by day 30/60/120?
2. **Upkeep vs runaway:** mothers + uncapped deep_shaft. Crops should stay the bigger income share for regulars; planting stays worth doing.
3. **Capacity (uncapped only):** with vs without the half-flow guard; mothers owned by day 30/60/120; flag 20+ and same-kind stacks. Fixes are numbers, never a per-kind limit.
4. **Befriend vs crop:** ever always right or always wrong? Does it help casuals reach D19's 0.6×?
5. **Layout payoff:** good vs random layout `[PLACEHOLDER: target 10–20% better]`, never mandatory.
6. **Gift-odds balance:** does any personality × petal combo dominate (e.g. Thrifty + 🌱 as the best income)? Does each currency's in-flow stay in its D27 band? **With one roll per gift (round 9):** how long can a casual go without a needed currency (drought length), and does a base-weight floor fix it?
7. **Colour convergence:** generations and real days to (a) fill one 5° wheel slice and (b) land an exact shade (±0.7°), across four setups: no pot, the stop-on-swatch pot, free-seed selection (keep the best of N seeds), and both. Target: weeks per slice, not days or years.
8. **Seed flow (new):** free seeds per day vs plots free; how often pouches fill; do shop seed purchases collapse? Tune the drop chance before the pouch size.

## Still open / placeholders
- All numbers: timelines, gift portions and weights, petal +20, upkeep, half-flow share, personality sizes, "could be anything" chance, colour shifts and band, label thresholds, seed drop chance, pouch size, wheel slices, base-weight floor.
- Free seeds: bonus model (i) vs 4th outcome (ii); whether the line-seed tap stays. Dye pot: nudge leaning, not final; stop-on-swatch definition proposed.
- **Hybrid depth beyond level 2**, and how level-2 results are chosen (KC considering; earlier proposal of ~10–15 recipe pairs is one option, not decided). The finish ladder works with any answer.
- Names: personalities, hybrids, stages, finishes. When the mother garden opens (proposal: ~week 1). Rehome; terrain zones (later).
- 💰 logged in `design/monetization-ideas.md`: mother-garden cosmetics, paid rain barrel, extra porch pots. Treats, dyes and study are earned, never sold. Possible later: cosmetic finishes or frames (never colour odds).

## Superseded
- Petals all "make the next gift bigger" → each petal tilts the odds toward its own currency (+1 piece each).
- The sweep turns a gift into the currency of your choice → gifts are rolled; the sweep just collects; Harvest to steers crops only.
- 6 rolled colours per seed; tier palettes (plain / off / deeper hues, ~18 colours); shape cue for colour-blind players → continuous tint, blending, finishes as tiers.
- "Depth stops at level 2" (round 6 recommendation) → open, KC considering.
- Dye pot "makes a chosen colour likely" → shift goes toward the chosen swatch, never past it.
- Rest only when water is short → rest any time (KC, round 7).
- Gift = several pieces, each rolled (my round-8 pick) → **one roll for the whole gift** (KC, round 9).
- Line seeds only by tapping a mother → plus free seed drops from gifts (KC, round 9; model pending).
- Rainbow goal = exact shades only → proposed journal colour wheel of slices (Round 9 §4).
- Round 8 questions (gift shape, line seeds, dye pot strength) → answered in round 9.

## Questions for KC
1. **Free seeds:** a bonus seed on top of the currency (my pick: no gift ever misses, one small extra roll), or 🌱 as a 4th outcome of the one roll? And keep the mother's line-seed tap alongside (my pick: yes, it's the reliable one)?
2. **Completionists:** add a journal colour wheel of 5° slices as the rainbow goal (exact shades stay a flex), plus the stop-on-swatch dye pot? Or keep exact shades as the goal and accept it as a niche, year-long hobby? (No scope impact now.)
3. **Ripe gifts show their contents** (`🍯 ×4`) so the surprise comes when you return, not at the sweep: OK? (UI designer to style.)

## Discussion
### KC, round 6 (2026-12-09)
Decisions: water is the limiter (tune numbers before a per-kind limit) · breeding nudges per currency: open · hybrids of hybrids: OK (KC sees the finite-set concern, finds it fun). Asks: A. choose which mothers go without water · B. are gifts and petals defined? Watch **currency fatigue** · C. hybrid colours: standard → off colours (maroon, navy, magenta, macaroni orange) → next level · D. two Grown friends by one plot: pick or random?
**Designer reply:** folded into the body; colour tiers since reworked per round 7.

### KC, round 7 (2026-12-09)
- **Colour as a system, not unique art:** sprite negative space (and petals) filled with the plant's colour; test permutations; near-endless combinations, e.g. a 256-colour rainbow mother garden to share on Reddit.
- **Gifts randomized,** personalities (and maybe petals) tilting the odds (e.g. Eager 50/40/10, Excited 10/10/80).
- Rest a mother when water isn't short: **yes.** Stop hybrids at level 2: **still considering.** Colour-blind: may not be fully solvable for a whole-spectrum hobby; may not try if going heavy on colour.

### KC, round 8 (2026-12-09)
- Approved folding round 7 into this write-up.
- **How odds are shown:** a soft label like "mostly honey" alone stops min-maxers doing their thing. Wants layered disclosure: a friendly label at a glance, exact odds (and each factor's effect) in a details view, math opt-in, never required.

**Designer reply (rounds 7–8):** folded into Gifts and petals, Colour, Layered disclosure and the sim list; three questions above.

### KC, round 9 (2026-12-09)
- **Gift shape:** one roll for the whole gift.
- **Line seeds** (answered via an idea): "Gifts can drop free seeds — either additional on top of one of the other ones, or part of the same group so it's a chance of one of four."
- **Dye pot:** probably nudge.
- **Random hue:** "Issue with the random hue is completionists need to roll the die many times. That okay? A small community base that may never exist."
- Asked for analysis (critique, not agreement) of free seeds and of the random hue for completionists.

**Designer reply (round 9):** see [Round 9](#round-9-2026-12-09). One roll folded into the body; its real cost is currency drought (crops cover it; fix with weights, never pity timers). Free seeds: I recommend a bonus seed on top (keeps "no dud"), as line seeds that re-roll colour only, capped per line in the seed picker. Random hue: as written, an exact shade takes ~1–4 months and the full rainbow a year+, too sharp for a community that doesn't exist yet. I recommend a journal colour wheel of slices, free-seed selection and a stop-on-swatch nudge. None of it is in scope now.

## Decision
**Partial (KC, 2026-12-09):** round 6: uncapped mothers, water is the limiter, tune numbers before
any per-kind limit; breeding nudges per currency: open; hybrids of hybrids: OK. Round 7: rest a
mother any time: yes; colour as a tint system; random gifts tilted by personality (and petals).
Round 8: layered disclosure for odds. Round 9: one roll for the whole gift; gifts can drop free
seeds (model pending); dye pot leaning nudge (not final). Hybrid depth beyond level 2: open.
Everything else: pending.
