# Tech tree research: what shape should the Almanac take?

**Date:** 2026-12-09 · **By:** game designer · **Brief:** [tech-tree-research](../briefs/tech-tree-research.md) · **Status:** proposal, KC decides

## In 3 lines
- In games where research feels like *yours*, the world teaches you. In games where it feels like a checklist, you buy levels from a menu.
- v2 is the menu kind: OGame's shape with garden names (#24 is right).
- **Recommendation: Option C, "Let it go to seed."** Research becomes a plant you leave in its plot. Its seed head is the timer, and when it's done it teaches you something about that plant.

**Question (brief):** what shape should the Almanac take so it feels like our garden and not OGame with flowers? What does the player choose, when, and how is that tied to their plants?
**KC's direction:** OGame is "an inspiration, not a definition" (#24). Keep the timers, the one builder slot, the no-punishment promise (D27), and research that unlocks things (D21, D26).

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
*(KC's pushback and replies go here.)*

## Decision
Pending.
