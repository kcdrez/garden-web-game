# Up-next queue + three currencies for the whole game

**Date:** 2026-12-09 · **By:** game designer · **For:** KC · **Status:** proposal, KC decides
**From:** KC's answers 2 and 3 in [target-audit.md](../progression/target-audit.md) · open #8, #1, #6 · D16, D19, D24, D29, D30
**Brief:** none yet (KC's direction in the audit stands in; PM may add one)

**In 3 lines**
- Queue: pick **C, "one pin"**: a single up-next item for the whole garden, builder *or* research. It fills idle time and still asks for a choice every visit.
- Currencies: each one gets its own end-game pull. 🪙 = how the garden *looks*, 🍯 = things you *make*, 📖 = what you *know*. That keeps the D24 harvest choice alive.
- Everything below is `[PLACEHOLDER]` until a sim and KC look at it.

## Part 1: the up-next queue

**Rules all options share**
- **Seed heads can't be queued.** Choosing which plant gives up its plot is *the* per-plot choice (D24), and racers would gain the most, which widens the spread.
- **Paid when queued.** No surprise "couldn't start" and no counting coins twice.
- **Cancel a queued item:** full refund, since nothing has run yet. **Cancel a running level:** costs come back, the time is lost (it mirrors D16's "seed back, water used") `[PLACEHOLDER: D16 for builds is still open]`.
- **Only things you could start now** can be queued. The next level of the running knob counts.
- **Phone (D30):** the slot chip stays one chip. A small tag shows what's next: `🔨 Field 9 · 2h ▸ Boxes 4`. An empty pin is a dashed `+ up next`. On return: "While you were away: Field 9 done, Boxes 4 started." Layout belongs to the UI designer.

### A. "Up next" on each slot (simple)
- **Queues:** one item behind the builder and one behind research. Depth 1 each.
- **Opens:** the first time a slot finishes while you're away (≈ first return). The master gardener: "Leave me a note and I'll start the next one."
- **Costs:** nothing.
- **Feels like:** relief. You never come back to a sleeping slot.
- **Profiles (my estimate, sim to check):** casual gains the most (idle 91–100% today), regular a lot in week 1 (idle 54–91%), active little (idle 8% in month 2). **Spread narrows hard.** Casual moves toward 0.6×, but active may drop below 1.3× in builds and research.
- **Resembles:** OGame's paid commander queue, Clash of Clans' builder line. Ours is free, one deep, and comes from a person.
- **Size:** small.

### B. "Tool rack": an earned queue (coins)
- **Queues:** same as A, but unlocked by a new Yard knob. Rack 1 = builder up-next (~day 2). Rack 2 = research up-next (~week 1). Rack 3 = builder depth 2 (~month 1).
- **Costs:** coins on the knob (and a builder slot while it's built).
- **Feels like:** a tool you earned.
- **Profiles:** narrows the spread later than A. Casuals reach Rack 1 slowest, so they stay behind longest.
- **Cons:** it's an automatic pick, which breaks the "no solved picks" rule. Depth 2 lets one visit cover two nights, which weakens the morning visit. It only sinks coins once.
- **Size:** small–medium.

### C. "One pin" (bold: a shared queue of one) ★
- **Breaks the assumption** that each slot owns its queue. The garden has **one** pin. Each visit you pin the next build *or* the next research level, not both.
- **Opens:** same trigger as A. **Costs:** nothing. **Depth:** 1 total.
- **How it plays:** before bed you ask "which slot do I protect tonight?" The long build, or the research that reaches the milestone? It's a real choice, and the answer changes with your plans, so it's never solved.
- **Feels like:** a note on the gate for tomorrow. Intentional, not a to-do list.
- **Profiles:** about half of A's lift. Casual gains a level per visit, regular gains the overnight slot, and active barely changes. **It narrows the spread gently**, closer to D19's band than A.
- **Resembles:** I know of no direct match. The nearest are "pinned recipes" in crafting games.
- **Cons:** one slot still idles overnight (that's by design). New players need one line from the master gardener to explain it.
- **Size:** small.

**The abuse case: two long levels overnight vs one**
- A queue can't add wall time. It only fills idle time, so the gain per night is the hours left after the running level ends.
- The real stretch is a **casual** player who queues a 12 h level behind a 12 h level and covers a full day per visit. That's the gap D19 wants closed, so I count it as a feature.
- Real abuse would be **depth 2 or more** (two days or a vacation without visiting). A and C cap at 1 to protect the morning visit. B's Rack 3 is the risky one.
- Paying when queued blocks the "park coins, cancel later" game: it gains nothing.

**💰 Flagged, not designed.** A paid deeper queue is the OGame model. It sits close to "paying to escape pain the game made on purpose" (idle slots), so my lean is **don't sell it**. Cosmetics fit better (#6 leans that way too).

**Recommendation: C.** It's the most precise and intentional option: it fixes the worst idle (overnight) and keeps a choice per visit. Sim **C vs A vs none** next to mixed level lengths (the audit's rerun), and check casual ≈ 0.6× and active ≥ 1.3×. If casual still falls short, step up to A.

## Part 2: all three currencies, all game

**Today (tree + sim):** 🪙 binds only days 2–4, then runs away 10–70×. 🍯 is short in week 1 and piles up from month 2 (1–4k). 📖 never binds (0.8–3k). By month 2 the harvest choice is mostly dead.

**Principle:** each currency gets an end-game want that **only it** pays for. Then "what do I harvest this to?" depends on what *you* want next, not on a number.

| | earned from | early | mid | late (today) | placeholder late uses |
|---|---|---|---|---|---|
| 🪙 | selling harvests | seeds, builds | stops binding ~day 4 | worthless | Decorations · Seed-seller varieties · Wonders |
| 🍯 | flowers → hive, verge | research (binds) | fine | piles up | Hive crafts · Festival entries |
| 📖 | harvest to notes | research | never binds | piles up | Garden journal · Cross study |

**🪙 Coins: how the garden looks**
- `[PLACEHOLDER]` **Decorations.** Paths, benches, lanterns, birdbaths, placed in the garden and the Yard. Pride you can see, and neighbors see it too. You choose *which*, not how many. The catalog never expires.
- `[PLACEHOLDER]` **Seed-seller's cart.** Named colour varieties of plants you've grown (white pumpkin, purple carrot), each for a coin price shown up front. They're cosmetic and fill a collection page. No random packs.
- `[PLACEHOLDER]` **Wonders** (brainstorm). A weeks-long build (greenhouse, fountain, ancient tree) in visible stages, each stage adding something to the scene. It eats coins *and* builder time. To avoid a "dump into a bar" feel, every stage must change the picture.

**🍯 Honey: things you make**
- `[PLACEHOLDER]` **Hive crafts.** Honey + a harvest makes a good: candles (honey only), preserves (honey + fruit), mead (honey + a long wait). Goods go to gifts, orders (#17) or festivals. It pulls fruit, so fruit gets its own choice: sell or preserve.
- `[PLACEHOLDER]` **Festival entries.** A seasonal fair that **comes back every year** (never gone for good, so no FOMO). Entry categories each want something different: a craft (🍯), a prize plant you skipped selling (🪙 forgone), a journal page (📖). You pick which category to enter.

**📖 Notes: what you know**
- `[PLACEHOLDER]` **Garden journal.** After a plant's Heirloom step, notes write its journal pages: its quirks and its little story. This is *plants as friends*. Choosing which friend to study next is the choice. Finished pages give a ribbon or a look.
- `[PLACEHOLDER]` **Cross study** (later, social). Learning a hybrid recipe from a neighbor's plant costs notes. This is the brainstorm's recipe book. Solo players still use the journal.

**Pushback**
- The brainstorm's "limited-time seasonal trophies" conflict with our no-FOMO rule. I'd make festivals yearly and returning.
- Don't add sinks to research to soak up 🍯/📖. Bigger research costs are "dump into a bar", and honey costs hit casuals hardest (the sim's seeding finding).

**Sims that could check this**
- **Route mix:** add a "late want" per currency to `tools/progression`. Report the share of harvests routed to 🪙/🍯/📖 by month and profile. A route under ~10% is a dead choice `[PLACEHOLDER: threshold]`.
- **Regressive check:** casual vs regular time to the first decoration, craft and journal page. It should stay within D19's band.
- **Stock check:** do stocks still pile up past ~1 month of income with the late uses on?

## Recommendation
- Queue **C** (one pin), simmed against A and none.
- For currencies, add the three cheapest placeholders first: **decorations (🪙), hive crafts (🍯), garden journal (📖)**. Each is one line of identity. Model only their pull in the sim before designing any of them.

## Questions for KC
1. Queue: C (one shared pin, my pick), A (one per slot) or B (earned)? Is a smaller active edge in builds OK, given that seeds and flowers keep active players ahead?
2. Coins in the end game: looks only (decorations, varieties), or a power sink too (wonders)?
3. Festivals as **yearly, returning** events instead of the brainstorm's limited-time trophies: OK?

## Discussion
*(KC's pushback and replies go here.)*

**KC, 2026-12-09:**
1. **Queue: C, "One pin"** (one shared up-next item for the builder *or* research).
2. **Currency roles:** no strong preference on looks-only vs power for coins; likes the clean
   split (🪙 looks, 🍯 makes, 📖 knows). Not married to anything yet.
3. **Festivals:** yearly and returning instead of limited-time trophies is OK. **Open:** real-world
   calendar or an in-game clock? (added to open questions)

## Decision
**Queue C "One pin" (KC, 2026-12-09)**, pending a sim check against A and no queue. Currency
roles adopted as a working split (🪙 looks, 🍯 makes, 📖 knows), placeholders only. Festivals
yearly and returning; clock open.
