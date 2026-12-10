# Plant friends B+: one clean write-up

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's step 1 (fold everything decided into one B+ write-up), then rounds 6–10 · [original proposal, critique and rounds 2–5](2026-12-09-plant-friends.md) · [currencies](2026-12-09-queue-and-currencies.md) · [caps draft](../progression/caps-draft.md) · [end-game ideas](../progression/endgame-ideas.md) · D2, D24, D27, D29, D30 · [pacing rerun](../sim/2026-12-09-pacing-rerun.md)
**Brief:** none yet (KC's rounds 2–10 stand in). All numbers and names are `[PLACEHOLDER]`.

**This pass (round 16):** currency timing, when 🍯 and 📖 become useful and earnable (KC's L3 feedback #26 and #32); see [Round 16](#round-16-2026-12-09-currency-timing). **Round 15 (decided):** gift size, urgent (KC's L3 feedback #24 and the locked-currency note); see [Round 15](#round-15-2026-12-09-gift-size). **Round 14b:** the [personalities sim](../sim/2026-12-09-bplus-personalities.md) on round 14's variants; final numbers, a restated solved-pick line, the casual target. **Round 14:** personality and layout numbers after the [layout sim](../sim/2026-12-09-bplus-layout.md). Round 13 (decided): water by numbers, one shared well. Round 12 (decided): 12 h gifts · ½ portion per petal · layout rerun with matching · droughts accepted. Rounds 9–10: one roll per gift · free seeds on top · ripe gifts show contents · colour random early, exact late · mother garden as a canvas. Old text: [Superseded](#superseded).

## Round 16 (2026-12-09): currency timing
**From:** KC's play after run B ([L3 feedback, batch 3](../ui/2026-12-09-kc-feedback-l3.md), verbatim):
- **#26:** "not sure if adding as notes should come so soon. you dont need notes until herbs, and you need honey too so you shouldnt be able to add notes until you at least have something to spend it on. specific timing needs analysis."
- **#32:** "there still seems to be a path that you can take by putting things into the meadow and getting honey gifts without ever learning or using flowers. need some design work on this still i think but at least the numbers arent as crazy."

**Direction:** KISS (numbers and ordering first, sim-tested; a new rule only if numbers fail). Both points are about *when each currency becomes useful and earnable*, so they're answered together. **Brief:** [B+ playable test](../briefs/2026-12-09-bplus-playable-test.md). Builds on D24, D26 ("the Almanac opens when the beehive finishes building … one new thing at a time"), Round 15 (gifts = `[0.8 h]` of well flow, 1 🍯 = 1 📖 = `[12]` 🪙, Let it stay opens with the hive). Tags: **[order]** = move an existing unlock trigger · **[number]** = tune an existing value · **[rule]** = new mechanic (fallback only).

### Today's early-game order (the build, design pace)
| step | what opens | 🍯 has a use? | 📖 has a use? |
|---|---|---|---|
| 1. Start | radish, plots, crops → 🪙 | – | – |
| 2. First 🎃 pumpkin harvested | the hive can be built (100 🪙, 10 min) | – | – |
| 3. **Hive built** | **four things at once:** flowers → bees (🍯), the Almanac, Harvest to 📖, 💛 Let it stay (R15 U1) | **yes:** Bees 1 / Soil 1 / Water 1 cost 5 🍯, 0 📖 | **no:** every level 1 costs 0 📖 |
| 4. First level learned in 🌱 Soil or 💧 Water | the next page shows Soil 2 / Water 2: 15 🍯 + **20 📖** | yes | **first use** |
| 5. 🌱 Soil 2 learned | 🌿 Herbs 1 visible: 40 🍯 + 60 📖 (2 h) | yes | yes |
| (any time) | 🐝 Bees costs 🍯 only (5, 30, 80 …): it never uses 📖 | | |

**What this shows:**
- **KC is right about the gap, with one correction.** 📖 opens at step 3 but has nothing to buy until step 4. A player who tries Harvest to 📖 then turns a pumpkin (95 🪙, needed for plots) into 8 📖 that sit idle. *Correction (kindly):* 📖 is first needed at **Soil 2 / Water 2 (20 📖)**, not at Herbs, so "notes open with Herbs" would deadlock today (Herbs 1 needs Soil 2, which needs 📖) unless those costs move (N2 below).
- **🍯 timing is fine.** It opens with the hive, and three 5 🍯 levels are in view the moment it opens.
- **Step 3 breaks D26's "one new thing at a time".** Bees, the Almanac, notes and friends all land in one check-in.
- **#32 in numbers.** A friend's gift is about 17 💧-eq (0.8 h × the early well's 20/hr, +½ portion for the petal). With the 💧 petal she rolls 🍯 about half the time (Eager 60 of 120, Generous 53 of 120). So she brings about **8 🍯 per 12 h, ~16 🍯 a day**. The R15 sim's casual makes **10–15 🍯 a day from flowers** (the hive holds 5, filled twice a day). So **one friend ≈ a casual's whole hive**, and two friends pay for Bees 2 (30 🍯) in a day without a single flower. The price is plots: each friend takes one of six. It's my arithmetic, not a sim result.
- **And U1 doesn't make anyone learn flowers.** It waits for the hive to be *built*, not *used*. A player can build the hive, befriend the next pumpkin and never give the bees a flower.
- **The Meadow part is mostly the test pace** (pushback below). At design pace the first mother is a radish at about **day 7** (pumpkin day 21). The Meadow isn't a week-1 honey source, and the R15 paper model puts gifts at 7–9% of income at day 120. In run B, friend stages and gifts ran at ÷720 while crops and flowers ran on the dev clock. Gift *size* no longer reads the pace (R15), but gift *frequency* still does, so gifts and mothers came hundreds of times more often per flower than at design pace.

### Part A: when Harvest to 📖 opens (#26)
**N1. 📖 opens on the first page that asks for it** [order]. Harvest to 📖 (and notes gifts, see Part C) opens when the player first learns a level in 🌱 Soil or 💧 Water, i.e. when Soil 2 or Water 2, the first 20 📖 level, becomes the next step. The Almanac still opens with the hive.
- *Feels:* "I learned my first chapter. The next page wants notes, and now I can write them." Each currency arrives with its reason in view.
- *Phase:* early (about one check-in after the hive for regulars, one or two for casuals; the sim measures). Replayability: none on its own. It's onboarding.
- **+** Moves one trigger. It splits step 3's four unlocks into two moments. 📖 is never earnable before it's useful. A Bees-first player meets notes later, which is fine because Bees never needs them.
- **−** One more beat before notes. A player who wants to stockpile 📖 early can't (I think that's the point). The 📖 pill showing from the start (D26) would then read as an unusable currency: the PM and UI designer should decide whether it appears with the unlock (my suggestion: yes, as a small fatigue win).
- *Resembles:* feature unlocks in farm games (Hay Day, Township: opened by XP level). *Different:* it opens on the player's own first step down that chapter, not on a level counter, so the "why now" is on the page. **Size:** small.

**N2. Notes start at Herbs: KC's reading, made true by numbers** [number + order]. Soil 2 and Water 2 cost 🍯 only (📖 `[20 → 0]`). The first 📖 cost becomes the third page: Soil 3 / Water 3 (`[60]`) and Herbs 1 (`[60]`). Harvest to 📖 opens when Soil 2 or Water 2 is learned.
- *Feels:* day 1 is crops and bees only. Notes arrive as a mid-early "new kind of study" with the herb pots.
- *Phase:* moves 📖 from early to early-mid (around the end of the first days; the sim measures).
- **+** Fewest currencies on day 1. Puts more of the early Almanac on 🍯, so flowers matter more (helps #32).
- **−** Soil and Water feel like Bees until level 3 (honey-only chapters). More early 🍯 demand also raises what a no-flower player can buy with friends' honey, so it needs Part B's fix too. It changes D26's costs, so pacing moves (D27). Notes-crop personalities (Curious) have nothing to tilt toward for longer. **Size:** small.

**N3. Keep the trigger, give 📖 a use at once** [number]. Level 1 in Soil and Water costs `[5]` 📖 as well as 5 🍯.
- **+** Nothing moves. 📖 is useful the moment it opens.
- **−** It makes step 3 heavier, not lighter: two currencies plus friends on one check-in. It answers "something to spend it on" but not "so soon". **Size:** small. I include it as the numbers-only control.

### Part B: keeping flowers the way to honey (#32)
**H0. Friends open with notes, after honey from flowers** [order; pairs with N1]. 💛 Let it stay opens on N1's trigger (first Soil or Water level learned), not when the hive is built. Before friends exist, the only 🍯 source is flowers, and that level costs 5 🍯. So **every player has made honey with flowers before their first friend**, with no rule at all. It also settles Part C: both currencies are open before the first gift.
- *Feels:* crops → bees → the Almanac → "your plants can stay now". The heart arrives once the garden has something for gifts to mean (R15's U1 reasoning, one step further).
- **+** One trigger for two unlocks. Teaches the loop by order, not by force. **−** Friends come later again. My estimate is +5–15 min for active and regular players (5 sunflowers, then a 5-minute level) and about one check-in (~12 h) for casuals, on top of U1's 10 h. The PM judges that onboarding cost. It doesn't stop a player from dropping flowers *after* friends open. That part is H1/H2's job. **Size:** small.
- *Variant:* trigger on Bees 1 learned (also needs 5 🍯 from flowers, and gives lavender's 3 🍯 per hive slot). It's a warmer bees story, but then friends can arrive before 📖 opens, so it needs Part C's rule.

**H1. Make flowers pay better for check-in players** [number; my first pick for the long run]. The R15 sim found casual honey is a *hive* problem: 5 slots × 1 🍯 sunflowers, filled twice a day. Lift the loop, not cut the gift: sunflower `[1 → 2]` 🍯, or hive base capacity `[5 → 7]` (Roomy hive `[10 → 14]` so Bees 2 keeps its pop). The sim sweeps both.
- *Feels:* "my bees are worth tending" rather than "my friend's honey got smaller".
- **+** A positive change. It fixes R15's open "casual honey share", and the gift stays the sweetener it was sized to be. **−** 🍯-gated research gets faster for everyone (Bees 2, Soil 1–2), so the D27 pacing moves and BEE_HONEY may need a nudge up. It doesn't remove the no-flower path. It only makes that path clearly the slower one (see the pushback). **Size:** small.

**H2. Thinner honey gifts** [number]. Either the 💧 petal tilts 🍯 by `[20 → 10]`, or gifts pay 🍯 at `[0.5]` per 💧 instead of 1 (🪙 and 📖 unchanged).
- **+** Directly cuts friends' honey by a third to a half. **−** It breaks R15's L1 parity just decided, so a honey gift reads stingy next to a notes gift ("Pip's honey is always small"). The future Sweet personality ("mostly honey") gets weaker. A cut to the gift, which is the feel we least want. Use it only if H1 alone misses the line. **Size:** small.

**H3. Bold: friends never bring honey** [number on paper, a design change in practice]. 🍯 weight is 0 in every personality and petal, so gifts are 🪙 and 📖 (free seeds later). Honey belongs to the bees alone. The 💧 petal tilts 📖, and Sweet (not built) becomes "her line's flowers make more honey" (a crop bonus, like Thrifty's round 14 change).
- *Feels:* a clean split: bees make honey, friends bring coins and knowledge.
- **+** #32 is gone by construction, and the gift table gets simpler. **−** It cuts the brief's own success line, "now she drinks from my well and brings me honey". It reopens round 7's odds (KC's Eager 50/40/10). The same question may then move to 📖 (friends instead of notes harvests), though there a friend costs a crop plot, just as a notes harvest costs a crop. *Resembles:* nothing in particular. **Size:** small in code, medium in design text. Fallback only, if H1 + H2 both fail.

### Part C: gifts before a currency is open
**C1. One trigger, no rule** (H0): if Let it stay opens with 📖, both currencies are open before the first gift. My pick.
**C2. Gift currencies follow the loops you've used** [rule; R15's U2, re-based]: 🍯 has weight 0 in gifts until the player has made honey in the hive, and 📖 until Harvest to 📖 opens. Friends could then come with the hive (today's U1). **+** Friends as early as now. **−** A rule that reads history. Early friends all read "mostly coins". And "make one sunflower of honey" is a thin gate, because a player still never needs flowers again. Use it only if the PM wants friends at the hive.

### Sim variants (for the simulator, straight on)
**Base:** the built game's early numbers, **days 0–7**, R15 as built (gift `[0.8 h]` of well flow, 7 portions + ½ per petal, 1 🍯 = 1 📖 = 12 🪙), design pace (not paced). Profiles casual / regular / active as in R15 (G3). Two bots:
- **Flower bot:** R15's bot.
- **No-flower bot:** once friends are open, it never gives a flower to the bees again. It befriends every eligible radish or pumpkin up to `[half]` its plots and fills the 💧 petal. Before friends open, it does whatever the trigger needs.

| id | 📖 opens | Let it stay opens | numbers |
|---|---|---|---|
| T0 | hive built (today) | hive built (today) | as built |
| TA1 | N1: first Soil/Water level learned | hive built | as built |
| **TA2** | N1 | **N1's trigger (H0)** | as built |
| TA3 | N2: Soil 2 / Water 2 learned | first Soil/Water level learned | Soil 2, Water 2 📖 `[20 → 0]` |
| TA4 | N1 | Bees 1 learned (H0 variant) | as built (C2's 📖 weight 0 until open) |
| TA5 | hive built | hive built | N3: Soil 1, Water 1 cost `[5]` 📖 |
| TA2-H1a / H1b | N1 | N1 | sunflower `[2]` 🍯 / hive `[7]`, Roomy `[14]` |
| TA2-H2a / H2b | N1 | N1 | 💧 petal 🍯 tilt `[10]` / gift 🍯 `[0.5]` per 💧 |
| TA2-H1a+H2a | N1 | N1 | both |
| TA2-H3 | N1 | N1 | 🍯 weight 0 in gifts (bold, last) |
| T0-KCpace | as T0 | as T0 | friend stages and gifts ÷720, crops at run B's dev speed `[ask the main session]` |

**Report:**
1. **Timeline**, per profile: real hours to the first pumpkin, hive built, first 🍯 made, first level learned, 📖 open, first 📖 made, first 📖 spent, Let it stay open, first friend, first gift, Soil 2 and Herbs 1 started. *Target:* 📖 is first spent within `[2]` check-ins of opening. No more than `[2]` new things open in one check-in.
2. **Idle 📖:** 📖 held while no level that costs 📖 is visible, and 🪙 converted to 📖 before it had a use (T0 vs the rest). *Target:* 0 under N1/N2.
3. **Flowers vs none:** for each bot, 🍯 earned by d3 and d7, and hours to Bees 2, Soil 2 and Herbs 1. *Pass:* the no-flower bot is at least `[1.5×]` slower to each (or makes ≤ `[60%]` of the flower bot's 🍯 by d7) for casual and regular players, and is never stuck. Report actives too.
4. **R15 lines rechecked** for the flower bot: 🍯 gift share ≤ ⅓ (regular, active), befriend vs plot 0.5–1.0×, first gift's hours vs T0 per profile (the onboarding cost of H0, for the PM).
5. **H1's pacing cost:** hours to each 🍯-gated level vs T0 for the flower bot. Flag anything more than `[25%]` sooner.
6. **Pace check (T0-KCpace):** gifts and their 🍯 per real hour of flower play vs design pace, and when the first mother arrives. It shows how much of #32 is the test pace.
7. **Outside d0–7 (paper, one line):** the no-flower bot's 🍯 at d30 with mothers, under the chosen set.
*If no number set passes line 3:* the next numbers are H1 larger (sunflower `[3]`), then H2b, then H3. Only then a rule (C2 won't fix it; it only gates the first honey).

### Recommendation
**N1 + H0 (one trigger: the first Soil or Water level opens both 📖 and friends), then H1, sim-tested** (variant TA2-H1a/b; TA2 alone as the KISS record).
- **N1** answers #26: notes open on the first page that asks for them, and step 3's four unlocks become two moments (D26's "one new thing at a time").
- **H0** answers "without ever learning flowers" by order alone: friends need a 5 🍯 level, and before friends only flowers make honey. It also closes Part C without a rule.
- **H1** answers the rest of #32 by making the bees better, not the friends stingier. It also fixes R15's open casual-honey issue.
- **H2** only if H1 misses. **H3** (no honey gifts) only if both fail, because it costs the brief's own success line.
- All small, no new mechanic.

**Pushback on the question:**
- **Should skipping flowers be impossible, or just slower?** I'd aim for "clearly slower", not "impossible". A player who loves friends and lets them carry the honey is making a choice. KC's rule is "no solved best picks", and a lane that's possible but worse isn't a solved pick. "Never *learning* flowers" is the real bug, and order fixes it. If KC wants "impossible", that's H3.
- **Judge #32 in the sim, not at ÷720.** At the test pace, friends and the Meadow arrive in minutes and gifts ripen hundreds of times more often per flower than at design pace, so any friend path looks like a shortcut. For the next run, either match the gift pace to the crop speed-up or read the sim's T0-KCpace line next to the play notes.
- **"Notes until herbs"** isn't today's build (Soil 2 / Water 2 need 20 📖). If KC means it as the goal, that's N2, a cost change with pacing knock-ons, and worth choosing on purpose.

## Round 15 (2026-12-09): gift size
**From:** KC's play ([L3 feedback #24](../ui/2026-12-09-kc-feedback-l3.md), verbatim): "numbers on gifts seem huge and/or can be achieved far too quickly if done right. … it seems like once you get a gift you can just unlock everything and there doesnt seem a reason to make any flowers for honey … the path is: make a pumpkin, let it stay, wait it out, get a gift for like 1200/2500 honey or notes, never plant a flower again or convert to notes ever agian … in the first 12+ hours." And later: "furthermore you can get a mother plant and get honey and notes without an almanac unlocked. might be the same issue i stated before or another issue." **Direction:** urgent; KISS (numbers first, sim-tested, a rule only if numbers fail). Open question #27. **Brief:** [B+ playable test](../briefs/2026-12-09-bplus-playable-test.md).

**What's wrong, in numbers.** The build sizes a portion as `0.1 × (gift time ÷ her grow time) × her sell price`. For a 12 h pumpkin gift that's 144 pumpkins of plot time, so 7 portions ≈ **9,600 🪙 ≈ 1,900 🍯 or 2,400 📖**. Three separate faults stack:
1. **Plot time isn't income.** Nobody replants a 5-minute crop 144 times in 12 h. Water allows about **240 💧 per 12 h for the whole garden** early (the well's 20/hr), about 30 pumpkins. A regular player's check-ins allow about 3–4 per plot. So one pumpkin friend gives about **3× what the whole garden can earn** in that time, and 30–50× what her plot really earns. Short kinds are the worst (a radish friend gives more than a pumpkin friend). That also breaks this write-up's own line "gifts are the same size for every kind".
2. **The exchange rates don't match the game's own loops.** Gifts convert at 5 🪙 = 1 🍯 and 4 🪙 = 1 📖 `[PLACEHOLDER]`. But in the build, **1 💧 of crop ≈ 1 🍯 ≈ 1 📖**: Harvest to 📖 gives notes equal to the crop's water (a pumpkin: 95 🪙 or 8 📖), and flowers give about 0.8–1.5 🍯 per 💧. For mid crops that's about **12 🪙 per 🍯 or 📖**. So a honey or notes gift pays 2.5–3× more per coin than a flower bed or a notes harvest. Even a right-sized gift would beat the loops.
3. **The size reads the paced gift time** (a bug for the developer, not design): at the test pace ÷720 the same gift is worth 1/720 as much, at ÷1 it's huge. Whatever we pick, size it from the design time (`FRIENDS.giftMs`), never the paced one.

**Target (what "right" feels like):** your first pumpkin friend's first gift is **noticeable but not a shortcut**: about a mid-level research step's worth (20–40 🍯 or 📖 early), roughly **10–25% of what the garden could make in those 12 h**. Gifts stay **under about ⅓ of a player's 🍯 and of their 📖** at every checkpoint, so flowers and notes harvests stay the main source. Befriending stays D19: a friend gives **0.6–1.0× of a crop**, never more. Gifts grow as the garden grows (round 12) and never shrink.

### Part 1: what a gift is worth
**W1. Turn the share down** [number only; the KISS baseline]. Keep the formula, use design time, change `portionShare` 0.1 → `[0.01]` or `[0.005]`.
- *Numbers:* at 0.01, pumpkin 958 🪙 (≈190 🍯 / 240 📖 at today's rates), potato 112 🪙. At 0.005, pumpkin 479 🪙, potato 56 🪙, radish 605 🪙.
- *Let it stay:* **solved.** One share can't fit both a 10-second and an 8-hour kind. Short-kind friends stay huge (always befriend a radish or pumpkin) and long-kind friends get tiny (never befriend a potato). The order flips the wrong way: the cheapest plots give the biggest gifts.
- **+** One number, no new input. **−** I expect it to fail on the spread between kinds. That's reasoning, not proof, so the sim runs it first as the KISS evidence.
- *Resembles:* nothing in particular; it's a tuning knob. **Size:** small.

**W2. Plot time, capped by a check-in** [numbers: one new number]. Count her plot's crops as if you replant once per check-in: `crops = gift time ÷ the longer of (her grow time, [4 h])`. The share stays at 7 portions × 0.1, so a friend is about 0.7× her kind's real yield.
- *Numbers (G = 4 h):* pumpkin about 2 pumpkins' worth (200 🪙), potato about 1 potato (1,124 🪙), radish 8 🪙.
- *Feels:* "Pip's gift is about two of her pumpkins." It's the most literal "a friend gives a bit less than her crop" design.
- *Let it stay:* a real choice for regular players on every kind (about 0.7×). **But** for casuals on short kinds it beats her own crop (about 2×), while for actives it's far below (about 0.2×). And a radish friend gives almost nothing, which is sad for the very first friend a player can make.
- **+** Keeps "her kind's value" (#27 as built), fixes long crops exactly. **−** The assumed check-in gap is a hidden rhythm guess. Gifts vary about 100× between kinds, which contradicts "the same size for every kind" (head starts would matter again). **Size:** small.

**W3. A gift is an hour and a half of your well** [numbers: the formula reads a number the build already shows]. Size every gift from the well's flow, not her kind. **7 portions × `[0.2 h]` of flow ≈ `[1.4 h]` of well water**, +½ portion per petal (+0.1 h), paid at the loops' rates (Part 2, L1).
- *Numbers:* early well (+20/hr): **28 🍯 or 28 📖 or ~340 🪙**. Water 5 (+40/hr): 56. The B+ late well (levels 11+ ×2) grows it further. Mothers use the same formula on drinking time.
- *Feels:* "my well is bigger, so my friends bring more." The well is already the thing players upgrade with pride; now the friends share in it. Simple comparison at a glance: the well shows `+20/hr`, and a gift reads like an hour or so of it.
- *Let it stay:* the size is the same for every kind, so the choice is **which plot to give up**, not which kind pays best. Giving up a radish plot is cheap and a potato plot is dear, and that's the real decision in the player's hands. Regular players: about 0.5–0.8× a plot early. Watch two edges: (a) casuals, whose wells spill, gain more from a friend than from a crop (catch-up, fine within the ⅓ line); (b) water-bound actives lose almost nothing by giving up a plot (true under every option; the sim measures it).
- **+** Kind-free (matches this write-up's design text), pace-free, needs no income history (answers #27 with state the build already has), never shrinks (the well never gets smaller), one number to tune. **−** Gifts grow with friend count: each friend adds about 12% of the garden's water income, so mothers' gifts need checking against round 13's 30–41% income share. Well upgrades get a second payoff, so the well could become a solved first buy (the sim checks).
- *Resembles:* idle games' "offline earnings = X hours of production" (AdVenture Capitalist and many others). *Different:* it isn't a catch-up payout for being away. It's a named friend's rolled gift, it ripens on her own timer, and the size is just the scale. 💰 risk to flag: "hours of well" must never be sold as a pack (logged).
- **Size:** small.

**W4. Bold (fallback, a rule): gifts boost the loops instead of paying their currency.** A 🍯 gift is "your next `[5]` flowers give double honey". A 📖 gift is "your next `[5]` harvests to 📖 give double notes". 🪙 gifts stay coins. The boost waits on the friend's card until used (nothing expires). It reuses the idea behind herbs' `helps`.
- *Feels:* "Pip makes my flowers sweeter." The friend helps you garden instead of doing it for you.
- *Let it stay:* the gift's worth follows what you actually grow, so it can never replace the loops by construction.
- **+** Kills "never plant a flower again" outright, and sizes itself to your real income (#27). **−** Reopens rounds 7 and 9 (rolled currency gifts). It adds a held thing to track (currency fatigue). A honey boost is a dud for someone with no flowers yet. It's a new mechanic patching a number problem, against KISS. Only if W2 and W3 both fail.
- *Resembles:* boost items in mobile farm games. *Different:* it comes from a friend and is never sold. 💰 boosts are a classic paid item (logged, with risks). **Size:** medium.

### Part 2: keeping flowers → hive and notes harvests alive
**L1. Gifts pay at the loops' own rates** [number only]. Convert at **1 🍯 = 1 📖 = `[12]` 🪙** (the build's water parity), instead of 5 and 4. Better still with W3, which counts in water directly: 1 💧 of gift = 1 🍯 = 1 📖 = `[12]` 🪙.
- **+** A honey gift is then worth exactly what a flower bed would make from that water, so the loops stay the main source and gifts are a bonus. **−** On today's sizes it only cuts gifts by 2.5–3×, which isn't enough alone. It must pair with a Part 1 fix. A coin gift now looks bigger next to a honey gift (fine: 🪙 is for looks).
**L2. Lean gift odds toward 🪙** [number only]: e.g. Eager 50/40/10 → `[65/25/10]`.
- **+** Research currency comes mostly from loops. **−** Changes personality identities KC picked (round 7), and Curious is "mostly notes" by design. I'd skip it unless L1 + W3 still pass ⅓.
**L3. A share line as a sim target, not a mechanic:** gifts ≤ `[⅓]` of 🍯 income and ≤ `[⅓]` of 📖 income, measured separately at d1/d3/d7/d30/d60/d120.

### Part 3: gifts roll currencies you haven't opened (KC's second note)
**It's a separate problem from size.** 💛 Let it stay opens at your first pumpkin harvest. The hive is only built later, the Almanac opens with the hive, and notes harvests open with the Almanac. Meanwhile a friend can roll 🍯 or 📖 that you can't use yet. Even at the right size, that teaches currencies before they mean anything and hands out stock before its loop exists. Fixing the size makes it smaller; it doesn't fix it.
- **U1. Let it stay opens with the hive built** [number: move the unlock trigger]. `unlockAfterHarvesting` → "hive built" `[PLACEHOLDER]`, so 🍯 and 📖 are both open before the first friend.
  - **+** No new rule. The order reads well: crops, then bees and the Almanac, then friends. **−** The heart of the game arrives a little later (the PM judges the onboarding cost).
- **U2. A locked currency has weight 0 in her odds** [a small rule reading unlock state]. The label and details show only open currencies (`mostly coins`). A petal toward a locked currency still adds its portion but no tilt. When the loop opens, her odds fill in on the next gift.
  - **+** Friends can come as early as they do now. **−** A rule. Early friends all read "mostly coins", which flattens personalities just when the player first meets them.
- **Recommend U1.** It's a numbers-only move, and friends are better met once there's something for their gifts to mean. Use U2 if the PM wants friends before the hive.

### Sim variants (for the simulator, straight on)
Profiles casual / regular / active. Checkpoints d1, d3, d7, d30, d60, d120. Kinds: radish and pumpkin (test 1) plus the round-14 crop set. Round 14b numbers (7 portions, +½ per petal). Design gift time, not paced.
| id | size | rates 🍯 / 📖 in 🪙 | unlock |
|---|---|---|---|
| V0 | as built (share 0.1, plot time) | 5 / 4 | first pumpkin |
| WA1 / WA2 | W1: share 0.01 / 0.005 | 5 / 4 | first pumpkin |
| WB1 / WB2 / WB3 | W2: cap at 2 h / 4 h / 6 h, share 0.1 | 12 / 12 | first pumpkin |
| WC1 / **WC2** / WC3 | W3: 1.0 h / **1.4 h** / 2.0 h of well flow | 12 / 12 | first pumpkin |
| WC2-old | W3 1.4 h | 5 / 4 | first pumpkin (isolates L1) |
| **WC2-U1** | W3 1.4 h | 12 / 12 | hive built |
**Report:** (1) **KC's path:** real hours from start to every Almanac level's 🍯 and 📖 cost, with and without befriending the first pumpkin. *Pass:* befriending saves no more than `[20%]`. (2) Gift share of 🍯 and of 📖 income separately. *Pass:* ≤ `[⅓]` at every checkpoint. (3) Befriend vs crop per profile and kind, over the whole stay. *Pass:* between `[0.5]` and `[1.0]` for regulars; casual ≥ round 14b's −10% line, ≤ 1.0×; actives reported. (4) First gift as a share of the garden's 12 h income. *Target:* `[10–25%]`. (5) Mothers: gifts as a share of income at d120 (round 13 had 30–41%). (6) Is a well upgrade always the first buy under W3? (7) Consecutive gifts never shrink. If nothing passes, the next numbers are the W3 hours and the 🪙 rate, then W4.

**Recommendation: W3 + L1 + U1** (sim variant WC2-U1), with WA run first as the KISS record.
- **W3 + L1** answer all three faults: size from what the garden can actually make (water), currency at the loops' own rates, and design time.
- **U1** answers KC's second note with a trigger move.
- All small, no new mechanic. W3 is the only option that keeps "the same size for every kind", needs no hidden rhythm guess and can't shrink. W2 is the fallback if KC wants gifts to feel like "her crop". W4 only if numbers fail.

**Pushback on the question:**
- Half of KC's finding is the exchange rate, not the size. The 5 / 4 rates `[PLACEHOLDER]` don't match the build's own loops, and they'd leak anywhere else we convert currencies. Worth a PM note on D27.
- Dev time skips flatter gifts: a skipped 12 h with nothing planted makes any gift look free. Judge the fix in the sim, not by skipping.

## Round 14b (2026-12-09): the sim's answers, final numbers
**From:** the [personalities sim](../sim/2026-12-09-bplus-personalities.md) (V0–V5 plus a specialist sweep). **KC's direction:** send it back to the designer; KISS (numbers first, sim-tested). **Main session's read (KC agreed to send on this basis):** the 40% line measures crop mix, not personality power; restate it, e.g. "no personality is best on more than one crop family".

**What the sim says, in one breath:** no variant passes all four lines; **V5** (V4 + 7 base portions) passes three. Generous ×1.10 is fixed (regular planners never pick her). Thrifty's water job is dead (+0–2%). Eager ×0.85 keeps her under the specialists. No layout is mandatory. But **Curious is the planner's pick 56–69%** in every variant, and the specialist sweep (Curious ×1.15–1.30 × Sweet/Thrifty ×1.30–1.40) never gets every profile under 40%, because notes crops fill 50–73% of a planner's plots. **Per plot, "depends on the plant" holds:** Thrifty tops 🪙, Sweet tops 🍯, Curious tops 📖, each +30%, in every context.

**I agree with the main session's read.** My 40% line was the wrong test: it asks how much of the garden is notes crops, and multipliers can't change that. Numbers tried (the KISS record): Generous ×1.10/×1.15/×1.25-on-🪙; specialists ×1.15–1.40 in a 4 × 2 grid; Eager ×0.75/0.8/0.85; effect sizes ×0.8/×1.2. None clears 40%, and shrinking Curious just hands the crown to Eager (sweet potato is both a coin and a notes crop). So I'm restating the line, not adding a rule.

### 1. The solved-pick pass line, restated
- **S1. One family each** [test]. *Pass:* in every profile and checkpoint, each crop family's top personality (one touched plot) is its specialist (🪙 Thrifty, 🍯 Sweet, 📖 Curious), and **no personality is top on more than one family**. Ties within `[2 points]` count as "both are good there", not a crown. Generous and Eager don't need a family; they need a place where they're within `[2 points]` of the best (Generous: a mixed bed; Eager: long crops). Sunny is gift-only by design.
  - **+** Says exactly what "best personality depends on the plant" means, and the player feels it plot by plot ("lavender wants Sweet"). Doesn't move with the week's crop mix. V4 already passes its core.
  - **−** It no longer catches a garden where one personality is "always right" *because the player always grows the same family*. I think that's honest: if you love notes crops, wanting Curious friends is a taste, not a solved pick. Changing your crops changes your answer, which is the choice we wanted.
- **S2. Share vs crop mix** [test, the sim's idea]. *Pass:* no personality picked more than `[15]` points above her family's plot share. **+** Still a share, catches a personality that wins outside her family. **−** A derived number on top of a derived number; noisy for casuals (honey share 0–31% week to week); hard for KC to read at a glance.
- **S3. Keep 40%, change the crop mix** [numbers, but D27's]. Make notes crops worth less or a honey crop better until no family fills most plots. **+** Also fixes Sweet being weak (a honey plot earns about a fifth of a notes plot). **−** It's the pacing balance (D27, D29), not personalities; it moves research speed and the currency bands. Too big a lever to pull for a test line. Worth its own look later (see pushback).
- **S4. Bold: drop the planner's-pick test** [test]. The sim's planner can pick any of six personalities for any spot; real players get rolled ones (nudged by breeding and the honey treat). Judge solved-ness in the playtest instead: "do testers say 'always breed X'?" **+** Measures the feeling, not a proxy. **−** Leaves no sim check at all until a test; a real crown could slip through.
- **Recommend S1.** It's the plain version of the goal, it passes or fails without crop-mix noise, and it keeps a sim check.

**Does V5 with Eager ×0.85 pass S1?** By the sim's per-plot data, almost certainly yes: specialists +30% on their families everywhere; Eager ×0.85 tops out at +29% (casual, d60, a long coin crop) and +28% for regulars, so she ties Thrifty on long coin crops and tops nothing on her own; Generous is picked by casuals and actives where nothing matches. **But V5 + ×0.85 together wasn't run**, and V4b's casual line came out a point worse than V4 (−13 vs −12). So it needs one run:
- **V5b:** Generous ×1.10 on all crops (+1 free seed) · Sweet 🍯 ×1.30 · Curious 📖 ×1.30 · Thrifty 🪙 ×1.30 (no water saving) · Eager grow time ×0.85 · Sunny unchanged · base gift 7 portions (+½ per petal). Same profiles, d30/60/120, 24 draws. **Report:** S1 (top personality per family per profile per checkpoint, with the gap to second); Eager by check-in rhythm; regular Grown at d60; casual and active whole stay; casual whole stay **averaged over days 45–75** next to the d60 point (see §2); planner whole-stay mean (mandatory check, under +20%).

### 2. Casuals: should small gardens gain from layout?
**Honest answer: no, and they shouldn't have to.** In a 6-plot garden, a friend takes a plot from crops and gives back 0.7–1.0× a crop in gifts; with two friends there are few neighbours to influence. That's the designed price of befriending (round 12: a friend never outearns a crop), and what the casual gets for it is the friend: a name, gifts, line seeds, later a mother. My "target from ~12 plots" line was wrong: the sim shows 12–15 plots at −5/−7% and 9 plots at +14%, swinging ±10 points week to week with the crop mix (d57 +3% vs d60 −12%, both 6 plots). Size isn't the driver; the week's crops are. So:
- **Layout target** (planner vs all-crop, `[+10–20%]`): judged **while Grown**, because that's the only stage where layout does anything. Applies to regular and active players, and to casuals from **~18 plots** (d105: V5 +16% Grown). Before that, no layout target for casuals.
- **Befriending cost** (all profiles, mainly casual): judged **over the whole stay** (Friend stage included), because that's what the player lives through, and **averaged over days 45–75**, because a one-day reading is mostly the week's crop mix. *Pass:* ≥ `[−10%]`. This is better measurement, not a softer bar: a line that ±10 points of noise can pass or fail tells KC nothing.
- **Whole stay vs Grown for the target overall:** whole stay runs 4–6 points under Grown everywhere, so "+10% over a whole stay" would need a much bigger layout payoff (and risk making layout mandatory). Keep the target on Grown; report whole stay next to it so KC sees the gap.
- **Option C1 (round 14) stands:** layout is a mid-to-late-game choice; early friends are for love, gifts and seeds. **C2 is in:** 7 base portions is the only lever that lifted the casual line (+3–4 points for everyone) and stays inside KC's round-12 line (3 petals = 1.0× a crop, never over). **C3** (influence without a plot) is not needed.
- *If V5b's casual average still misses −10%:* the next numbers, in order, are base `[7 → 7.5]` portions, then a smaller Friend-stage share of the stay (e.g. pumpkin's Friend stage `[7 → 5]` of 21 days). Only then a rule.

### 3. Round 14's four questions, answered by the sim
1. **Generous:** G1 works. At ×1.10 regular planners never pick her; casuals and actives pick her where nothing matches. She's the friend for an unplanned bed, which is most real gardens (the sim's planners rearrange every crop; real players won't). G2 not needed.
2. **Thrifty:** T0 confirmed dead (water ×0.5 worth +0–2%; the well spills every day, 0 check-ins short). T1 (🪙 ×1.30, "sells well") it is; her gift tilt (mostly coins) now points the same way. Name may change (names last).
3. **Eager:** E1 + ×0.85. 0.75–0.85 land on the same check-in, so the size barely matters for regulars and actives; ×0.85 is the only one that keeps the casual's d60 giant pumpkin (+29%) under the specialists. Her gain depends on your rhythm and shows as the plot's ready time. Long-crop personality: "giant pumpkin wants Eager".
4. **Casual target:** see §2 (layout target from ~18 plots, while Grown; cost line over the whole stay, averaged).

### Final recommended set (V5b)
| personality | crop bonus | gift tilt (unchanged) |
|---|---|---|
| Generous | ×`[1.10]` value on every crop, +1 free seed | a bit of everything |
| Sweet | 🍯 ×`[1.30]` on honey crops | mostly honey |
| Curious | 📖 ×`[1.30]` on notes crops | mostly notes |
| Thrifty ("sells well") | 🪙 ×`[1.30]` on coin crops (water saving dropped) | mostly coins |
| Eager | grow time ×`[0.85]` (long crops) | as before |
| Sunny | none (gift-only, by design) | as before |
Plus **base gift `[7]` portions** (+½ per petal). Round 14 §5's pair text applies: giant pumpkin wants Eager · eggplant or beans want Curious · night jasmine (lavender for actives) wants Sweet · any coin crop wants Thrifty · a mixed bed wants Generous. **Size:** small (numbers and text). For the first test only Eager (×0.85) and Generous (×1.10) are built.

**Pushback on the question:** notes crops filling 64–73% of a planner's late plots, and Sweet being picked 0–8% because honey plots earn a fifth of a notes plot, both point at the crop mix (D27), not at personalities. It's not blocking round 14 under S1, but I'd ask the PM to queue a separate look: is the honey crop line too thin, and is that the garden we want? That's where a bigger lever lives, and it should be judged on pacing, not on a personality test.

## Round 14 (2026-12-09): personalities and layout
**From:** the [layout sim](../sim/2026-12-09-bplus-layout.md) (paper model, design numbers, round-13 water). **KC's direction:** send the sim to the designer; **KISS** (numbers first, tested by the simulator, a rule only after numbers fail). **Goal kept:** the best personality depends on the plant, never a solved pick. Tags: **[number]** = tune or retarget an existing multiplier · **[rule]** = a new mechanic (fallback only). Every option here is **small**.

**What the sim found:** regular planners +10% vs an all-crop garden (target 10–20%, just), actives +2%, casuals −11% at day 60. No solved *layout* (checkerboard loses). But **Generous is a solved *personality*** (+25% on every crop), **Eager does nothing on 5-minute crops** (pumpkin finishes inside the session anyway), **Thrifty is worth 0** (the well spills daily), and mint can't be a neighbour (herbs live in corner pots). Sweet, Curious and Thrifty had no design numbers.

**The root cause is one number relation, not a missing mechanic.** If every personality's bonus is the same size and Generous's works everywhere, Generous wins by flexibility. "Depends on the plant" holds when **the generalist is smaller than the specialists**, and every specialist has crops where it is the best. So the fixes below are sizes and targets of the multipliers we already have.

### 1. Generous is solved
- **G1. Smaller generalist, bigger specialists** [number]. Generous ×`[1.10]` on every crop (still +1 free seed); Sweet 🍯 ×`[1.30]` on honey crops, Curious 📖 ×`[1.30]` on notes crops.
  - *Feels:* Generous is the friend who's good beside anything; a specialist beside her own crops is the "ooh, perfect spot" moment.
  - **+** Keeps Generous's identity ("a bit of everything", same as her 34/33/33 gifts). Generous still wins in mixed beds (4 different neighbours: +40% total vs a specialist's +30% on one), so she's never dead. Fills the missing Sweet/Curious numbers.
  - **−** A planner who can rearrange crops will cluster one currency round a specialist, so Generous may fade for planners (sim checks). Curious matches 50–70% of plots: watch that she doesn't become the new Generous.
  - *Resembles:* the generalist-vs-specialist split in most RPG class or card designs. *Different:* the "class" is a named plant, and the specialist's value comes from where *you* plant around her.
- **G2. Generous on 🪙 only** [number]. ×`[1.25]` on coin crops, ×1.0 on honey and notes crops. Each currency then has one +25% personality.
  - **+** Clean: three currencies, three personalities. **−** "Bigger harvest" that ignores a lavender's honey reads oddly; clashes with T1 below (two coin personalities); Generous's even gift odds no longer match her job.
- **G3. Generous only on short crops** [rule] (≤ `[1 h]`, mirror of Eager). **−** A hidden grow-time threshold is a lookup table; only if G1 and G2 both fail.
- **Recommend G1.** It keeps identity and needs only sizes.

### 2. Eager does nothing on short crops
- **E1. Keep ×0.8, re-pick the pairs** [number, text]. Eager is the long-crop personality: potato, sweet potato, giant pumpkin. Fix the example "pumpkin wants Eager" → **"giant pumpkin wants Eager"**.
  - *Feels:* "with Pip beside it, the giant pumpkin is ready before bed instead of after." The plot already shows its ready time, so the player sees the gain without math.
  - **+** No change to the rule; the gain is visible state. **−** The gain jumps with the visit rhythm (casual giant pumpkin +6% at d30, +37% at d60): at +37% Eager could become the casual's solved pick, at +6% a dud.
- **E2. Tune the size** [number]: ×`[0.75]` or ×`[0.85]`. Smaller if the sim shows Eager above the specialists' ×1.30 for casuals; bigger if regular and active gains sit under +10%.
- **E3. Eager reshaped as value on short crops** [number]: e.g. ×`[1.15]` value on crops under `[1 h]`, ×0.8 time on longer ones. **−** Two jobs in one personality and a hidden threshold; I'd skip it unless E1–E2 leave Eager dead for active players, who mostly plant short crops.
- **Not proposed:** any "ripens when you arrive" rule. It would be a new mechanic for one personality.
- **Recommend E1, with E2's sizes in the sim** to pick the number that keeps Eager near, not above, the specialists.

### 3. Thrifty is worth 0
Water spills daily for every profile since round 13, by design. **Any water-saving number is worth 0 while that's true**, so the sim should confirm that once (T0) before we retarget.
- **T0. Bigger water saving** [number]: ×`[0.5]` water. Expected to stay ≈ 0; this run is the KISS evidence, not a real candidate.
- **T1. Thrifty gets a good price: 🪙 ×`[1.30]` on coin crops** [number: reuses the value multiplier Generous already has; no new system]. Pairs with G1: Thrifty 🪙, Sweet 🍯, Curious 📖, Generous a little of everything.
  - *Feels:* the frugal one who always gets top coin. Her gifts are already "mostly coins" (70/20/10), so for the first time her bonus and her gift tilt point the same way, which closes the "two jobs" trade-off noted in [Gifts and petals](#gifts-and-petals) for her.
  - **+** Every specialist gets a fair share of plots; one simple shape for three personalities. **−** Changes her identity from "less water" to "sells well" (the name may need to change; names last). Not compatible with G2.
- **T2. Keep Thrifty as water, accept no crop bonus** [no change]. She becomes a gift-only personality like Sunny. **−** Her neighbour badge does nothing; a player who places her carefully gets nothing, which feels like a trap.
- **Recommend T1** (after T0 confirms the water job is dead).

### 4. Casuals lose from friends in small gardens
**Pushback on the target:** −11% at day 60 is mostly the designed cost of befriending ("a friend's gifts are smaller than replanting crops"), not a layout failure: 2 friends in 6 plots leave few neighbours. By day 120 (18 plots) casuals reach +6–12%. I'd say the 10–20% target applies from **~12 plots**, and in small gardens the question is "is a friend's cost gentle?", not "does layout pay?".
- **C1. Accept layout as a mid-to-late-game choice** [target]. Early friends are for love, gifts and line seeds. **+** No change; fits "each stage adds a verb". **−** A casual's first Grown friend gives no visible layout payoff.
- **C2. A slightly bigger base gift** [number]: base `[6 → 7]` portions, so a friend is 0.7–1.0× a crop (3 petals = exactly 1.0×, at KC's round-12 line, never over). The sim says the friend's own value moves results more than the bonuses. **−** Touches a round-12 decision's edge; actives might befriend more.
- **C3. Influence without a plot** [rule, fallback]: a Grown friend in a porch or corner pot reaches crops (the sim's idea). **−** A new mechanic that copies herbs; only if C1 and C2 both fail.
- **Recommend C1, and run C2** as a cheap check.

### 5. Design text to fix (once KC picks)
The [personality pairs](#breeding-and-personalities) name crops late gardens don't plant and one that can't be a neighbour. Under G1 + E1 + T1: **giant pumpkin wants Eager · eggplant or beans want Curious · night jasmine (lavender for actives) wants Sweet · any coin crop wants Thrifty · a mixed bed wants Generous**; a Curious pumpkin still grows slower but brings notes. Mint drops out (herbs aren't in plots).

### Sim variants to run
All on the layout sim (`tools/progression/bplus-layout.ts`), same profiles, days 30/60/120, 24 personality draws. **Report for each:** payoff vs all crops (planner, random, matched-random), best friend count per personality, gain per personality on its best crop, **how often each personality is the planner's pick** (solved check: none above `[40%]`, each top on at least one crop family), and payoff averaged over the friend's whole stay, not only while Grown (L9).
| id | Generous | Sweet 🍯 | Curious 📖 | Thrifty | Eager | base portions |
|---|---|---|---|---|---|---|
| V0 (baseline, done) | ×1.25 all | ×1.25 | ×1.25 | water ×0.8 | ×0.8 | 6 |
| V1 (G1) | ×1.10 all | ×1.30 | ×1.30 | water ×0.8 | ×0.8 | 6 |
| V1b (G1, softer) | ×1.15 all | ×1.25 | ×1.25 | water ×0.8 | ×0.8 | 6 |
| V2 (G2) | ×1.25 🪙 only | ×1.25 | ×1.25 | water ×0.8 | ×0.8 | 6 |
| V3 (T0) | as V1 | ×1.30 | ×1.30 | **water ×0.5** | ×0.8 | 6 |
| **V4 (recommended set: G1 + T1 + E1)** | ×1.10 all | ×1.30 | ×1.30 | **🪙 ×1.30** | ×0.8 | 6 |
| V4a / V4b (E2) | as V4 | ×1.30 | ×1.30 | 🪙 ×1.30 | **×0.75 / ×0.85** | 6 |
| V5 (C2) | as V4 | ×1.30 | ×1.30 | 🪙 ×1.30 | ×0.8 | **7** |
- **Plus:** V4 with effect sizes ×0.8 / ×1.2 (does the regular +10% still flip?); V3 also reports whether water binds on any day 1–21 for any profile; V4 reports Eager by check-in rhythm (is it above ×1.30 for casuals?).
- **Pass:** regular planner ≥ `[+10%]` at d60; no personality the planner's pick more than `[40%]` of the time; casual whole-stay cost ≥ `[−10%]` at d60; active ≥ 0%. If V4 fails the solved check, the next numbers to try are the specialist size (×1.25–1.40) before any rule.

**Size:** small (numbers and text only). **Not in the first test** beyond Eager and Generous: V4 changes the build's Generous to ×1.10 if KC picks G1.

## Round 13 (2026-12-09): water, a better fix
**KC decided (round 13): numbers only, one shared well** ([water sim](../sim/2026-12-09-bplus-water.md), its combo B). Not the A/B/C rule options below: KC doesn't want a separate supply that works differently, and wants mothers drinking as the late game. The sim showed numbers alone fix both findings without moving D29 milestones, the seed track or weeks 1–3:
- upkeep `[PLACEHOLDER: 4/hr]` per drinking mother (was 30), flat, from the same well flow as planting;
- the guard keeps `[PLACEHOLDER: ¾]` of the flow for planting (mothers may use `[¼]`; was ½);
- well flow upgrades from level 11 on are `[PLACEHOLDER: ×2]` stronger (+6/hr per level); weeks 1–3 unchanged.
- Result (sim, day 120, casual/regular/active): 8 / 11 / 11 drinking mothers; active planting water lost ≈ 0%; gifts 30–41% of income (watch: closest to half for actives); the well knob is not a solved first buy. Removing the guard breaks crops (−77–90%), so it stays.
- **Process rule (KC, round 13): KISS.** Tune numbers, tested in a sim, before inventing a mechanic to fix a problem. See the designer brief.

**The problem (sim Q1, Q3):** at 30/hr with the half-flow guard, only 0–2 mothers drink while 8–19 exist. Casual and regular wells spill most of their flow, so upkeep costs them nothing, yet the guard still blocks mothers. Active players lose 26–39% of their planting water.
**KC rejected overflow:** players would have to wait for the well to fill before mothers drink.
**Must hold:** no waiting to fill · nothing declines · no per-kind limit · no player math · no solved pick · no new pocket resource · resting stays free.
**Root cause:** mothers and planting share one pipe, so every rule picks a winner between them, either a hidden line (the guard) or the player's patience (overflow). A gives mothers their own pipe, B lets the player pour each drink, C removes the pipe.

**A. A mothers' channel** [rule] (a well knob `[PLACEHOLDER: name]`). Mothers drink from their own channel, never from the planting flow. The first step comes free with the mother garden; each knob step feeds more `[PLACEHOLDER: 3 → 6 → 10 → 15 mothers; ~8/hr each, shown as drops]`. The half-flow guard goes away. Oldest drink first; extras nap; the rest switch and "Who rests instead?" stay. Glance: `channel: 6 of 9 drinking`.
- *Feels:* "I dug the channel deeper and three more mothers woke up." Pride you build.
- **+** Planting never loses water, which fixes active players. Casuals have a drinking mother from their very first one. Nothing to wait for. A real build choice: channel, well or other knobs.
- **−** Honestly, it's a seat count shown as water: "water is the limiter" becomes "the channel is". Casuals' spill stays wasted. Could be a solved first buy if mothers pay back fast (sim checks).
- *Resembles:* OGame's energy (a power plant that runs the mines); housing caps. *Different:* it's visible water feeding named mothers, and nothing stops working for lack of it: extra mothers just nap.
- 💰 A paid channel step is the rain barrel already in `monetization-ideas.md` (same risk: paying to skip a designed cost).
- **Sim:** drinking mothers d30/60/120 per step · gift share under half by d120 · is the channel always the best buy? · step costs. **Size:** small–medium.

**B. One drink per gift** [rule]. No hourly upkeep, no guard. A mother drinks once per gift, from the well's **stored** water: tap **💧 water mothers** in the mother garden and it shows the price first (`water 6 mothers · 💧 240`, `[PLACEHOLDER: 💧 40 each]`, oldest first). Her `[12 h]` gift starts when she drinks.
- *Feels:* tending. You bring water to your mothers and they perk up.
- **+** Uses the water casual and regular players spill anyway, so it's free for them. Active players see the price and choose crops or mothers in the moment; no waiting. One simple comparison: price vs the well.
- **−** Adds a task to a garden meant to be quiet. With plenty of water it's a tap with no choice (a chore). A forgotten tap leaves mothers idle (not a loss, but a miss). Actives may feel "water mothers first" as a to-do.
- *Resembles:* watering in Stardew Valley or Animal Crossing. *Different:* nothing wilts; water buys a gift, never survival.
- **Sim:** a drink price where actives are near break-even (not solved) · share of casual spill used · taps per visit. **Size:** medium.

**C. Bold: mothers don't drink** [rule; reopens KC round 6]. Mothers cost nothing; plot-weeks are the limit (the sim found plots, not water, limit most players). Runaway control moves to the gift: a mother's gift is `[PLACEHOLDER: half a friend's]`. Napping goes away; rest stays for pictures.
- *Feels:* "every mother gives." Simplest and warmest.
- **+** No napping, no "who rests", no well line. Small: it removes a system.
- **−** Reopens KC's call that water is the limiter. Mother income grows with mother count, unchecked: a mother farm becomes a strategy, which strains "nothing counts mothers". The well knobs lose their lasting use (D29).
- **Sim:** gift share by d120 with no limit, on round-12 numbers · does a "quarter of plots" mother farm beat crops?

*Number-only fallback* (round 12's A): upkeep `[~8/hr]`, guard at a quarter. It still takes up to a quarter of actives' water, and the hidden line stays.

**Recommend A.** It's the only option that fixes both findings without asking anything of the player in the moment and without reopening round 6. B if KC wants mothers tended by hand; C is worth one cheap sim run as a check on whether water needs to limit mothers at all.

## Round 12 (2026-12-09): the mechanics sim
**From:** the [B+ mechanics sim](../sim/2026-12-09-bplus-mechanics.md) (a paper model on placeholders, questions 1–6 and 8). KC's round 11 priority applies: mechanics and hooks first. Tags: **[number]** = tune a placeholder · **[rule]** = change how it works.
**KC decided (round 12):** §1 overflow **rejected** (→ [Round 13](#round-13-2026-12-09-water-a-better-fix)) · §2 A, 12 h gifts twice the size · §3 A, ½ portion per petal, and portions keep scaling with your crop value · §4 rerun with matching, measured vs all crops, reach shapes in reserve · §5 A, accept droughts, gift bag in reserve. KC's words: [Discussion](#kc-round-12-2026-12-09).

**Headline:** for most players, plots are the limit, not water. Upkeep costs casual and regular players nothing, yet the half-flow guard still lets only 0–2 mothers drink while 8–19 exist by day 60. Most mothers would nap forever. Fix 1 matters most, and fix 3 depends on it.

### 1. Water: who drinks
**Finding:** at 30/hr with the half-flow guard, 0–2 mothers drink (casuals: none until ~day 90). The well spills 41–98% of its flow for casual and regular players. Active players lose 26–39% of their crops at *any* upkeep, because mothers always take the full half.
- **A. Upkeep `[PLACEHOLDER: ~8/hr]`, keep the guard** [number]. ~5–8 drink on a 100–130/hr well; gifts ~31% of income by day 120.
  + One number, no new idea. − Active players still lose a third of their crops; the guard stays an invisible 50% line.
- **B. Mothers drink only the overflow** [rule] (**bold:** mothers stop sharing planting water). When the well is full, the extra runs down a little stream to the mother garden; the oldest mothers drink first. Upkeep `[PLACEHOLDER: ~8/hr]` sets how many the stream can feed. The half-flow guard goes away.
  - *Feels:* "while I was away, the overflow watered my mothers." A full well stops being waste.
  - **+** Free for casual and regular players (they spill anyway). Limits itself for active players without taking their crops. A visible stream replaces a hidden line. A real choice for actives: plant everything, or let the well fill overnight for the mothers.
  - **−** Drinking rises and falls through the day, so the label must read "waiting for overflow", not "napping". It favours absence a little: casuals' gift share rises (that's catch-up, and I think it's fine). Needs a sim rerun and a stream in the UI. Medium.
  - *Resembles:* rain-barrel and spill mechanics in farm sims. *Different:* the spill feeds characters you named, and it's the casual player's catch-up.
- **C. Keep 30/hr; accept 1–2 drinking** [no change]. Mothers mostly mean line seeds, pairing and pictures; gifts come from friends in plots.
  + Simplest. − Motherhood is the payoff of the whole life cycle, and most mothers would never drink; past the first 1–2, a new mother never earns back her plot-days (sim Q4).

~~**Recommend B** with `[~8/hr]`~~ **KC rejected B:** players would have to wait for the well to fill before mothers drink. New options: [Round 13](#round-13-2026-12-09-water-a-better-fix).

### 2. Gift timing: casuals miss half
**Finding:** with one gift held and a 6 h ripening time, casuals collect 0.44 of what their friends make (regular 0.77, active 0.88).
- **A. A gift every `[PLACEHOLDER: 12 h]`, twice the size** [number]. Moves the three to 0.89 / 0.86 / 1.10.
  + One number; matches a morning-and-evening visit. − Fewer gift moments for frequent players; droughts last twice as long in days.
- **B. Hold 2 gifts** [rule]. + More moments for actives. − A store that fills is a quiet "come back" nudge, and two bundles clutter a plot.
- **C. The gift keeps filling while it waits** [rule]. Ripe at `[6 h]`, then a portion bigger every `[few hours]`, up to `[24 h]` worth. *Feels:* "Pip saved up for you."
  + Rewards coming back without punishing an early tap; the bundle art already grows. − Two things now grow a bundle (petals and time), so it's harder to read.

**Recommend A** for the first test. C if testers miss frequent gifts.

### 3. Petals: a friend that outearns a crop
**Finding:** a friend earns 0.6 × (3 + petals) ÷ 3 of a crop, so 3 petals = 1.2×: a fully cared-for friend beats harvesting, which risks a solved pick. Meanwhile befriending is slightly negative for casual and active players, because a mother only pays back while she drinks.
- **A. +½ portion per petal** [number] (0.6–0.9× a crop). + Care still visibly grows the bundle and never passes a crop. − A casual who skips petals stays at 0.6.
- **B. Portions 2 + 1 per petal** [number] (0.4–1.0×). + Petals matter a lot. − An uncared-for friend looks stingy, which hurts casuals most.
- **C. Petals steer, never grow** [rule]. Fixed `[3]` portions; petals tilt odds, raise bond and the seed chance. + Simplest; petals become pure choice. − Loses "I cared and it grew"; regulars fall below break-even.

**Recommend A**, together with fix 2: friends land near 0.6–0.95× a crop for every profile. **Pushback on the target:** break-even isn't the goal. A friend should cost a little income and earn it back as a drinking mother, which only works once fix 1 lets mothers drink.
**Also a call: portions scale with your own crop value** (sim A2) [rule]. Recommend **keep scaling**. Fixed portions fade to ~2% of income by month 2, so gifts would feel like they shrink, against the spirit of "nothing declines".

### 4. Layout payoff
**Finding:** the best layout beats a random one by only +1–4% (target 10–20%) and beats all crops by +7–13%. On a 4-wide grid almost any spot touches 2–4 crops.
**Pushback on the measure:** the sim gave every touched crop the same bonus. The layout choice we designed is *matching* (Eager beside pumpkins, Thrifty beside potatoes). Measure that before changing rules.
- **A. Measure against all crops** [target]. +7–13% is already there. + No change. − "Layout becomes the game" (Grown stage) is oversold; it becomes "layout is a choice".
- **B. Reach of 2 plots** [number]. − On a 4-wide grid it covers nearly everything, so placement matters *less*. I'd skip it.
- **C. Each personality reaches its own shape** [rule]. Eager its row, Thrifty its column, Sunny the diagonals `[PLACEHOLDER]`, shown as a glow while you plant.
  - **+** A real spatial puzzle that changes as friends come and go; identity first. **−** More to learn; medium. *Resembles:* Stardew Valley's sprinkler patterns. *Different:* the shape belongs to a named friend and leaves when she graduates.

**Recommend:** rerun with matching; use A's target meanwhile; C is the fix if play shows placement feels flat. Not in the first test.

### 5. Gift droughts
**Finding:** the lowest odds are 7% (petals dilute: Eager's notes 10% → 7%), and a 10-gift gap happens 95% of the time. A floor of 10 does nothing (no base weight is under 10); 20–25 only partly helps. Garden-wide gaps are short, except casual 📖 (18 days), and Harvest to covers any need.
- **A. Accept it** [no change]; drop the floor-10 placeholder. + Personalities keep their character. − A Curious plant can feel like "never coins".
- **B. Base floor `[20]`** [number]. − Flattens personalities (Curious 80 → ~60) and still leaves 13%.
- **C. A gift bag per plant** [rule]. Each plant draws from a bag of `[10]` tokens matching her odds, without putting them back, and refills when empty. Every currency turns up at its rate within each 10 gifts.
  + No droughts, personalities intact, odds still shown. − Hidden "tokens left" state (shown in details; min-maxers will count). *Resembles:* card-deck randomisers (Tetris's piece bag). Not a pity timer: nothing counts misses.

**Recommend A** for the first test, and watch the "surprise or noise?" question. C if droughts feel bad in play; it beats a floor.

### 6. Free seeds: no call needed
1–6% of plantings; shop buying doesn't collapse; Heirloom already makes seeds free. So line seeds are worth personality and colour, not coins, which is their job. Round 10's controls stay as placeholders. Up to 36% of casual drops are blocked by a full pouch at full controls: fine, nothing is lost.

**Standing checks:** no new held resource · no player math (bag tokens, if ever used, live only in details) · nothing declines (gifts scale, never shrink).

## Round 10 (2026-12-09)
**KC decided:** free seeds are a bonus on top (rate and amount controllable; the tap stays) · no year-long colour grind · ripe gifts show contents · late game, exact colour limited only by time · pixel art in the mother garden, using rest. KC's words: [Discussion](#kc-round-10-2026-12-09).

**1. Free-seed controls** (placeholders, see [Line seeds](#friends-and-mothers)). Each control moves one thing, so none becomes a must-have:
- **rate ← care and knowledge:** base `[~1 in 8 gifts]`; each filled petal `+1 in 20`; 📖 research *Seed saving* raises the base `[3 steps]`.
- **amount ← building and personality:** a potting-shed knob *drying rack* `[1 → 2 → 3 seeds per drop]`; *Generous* plants drop +1 (fits "bigger harvest", so no third job).
- Mothers have no petals: research and knob only. The pouch cap stays (`[5]` per line, a knob could raise it).

**2. Colour: random early, exact late.** Early and mid game stay as they are: blended tint, small shift, the sprout surprise, and choosing parents to steer. A late unlock, **🪙 dye** `[PLACEHOLDER: 📖 research milestone *Botanical dyes*]`, sets an exact hue, saturation and brightness on a seed or a grown plant. Time is the only limiter: growing each plant to motherhood. Breeding for colour becomes optional craft; randomness stays in personalities and hybrids.
- **Superseded by this:** the stop-on-swatch nudge pot (a second, weaker dye nobody needs once the exact one exists) and the journal colour wheel (its job was making a year-long grind reachable; the grind is gone).
- **I reversed my round-9 view.** I called an exact dye "a solved pick". It is, for colour, and that's fine: colour carries no gameplay, and 🪙 buys looks.

**3. The mother garden is a canvas.** Art plants are **rested mothers** (🌙: no water, no gifts, nothing lost), so water never caps the picture; growing the plants does. See [Mother garden](#the-mother-garden-a-canvas): a grid you arrange, free to grow, zoom to the whole picture, 📷 PNG now, shareable links once there's a server.

**4. Exploits checked.** Rest-then-wake gains nothing once **gifts ripen on drinking time only** and pairing, the seed tap and slow-mother powers need a drinking mother. Nothing may count mothers as a score. Details: [Mother garden](#the-mother-garden-a-canvas).

**Scope:** none of round 10 is in the first test. Colour must still show at sprout.

## Pitch
You still plant, harvest and sell. But any plant you like can be asked to stay: it gets a name and a personality, gives gifts that wait for you, and grows up through stages that each change what you do. Grown up, it becomes a **mother**: she frees her plot, gives seeds of her line, pairs with another mother to make a plant you've never seen, and takes her place in a garden you can arrange into a picture. Nothing ever wilts.

## Core rules
1. **Crops stay.** Shop, planting, Harvest to, seed track: unchanged.
2. **"Let it stay" is a deliberate plot action** (like 🌾 Go to seed, D24). Harvest to never befriends. A ready plant can be harvested out *only until* it's named; after that its exits are warm: graduate, porch, (later) rehome.
3. **Care only adds** (petals on friends in plots; unfilled = a normal gift). **Gifts wait like ripe crops** (one held, no daily reset, no streak). **Nothing declines**, even when water runs short (they nap).
4. **Each stage adds a verb, not a bigger number.** **One game:** no friend-only currency or screen; every gift lands in the same sweep.
5. **Colour is cosmetic:** no mechanic depends on telling two hues apart. **Numbers are opt-in:** every hidden number has a glance label and a details view.

## A plant's life
| stage | when (pumpkin) | what you *do* now |
|---|---|---|
| **Crop** | day 0, ready in 5 min | Harvest it (🪙/🍯/📖), seed it (🌾), or **let it stay** |
| **Friend** | days 0–7 | Named ("Pip"), personality shown (*Eager*). Collect gifts; **fill petals** to steer the next gift; read mood lines; quirks appear as bond rises |
| **Grown** | days 7–21 | Full size, colour fully shows. **Plant around it:** its personality reaches the plots beside it. Layout becomes a choice (round 12: worth it vs all crops) |
| **Mother** | ~day 21, you pick when | "I think I'm ready." **Graduate** her: plot frees. She drinks water, gives gifts or line seeds, can be **paired**, or rests as part of a picture |
| **Elder** | 1 year | Keepsakes, full journal page. Pride only, **no power** |

**Timelines by kind** (friend → mother): **fast** (radish, lettuce, sunflower, clover) ~1 week · **medium** (pumpkin, rose, strawberry) 2–4 weeks · **slow** (herbs, giant pumpkin, night jasmine, trees) 1–3 months. Slow mothers aren't bigger, they do a different thing: **tree = nursery** (a pairing beside her offers 2 seeds, keep one) · **night jasmine** (her pairings finish by the next morning) · **herb** (her D29 `helps` reaches every plant of her line). Gifts and upkeep are the same size for every kind, so a radish's head start buys nothing a tree can't match later.

## Friends and mothers
- **Befriending costs plot-time.** A friend's gifts are smaller than replanting crops there would earn: you're investing weeks of a plot in a line.
- **Line seeds:** they grow ordinary crops that **carry the parent's personality** and her colour ± a small shift. That's how a mother pays off: through the crops you plant. Two sources, both kept (KC, round 10): **(a) the tap:** instead of taking a drinking mother's gift, tap her for a few seeds (a choice, never a roll; the reliable source); **(b) free drops:** any friend's or mother's gift sometimes holds seeds of that plant's line, **on top of** the currency, so no gift ever misses. **Rate** rises with filled petals and *Seed saving* research; **amount** with the *drying rack* knob and *Generous* (see Round 10 §1). Seeds re-roll colour only, so planting several and keeping the closest shade is a breeding tool. Shown only in the seed picker, under her face ("3 left"); each line's pouch holds `[PLACEHOLDER: 5]`, and when it's full no seed drops (nothing lost).
- **Water upkeep:** each drinking mother takes a flat amount from the well's flow: `+80/hr · mothers −4/hr each`. **Capacity is uncapped** (KC, round 6): water limits *drinking* mothers; tune numbers before any per-kind limit. **Upkeep `[PLACEHOLDER: 4/hr]` per drinking mother. Guard rail:** the well always keeps `[PLACEHOLDER: ¾]` of its flow for planting; mothers past that line nap. Well flow levels 11+ are `[PLACEHOLDER: ×2]` stronger (KC, round 13: numbers only, one shared well; was 30/hr and ½, which let only 0–2 mothers drink).
- **Napping and resting:** when water is short, the **newest** mothers nap first (😴, wakes on her own); a pairing in progress never auto-naps. Each mother's card has a 💧 / 🌙 switch: **rest her any time** (KC, round 7). Waking one when the line is full opens "Who rests instead?" with the drinking mothers' faces; your choice sticks. The well shows `mothers 8 of 10 drinking`. Napping and resting cost nothing: no gift, bond or stage lost.
- **A resting mother only rests** (round 10, closes the rest-then-wake trick): her gift ripens on drinking time only (it pauses, then resumes); she can't pair or be tapped; a slow mother's power (nursery, night jasmine, herb `helps`) works only while she drinks.

## The mother garden: a canvas
A quiet place: no petals, no tasks, no adjacency (flavour only: neighbours chat). Layout: UI designer (a strip at the garden's edge that opens full screen, not a 5th tab, fits D30). Round 10 makes it the art board.
- **A grid you arrange.** Each mother has a cell. Move one to an empty cell, or swap two (tap, tap; drag on desktop). Empty cells show plain ground. A **select box** rests or wakes a whole patch at once, so a 500-plant picture never means 500 switches. New mothers land in the first empty cell near the gate.
- **Size: free, and it grows with you.** The grid adds a row or column whenever a plant sits on its edge, or when you tap ➕ on a side `[PLACEHOLDER: start 8×8]`. **No cap, no cost.** Why none is needed now: drinking mothers are capped by water, rested mothers cost nothing, and the real limiter is plot-weeks (every pixel was grown to motherhood in a plot). A technical ceiling `[PLACEHOLDER: 64×64]` is a build limit, not design. A rising cost would be a cost curve, which we avoid.
- **Viewing on a phone:** pinch to zoom; past a zoom level each plant draws as a flat square of her colour, so the picture reads as pixels. A **"whole picture"** button fits the grid to the screen. Looks: UI designer.
- **📷 Take a picture:** renders the grid to a **PNG download** (browser-only, works under D2). Two styles: *garden* (plant art) and *pixels* (one square per plant). On phones the system share sheet can send the PNG straight to apps, still with no server. A **shareable link** (opens your garden in a browser) needs a server: later, with neighbourhoods.
- **Exploits and edge cases:**
  - Rest to dodge upkeep, then wake: gains nothing (resting forfeits gifts and powers, and waking still obeys the water limit). Hoarding rested mothers to wake once the well grows is just progress.
  - **Nothing counts mothers** (no score, prestige or neighbour rank by total), or art farms become the min-max route.
  - When neighbours can visit, they'll see pictures: user-made images need a report button and moderation (PM, later).
  - Thousands of plants in one save: a build question, flagged for the developer.

## Gifts and petals
**A gift** is a ripe bundle on a friend or mother, like a ripe crop: never a currency, never held.
One ripens every `[PLACEHOLDER: 12 h]` of plot time (friend) or drinking time (mother) (KC, round 12).
Its size is a number of **portions** `[PLACEHOLDER: 6 + 1 per filled petal]` (half a 6 h portion per
petal, KC round 12: a friend earns 0.6–0.9× a crop plot, never more), all in **one** currency.
A portion's value tracks the player's own crop income, so gifts never shrink as the garden grows (KC, round 12).
When the gift ripens, **one roll** on that plant's **gift odds** picks 🪙, 🍯 or 📖 for the whole
bundle (KC, round 9). Portions of different currencies are worth the same at D27 rates, so no roll
loses value. A roll can still miss the currency you needed; crops (Harvest to) cover needs, and
gifts are a bonus. Sometimes a gift also holds **free seeds** of that plant's line, on top (see Line seeds).
**Drought** is the cost of one roll: a Curious plant (10% coins) goes 10 gifts without coins about
35% of the time. Fine while crops cover needs; never a pity timer or streak counter. The sim found
droughts long but covered by crops; **KC accepts them for the first test** (round 12), with a
per-plant gift bag in reserve ([Round 12 §5](#5-gift-droughts)).

**Gift odds = personality weights + petal weights.** Each personality has base weights (sum 100);
each filled petal adds **+20** `[PLACEHOLDER]` to its own currency. Odds = weight ÷ total. Nothing
ever drops to 0%, and nothing needs clamping.
| personality (per-plant bonus) | 🪙 / 🍯 / 📖 base `[PLACEHOLDER]` | label |
|---|---|---|
| *Eager* (grows faster) | 50 / 40 / 10 (KC's example) | coins and honey |
| *Generous* (bigger harvest, +1 free seed) | 34 / 33 / 33 | a bit of everything |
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
honey" to "honey and coins", and the bundle gets one portion bigger. Filling petals also raises bond
and the free-seed chance. Mothers have no petals: their odds are personality only.

**Where the choices are:** *before* the gift (which personality to keep or breed, which petals to
fill, who to plant beside whom), never at the sweep. **The sweep just collects:** any Harvest to
pass (🪙, 🍯 or 📖 picked) also takes every ripe gift as rolled; with no mode picked, tapping a
gift plant collects it. The mode steers crops only (D24 unchanged). While a gift ripens, its chip
shows the label (`🎁 mostly honey`); **once ripe, it shows what it is** (`🍯 ×4 · 🌱`, KC round 10),
so the surprise lands when you come back. If the hive is full, a honey gift stays on the plant,
whole and still bouncing, until there's room; nothing is lost.
- **Not gambling:** no payment, every outcome useful, odds always shown, no streaks or pity timers.
- **Trade-off to test:** personalities now have two jobs (a per-plant bonus and a gift tilt). Where possible the two point the same way (Sweet, Curious), so it reads as one idea; Eager, Thrifty and Generous don't. If testers can't hold both, drop the per-plant bonus for mothers or make the tilt follow the bonus.

## Breeding and personalities
- **Pair two drinking mothers** (tap, tap). Both skip gifts while they pollinate. A seed waits like a gift; plant it like any crop; when it sprouts you see what you got (the hatch moment).
- **What a pair makes:** same kind → that kind, new roll. Two of the **10 start kinds** → one of **45 hand-made hybrids** `[PLACEHOLDER: start with ~6]`. **Hybrids of hybrids: yes** (KC, round 6); **depth beyond level 2 and how level-2 results are chosen: still undecided** (KC considering). Other seed-track kinds: same-kind only `[PLACEHOLDER]`.
- **Hybrids are sideways:** one feature from each parent (radish × pumpkin: pumpkin-sized, ready in minutes, thirstier). Never strictly better. Only from pairing, never the shop or seed track (D29).
- **Personality roll:** parents' personalities are likely; 🍯 **honey treat** makes one parent's much more likely; a "could be anything" chance `[PLACEHOLDER: ~1 in 5]`. 📖 **study the pair** shows the hybrid's silhouette and the odds. Tree nursery: 2 seeds, keep one. No real-money roll, ever.
- **Best personality depends on the plant:** pumpkin wants Eager (more pumpkins between visits), radish Generous, potato Thrifty, lavender Sweet, mint Curious. The gift tilt pulls too: a Curious pumpkin grows slower but brings notes. That's a real choice, not a solved pick.

## Colour: a tint system
**Art:** each sprite has negative space (body and petals) filled with the plant's colour. No unique
art per colour; test the fill across the whole spectrum on every sprite.
**A colour is three numbers:** hue (0–359°), saturation and brightness (0–100), shown as a swatch.
**Early and mid game: random, steered by parents.** Shop and seed-track plants roll near their kind's natural hue (radish red, sunflower yellow…) `[PLACEHOLDER: ± 20°]`. Pairing blends:
1. **Hue = the midpoint of the parents' hues the short way round the wheel, ± a small random shift** `[PLACEHOLDER: up to 4°]`. Red (0°) × yellow (60°) → orange (30°) ± 4°. Exactly opposite hues: either way round, 50/50.
2. **Saturation and brightness = the parents' average, each ± a small shift** `[PLACEHOLDER: up to 3]`, kept inside a readable band `[PLACEHOLDER: brightness 25–90]`. Pastel × pastel stays pastel.
Line seeds' crops (tapped or dropped) take the parent's colour with the same small shift. The craft: pick parents, plant several seeds, keep the closest shade.
**Late game: 🪙 dye, exact** (KC, round 10). Unlock `[PLACEHOLDER: research milestone]`. Pick a swatch (a hex field in details for exact matches; an eyedropper copies another plant's colour) and pay 🪙 `[PLACEHOLDER: flat price per dye, no curve]`:
- **on a seed:** it sprouts in exactly that colour (cheap; the art player's main tool);
- **on a grown plant or mother:** a repaint (dearer `[PLACEHOLDER]`), to fix a pixel or reuse a mother.
- A dyed mother's line seeds carry her dyed colour ± the shift. Dye reaches the full range, near-black and near-white included `[PLACEHOLDER: art wants them; the sprite outline keeps the plant readable]`; breeding stays inside the band.

**Tiers are finishes, not hues** (readable without colour vision; looks: UI designer) `[PLACEHOLDER]`: **plain** (base kinds) · **two-tone** (level-1 hybrids: a second fill region, lighter or darker, same hue) · **shimmer** (level 2: a slow sparkle; a static mark under reduced motion). Dye changes colour, never finish. Deeper than level 2: add a finish or stop at shimmer.
**Accessibility (KC, round 7):** full colour-blind support may not be solvable for a whole-spectrum hobby; accepted *because colour carries no gameplay*. Tier, kind and personality never rely on hue; details name the colour (`hue 31° · warm orange`).

## Neighbour influence
**Grown friends in plots** pass their personality to the plots beside them (and with it, that crop's flavour of bonus); mothers reach crops only through line seeds. The min-maxer's choice: graduate her now, or keep her in the plot to shape neighbours. **A plot touching two Grown friends: the player picks, and the pick sticks** (planting sheet shows the faces, last choice preselected; badge "Eager · from Pip"). One personality per crop. Rejected: strongest wins (a number), both stack (solved checkerboard), random.

## Layered disclosure
**The pattern:** every hidden number has two layers. **Glance:** a friendly label, art and plain words, enough to play well. **Details** (a "more info" tap): the exact numbers and how each factor moves them (`Eager 50/40/10 → +💧 → 42/50/8`). No decision ever *needs* the details; tutorials never point there. Min-maxers get their spreadsheet inside the game; everyone else never sees a %.
**Why not leave it to data-mining:** hidden numbers don't stay hidden in a browser game; they move the best play to a stale wiki tab and casuals feel others know secret rules. Shown odds keep random gifts honest.
**Gift label rule** (thresholds `[PLACEHOLDER]`). Round each odd to a whole %, sort high to low as
A ≥ B ≥ C (ties in the order 🪙, 🍯, 📖). Take the first rule that fits:
1. A ≥ 60 → **"mostly A"** · 2. C ≤ 15 → **"A and B"** · 3. A − C ≤ 15 → **"a bit of everything"**
4. otherwise → **"a bit of everything, extra A"**; if A − B ≤ 5, **"…extra A and B"**
**Seed suffix:** if the plant can drop seeds, add `· 🌱 sometimes seeds`; if its pouch is full, `· seed pouch full`.
Label and details use the same rounded numbers, so they never disagree.

| thing | glance | details |
|---|---|---|
| gift contents | label while ripening; what it is once ripe (`🍯 ×4 · 🌱`) | odds, base + each petal's shift |
| free seeds | `🌱 sometimes seeds` | chance (base, petals, research), seeds per drop (knob, Generous), pouch count |
| gift size | bundle art grows | portions (base + per petal), value per portion |
| breeding (personality) | *likely* / *could be* faces | % per outcome; honey treat's change; "could be anything" % |
| breeding (colour) | a swatch strip of possible shades | midpoint, shift range |
| personality bonus | "grows faster" on the packet | `5:00 → 4:00`, stacked with Trick multipliers |
| neighbour influence | plot badge "Eager · from Pip" | which neighbours qualify, effect size |
| water and napping | `mothers 8 of 10 drinking` | upkeep per mother, the water limit (Round 13), who naps next |
| stage timing, bond | "I think I'm ready", mood lines | days to next stage; bond to next quirk |
| a plant's colour | the plant itself | hue / saturation / brightness, colour name, "dyed" or "bred" |

## Currency fatigue (standing check)
Every feature answers "does this add something the player holds and counts?" Default: **no**: pay in 🪙🍯📖💧 or show it as state; a 5th pocket resource needs KC's sign-off. **Rounds 9–10 add none:** gifts pay in existing currencies; free seeds live in the seed picker, capped per line; the dye is an action paid in 🪙; the canvas grid, picture and 📷 export are state and actions; rest is a switch. **The top bar stays 🪙 🍯 📖 💧.** Roles: 🪙 **looks** (decorations, dye, keepsakes) · 🍯 **makes** (treats, hive crafts) · 📖 **knows** (study, research, quirks sooner).

## A 5-minute check-in and D29
**Check-in:** look (crops glow, gift plants bounce, a ripe gift shows `🍯 ×4`, a seed cracks) → one sweep takes crops and every gift → replant around friends → one friend moment (fill a petal, graduate, pair, place a mother in the picture) → maybe "Let it stay" → a build or research, one pin.
**D29:** seed track, shop, buildings, research stay. Two deliberate plot actions (🌾 Go to seed, 💛 Let it stay); pairing is an end-game second source, hybrids only; well knobs gain a lasting use (upkeep); new knob *drying rack*; porch pots knob `[PLACEHOLDER]`.

## Smallest playable test
- **Slice (dev speed-up, phone):** radish, pumpkin; Let it stay; Friend with name, the 💧 petal and 2 personalities (Eager, Generous) with random gifts, chip label (ripe gifts show contents) and details view; Grown sharing personality; mother garden with upkeep on the well and the rest switch; line seeds (tap); one pairing (radish × pumpkin → one hybrid, two-tone) with blended tint colour.
- Colour visible from sprout (the hatch moment; also what makes seed selection work later).
- **Out (round 10 included):** free seed drops and their controls, dye, canvas arranging, zoom-to-pixels, 📷 export; also porch, honey treat, study, slow kinds, elders, other hybrids, level 2. Art is an end-game hobby: test the loop first.
- **Feelings:** Is "let it stay" a real choice? Do random gifts feel like a nice surprise or noise? Does anyone open the details view, and do casuals ignore it happily? Does a mother garden of 5+ feel like friends or a counter? Is the hatch (and its colour) a delight?

## What the simulator should check
1–5: **mother timelines** by kind (day 30/60/120) · **upkeep vs runaway** (crops stay the bigger income share) · **capacity** (done in the [water sim](../sim/2026-12-09-bplus-water.md); recheck past day 120, where the ×2 late well matters most) · **befriend vs crop** with 12 h gifts and ½ portion per petal (never always right; D19's 0.6×) · **layout payoff** with personality *matching*, measured vs an all-crop garden `[PLACEHOLDER: 10–20% better]`, never mandatory (KC, round 12).
6. **Gift-odds balance:** does any personality × petal combo dominate? Does each currency stay in its D27 band? Drought length with one roll per gift; does a base-weight floor fix it?
7. **Art pacing (replaces colour convergence):** real days for a regular and a dedicated player to grow a 16×16 and a 32×32 picture (256 / 1,024 mothers), with dye unlocked; 🪙 needed for the dye vs late-game 🪙 flow. Target: a small picture in weeks, a big one in months, limited by plots, not coins.
8. **Seed flow:** free seeds per day vs plots free, at low and fully upgraded rate and amount; how often pouches fill; do shop seed purchases collapse? Tune rate before amount, amount before pouch size.

## Still open / placeholders
- All numbers: timelines, gift portions and weights, petal +20, upkeep, half-flow share, personality sizes, "could be anything" chance, colour shifts and band, label thresholds, seed rate steps, drying-rack amounts, pouch size, gift interval `[12 h]` and size `[6 + 1 per petal]`, dye prices, start grid and technical ceiling.
- Water numbers (round 13): upkeep `[4/hr]`, guard `[¾]`, late well `[×2]`; past day 120 unmodelled. Reserves: reach shapes (layout), gift bag (droughts).
- Free-seed controls (petals, research, knob, Generous): proposed. Dye unlock (research milestone vs building knob); dye on grown plants (repaint) and full-range black/white: proposed.
- **Hybrid depth beyond level 2**, and how level-2 results are chosen (KC considering). The finish ladder works with any answer.
- Shareable garden links (need a server; with neighbourhoods). Moderation of visible pictures (PM, later).
- Names: personalities, hybrids, stages, finishes, *Seed saving*, *drying rack*, *Botanical dyes*. When the mother garden opens (~week 1). Rehome; terrain zones (later).
- 💰 logged in `design/monetization-ideas.md`: mother-garden cosmetics, paid rain barrel, extra porch pots, picture frames and filters, printed prints, a paid early dye unlock (logged, not designed; risks noted there).

## Superseded
- Rounds 6–9: petals all "make the gift bigger" → each tilts toward its currency · the sweep picks a gift's currency → gifts are rolled, the sweep collects · 6 rolled colours, tier palettes, shape cue → tint, blending, finishes · "depth stops at level 2" → open · rest only when water is short → any time · gift as several rolled pieces → one roll.
- Free seeds: model (ii), 🌱 as a 4th outcome of the roll (broke "no dud", flooded the picker, needed a 4th petal) → bonus seed on top (KC, round 10). Fixed drop rate `[~1 in 4]` → rate and amount you can raise.
- Dye pot "makes a chosen colour likely" → "toward the swatch, never past" → stop-on-swatch nudge (round 9) → **exact late-game dye** (KC, round 10). My round-9 rejection of an exact dye ("solved pick, coin sink") is reversed: colour is cosmetic, so a solved colour pick costs nothing.
- Completionist analysis (round 9): one exact shade ~1–4 months, all 256 a year+ → KC: not a year-long hobby; exact dye makes any picture a matter of time.
- Journal colour wheel of 72 × 5° slices (round 9 proposal) → dropped; its job (a reachable rainbow) is done by the dye.
- Mother garden "grows a new bed as it fills", flavour only → a free, growing grid you arrange as a picture.
- Rounds 8–9 questions → answered in rounds 9–10. Round 10 questions (dye reach, free-seed controls, mother-garden size) → answered in round 11; the canvas size cap stays open (see Decision).
- Drought fix "a floor on base weights `[no weight under 10]`" → dropped in round 12: the sim shows it does nothing (no base weight is under 10).
- **Mothers drink only the well's overflow** (round 12 §1 B) → **rejected by KC, round 12:** players would have to intentionally wait for their water to fill before mothers drink; waiting as a mechanic is bad. Replaced by the [Round 13](#round-13-2026-12-09-water-a-better-fix) options.
- Round 13 rule options **A mothers' channel, B one drink per gift, C mothers don't drink** → **rejected by KC, round 13:** no separate water supply that works differently from the well; mothers drinking stays the late game (rules out C); numbers alone fix it (water sim). Sim's rule variant "mothers use only what planting didn't use yesterday" → skipped (a softer version of the overflow incentive). Upkeep 8/hr with a ½ guard → still costs actives 33–36%. No guard → crops −77–90%.
- Gift every 6 h, `3 + 1 per petal` (3 petals = 1.2× a crop) → every 12 h, twice the size, +½ portion per petal (KC, round 12). Gift options *hold 2* and *keeps filling* → not picked. Petal options *2 + 1 per petal* and *petals steer, never grow* → not picked. Layout target "+10–20% vs a random layout" → vs all crops for now; *reach of 2 plots* → skipped (covers nearly everything on a 4-wide grid). Drought floor of 20 → not picked (flattens personalities, still leaves 13%).

## Questions for KC
Round 16 (currency timing; the sim runs TA–TA2-H3 first):
1. **Notes timing:** Harvest to 📖 opens when you learn your first 🌱 Soil or 💧 Water level, so the next page (Soil 2 / Water 2, 20 📖) is what notes are for (N1)? Or should notes really wait for Herbs, with Soil 2 / Water 2 made 🍯-only (N2)? *My pick: N1.* (Today Soil 2 / Water 2 already cost 📖, so "not until Herbs" would need N2's cost change.)
2. **Friends after flowers:** 💛 Let it stay opens at that same moment, so every player has made honey with flowers before their first friend (H0)? It costs casuals about one more check-in before their first friend. *My pick: yes.*
3. **Skipping flowers later:** should it be *clearly slower* (H1: flowers pay better for check-in players, sim-tested) or *impossible* (H3: friends never bring 🍯)? *My pick: clearly slower, via H1.*
4. **Run B's crop speed:** what dev speed were crops on while gifts ran at ÷720? The sim needs it to show how much of #32 came from the test pace.

Round 15 (gift size, urgent; the sim runs WA–WC first):
1. **Size:** a gift is worth about `[1.4 h]` of your well's flow, the same for every kind (W3)? Or about 0.7 of her own crop, with a replant counted once per `[4 h]` (W2)? *My pick: W3.*
2. **Rates:** gifts pay 1 🍯 = 1 📖 = `[12]` 🪙, matching what flowers and notes harvests make from the same water (L1)? *My pick: yes.*
3. **Locked currencies:** 💛 Let it stay opens once the hive is built, so 🍯 and 📖 are open before the first friend (U1)? Or friends stay early and roll only currencies you've opened (U2)? *My pick: U1, if the PM is fine with friends arriving a little later.*

Round 14b (final set; one sim run, V5b, to confirm):
1. **The numbers:** Generous ×1.10 everywhere · Sweet, Curious ×1.30 on their crops · Thrifty becomes "sells well" (🪙 ×1.30, water saving dropped) · Eager ×0.85, the long-crop friend · base gift 7 portions. *My pick: yes, all of it* (the only identity change is Thrifty's).
2. **Solved-pick line:** replace "no personality picked over 40%" with "each crop family's best personality is its specialist, and no personality is best on more than one family" (S1)? *My pick: S1.*
3. **Casuals:** befriending in a small garden is a gentle cost by design; the layout target (+10–20%) is judged while Grown and applies to casuals from ~18 plots; the cost line (≥ −10%) is judged over the whole stay, averaged over days 45–75? *My pick: yes.*
Still open: see Decision.

## Discussion
- **KC, round 6:** water is the limiter (tune numbers before a per-kind limit) · breeding nudges per currency: open · hybrids of hybrids: OK (sees the finite-set concern, finds it fun). Asks: choose which mothers go without water; are gifts and petals defined? watch **currency fatigue**; hybrid colours standard → off colours → next level; two Grown friends by one plot: pick or random? *Reply:* folded in; colour tiers reworked in round 7.
- **KC, round 7:** colour as a system, not unique art (sprite negative space filled with the plant's colour; e.g. a 256-colour rainbow mother garden to share on Reddit) · gifts randomized, personalities (maybe petals) tilting the odds (Eager 50/40/10, Excited 10/10/80) · rest a mother when water isn't short: yes · level-2 stop: considering · colour-blind support may not be fully solvable.
- **KC, round 8:** approved folding round 7 in · layered disclosure: a friendly label at a glance, exact odds and each factor in details, math opt-in.
- **KC, round 9:** one roll for the whole gift · "Gifts can drop free seeds — either additional on top of one of the other ones, or part of the same group so it's a chance of one of four." · dye pot: probably nudge · "Issue with the random hue is completionists need to roll the die many times. That okay? A small community base that may never exist." *Reply:* drought is one roll's cost; bonus seed on top; exact shades a year+ grind, so wheel + selection + nudge (superseded by round 10).

### KC, round 10 (2026-12-09)
1. **Free seeds:** a bonus on top of the currency roll; drop rate and drop amount can be controlled through various means (e.g. personality, petals, knobs, research). The mother's line-seed tap stays.
2. **Not a year-long hobby** for colour completionists.
3. **Ripe gifts show their contents** at a glance, before collecting.
4. **Late-game exact colour:** "The 256 completionist is just an example. Other players may want to create the Mona Lisa or Batman or whatever. Late game, when currencies flow, we should allow them to do that. If someone wants to create a pixel Batman with plants, the only limiter should be the time investment, not the random rolls."
5. **Pixel art in the mother garden:** "Players doing art just turn off drinking for their plants."

**Designer reply (round 10):** see [Round 10](#round-10-2026-12-09). Exact 🪙 dye as a late research unlock, on seeds and grown plants; it replaces the nudge pot and the colour wheel (I reverse my round-9 rejection: colour carries no gameplay). The mother garden becomes a free, growing grid you arrange, with zoom-to-pixels and a 📷 PNG export (links need a server). Resting closes cleanly once gifts ripen on drinking time only and pairing, tapping and slow-mother powers need a drinking mother. All out of the first test.

**KC, 2026-12-09 (round 11):**
1. **Dye on grown plants (repaint): probably not.** Negotiable, but pixel art should be a
   time-investment feat for the late game.
2. **Free-seed controls as placeholders: yes.**
3. **Mother garden size: unsure about uncapped.** Make the art-scale garden an **end-game feature**
   rather than free from the start.
4. **Priority (applies to all of B+): mechanics first; pixel art is a nice-to-have, not a primary
   function.** Steer numbers toward strong gameplay and hooks, not gimmicks.

### KC, round 13 (2026-12-09)
On A/B/C: "i dont like a separate water supply especially if it works mechanically different than the other. ideally i want the same water source like we had initially. is this just a matter of tweaking the well upgrade numbers refill rate or will that mess up everything else? and i like mothers using water as the late game so i dont love c either." After the [water sim](../sim/2026-12-09-bplus-water.md): "yes go with B" (the sim's numbers-only combo B), plus the KISS rule (see the designer brief).

### KC, round 12 (2026-12-09)
"1. i dont think it should do the overflow. that means players need to intentionally wait for their water to fill before mothers get water. bad. need better solution for water issue. yes on all others."

**Designer reply (round 13):** agreed; overflow rewards holding back, and that's waiting dressed up. The deeper issue is that mothers and planting share one pipe, so any rule picks a winner. [Round 13](#round-13-2026-12-09-water-a-better-fix) gives three ways out: mothers get their own channel (my pick), the player pours one drink per gift, or (bold, reopens round 6) mothers stop drinking. Everything else from round 12 is folded into the main text: 12 h gifts at `[6 + 1 per petal]`, scaling portions, droughts accepted, layout measured vs all crops.

## Decision
**Design priority (KC, 2026-12-09):** mechanics and hooks come first; pixel art is a cute nice-to-have and must never drive numbers. Exact dye works on seeds only (repaint probably not, negotiable); the art-scale mother garden is an end-game feature, size cap open.

**Partial (KC, 2026-12-09):** R6: uncapped mothers, water is the limiter; hybrids of hybrids OK; breeding nudges per currency open. R7: rest any time; tint colour; random gifts tilted by personality (and petals). R8: layered disclosure. R9: one roll per gift. R10: free seeds a bonus on top (rate and amount controllable, tap stays); no year-long colour grind; ripe gifts show contents; exact late-game colour limited only by time; pixel art in the mother garden using rest.
R12 (KC, 2026-12-09): gifts every `[12 h]`, twice the size · +½ portion per petal (a cared-for friend never outearns a crop) · gift size tracks the player's crop income · rerun layout with personality matching, measured vs an all-crop garden, reach shapes in reserve · accept gift droughts for the first test, gift bag in reserve. **Rejected:** mothers drink only overflow (players would wait for the well to fill; waiting as a mechanic is bad).
R13 (KC, 2026-12-09): **water by numbers, one shared well:** upkeep `[4/hr]`, guard keeps `[¾]` for planting, well flow levels 11+ `[×2]` (water sim combo B). **Rejected:** a mothers' channel, one drink per gift, mothers not drinking. **Process:** KISS: numbers tested in a sim before new mechanics.
R14 (KC, 2026-12-09: "yes to all three if the sim confirms"): **decided, the V5b confirm run passed them:** Q2 the solved-pick line is S1 (per crop family) · Q3 casual targets (layout judged while Grown, casuals from ~18 plots; cost ≥ −10% over the whole stay, days 45–75). **Q1 (the numbers set) pending:** V5b passed S1, the casual cost line and no-mandatory-layout, but Generous has no spot within 2 points of the best (−5 to −20; ×1.15–1.20 would fix it, untested on planner picks) and actives miss the layout target (+8 vs +10).
R14 Q1 (KC, 2026-12-09, after the Generous ×1.15 planner run): **V5b with Generous ×1.15** ("probably yes"); actives at +8–9% on the layout target accepted. The 1-point Generous miss at day 120 is within model noise.
R15 (KC, 2026-12-09): **gift balance "yes"** to the sim's best compromise **WC0.8-U1:** a gift is worth `[0.8 h]` of well flow for every kind (the sim's `well(0.8)`; erratum: the main session first reported this to KC as "~1.1 h, W3 at 0.8×", a misreading — 1.12 h was only a sensitivity run), gifts pay 1 🍯 = 1 📖 = `[12]` 🪙 (L1), and **Let it stay opens once the hive is built** (U1). Also fix: size gifts from the unpaced design time (dev pace must not change value), and `isStuck` must not count a friend's plot as a growing crop. Open for later: casual honey share (a hive issue), late-game friend value (needs the D29 well).
R16 (KC, 2026-12-10: "All seen good. I'll need to play it to see."): built for test 1 as the sim's recommendation, **TA2-L1 + H1a**: 📖 notes and 💛 Let it stay open when the first 🌱 Soil or 💧 Water level is learned (N1 + H0); Soil 1 and Water 1 take `[1 h]` so those unlocks land a check-in after the hive; sunflower gives `[2]` 🍯 (H1a). **Not built:** H2b (half honey gifts, the casual fix), H2a and H1b (barely helped), H3 (not needed). KC on casual lingering: "Casual player will probably only stay for a minute for bees but I'm not sure" → the sim says casuals then still fail the no-flower line, so H2b is the fallback if play shows it. **Watch in play:** sunflower may now beat lavender (2 🍯 per water vs 1.5, and faster); the first friend comes later (about 11 h to 2.5 d for casuals, depending on research order). Report: [currency timing sim](../sim/2026-12-09-bplus-currency-timing.md).
Open: hybrid depth beyond level 2. Pending: free-seed controls, dye unlock and reach, canvas size, picture sharing, everything else.
