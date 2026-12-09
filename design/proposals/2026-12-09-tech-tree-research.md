# Tech tree research: what shape should the Almanac take?

**Date:** 2026-12-09 · **By:** game designer · **Brief:** [tech-tree-research](../briefs/tech-tree-research.md) · **Status:** proposal, KC decides

## In 3 lines
- In games where research feels like *yours*, the world teaches you. In games where it feels like a checklist, you buy levels from a menu.
- v2 is the menu kind: OGame's shape with garden names (#24 is right).
- **Recommendation: Option C, "Let it go to seed."** Research becomes a plant you leave in its plot. Its seed head is the timer, and when it's done it teaches you something about that plant.

**Latest (2026-12-09):** KC set the direction (linear seed track, incremental building knobs with no forks, a v2-style research tree with % boosts). The current draft is Follow-up 3 below. The 3 lines above are the original recommendation, kept for history.

**Question (brief):** what shape should the Almanac take so it feels like our garden and not OGame with flowers? What does the player choose, when, and how is that tied to their plants?
**KC's direction:** OGame is "an inspiration, not a definition" (#24). Keep the timers, the one builder slot, the no-punishment promise (D27), and research that unlocks things (D21, D26).

---
## Follow-up 3 (2026-12-09): incremental knobs — draft
*KC's direction is recorded in Discussion and treated as decided. This is a draft, not options. Every number is `[PLACEHOLDER]`.*

**The split:** buildings = *how much and how many* (capacity, throughput, counts). Research = *how well* (% boosts) plus a few system unlocks. Plants = *what* (new plants and tricks).

**Rules for every knob**
- One level = one small, visible step. The row shows the result on the thing: "holds 310 → 335 💧", "grows in 10m → 9m 36s". Never a bare "+5%".
- Each knob's own cost grows per level (about ×1.3–1.5) `[PLACEHOLDER]`. Its value per level stays flat (additive), so it shrinks relative to what you already have. That's what makes the cheapest *useful* next level rotate between knobs.
- No knob is ever lost or reset (D27).

### Buildings (builder slot, paid in 🪙 coins)
Coins pay for physical things (KC, D26). Wood can join as a mid-game building cost when the grove exists `[PLACEHOLDER: brainstorm]`.

**🪣 Well**
- **Wide mouth:** holds more. +~25 💧 a level, ~20 levels (today's 12 Size levels, extended). *Compounds:* the bigger it is, the longer you can stay away.
- **Deep shaft:** +1 💧 per batch a level, ~25 levels. *Compounds* with Wide mouth: bigger batches only pay if there's room for them.
- **Slow spring:** today's batch rhythm (15m → 30m → 1h → 2h), 4 levels you choose to take. D27's lever, moved from Water lore to the well where it lives.
- **Overflow pond:** water past full drips into a small pond you draw from later. +~10 💧 of pond a level, ~10 levels. For players who leave.

**🌱 Garden**
- **Field:** one more plot a level. ~20 levels (today's 11, then new land, maybe stone `[PLACEHOLDER]`). *Compounds:* every other knob pays per plot.
- **Pot corners:** one more herb pot a level, up to one per corner (~6 on 12 plots, more as the field grows).
- **Compost heap:** holds one more scoop a level, ~15 levels. It refills slowly. *You choose* to put a scoop on a plot, and that harvest gives +1. A choice, not a passive effect.
- **Seed tray:** holds one more seedling a level, ~10 levels. When a plot is harvested, a seedling you set out goes in by itself. Late-game automation (brainstorm), chosen by you.

**🐝 Hive**
- **Boxes:** holds +1 flower a level, ~15 levels (KC's parked +1 idea, replacing the 5 → 10 jump). For players who leave.
- **Frames:** the bees work one more flower at a time. 3 levels, big jumps. For players who are around.
- **Wildflower verge:** the bees bring in +1 🍯 every few hours a level, even with no flowers, up to a small jar. ~10 levels. The hive becomes a "mine" (D27).

*Away-player knobs (Wide mouth, Overflow pond, Boxes, Seed tray) vs around-player knobs (Deep shaft, Frames, Compost)* follow D25's pattern, so no single order suits everyone.

### Research (research slot, paid in 🍯 honey + 📖 notes)
**The research slot and 📖 notes stay.** Honey stays the research currency (D20). 📖 keeps every harvest a choice (coins or knowledge). Coins stay off research, so builders and research never compete for the same purse.
Each chapter has 3 % knobs, ~15–20 levels each, plus a **milestone** every ~5 chapter levels that unlocks a system. **KC revision of D21:** research can now give % boosts per level.

- **🌱 Soil:** *Quick roots* (grow time −~4% a level, floor ~50%) · *Second picking* (a small chance a harvest comes double, +~2% a level, shown as "about 1 in 8") · *Keen eye* (+~5% 📖 per harvest). Milestones: fruit bushes, then trees.
- **💧 Water:** *Thrift* (planting water −~4% a level, shown on the packet: "💧 7") · *Mulch* (crops of 2h or more yield +~5% a level, D27: long crops get better, short ones aren't touched) · *Good neighbor* (helping costs less water, Stretch). Milestone: water lily and thirsty plants.
- **🐝 Bees (honey only):** *Busy wings* (hive time −~4% a level; replaces Busy bees) · *Rich comb* (+~5% 🍯 per flower) · *Pollinators* (veggies next to a flower grow +~2% faster a level; makes layout matter).
- **🌿 Herbs:** *Strong scent* (herb help +~5% a level) · *Quick regrow* (herb regrow −~4%) · *Wide reach* (milestone only: at level 5, herbs also help diagonally). Milestone 1: herb pots open (around week 1, #26).
- **🧺 Market:** *Fair prices* (sell +~3% a level, shown as "+19 🪙") · *Bargain seeds* (seeds −~3%) · *Market day* (milestone: a stall for trading later, Stretch). `[PLACEHOLDER: or KC's ☀️ Sunlight as the 5th]`

**The one real risk of % boosts:** they stack into hidden math. **Fix:** knobs add (they don't multiply), each has a floor or cap, and the result always shows on the thing ("grows in 8m 30s"), never as a percentage you have to apply.

### How the three tracks fit
| Track | Gives | Pays with | Uses |
|---|---|---|---|
| 🌾 Seed track | new plants, tricks, heirlooms | the plot's time + the harvest you give up | a plot |
| 🏗️ Buildings | capacity, counts | 🪙 coins | builder slot |
| 📖 Research | % boosts, system milestones | 🍯 honey + 📖 notes | research slot |

- **Change from Follow-up C:** seeding no longer costs honey, so honey has one job (research) and the seed track's cost is the plot itself.
- **Each harvest feeds one track:** 🪙 → buildings, 📖 → research, 🍯 (flowers) → research, 🌾 → seed track. That's the choice on every plot.
- **A 5-minute check-in:** harvest and choose per plot → replant → if the builder's free, raise whichever knob you care about → if research is free, start a level. Mid-game, levels outlast a check-in, so most visits touch only one or two of them.
- **Solved-order risk:** a "best knob first" order (e.g. Field, always) could form. **Light fix:** rising per-knob costs plus flat value make the best next step rotate; away/around knobs split players; nothing gates anything else, so there's no forced chain. If one knob still dominates in play, raise its cost curve; never nerf it.

### Slice for KC to feel it (on top of v2)
- **Well:** Wide mouth (exists) + Deep shaft.
- **Garden:** Field (exists) + Compost heap.
- **Hive:** Boxes (exists as capacity) + Wildflower verge.
- **Research:** the 🌱 Soil chapter only (Quick roots, Second picking, Keen eye). v2's other chapters stay as they are for now.
- **Seed track:** 4 plants (sunflower, lavender, corn, cucumber) × Relative → Trick, heirloom as a look only.
- **What to feel:** after a few days, does going back to level 1 of Deep shaft or Quick roots feel unthinkable?

### Questions for KC
1. Seeding costs only the plot and the harvest, not honey, so honey stays research-only. OK?
2. One builder slot for ~11 building knobs: fine for the slice, with #8 (a second slot) revisited after you've played it?

---
## Follow-up 2 (2026-12-09): sizing and non-plant upgrades
*KC's input is recorded in Discussion. Every number here is a rough estimate, not tuning.*

### 1. Sizing: how many seedings fill a couple of months?
- **What I assumed about play:** a regular player checks in 3–5 times a day. A seeding decision feels meaningful about every 2nd–3rd check-in (see the earlier pushback), so about **1.5–2 per day**.
- **Over ~60 days, that's ~90–120 seedings.** D27 slows things down, so the pace drops: ~3 a day in week 1, ~1.5 in weeks 2–4, ~1 in month 2.
- **How much track that needs:** about **80–100 steps** across the whole roster.
- **What a linear track gives:** the roster is ~37 plants (8 flowers, 18 veggies, 6 fruits, 5 herbs). If ~25 of them get 3 steps and the rest get 1–2, that's **~85–95 steps. It fits without forks.**
  - Week 1: ~10 quick plants, ~25 steps.
  - Weeks 2–4: ~12 check-in and long plants, ~35 steps.
  - Month 2: overnight plants, fruits and prestige plants, ~30 steps.
- **The real risk is quick plants, not the step count.** A 20s sunflower could climb its whole track on day 1. Fix: seed heads get longer at each step for *every* plant, and the last step is always at least an overnight head. Long plants stretch the track on their own.
- **Honest point:** forks don't add length. They add *divergence* between gardens. A linear track is cheaper to write (no sidegrade pairs to balance), and the "which plant gets a plot" choice still exists. Forks can be added later at single steps without a rebuild.

**Option 1, made linear: Relative → Trick → Heirloom**
- **Step 1, Relative:** a new plant (carrot → peas and beans; sunflower → clover).
- **Step 2, Trick:** a new way to plant or use *this* plant, picked when you plant it, not a passive effect. For example, a cucumber planted on the fence climbs it and leaves its plot free. `[PLACEHOLDER: trick list]`
- **Step 3, Heirloom:** a ribbon on the packet and a showy look, plus seed saving. This is pride, not power. A weak spot to say out loud: some players will skip it. That's fine, because nothing is gated behind it.

**Keeping "seed it N times" from becoming a counter chore**
- One seeding = one step. No step ever needs repeat seedings.
- The packet shows only *what the next seeding gives*, never "2/3" or a progress bar.
- Each step is a different *kind* of thing, so it reads as "next time: peas", not "1 more to go".
- Nothing in the core loop waits on a track. Skipping a plant costs nothing.

### 2. Rehoming the well, plots and hive
**A reframe that helps:** under D21, plots 7–12, bigger batches and a roomier hive were always "numbers go up". So they belong to *buildings*. Putting them in plant lessons broke D21 as much as it broke the theme. **KC's instinct is right.**

**Option I: The yard builds itself (plain builds, with forks)**
- **How it plays:** each structure has its own row in the shared builder slot.
  - Its next upgrade appears when the previous one finishes, shown on the thing itself.
  - A few rows **fork**:
    - Well: *Wide* (holds more, for players who leave) or *Deep* (bigger, rarer batches, D27's lever).
    - Hive: *Roomy* or *Busy*, as before.
  - Plots 7–12: a "Clear the field" build on the fence.
- **Costs:** coins pay for everything. Honey also pays for hive and Deep-well builds, so honey keeps two jobs: seeding and the bees' own home.
- **📖 notes and the research slot:** both stay gone.
- **Feels:** "I built my yard." Clear, and you can see it on the thing.
- **Pros:** small, clean D21 split, nothing to read, the forks fit D25's fast-vs-rich pattern.
- **Cons:** building rows *are* OGame's shape. KC accepted the builder and timers as deliberate inspiration, but this is the least original option. One builder now carries everything, so open question #8 (a second slot) gets more pressing.
- **Resembles:** OGame buildings. **Difference:** the forks, and the row lives on the object, not in a menu. That's a modest difference.
- **Size:** small.

**Option II: The gardener's handbook (📖 notes return, for the yard only)**
- **How it plays:** the master gardener teaches yard know-how: digging, fencing, beekeeping, about 3 lessons each.
  - You study a lesson in the research slot, paid with honey + 📖. It unlocks a *new kind* of building (batches, the field gate, a second hive box). Then the builder raises its numbers.
- **Feels:** being taught by the mascot (D5). Literal D21.
- **Pros:** the third harvest button gets a purpose again. Unlocks feel earned.
- **Cons:** it brings back a menu ladder (#24's worry) and runs two progress systems side by side. The 📖 button returns, which is small on phones (#26).
- **Size:** medium.

**Option III (bold): Pieces, not levels**
- **Breaks the assumption** that the well, plots and hive are three buildings that level up.
- **How it plays:**
  - Infrastructure becomes **pieces you place** on the garden's edges and paths: rain barrels, extra hive boxes, a pond, a trellis, a cold frame.
  - Capacity grows by adding pieces, and each piece helps its spot. For example, a barrel next to two plots waters thirsty crops there.
  - Pieces are built with **wood** (the brainstorm already says wood is for buildings). Each finished piece shows the 1–2 pieces it opens next.
- **Feels:** "my garden looks like mine." Gardens diverge in layout, not just in numbers.
- **Pros:** the most original option. Placement matters, as it does with herb pots. It's a natural place for cosmetics later.
- **Cons:** it crowds the phone grid and the pot corners (a reading burden). The "opens next" chain is a small tree, to be honest. Wood isn't built yet.
- **Resembles:** Stardew sprinklers and machines. **Difference:** pieces work on their neighbours, as herbs do, and nothing has levels.
- **Size:** big.

**What plants teach instead, in every option:** relatives (new seeds), tricks (plant behaviours) and heirlooms. Herb *pots* become a build, and herbs arrive as relatives.

### 3. Slice and recommendation
- **Slice:** 4 plants × 2 steps (relative + trick), with heirlooms as a look only. For the yard, Option I's three builds: the Wide/Deep well fork, the Roomy/Busy hive fork, and Clear the field. `[PLACEHOLDER: which 4 plants]`
- **Recommendation:** a linear Relative → Trick → Heirloom track, plus **Option I** for the yard.
  - It fills the two-month target, fixes the theme, and returns D21 to a clean split.
  - It's the smallest rebuild.
  - Keep Option III in mind as a later evolution if building rows start to feel like OGame.
- **Crosses:** leave them undecided. Nothing here blocks them.

**Questions for KC**
1. Is a linear per-plant track (Relative → Trick → Heirloom) OK, with forks only added later where a step wants one?
2. Do the well, plots and hive go to plain builds with forks (Option I), with no research slot and no 📖? Or the handbook (II), or pieces (III)?

---
## Follow-up 2026-12-09: repeat value and the Almanac
*KC's answers and concerns are recorded in Discussion below.*

### Straight answers: KC is right on both counts
- **Boolean?** Yes. As written, each plant teaches once. After that, seeding it only gives back a few seeds of a plant the shop already sells, which #17 calls "near-pointless". So the system is capped at about one lesson per plant, and then the 🌾 button is dead weight.
- **Almanac?** Yes. In C it's a family tree you read. v2's Almanac was at least where you chose something; C took that away and gave nothing back.
- **The bar for dropping 📖 and the slot:** a one-time C doesn't clear it. Once the lessons run out, you'd want notes back. C only earns the drop if 🌾 **stays worth pressing for the whole game.**

### Option 1: Seed lines (deepen in visible steps)
- **Identity:** each plant's seed gets better each time you save it: wild → saved → heirloom.
- **How it plays:** every seeding moves that plant one step along. Each step gives a different concrete thing (step 1: the lesson; step 2: a new plot shape or seed; step 3: an heirloom look). The seed packet visibly changes (colour, a ribbon). Seed heads get longer at each step, which is D27's slow-down.
- **Almanac becomes:** a shelf of packets, each showing its step. You still mostly read it.
- **Feels:** pride, and loyalty to a favourite plant.
- **Phase:** early to mid. Weak replay, since everyone eventually climbs every line.
- **Pros:** simple, visible, no math. Small change to C.
- **Cons:** it's still a cap (plants × 3), just a higher one. "Seed lavender 3 times" is a counter in disguise (#17's chore warning). It's still a ladder, so a solved order can form.
- **Resembles:** Stardew crop quality stars. **Difference:** the plant itself is the timer. That's a thin difference.
- **Size:** small.

### Option 2: Varieties (every seeding is a fork)
- **Identity:** the first seeding teaches the plant's lesson. After that, each seeding asks *which way to breed it*, and you get one of two new varieties.
- **How it plays:** when a lavender seed head finishes, pick one: **Early lavender** (quick in the hive, less honey) or **Deep lavender** (slow, rich). Either way, the new variety joins your seed bar as a real plant. Varieties can be seeded too, one level deeper. `[PLACEHOLDER: variety list]`
- **No solved pick:** the two are sidegrades in D25's fast-vs-rich pattern, and you compare two packets side by side. The other branch is never lost; you get it by seeding again. The best varieties change *how* a plant behaves, not just its numbers: a cucumber that climbs the fence and frees its plot, or a sunflower that shades the herb next to it.
- **Almanac becomes:** your **seed shelf**. You plant from it, and it shows each plant's two open forks. You act on it every session.
- **Feels:** "I bred this." Anticipation over which way to go. Gardens end up looking different from player to player.
- **Phase:** lessons in the early game, forks in the mid game, deep varieties in the end game. Neighbors' varieties are the Stretch hook. Replay: players' shelves split apart quickly.
- **Pros:** 🌾 stays useful all game, which clears the bar for dropping 📖. Plants are the progress. New content is just new packets, which are the fun part to design.
- **Cons:** content-heavy. Many varieties risk becoming "faster/less vs slower/more", which gets samey. A big shelf is a reading burden later (group it by plant). Still capped eventually, but each variety can open new forks.
- **Resembles:** real plant breeding; Stardew's giant crops and seed variants are loosely similar. **Difference:** you choose the line yourself, and the timer is the plant in its plot.
- **Size:** medium on top of C.

### Option 3 (bold): Side-by-side crosses
- **Breaks the assumption** that a lesson comes from one plant. Here it comes from **two plants seeding next to each other.**
- **How it plays:** two plants seeding in neighbouring plots cross and give a *garden cross*: a new plant or a lesson neither would teach alone. Each packet shows the two partners it "leans toward", so there's no wiki and no table. Plot layout becomes the puzzle.
- **Almanac becomes:** a **breeding board**. You pin a cross you want, and the garden highlights where to plant the pair. Later, crosses reach over the fence to neighbors.
- **Feels:** surprise and delight; planning together with the garden.
- **Pros:** lots of room to grow (pairs, then pairs of crosses). The grid finally matters. A natural on-ramp to the neighbor hybrids.
- **Cons:** **it conflicts with the brainstorm ("hybrids are social-only").** It only works if solo crosses stay a lesser kind and true hybrids stay social, and KC would have to agree. The discovery space can still drift toward lookup tables. Early on, it's hard to have two seeding plots free. Big.
- **Resembles:** Animal Crossing flower breeding, which is notorious for needing a wiki. **Difference:** the partners are printed on the packet, nothing is random, and the result is a plant or a lesson.
- **Size:** big.

### Recommendation: Option 2 (Varieties)
It answers both concerns directly. 🌾 never goes dead, and the Almanac becomes a shelf you plant from instead of a list you read. That is the good reason to drop 📖 and the slot. Save Option 3's crosses for neighbors, where the brainstorm already puts hybrids. Option 1 is a fallback, but it only raises the cap.

**The slice should include repeats**, or KC would be testing exactly the Boolean version he's worried about. Proposal: 4 lessons (sunflower, lavender, corn, cucumber), with 2 of those plants (lavender, cucumber) also offering one fork each. That's 4 lessons + 4 varieties.

### Questions for KC
1. Option 2, with the 2-fork slice above?
2. Should solo play ever make crosses (Option 3, later), or do crosses stay social-only as the brainstorm says?

---
## Survey: what others do (from memory, no web)

**OGame:** levels bought with resources, prerequisites, costs double.
- Feels yours? Barely. Everyone climbs the same ladder, and the community works out the best order.
- Steal: the timer you look forward to. Avoid: the abstract ladder.

**Civilization (V/VI):** a big tech web; you pick the next tech. Civ VI adds boosts: doing something in the world (say, building a quarry) speeds up a related tech.
- Feels yours? The boosts do. Your map steers your research.
- Steal: doing teaches knowing. Avoid: boosts that are percentages.

**Stardew Valley:** skills level up as you farm, fish and mine. At levels 5 and 10 you pick one of two professions, which you can later change for a fee. Community Center bundles ask you to deliver items, and the reward is a fixed unlock (bus, greenhouse).
- Feels yours? Yes. You earned the skill with your hands, and the bundles hold *your* crops.
- Steal: a fork at milestones; paying with things you grew. Avoid: bundles you need a wiki for.

**Factorio:** research costs science packs that your factory has to make.
- Feels yours? Yes. Research is a product of your own base, and you can see it.
- Steal: research made by your own production. Avoid: a huge tree (reading burden).

**Pokémon Legends: Arceus:** each species has its own research tasks (catch, watch it use a move, and so on), and enough of them completes its page.
- Feels yours? Yes, per creature. It also turns into "catch 25 of X".
- Steal: progress tied to one creature. Avoid: grinding counters.

**Hades:** the Mirror's talents come in swappable pairs. Gifts to a character earn their Keepsake.
- Feels yours? Yes. A relationship gives you something that is *theirs*.
- Steal: rewards that come from a friend; picks you can undo. Avoid: currency piles.

**Neko Atsume and Animal Crossing NH:**
- Neko Atsume: what you set out decides who visits, and cats leave mementos.
- Animal Crossing: recipes come from living on the island (villagers, objects you find).
- Steal: the world responds to you. Avoid: random drops (gambling-adjacent).

**Subnautica:** scanning things you find unlocks blueprints.
- Steal: knowledge comes from meeting the thing itself.

**Cookie Clicker / idle games:** an upgrade appears once you own N of something.
- Avoid: passive percentage multipliers and counters.

### The patterns that matter
1. **Learn by doing beats buying levels.** Stardew, Civ boosts, Subnautica and Arceus all work this way.
2. **Pay with what you made.** Factorio, Stardew bundles, and our 📖 notes (already good).
3. **The reward belongs to someone.** Keepsakes and mementos. This is the closest pattern to *plants that feel like friends*.
4. **A ladder in a menu feels like a checklist.** OGame, and our v2 and v3.
5. **Counters turn into chores** ("grow 50 radishes"). Cap them low or drop them.

---
## Option A: Keep v2, tuned (baseline)

**Identity:** four chapters with levels; you pick which chapter to raise next.
- **How it plays:** as built today. Tuning: Herbs 1 moves to around week 1 (#26), and one either/or comes back inside a chapter (Roomy hive or Busy bees).
- **Day 1 / week 1:** quick cheap levels on day 1; long levels and herbs by week 1.
- **5-minute check-in:** open the tab, tap Study on the next level. You can tell what to do at a glance.
- **Player feels:** steady progress, with some pride but little surprise.
- **Phase / replay:** strongest in the mid game. Weak replay, because the order settles fast.
- **Pros:** already built; clear; no rebuild.
- **Cons:** the OGame shape KC flagged. Research is detached from the plants. It drifts toward a solved order.
- **Resembles:** OGame and Civ. No real difference beyond the 📖 harvest button.
- **Size:** small.

## Option B: The field journal (from #24)

**Identity:** each plant has a page. Growing it fills the page, and a full page offers a lesson about that plant.
- **How it plays:**
  - Each page has 3 stamps, never counts. For example: first harvest, one grown overnight, one grown next to an herb. `[PLACEHOLDER: stamps]`
  - A full page shows its lesson: lavender → the hive holds more; corn → plots 7–12.
  - You "write it up" in the Almanac with honey + 📖 and a study timer, so the research slot stays.
- **Day 1 / week 1:** the radish and sunflower pages fill in minutes. By week 1, the pages that are filling are the longer plants'.
- **5-minute check-in:** you see which pages are nearly full, so you choose what to plant to finish them. Then you study one lesson.
- **Player feels:** "my lavender taught me that", plus collector's pride.
- **Phase / replay:** early to mid game. The order varies with which plants you like growing.
- **Pros:** research grows out of your plants; notes and honey keep their roles; ties to a collection book and to comparing with neighbors later.
- **Cons and risks:**
  - The stamps are still a task list; the risk is lower than with counts but it's real.
  - Reading burden: 3 stamps × ~30 plants.
  - Research is still a separate menu timer, layered on top.
- **Resembles:** the Arceus Pokédex and Stardew bundles. **Difference:** each lesson is that plant's own nature, and it pays out a garden rule, not an item. Only a medium difference.
- **Size:** medium. Chapters become pages and v2's unlocks are reassigned to plants.

## Option C (bold): Let it go to seed

**Breaks the shared assumption** that research is a separate menu with its own slot and currency. Here **research happens in the garden.**

**Identity:** let a plant go to seed instead of harvesting it. While it seeds, it is your research timer, and when it's done it teaches you its lesson.
- **How it plays:**
  - A ready plot shows 🪙 sell / 🍯 bees / **🌾 let it seed**. The seed button replaces 📖, so there are still three buttons.
  - The plant stays in its plot with a seed head growing (about its grow time again). It costs honey, because the bees pollinate it, which keeps D20's honey → research.
  - When it's done, you get the plant's lesson. Each plant shows it on its seed packet, so nothing is hidden: lavender → the hive holds more; corn → plots 7–12; cucumber → bigger water batches; tomato → herb pots. `[PLACEHOLDER: lesson list]`
  - Some lessons are a new plant: carrot seeds into peas and beans.
  - After the first lesson, seeding that plant again gives a few of its own seeds back (seed saving, already on the brainstorm's research list).
  - **The Almanac becomes the garden's family tree.** It shows which plant taught what and who comes next. You read it; you don't buy from it.
- **The choice:** coins now, or a lesson. It costs a plot, so the question is which plant is worth giving its plot to. You can seed several plots at once, which is a big decision.
- **Day 1 (after the hive):** sunflower → clover in about 1 minute. A fast "oh!" moment.
- **Week 1:** corn and lavender seed for hours, and a seeding tree holds a plot overnight. That's D27's slow-down, coming from content.
- **5-minute check-in:** a glance at the garden shows what's seeding and how far along it is. Harvest, then decide which ready plant gets to seed. There's no tab to visit.
- **Player feels:** anticipation (the seed head growing), surprise (what it teaches), and caring for one plant long enough for it to teach you. Friend-feel without personality traits.
- **Phase / replay:**
  - Early game: fast lessons.
  - Mid game: plot-versus-lesson trade-offs.
  - End game: the family tree, plus a natural hook for neighbor cross-pollination (hybrids, Stretch).
  - Replay: the paths differ by which plants you love.
- **Pros:**
  - The most "our garden" option; you can see it from the garden itself.
  - One currency fewer (no 📖).
  - Plants are the progress.
  - Bigger batches stay your choice of when (you decide when to seed a cucumber).
  - Herbs land later on their own (#26).
- **Cons and risks:**
  - Plots are scarce early, so seeding hurts more on day 1. Mitigation: early lessons take 1–5 minutes.
  - No research slot means active players can seed a lot at once. That's probably fine (it's a choice), but test it.
  - Early on, a "seed X first" order may form.
  - 📖 notes and v2's levels get retired (a rebuild).
  - It changes D26 (notes) and the research slot. **KC would need to reopen those.**
- **Resembles:**
  - Real seed saving, and Stardew's Seed Maker (a machine that makes seeds; ours is the plant itself, in place).
  - Civ boosts (doing teaches).
  - The family-tree view is still a tree diagram, honestly. The difference is how you walk it.
  - I don't know a game where the research timer is a living plant holding a real plot.
- **Size:** big. Many unlock effects already exist and get reused.

*v3 (levels gate separately built upgrades) is left out on purpose. It is the most OGame-like option and adds a step without adding a feeling.*

---
## Comparison
| | Feels like our garden | Solved-order risk | Rebuild |
|---|---|---|---|
| A: v2 tuned | low | high | none |
| B: Journal | medium | medium | medium |
| C: Go to seed | high | low–medium | big |

## Recommendation
**C.** It's the only option where the research is a plant you can see and care for, and the only one that answers #24 instead of reskinning it. B is a good fallback if KC wants to keep the research slot and 📖 notes. B's page can also serve as C's record later (each plant's page shows what it taught). **Before rebuilding,** I'd try C as a thin slice on top of v2 with 4 lessons (sunflower, lavender, corn, cucumber), to feel it first.

## Pushback
- **On #24's journal:** keep it to stamps, never counts. "Grow 50 radishes" would bring back the checklist we're trying to escape.
- **On the brief's "a real choice at each check-in":** every second or third check-in is enough. A forced choice every visit becomes homework.
- **On the parked "plants as friends" (D-parked, "don't raise until KC does"):** the brief's success line leans on it. C delivers it through the mechanic (a plant teaches you), with no personality traits. Flagging it in case that counts as raising it.

## Questions for KC
1. Is it OK for research to live in the garden (a plot going to seed) and drop the separate research slot and 📖 notes? That reopens part of D26. Or keep them, as in B?
2. Should we try a 4-lesson slice of C on top of v2 before any rebuild?
3. Is framing lessons as "your lavender taught you" all right, given that plants-as-friends is parked?

## Discussion
**KC, 2026-12-09, answers to the three questions:**
1. Dropping the research slot and 📖 notes is fine *if we have good reason*.
2. Yes, try a 4-lesson slice of C on top of v2 first.
3. Yes, "your lavender taught you" framing is OK.

**KC, 2026-12-09, concerns before moving forward:**
- **Depth / Boolean problem:** once a plant's lesson is learned, is there any reason to seed it again, or is it a one-time Boolean? If it's Boolean, the system is capped by the number of plants, with little room to grow.
- **Almanac role:** is the Almanac just a description of what each plant gives (lavender gives x, corn gives y)? If so, it's a read-only list, not a system.

**Designer reply, 2026-12-09:** both concerns are correct as C was written. See "Follow-up 2026-12-09: repeat value and the Almanac" near the top for three options and a recommendation (Option 2, Varieties).

**KC, 2026-12-09, second round:**
- Yes to Option 2 (varieties) with the 2-fork slice. KC then questioned it: varieties are still a finite, hand-written tree per plant, so they aren't fundamentally better than Option 1. Claude agreed (growth comes from authoring, not from the system) and asked how much the track needs to grow.
- **Target:** the plant research track should last about a couple of months of regular play. Other progression tracks will carry the end game after that.
- Crosses in solo: maybe, but likely reserved for social. Undecided.
- KC is open to a simple version: Option 1 as a **linear track per plant**, as long as it fills the couple-of-months target.
- **New concern:** with C, plants are the only thing that progresses. The well, plots and hive upgrades got tied to plant lessons (lavender → hive, corn → plots, cucumber → well batches), which KC finds thematically weird.

**Designer reply, 2026-12-09:** see "Follow-up 2 (2026-12-09): sizing and non-plant upgrades" near the top.
- **Sizing:** about 80–100 steps fill two months, and a linear 3-step track across the roster gives about 85–95.
- **The yard:** three options for rehoming the well, plots and hive.
- **Recommendation:** a linear track plus plain builds with forks (Option I).

**KC, 2026-12-09, third round (direction, decided):**
1. **Plant seed track:** linear per plant (Relative → Trick → Heirloom) is OK for now.
2. **Buildings: no either/or forks.** "Wide vs deep means there's probably an objectively better answer, and if you can't change or do both that's a feel-bad." Also not Boolean ("did you get the deep well? done with the well"). **Each building has several knobs the player upgrades incrementally, level by level.** "In the moment I didn't feel like that upgrade did much, but after level 10 I can't imagine life without it." Long, compounding progression per building, visible over days and weeks.
3. **KC likes v2's research tree in principle,** because it gives lots of upgrades outside buildings, **including % boosts per level** (e.g. faster growth, extra chance at a bonus harvest, ~5% per research level). **This revises D21/D20's "research unlocks new things, not % boosts"** (the main session updates the log).
4. "I get what the designer is saying but these solutions just don't quite do it for me yet." Calling levels-in-a-menu itself the OGame problem was too strong. KC wants OGame-like *depth* (many incremental knobs); our job is making the content feel like a garden.

**Designer reply, 2026-12-09:** agreed. Option I's forks and Option III are withdrawn. See "Follow-up 3 (2026-12-09): incremental knobs — draft" near the top: 3–4 knobs per building, five research chapters with % knobs, how the tracks fit, and a slice.

**KC, 2026-12-09 (round 4):** the Follow-up 3 draft "feels better"; build it after a UI pass.
- Seeding costs no honey: **probably, but unsure.** Confirm with a simulation of the numbers
  before treating it as settled. `[PLACEHOLDER: seeding cost, pending sim]`
- **One builder slot for now** (#8 revisited after play).
- Before building, the UI designer audits and does a full pass on the existing UI, so the slice
  isn't built into a UI that's being replaced.

## Decision
**KC, 2026-12-09:** seed track (linear, Relative → Trick → Heirloom) + building knobs (incremental,
no forks) + research with per-level % boosts, as drafted in Follow-up 3. One builder slot.
Seeding probably costs no honey, to confirm by simulation. Recorded as D29 in
`design/open-questions.md`. Build the slice after the UI reskin (D30).
