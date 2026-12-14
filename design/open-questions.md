# Open questions and decisions

Started 2026-12-08. KC decides; Claude records the decision and date.

**Don't read this file whole** (it's ~90k tokens). The current state is in [pick-up-here.md](pick-up-here.md).
Find a decision or question with search (e.g. `grep -n "D264:" design/open-questions.md`, `grep -n "^114\. "`), then read
only those lines. New decisions go after the last `D#` in the Decided sections; new questions after the last `#`.

## Decided (from the brainstorm, 2026-12-07)
- **W1:** cozy, friendly real-time garden game; browser first, maybe an app later.
- **W2:** OGame-style real-time timers for growing, building and research; no raids or punishment.
- **W3:** daily loop: collect harvest → sell for coins → buy seeds → plant (costs water) → queue
  builds/research, help neighbors, log off.
- **W4:** resources: Water (well), Honey (beehives), Wood (grove/pruning), Coins (selling); Stone
  maybe later. Rejected: sunlight as a resource (better as a weather/growth modifier).
- **W5:** players live in neighborhoods; helping a neighbor spends your water and can reward seeds,
  honey or friendship. Hybrids come only from social play, but solo play must still work.
- **W6:** technical: timestamps + compute on read, server-authoritative time, web push.

## Decided (2026-12-08)
- **D1 (was #9): first playable slice.** One player, one garden with 6 plots. Plant a seed (costs
  water), it grows in real time, harvest into the basket, sell for coins, buy seeds. A well refills
  water over time. 3 placeholder plants with different grow times. Deferred to later slices: honey,
  wood, buildings, research, queues, neighbors. Possible slice 2: one NPC neighbor to water.
- **D2 (was #10, prototype stage): browser-only prototype.** Vite + TypeScript, no UI framework yet,
  state in localStorage, Vitest for rule tests. Game rules live in a pure module (`src/game/`) that
  takes `now` as an argument, so it can move to a server later unchanged. Server stack (likely Node
  + SQLite) is decided when multiplayer matters. Rejected for now: Node + SQLite from day one
  (slower to iterate; doesn't matter until there are several players).
- **D3: dev time speed-up.** A debug control speeds up time (e.g. 60x) for testing. Real pacing
  stays open (#5).

## Decided: onboarding (2026-12-08)
- **D4: phases.** Early game is designed in bands: first 5 minutes, first hour, first 24 hours,
  first week. Each band has one job; choice opens up gradually.
- **D5: guide NPC.** A master gardener NPC is the game's mascot. They appear whenever new
  information or a new tutorial step comes up, and later become your first neighbor and introduce
  the neighbor mechanics. Name TBD.
- **D6: first 5 minutes are a straight path, no choices.**
  1. Master gardener introduces themself and hands you a starter seed.
  2. Plant it; it grows in about 10 seconds (eventually with a full growing animation).
  3. Harvest → sell → buy.
  4. Master gardener: "Great work, plant this one, it takes 5 minutes. Feel free to come back after
     a siesta."
  5. The straight path ends when you harvest the 5-minute crop.
  **Restored 2026-12-10 (KC decision, see D62):** the tutorial is this straight path again:
  radish → carrot → pumpkin. Step 4's 5-minute crop is the pumpkin, and the path ends when the first
  pumpkin is harvested, with the master gardener's gift (a sunflower seed). D8 no longer replaces
  steps 4–5.
- **D7: after the straight path,** the next step should be obvious but not forced. Possibly this is
  where well (water) upgrades open up.
- **D8: first-session flow (replaces D6 steps 4–5), approximate minute marks, probably faster:**
  0. Master gardener intro; starter seed planted, grows, harvested, sold.
  1. Buy the next seed (only one option) and plant it.
  2. Harvest it; buy the next seed, which needs more water than the well holds.
  3. Upgrade the well.
  4. Plant the seed from step 2.
  5. Harvest and sell.
  6. First choice: the fast seed from step 1, or a new longer one.
  A second plot unlocks early, within the first few minutes. You start with 1 plot.
  **Superseded 2026-12-10 (KC decision, see D62):** the three-crop tutorial replaces this flow, and
  D6 is restored. The well upgrade is no longer a tutorial step (D18 had already moved it to a
  between-sessions goal), and the first choices open when the tutorial ends, not at step 6.
- **D9: the session ends by running out, OGame style.** On the recommended path, water, coins and
  free plots should all run out at roughly the same point, so you leave with timers running.
- **D10: capacity gates.** Content is visible but mechanically out of reach because a container is
  too small (e.g. a seed needs more water than the well holds). Upgrades enlarge containers.
  A coin "purse" cap is an example of the idea; parked for now.
- **D11: first build is the well upgrade; first builds cost coins only.**
- **D12: master gardener speaks at fixed points only** (for now).
- **D13: shared "Master Gardener" naming is fine** for now: the mascot is what you aspire to become.
- **D14: flowers and veggies are both available from day 1** and play differently, with their own
  trade-offs and value (e.g. flowers feed beehives / honey). ~~The tutorial mixes them.~~
  **Amended 2026-12-10 (KC decision, see D62):** the tutorial is veggies only (radish → carrot →
  pumpkin); the first flower is the master gardener's gift sunflower at its end (about minute 7 for
  a player who stays), still day 1. Both kinds are open from the tutorial's end. Category
  progression (flowers → veggies → fruit) is no longer the plan for the early game; fruit can still
  come later as a longer-term investment. Details to refine as we learn.
- **D15: water is the main limiter early on.** The session ends mainly because the well runs dry;
  the refill is slow enough that no crop pays for itself in water during a session.
- **D16: cancel on nearly everything** (KC, 2026-12-08). ~~Cancelling a planted crop forfeits the
  seed.~~ **Updated 2026-12-08 (KC, option B): a ✕ on any growing plant digs it up; the seed goes
  back in your bag; the water is used up.** Ready crops have no ✕ (harvest instead). A fruit
  plant that's been picked gives nothing back. Built for plants. Rejected: nothing back (feels
  like punishment for changing your mind); full refund (free plot-holding and water undo).
  Refund rules for other cancels (builds, research) not decided yet; wait until it bugs KC.
- **D18: big starting tank; upgrades keep your water** (KC, 2026-12-08). The first session drains
  one large tank (24, slow refill). A well upgrade keeps your water and refill progress; it no
  longer arrives full. Early seeds are gated by price, not well size; "needs a bigger well" stays
  for later tiers (narrows D10). Plot unlocks are the quick early builds (5s, 20s, 45s, ...); well
  upgrades are a between-sessions goal. Rejected: wells arriving full (KC doesn't like it; it was
  secretly the tutorial's water supply). Found by: KC hit a dry well ~1 min in after buying the
  plot instead of the well upgrade.
- **D19: reward both the 5-minute and the hourly returner** (KC, 2026-12-08). Water arrives at
  a fixed rate and the slowest crop is the best use of it, so water can't reward activity.
  - **A (chosen): keep builds busy, OGame style.** Builds cost coins and take time (5–30 min
    after the first session); time, not coins, should be the bottleneck. The active player
    chains builds; the hourly player starts a long build before leaving.
  - **B (chosen, later): fast crops make something slow crops don't.** Flowers feed the beehive
    for honey (research), a second progress track for active players. Links #17.
  - Soft no for this iteration, may revisit later: **tending** (growing crops ask for care for a
    bonus) and **hauling water by hand** (bucket with a cooldown).
  - **Amended (KC decision, 2026-12-09):** "time, not coins" holds for week 1 only. After week 1,
    coins and builder time both bind and take turns, and play style decides which is scarcer. KC: "i
    want both coins and builder time to be a limiter after week 1. both need to be resources to
    manage... like in ogame you ebb and flow between needing more time and needing more resources."
    The simulator measures this on the mid-game coin options (D53).
- **D20: beehive track (B), first design** (KC, 2026-12-08). Keep the tuning numbers as they are
  and add the track.
  - **Basket returns, for flowers only:** a harvested flower can be sold or given to the bees
    (a real choice). Veggies still sell straight away. Rejected: flowers go to the hive
    automatically (no way to sell them if you want coins).
  - **Hive as a workshop:** holds a few flowers and turns them into honey one at a time. Active
    players keep it topped up; absent players fill it before leaving. Upgrades: more room
    (absent) vs. faster (active).
  - **Honey funds research** with its own timer slot. Research unlocks new things, not % boosts.
    **Revised (KC, 2026-12-09):** research may also give per-level % boosts (e.g. faster growth,
    bonus-harvest chance), shown as the resulting number on the thing. See D21's revision.
  - ~~**The hive unlocks on the first return**, not in session 1 (it's the new thing on return).~~
    **Reworded 2026-12-10 (KC decision, see D62):** the hive opens **when the first sunflower
    blooms** (is ready), right after the tutorial. A player who leaves during the pumpkin's 5 minutes
    still meets it on their first return; a player who stays meets it in session 1, and it finishes
    building while they're away.
- **D21 (refill path superseded 2026-12-08: the well fills in batches, design/water.md; refill upgrades wait for Water lore):** **D21: research and upgrades split (KC, 2026-12-08).** Buildings mostly make numbers go up;
  research mostly unlocks new things ("somewhat agree"). The well gets **two upgrade paths:
  capacity and refill rate**; the rate path may cost honey as well as coins.
  - **Revised (KC, 2026-12-09), tech tree research** (design/proposals/2026-12-09-tech-tree-research.md):
    - **Buildings get several knobs each, raised level by level** (long, compounding progression).
      **No either/or forks** ("there's probably an objectively better answer") and no one-time
      Boolean upgrades.
    - **Research keeps a v2-style tree and may give % boosts per level**, not only unlocks.
    - **Plants get a linear seed track** (Relative → Trick → Heirloom) from letting a plant go to
      seed; plant lessons no longer unlock well, plot or hive upgrades (thematically odd).
    - Rejected: one-time plant lessons as the whole research system (caps out with the plant
      count); either/or building forks (feel-bad, solved picks). Draft knob lists are in the
      proposal's Follow-up 3. **Approved as direction (KC, 2026-12-09)**; one builder slot for
      now; seeding probably costs no honey `[PLACEHOLDER: confirm by simulation]`. Built after a
      UI pass.
- **D22: first research path, a straight line for testing** (KC, 2026-12-08): (1) a new flower,
  (2) hive more room / faster bees, (3) bigger garden (plots 7–12; up to 6 plots before it),
  (4) a new veggie, (5) build queue (drop if testing shows it isn't needed), (6) fruit bushes shown
  as "coming later". All names and numbers placeholders.
  - **Step 3 built (2026-12-08):** the well shows two rows, Size (coins) and Refill (coins +
    honey; appears once the hive is built). They share the one builder. A bigger well no longer
    refills faster. Refill speeds 3m → 45s over 8 levels [PLACEHOLDER: numbers].
  - **Later: a themed tech tree.** Knowledge branches like "ground knowledge", "bee knowledge",
    "water knowledge", with unlocks needing combinations (e.g. plots 7–12 need ground 1 + water 1).
- **D23: UI layout (KC, 2026-12-08).** (A) The garden is always visible; Well / Bees / Research /
  Shop sit in tabs beside it (below it on a phone). Rejected: a bottom tab bar with the garden as
  one tab (hides the garden); the well and hive as objects in the scene with drawers (better once
  there's real art; A converts to it). The seed bar buys and plants in one click (a seed you own is
  used first). Picked flowers wait in a basket strip under the plots, where you sell them or give
  them to the bees. Show state visually instead of with helper text.
  - All tabs show from the start, in the order Well, Shop, Bees, Research, so new players can see
    what's coming. A locked tab is dimmed but opens, and says how to unlock it (KC, 2026-12-08).
- **D24: choose on the plot, no basket (KC, 2026-12-08; closes #22).** A ready plot shows what you
  get: a veggie shows `+18 🪙`; a flower shows `+6 🪙` and, once the hive is built, `+1 🍯`. The
  honey button is dimmed when the hive is full; you can sell or leave the flower in the ground.
  - **Harvest as a mode, hybrid (game designer, delegated by KC, 2026-12-09):**
    - "Harvest to" is a 1-tap mode for 🪙 / 🍯 / 📖 only, with Undo. Nothing is picked at the
      start of each check-in (no standing setting, per D16).
    - With nothing picked, tapping a ready plot opens its own choices.
    - 🌾 Go to seed stays a deliberate action on the plot, not part of the mode.
    - A plant the picked destination can't take is dimmed and never re-routed.
    - Why: seeding (which plant gives up its plot) is the real per-plot decision. Coins vs honey
      vs notes is mostly a per-visit intent. Gain chips stay on each plot, so this refines D24
      rather than replacing it.
    - Details: design/ui/2026-12-09-ui-audit.md, Discussion.
  - **Harvest-to mode dropped for test 1 (KC, 2026-12-09).** It confused more than it saved: a
    pick hid Let it stay (#37). Back to tapping each plot: one choice harvests in one tap, two or
    more open the plot's popover. Bring it back if bulk harvesting becomes a chore.
  - **Watch (KC, 2026-12-08):** with a full hive, a flower meant for honey has to stay in the
    ground until the bees have room. OK for now (bees are quick, and it nudges toward Roomy hive);
    revisit if it frustrates players. Option kept: an unlimited waiting line at the hive, with
    Roomy hive becoming "the bees work two flowers at once".
  Rejected: everything to a basket (an extra click with no choice, D17; reconsider for trading);
  a standing "flowers go to" setting (passive, easy to forget). Parked: bees working flowers
  while they grow (bigger design change, brainstorm later).
- **D17: no basket for now; harvesting sells straight away** (KC, 2026-12-08). A step should
  only cost a click if it holds a choice. The basket returns when harvest gets a second use (#17).
- **Held: the "siesta" line.** Use it later, probably at the first 5-minute plant.
- **Parked: plants as friends / plant personalities.** May show up only in animation; personality
  traits are far down the road. Don't raise it again until KC does. (Closes #11 for now.)

- **D25: each flower has its own time in the hive (KC, 2026-12-08).** Sunflower 1 🍯 in 1m, lavender
  3 🍯 in 4m [PLACEHOLDER: numbers]. Quick flowers make more honey per minute for players who are
  around; slow rich ones bank more per hive slot for players who leave. Busy bees now makes every
  flower a third faster (time × 0.75). The Shop shows each flower's honey and hive time.

- **D26: research becomes knowledge branches with unlocks (KC, 2026-12-08).** OGame-style
  branches with levels (option C): levels unlock concrete things (no % bonuses), sometimes needing
  two branches; the choice is which branch to raise next. Honey is the research currency: every
  level costs honey plus the branch's own resource. Draft branches, costs and unlock table:
  `design/research.md` (for KC to edit). **On hold** until the plant list is sketched. Coins are
  for physical things; research costs honey + harvest (sell a harvest or put it in the research
  store); Water lore replaces the well's refill building path. Rejected: static items only (runs out; honey piles up);
  leveled % bonuses only (player math, passive, tends to a solved order).
  **Built 2026-12-08 (draft v2):** four chapters (🐝 Bees honey only; 🌱 Soil, 💧 Water, 🌿 Herbs
  honey + 📖 notes); each level is one study step. 📖 notes come from a third harvest button
  (worth the water drank; fruit/herb picks a third). Water 1/3/5 make batches bigger and less
  frequent. Honey and notes pills show from the start. Old items mapped: Lavender → Bees 1,
  Roomy hive → Bees 2, Busy bees → Bees 3, Corn → Soil 1, Bigger garden → Soil 2, Fruit bushes →
  Soil 3, Herb lore 1–3 → Herbs 1–3.
  **Later 2026-12-08 (KC):** harvests can go to 📖 only once the Almanac is open; the Almanac opens
  when the **beehive finishes building** (not at the first pumpkin: every level costs honey; one
  new thing at a time). **v3 drafted then paused**, see #24.

- **D28: the UI moves to React (KC, 2026-12-08).** The page rebuilt its HTML every second, which
  needed workarounds (scroll keeping, pointerdown, CSS tooltips, toasts outside the root) and would
  get worse with each interactive piece. Switched before the Almanac rebuild so it wasn't built
  twice. A straight port, no visible change (checked step by step against the old version).
  Rules, saves, clock and CSS unchanged. Rejected for now: Preact (fine, no reason at this size).

- **D29: progression = seed track + building knobs + research (KC, 2026-12-09).** Answers #24.
  From the tech tree research (`design/proposals/2026-12-09-tech-tree-research.md`):
  - **Seed track:** a ready plant can be let go to seed (stays in its plot; the seed head is the
    timer). Each plant has a linear track, Relative → Trick → Heirloom, sized for ~2 months of
    regular play; other tracks carry the end game. Forks/varieties may be added later per step.
  - **Buildings:** each has several knobs raised level by level (coins, one builder slot). No
    either/or forks, no one-time upgrades.
  - **Research:** v2-style chapters (honey + 📖 notes, research slot) with per-level % boosts and
    milestone unlocks; results shown as numbers on the thing. Revises D20/D21.
  - Rejected: one-time plant lessons as the whole system; plant lessons unlocking infrastructure
    (thematically odd); either/or building forks; v3 as written.
  - Open: seeding cost `[PLACEHOLDER: probably no honey, confirm by simulation]`; crosses in solo
    (likely social only).
  - **Where new plants come from (game designer, delegated by KC, 2026-12-09):** every new plant
    comes from exactly one place: a parent plant's Relative step on the seed track. Research
    milestones open *categories* (🌱 Soil: bushes & vines, then trees; 💧 Water: water plants;
    🌿 Herbs: herb pots), never single plants. A Relative whose category is still closed shows
    locked on the parent's packet until the milestone. Why: one source, so no "research it or seed
    it?" confusion; plants stay the garden's own progress (plants = what, research = how well +
    systems); milestones keep the big "a new kind of plant" moments; the lock is visible on the
    packet, not a lookup. Rejected: plants only from the seed track with no gates (trees on day 1);
    milestones that also hand out plants (two sources). Full tree: `design/progression/tech-tree.md`.
- **D30: UI direction is Option D "Storybook hybrid" (KC, 2026-12-09).** B's storybook look (KC:
  "the most cozy feeling... feels like an actual garden or farm") on A's phone layout: top bar
  with slot chips, thumb dock (Harvest to + seed tray), 4-tab bar (Garden · Yard · Almanac ·
  Shop), 44px targets, AA contrast, Undo instead of confirms, fixed art slots so real art can
  replace emoji later. See `design/ui/2026-12-09-ui-audit.md` and `design/ui/style-guide.md`.
  Rejected: A (less cozy), B as mocked (wheel menu and taps on phone), C (panels below the fold).
  Open: Yard as illustrated scene or plain list until real art.
- **D31: UI libraries: Radix overlay primitives only, each arriving with its feature (PM decision, KC can override, 2026-12-09).**
  Answers KC's question about replacing custom components. Add `role="status"` to today's toast now
  (an a11y bug, one line). Adopt Radix Primitives (Popover, Dialog as phone sheet, AlertDialog for
  Reset, Toast with Undo, maybe ToggleGroup), but only inside the feature that needs each one. Never
  as its own task. If KC picks layout L3: Popover comes in with L3's "before test 1" desktop slice;
  the rest waits until after test 1. If L1: nothing before test 1. Conditions: measure the bundle
  with `vite build`; move the `#app`-scoped focus-ring rule so portalled overlays get it; clicking
  another plot must move the popover in one tap. Rejected: styled kits (MUI, Mantine, Chakra,
  shadcn), which fight the D30 look; a tooltip library (hover-only clashes with touch-first);
  libraries for buttons, inputs, tabs and switches (native HTML plus our CSS already covers them);
  Base UI (equal, but Radix is the one mapped). See `design/plans/2026-12-09-ui-libraries.md` (PM review).
- **D32: currency timing (R16), test-1 settings (KC, 2026-12-10).** 📖 notes and 💛 Let it stay open
  when the first 🌱 Soil or 💧 Water level is learned, not when the hive is built (N1 + H0). Soil 1
  and Water 1 take `[1 h]`. Sunflower gives `[2]` 🍯. KC: "I'll need to play it to see"; casual
  players probably leave the bees after about a minute, so H2b (half honey gifts) is the fallback.
  Not built: H1b, H2a, H3. Watch: sunflower vs lavender (a possible solved pick), first-friend
  delay. Sim: `design/sim/2026-12-09-bplus-currency-timing.md`; proposal round 16.
- **D33: clover is the stay-and-watch flower (KC, 2026-12-10, test 1).** Clover's hive time
  `[45 s → 20 s]`, so it makes 3 🍯/min while you wait (sunflower 2) but loses per water and per
  slot. Roles to watch in test 1: clover while you wait, sunflower all-round, lavender queued as you
  leave. Source: `design/sim/2026-12-10-sunflower-vs-lavender.md` (side find). Lavender unchanged
  (no change for test 1; if it's never queued, try its hive time 4 → 3 min first).
- **D34: first hybrids (KC, 2026-12-11).** Source: `design/proposals/2026-12-09-first-hybrids.md`.
  (1) About 16 hand-made hybrids `[PLACEHOLDER: count]`; every other pair makes a **colour cross**
  (a seed of one parent's kind in the blended colour). Rejected: unlit pairs (a dead end on the
  pairing sheet); all 45 hand-made (big, half look-alikes). (2) **Level 2+ needs a neighbour's
  mother**: hand-made story pairs only, both gardens get the seed, level 3 needs two or more
  neighbours; waits for neighbours (solo: the NPC neighbour may lend a mother). (3) **Veg × veg
  hybrids carry one parent's D29 Trick onto the other**; pairs sharing a Trick make a colour cross;
  each needs the solved-pick check. (4) **Test 2: radish × pumpkin only** `[2 min · 32 water ·
  sells 95]`; the hatched plant can stay, using the pumpkin's gift value. Pumpkin × sunflower moves
  to test 3.
- **D35: a new game starts with 1 🪙, not a radish seed (KC decision, 2026-12-11; KC feedback #53).**
  Supersedes #12's "you start with one". The first tap on the plot buys and plants the radish, as it
  does today with no seed in hand; the odd "↩ Return +1 🪙" at minute zero goes away. PM agrees;
  note for later: D6 has the master gardener hand you a seed, so a gifted seed may come back with
  the guide. Rejected: keep the seed and hide Return for it (a special case for one seed).
- **D36: a seed you can't plant yet is still selectable (PM decision, KC can override, 2026-12-11;
  KC feedback #45, #55).** Tapping any shown seed selects it and shows its seed card; whatever is
  short (🪙, 💧 right now, or a well too small) shows on the card in the warning style, with how to
  get it ("need 2 more 💧 · next +5 in 1m"). The nudge stays on the plot tap. The R2 "saving for"
  packet keeps its dashed look but no longer shakes on tap. Rejected: block selection when water is
  short (KC's literal #55): water refills by itself, so the pick would be refused for a reason that
  goes away; and refusing a tap hides the info you need to save up. UI designer specs the card's
  short state; developer builds.
- **D37: clearing a plot always opens its details first (PM decision, KC can override, 2026-12-11;
  KC feedback #46).** Affordable or not, a tap on a 🪨 plot opens the same details (cost, builder
  time, builder busy or free) with the Clear button. Reason: clearing spends coins and takes the
  only builder, and builds can't be undone (D16 cancel is open), so a one-tap start breaks the
  confirmation rule (no confirm only for undoable actions). It also shows the builder at the moment
  it matters (#31). Cost: two taps instead of one, a few times per session. Rejected: one tap
  everywhere with a callout when short (keeps the unconfirmed spend).
- **D38: a ready fruit still picks in one tap; Dig up must be findable without costing the pick a
  tap (PM decision, KC can override, 2026-12-11; KC feedback #60).** Fact: Dig up exists in a
  fruit's details while it grows or regrows, and in a ready fruit's details, but a ready fruit with
  one place to go is picked by the tap, so those details never open; KC found no way. Picking is
  the fruit's everyday action and digging it up is rare, so the pick keeps its one tap. The UI
  designer chooses how Dig up is found from a fruit plant (for example, the tag on a regrowing fruit
  says it can be opened, or picking a fruit the first time shows a one-line note), and it must not
  add a tap to the pick. Rejected: a ready fruit always opens its details (a tap added to every
  pick, forever, for a rare action); long-press (hidden, and not a pattern used anywhere else).
- **D39: the dimmed "next" seed shows only in its own kind's tab (PM decision, KC can override,
  2026-12-11; KC feedback #61).** Rails 1B shows one "next" seed as a goal, chosen across all kinds
  but drawn in whatever tab is open, so a veggie (potato, 268 🪙) sat on the Fruits tab and read as
  a fruit, then vanished when revealed. The rule stays one next seed; it only shows in its kind's
  tab. Rejected: one next seed per tab (up to four goals in the tray, against rails 1B's single
  goal; the game designer can propose it if a tab without a goal feels empty in play); leave it
  (KC read it as a fruit disappearing, a bug).
- **D40: links name anything you can go and get or use, first mention only (PM decision, KC can
  override, 2026-12-11; KC feedback #64).** Widens the polish batch's #51 rule (place and level
  names) to mechanic nouns with a place behind them: flowers → the 🌸 Flowers seeds, 🍯 → Hive,
  📖 → Almanac, 💧 → Well. Kept limits: on-screen text only (panels, details, seed card), never
  inside a button, toast or tile; callouts use their shortcut button. New limit: only the first
  mention in a block is a link. First case: the Hive's "Bees turn flowers into 🍯", with "flowers"
  opening the flower seeds. UI designer extends the audit in `design/ui/2026-12-11-polish-batch.md`.
  Rejected: "virtually every mechanic text" as a link (KC's literal ask): a paragraph of underlines
  stops meaning "tap me", and words with nowhere to go (coins) would be dead links.
- **D41: tapping anything on the bed opens its details popover; callouts are for failed taps only
  (PM decision, KC can override, 2026-12-11; KC feedback #66).** The locked meadow (🌱 Soil 2) fires a
  callout that looks like the Undo toast, while the 🪨 plot beside it opens details (D37). The
  meadow gets details: what it opens (plots 7–12) and `🔒 needs [🌱 Soil 2]` as a link. Callouts
  stay for taps that didn't work (can't afford, well short). UI designer specs it in the polish
  batch and lists any other tap that still answers with a callout. Rejected: keep the callout and
  restyle it (two answers to "what is this?" on the same bed).
- **D42: Almanac v2 stays in the build as a known placeholder until the D29 slice (PM decision, KC
  can override, 2026-12-11; KC feedback #68).** Fact: D29 (KC, 2026-12-09) moved Roomy hive to a Hive
  building knob (Boxes), Busy bees to a research % knob (Busy wings), and every new plant to a
  parent's Relative step on the seed track (lavender from sunflower); research opens categories,
  never single plants. The build still runs v2 (D26): 🐝 Bees 1 gives lavender and clover, Bees 2
  Roomy hive, Bees 3 Busy bees. D29 was approved "build after the UI pass"; B+ plant friends took
  the slot, and the gap was only noted in `research.md`'s banner. So: (1) v2's unlock list is
  `[PLACEHOLDER: Almanac v2 contents, superseded by D29, not built]`; (2) Almanac polish until then
  touches only what survives D29 (the lock line, links, the researcher chip, the research slot),
  not v2's chapter contents; (3) the PM writes the D29 slice brief once play test 1 ends, with the
  game designer reconciling the seed track with B+ (Let it stay, line seeds), and sequences it
  against test 2 then. Rejected: build D29 now (big, and it would land in the middle of test 1);
  patch v2 to drop Roomy hive and lavender (a third rebuild of the same chapters, on a guess).
- **D43: a seed opened by research shows in the tray as soon as the research finishes (PM
  decision, KC can override, 2026-12-11; KC feedback #76).** Bug: rails 1B reveals a seed only once
  it's unlocked **and** you can afford it; below its price, a research-opened seed becomes the one
  "next" seed, which D39 draws only in its own kind's tab, and a kind with no seen seed has no tab.
  So after 🌿 Herbs 1, basil (40 🪙) and the pot corners (shown only on the Herbs tab) stay invisible
  until you happen to hold 40 🪙; the research looks broken. Same for 🌽 corn (Soil 1), 🪷 water
  lily (Water 2) and the Soil 3+ fruit. Rule: the research is what you paid for, so when it finishes
  its seeds are revealed (a short packet with D36's coin line if you can't afford them yet, which
  also brings in the kind's tab). Coin-gated start seeds keep rails 1B's reveal. Rejected: wait for
  #34's ghosts (its option A makes coin-gated seeds "never ghosts" and keeps one coin goal overall,
  so basil could still hide); show the "next" seed in any tab again (undoes D39, the vanishing
  "fruit"). Developer, Now; a rule test that Herbs 1 at 0 🪙 shows the Herbs tab.
- **D44: the harvest choice says Hive, not bees; its "New" line has no link (PM decision, KC can
  override, 2026-12-11; KC feedback #70; KC confirmed 2026-12-11: plain, no link).** The place is "Hive" everywhere else, so the button
  becomes `🐝 Hive` (was `🍯 Bees`; its gain stays `+1 🍯`) and the guide line names the Hive. The
  line stays unlinked, as the polish batch's audit set: it sits in the harvest choice, and the
  button right under it is the action; a link would send you away from the harvest to read about
  what the button does. Rejected: a link to the Hive there (KC's suggestion; see above); keep
  "Bees" (the only place where bees stand in for the Hive).
- **D45: a free builder chip opens a short list of what the builder can do; copy doesn't name the
  gesture (PM decision, KC can override, 2026-12-11; KC feedback #71; KC confirmed 2026-12-11: the
  popover).** Busy: unchanged (opens the
  job). Free: today it opens the Hive if it can be built, else the Well, and never mentions rocks.
  Instead it opens a small details popover (D41's pattern) with one line per kind of job available
  now, each a D40 link: the Well's next level and price, the Hive (when it can be built), and
  `🪨 a plot · from −N 🪙` (opens the cheapest clearable plot). At most three lines. Copy rule
  (style guide §4a): don't name the gesture ("See what to build"); where a sentence needs a verb,
  "tap" is fine on every device, no tap/click switching. Rejected: make the free chip not
  tappable (a dead control in the bar's most visible spot); a full build menu screen (the jobs
  already live in their places; three links are enough).
- **D46: 👷 marks anything that books the builder (PM decision, KC can override, 2026-12-11; KC
  feedback #73, #74).** Since the builder chip, 👷 is the builder and 🔨 is the hammering badge.
  Clear-plot details lose "🔨 Builder takes" for a 👷 row, and every button that starts a build
  (Clear plot, the Well's upgrade, the Hive) shows 👷 the same way, so "this uses the builder" is
  learned once. UI designer specs the one pattern (with the polish batch's clear-tag change, which
  already drops 🔨). Rejected: 👷 on the clear button only (three build buttons, three looks).
- **D47: desktop fit is option B, seeds become a place, with the UI designer's softening list (KC
  decision, 2026-12-11; KC feedback #42, question #30).** KC: "you're never going to be doing both
  hive/well/almanac and seeds or anything simultaneously." Desktop (≥1200px) only; phone and tablet
  keep the dock under the bed. The softening list, approved by KC in the batch 8 round: (1) the
  Seeds rail entry shows the picked seed as its live status, so what a plot tap plants is always on
  screen; (2) taking a mother's line seeds picks her line (a selection rule; game designer to nod);
  (3) desktop opens on Seeds, and no hash means Seeds (#29); (4) no automatic jump back to Seeds
  after starting a build or study; (5) copy tweaks (the empty-pot hint, an optional "Well ›"
  shortcut on the well-too-small callout); (6) Seeds first in the rail. Item 5's empty-pot hint is
  overtaken by D48 (the hint goes; an empty pot picks an herb itself). Rejected: A, a bench beside
  the bed (seeds and a place aren't used together, so the seeds can have the panel); C, a drawer
  (reverses the always-open panel, biggest build). See `design/ui/2026-12-11-desktop-fit.md`.
- **D48: herb pots answer taps the way the rest of the bed does (PM decision, KC can override,
  2026-12-11; KC feedback #90, #91).** Today every pot state answers with a text strip under the
  garden (`PotInfo.tsx`) that pushes the tray down; D41's audit missed pots. Now: a growing or full
  pot opens a details popover (name, state, Pick / 📖 / Dig up), as a plot does. An empty pot with
  an herb picked plants it on the tap (unchanged, like an empty plot; short of 🪙 or 💧 is a failed
  tap, so a callout). An empty pot with no herb picked opens the Herbs tab and picks an herb (the
  last one planted, else the first shown) and spends nothing; the next tap plants it. A growing or
  full pot never switches the tray. The strip under the garden goes. On desktop under D47 the pick
  shows in the Seeds rail entry, so no panel switch. UI designer specs what the empty pot shows on
  that first tap and the pot details (polish batch); developer builds. Rejected: plant a guessed
  herb on the first tap (spends 40 🪙 and 10 💧 on a seed the player never chose); keep the strip
  and only reword it (KC's #90: the one bed item that answers below the bed and moves the tray).
- **D49: an herb's seed card lists only what planting spends; a missing pot is a need line (PM
  decision, KC can override, 2026-12-11; KC feedback #92).** Bug: the card's Plant row adds
  "pot 🪴 −50 🪙" to every herb (`garden/recipe.ts:102,106`), but planting never charges for a pot
  (it's placed on a ＋ corner, `placePot`), and with an empty pot already placed the card still
  shows −50 🪙. Now the Plant row shows the seed and the water only; with no empty pot, a need line
  in D36's style says what's missing and where to get it (wording: UI designer, e.g. "Needs an empty
  🪴 pot · place one on a ＋ corner, −50 🪙"); with an empty pot, no line. Rejected: keep the sticker
  and rename "pot" (still a price the Plant action doesn't charge); show it only when you have no
  empty pot (still reads as part of planting's price).
- **D50: a kept plant speaks, in their details (KC decision, 2026-12-11; question #36, KC feedback
  #79, #82–#87).** Option **A** of the speaking-plants mocks is the base: a rose-edged voice bubble
  at the top of their details showing their latest line, plus a voice toast for moving to the
  meadow. The first meeting comes in **two beats** (named, then who they are, 1.2 s apart). Napping
  uses the softer line ("A nap in the sun. Your gift is safe with me."). Words: **W1**, no "friend"
  on screen (`💛 Keep this radish`, then just their name). Already decided and folded in: watering
  **P2** and stages **Young → Grown → Rooted**. Watering cost 5 → 2 💧: go ahead if the game
  designer agrees (simulator's finding). KC loves option B (they speak in the garden) but allowed it
  to be a stretch goal; see D51. Rejected: K1 / K2 (both say "friend"), V1 (plain labels and a
  personality card), one bubble for naming (86 characters, the personality gets lost in the
  thanks), the scripted napping line (reads as waiting on your well). Proposals:
  [friends words](proposals/2026-12-11-friends-words.md),
  [speaking plants](ui/2026-12-11-speaking-plants.md).
- **D51: speaking in the garden (option B) goes to Stretch; A ships alone (PM decision, KC can
  override, 2026-12-11).** KC left this to the PM ("a stretch goal if too much"). It's too much for
  now: on a 4-column phone bed the bubble covers the neighbouring tile, often the one you came to
  harvest; it needs a fade timer and a one-speaker queue (new code to build and test); and several
  plants greeting you on load starts to feel like they want something, against the voice rules'
  no-nagging line. A is small and B is A plus a scene layer, so building A first loses nothing.
  The taste of B in test 1 is A's voice toast (moment 9). Revisit when KC has played A: if voices
  go unheard because they live behind a tap, B comes back, starting with one greeting per visit.
  Where the two proposals' strings differ (keep subline, Grown row, the keep toast), the UI
  designer's measured versions win. Rejected: B now (medium, and its costs land on the phone, where
  KC plays); a cut-down B without a queue (two plants grown overnight would talk over each other).
- **D52: herb pots are built by the 👷 builder and carried by you: M3 lite (KC decision,
  2026-12-09; question #37, KC feedback #89).** KC approved the game designer's best fit after the
  pot-ladder sim. **(1) M3 lite:** building is unchanged (tap a ＋ corner → details → 👷 job → the
  builder makes the pot at that corner). A spot by the bed holds loose pots: the Herbs 1 gift and
  any pot you pick up. Setting one down on an open corner is instant and free, with Undo. **Pick
  up / set down replaces Move and Remove;** no refunds (you never lose a pot). A herb in a pot you
  pick up is dug up first (today's rule); a herb that moves with its pot settles in. **(2) The
  ladder counts pots you own** (placed or loose), so picking up and rebuilding can't game it.
  **(3) The free first pot arrives with Herbs 1, already built** (it skips the builder; the sim
  showed it cuts the wait for the first basil from 7–13 h, or about a week for players who build
  first, to about 1 h). **(4) Prices match the 🪨 plot ladder:** pots 2–6 cost 150 → 300 → 500 →
  800 → 1,200 🪙, capped at 1,200 `[PLACEHOLDER: cap, the 12 h plot price; see #39]`. **(5) Times**
  5 → 15 → 30 min, then 30 min for every later pot. Being built now. Rejected: A, a pot bought
  like a seed (the instant exception KC flagged); C, pots only from research (bold; loses the coin
  choice); M1, Move and Remove with a refund ladder (the free pot would become a free instant
  button, the exception again, and M3's waiting spot is needed for the free pot anyway); M2, the
  builder moves pots too (brings back the locked door, no Undo); ladder (a) 50 → 300 (a nod, not a
  choice, for everyone but actives' first days); price by share of income (player math, a passive
  rule). Known weak spot: for casual and regular players no pot price is a coin choice in weeks
  2–4; that's the coin pile-up, question #38, not a pot problem.
  [Proposal](proposals/2026-12-11-pot-time.md) · [sim](sim/2026-12-11-pot-ladder.md).
- **D53: coins stay meaningful well past two weeks; numbers first (KC decision, 2026-12-09;
  direction, question #38).** KC: "2 weeks is way too short." Today casual and regular players
  finish every plot and Well level by days 12–16, then pile up 12k–30k 🪙 at about 6k a day
  ([sim](sim/2026-12-11-pot-ladder.md)). KISS: the game designer proposes price changes to the
  **existing** sinks (plots, Well levels, pots, seeds, the Hive), and the simulator tests them,
  before any new mechanic is proposed. In progress. Rejected for now: a new coin sink or mechanic
  first (only if the numbers can't do it).
  - **Target and horizon (KC decision, 2026-12-09):** the best option is the one where, after week
    1, coins and builder time both bind and alternate, differently per play style (D19 amended).
    Price-only changes keep coin choices alive to about day 30–35; past that needs new content, to
    revisit when content is added. This marks how far today's content reaches, not an end of the game.
- **D54: the strawberry fix is delegated: S1 and the hive at 95 🪙 if the sim supports them (KC
  decision, 2026-12-09; question #32).** KC: "if the designer and/or sim say so." **S1:** a fruit
  plant needs a drink of water before each new berry (one rule for every fruit, since all six use
  `fruit()`); hive price 100 → 95 🪙 (90 if another policy lands just short). The simulator is
  checking the designer's three questions (drink 6 or 5 💧; regrow 15 or 5 min with a drink; seed
  34 and the priciest-seed policy reaching the hive on time). If the sim supports it, the developer
  builds it with no further KC call; the PM records the numbers as a follow-up here. If it doesn't,
  it comes back to KC. Rejected (by the sim): regrow 5 → 15 min / 1 h, seed 68 → 100, lower pick
  prices (the strawberry stays 2–4× until a pick sells for ~12 🪙, gutted); S2, the berry bed (the
  designer drops it); S3, one of each fruit for life (kept in mind for the D29 slice, not a balance
  fix). [Proposal](proposals/2026-12-11-first-hour-crops.md) ·
  [sim](sim/2026-12-11-first-hour-option-a.md).
- **D55: first-hour option A numbers (KC decision, 2026-12-09; question #32, KC feedback #49).**
  Onion 10 → 14 💧, lettuce sells 6 → 7, carrot sells 18 → 20. Every rung gets played and nothing
  dies (sim re-check). **Built** (52134b9). Rejected: B, the first hour runs on plots (bold); C,
  early crops as the roots of lines (already planned under D29, not a first-hour fix); the light
  1.4× per 💧 variant (a solved pick in every row; belongs to the crop-mix review's later stages).
  [Proposal](proposals/2026-12-11-first-hour-crops.md) · [sim](sim/2026-12-11-first-hour-option-a.md).
- **D56: the Meadow is in the rail from the start, locked, and "meadow" in Next step links to it
  (PM decision, KC can override, 2026-12-09; KC feedback #96).** KC asked for both. Locked, the
  Meadow states only its own gate (#62): `🔒 Opens when a plant you keep puts down roots.` (rail
  status "Opens soon", as the Hive and Almanac). It keeps its rail slot (after the Well), so no
  entry moves when it opens. Next step's `… can move to the [🌳 Meadow].` is a place link (D40).
  Amends R2 M1 ("appears with the first graduation"). Why: the link needs somewhere to land, and
  seeing the Meadow early tells a new player a kept plant can stay for good. Rejected: link only
  after the first graduation (the first time, when it matters most, it would be plain text);
  keeping the reveal as a surprise (the voice toast is the moment; the place itself isn't).
- **D57: need lines say only what's short, no coin source (KC decision, 2026-12-09; KC feedback
  #100).** KC: "'· sell a harvest' don't think we need that text anywhere." The seed card's coins
  line becomes `Need 12 more 🪙` (sentence "Short: need 12 more coins."), and the clear and
  make-a-pot cost box drops "· sell a few harvests". **Supersedes** the PM's #93 call (polish batch
  Part 5, "from harvests and gifts", not built). The water line keeps its "next +5 in 1m": that's
  when, not where, and it changes what you do (wait).
- **D58: Almanac chapter buttons stay and say why; one line links the Hive (PM decision, KC can
  override, 2026-12-09; KC feedback #108).** KC asked for a line linking the Hive and questioned the
  disabled buttons. Kept: the buttons, because each shows its chapter's price and the choice is
  which chapter to raise. Changed: a chapter you can't afford says why on its button (`20 🍯` over
  `Need 12 more 🍯`; notes the same way), as the builder buttons do (D46, R2 #15); and when you
  can't afford any open chapter, one line at the top: `Chapters cost 🍯 honey from the [🐝 Hive].`
  On "too many links": D40's limits hold it (plain text, first mention, a place to go), one per
  panel here. Rejected: hiding unaffordable buttons (hides prices, so the choice); a link on every
  row (four identical links).
- **D59: harvest buttons drop their leading icon (KC decision, 2026-12-09; KC feedback #102).**
  `Sell`, `Hive`, `Notes`; the gain under them keeps its unit (`+20 🪙`, `+2 🍯`, `+3 📖`). Amends
  D44's `🐝 Hive` label (the word Hive stays). Icons stay where they add meaning: 👷 on builder
  buttons, 💛 on Keep.
- **D60: "What to build" speaks as the builder in its head only (PM decision, KC can override,
  2026-12-09; KC feedback #103).** Head: `What I can build` / `I do one job at a time`. Rows stay
  short scannable lines: plot `room for one more plant` (was "one more to plant"), pot `a home for
  an herb` (pot branch's "one more for herbs"); Well and Hive unchanged. Rejected: first-person
  rows (four sentences where a list was).
- **D61: lettuce leaves the starting seeds (KC decision, 2026-12-10; option (b)).** The sunflower
  carries the sell-or-bees choice alone; lettuce was a "which is 1 better" pick (sells 1 🪙 more
  than a sunflower). Taking it out moves the best day-1 plan by −2% to +1.5% for every profile (sim
  T4). Lettuce can come back later with a job of its own (a D29 seed-track Relative or a later
  stage). Supersedes D55's "lettuce sells 7" for the starting seeds. Rejected: (a), lettuce opens
  with the rest at the tutorial's end (it was planted, but only as a 1-💧 filler; one fewer new seed
  at the busiest moment of session 1). [Proposal](proposals/2026-12-09-first-session-choices.md) ·
  [sim](sim/2026-12-09-first-session-choices.md).
- **D62: the three-crop tutorial, veggies only; the sunflower's bloom opens the hive (KC decision,
  2026-12-10; KC's direction 2026-12-09, Revision 1 and its hand-off).** KC: "radish to showcase
  'things grow and you can sell for money'. carrot to showcase 'things take longer but give bigger
  yield'. pumpkin 'you can walk away and thats fine'. 'yay you did it! heres the next thing to learn
  about: the hive'. i like the idea that the sunflower unlocks the hive."
  - **Tutorial:** radish (10 s) → carrot (45 s) → pumpkin (5 min). Only these three seeds are open;
    every other starting seed (sunflower, peas, strawberry, onion, melon, potato) is held until the
    first pumpkin is harvested, then reveals by price as now (rails 1B), not all at once.
  - **The end ("you did it"):** the first pumpkin harvested. The master gardener (D5) says one line
    and gives **one sunflower seed and 1 💧** `[PLACEHOLDER: 1 💧, sim-tested; fallback if play shows
    the drop spent on a radish: the gardener plants the gift]`. No reward screen, no quest log.
  - **The hive opens on the first sunflower's bloom** (ready), not its planting or harvest (a harvest
    trigger would sell the flower that called the bees). Hive numbers unchanged: 90 🪙 / 10 min (the
    pumpkin pays for it).
  - Record updates: D6 restored, D8 superseded, D14 amended (the tutorial no longer mixes kinds),
    D20 reworded (the hive opens on the bloom, not "on the first return"). D29, D39 (rails 1B) and
    D43 untouched. Answers #14.
  - Not blocking the build: KC said the tutorial crops "are fine but if theres something more
    thematic that would be ideal". The game designer is looking; see #42. Built as data, so a swap
    is a content change.
  - Rejected: the tutorial mixing flowers and veggies (old D14; the gift is the bridge instead);
    option A's hive before the pumpkin (40 🪙 / 5 min; withdrawn by the designer); option B, the
    pumpkin key kept (lettuce stays dead, still one line); option C, bees arrive at 3 flowers in
    bloom (a new rule, fallback only); a bigger tank instead of the gift's 1 💧 (tanks up to 48 still
    end at 0 💧: players plant what they hold). [Proposal](proposals/2026-12-09-first-session-choices.md) ·
    [sim](sim/2026-12-09-first-session-choices.md) · [brief](briefs/2026-12-10-tutorial.md).
- **D63: peas move to the 2-minute row with the tutorial (PM decision, KC can override,
  2026-12-10).** 1 min · 2 💧 · 18 🪙 · seed 5 → **2 min · 3 💧 · 28 🪙 · seed 7**: same water as a
  carrot, more coins, slower. Part of the designer's hand-off. Why ship it now: the T3 fork test
  (which passed) was run with these peas, so the tutorial without them would ship an untested mix;
  it's a raise, so no D27 nerf. Honest limit: it doesn't make carrot vs peas a choice (T4); that
  waits for the crop-mix stage (refill rate). Rejected: holding peas back until T4 (ships a fork
  nobody measured).
- **D64: plots 3 and 4 open when the tutorial ends; plot 2 stays open (PM decision, KC can override,
  2026-12-10; flow item from the sim).** A player who buys plots 2–4 (100 🪙) before the pumpkin
  spends the water the pumpkin needs and waits 30–45 min to plant it; one who plants whatever fits
  meanwhile never finishes the tutorial on day 1 (5-min checker, sim T1/T2). That stall lands on
  the tutorial's last lesson, and a signpost can't stop it: the trap is planting the water you
  hold, which is what the game teaches. Plot 2 (10 🪙) keeps lesson 1's "spend coins on more garden".
  Plots 3–4 show as visible but closed, with their own gate (artist specs the look). The screen also
  points at the pumpkin as the goal (rails 1B's "next" seed already does). Rejected: a signpost only
  (designer's note; doesn't protect the player who plants what fits); accepting the stall (30–45 min
  at the worst moment, and never finishing for some); a bigger tank (it needs 48, which breaks D9).
  Quick check for the simulator (not blocking): T1 plots-first and `TUT_GREEDY=1` with plot 2 only.
- **D66: the tutorial keeps radish, carrot and pumpkin (KC decision, 2026-12-10; question #42).**
  The theme rides on the gardener's gift line: the pumpkin's flowers needed the bees, so here is a
  sunflower to bring more. Rejected for now: lettuce in the radish's row (only if 🫜 shows as a box
  on an older phone), the Three Sisters set. KC's open worry about the step down after the pumpkin is
  #44.
- **D65: the hive is shown coming before it opens, and the first bloom never sells in one tap (PM
  decision, KC can override, 2026-12-10; flow item from the sim).** The hive appears only 20 s after
  the gift is planted, so a player who replants first has spent its coins (the regular player on
  KC's ladder gets the hive at 6:10 and loses 37% of day 1, sim T3). Hive first vs plots first stays
  a real choice (within 4%), so the screen informs; it doesn't tell you to save:
  - The gardener's gift line names the bees and the hive.
  - The Hive's lock line names its new gate (`Opens when your first [🌻 sunflower] blooms.`) and,
    once the tutorial ends, the locked Hive shows what it will cost (90 🪙 · 10 min), so "my pumpkin
    coins buy this" is a comparison you can see.
  - Until the Hive is built, tapping a ready flower opens its details (Sell, plus a line that it can
    wait in bloom for the bees) instead of selling at once. A ready flower already waits forever.
  - At the bloom, a bee rests on the sunflower until the Hive is built.
  Rejected: telling the player to save their coins (a forced pick dressed as advice; hive first is
  not always best); a hive price discount or earlier unlock (numbers the sim says change nothing).
- **D67: the rail follows unlock order, the Meadow last (PM decision, KC can override, 2026-12-10;
  KC feedback #112).** Rail: (Seeds on desktop), Well, Hive, Almanac, Meadow. KC asked; the main
  session agreed. Since D56 the locked Meadow shows from minute one, and second place made the
  farthest-off place read as the next one. The order is strict (the Meadow needs a rooted plant,
  which needs Let it stay, which needs an Almanac level), so no entry ever opens out of order. Phone
  2×2 reads Well, Hive / Almanac, Meadow. Amends D56's "after the Well" slot; last still never moves
  when it opens. Rejected: keeping the Meadow second (looks next); reordering by how often a place is
  used (the order would shift as play changes, and the Well is used most from the start anyway).
- **D68: the Meadow's lock line in everyday words (PM decision, KC can override, 2026-12-10; KC
  feedback #111).** `🔒 A home for plants you keep, once they've grown roots.` Replaces D56's `Opens
  when a plant you keep puts down roots.`, which used two words a new player meets only hours later.
  Still one sentence, its own gate (#62), the same from the first minute; "grown roots" leads into
  the Rooted stage word. Rejected: `Opens later` alone (no reason to look forward to it); hiding the
  Meadow until it opens (undoes D56).
- **D69: play test 1 is over; the friend cycle continues (KC decision, 2026-12-10).** KC: "I think in
  general meadow is good. Needs some tweaking but worth continuing and ending test 1." B+ (keep a plant,
  they grow up, put down roots in the Meadow, drink, give gifts and line seeds) stays the game's direction.
  The "tweaking" is KC feedback batch 13 (#116–#126). Test 2 (pairing and the hatch) is next, per the
  [plan](plans/2026-12-09-bplus-playable-test.md). This ends D42's wait, so the D29 slice brief can be
  written and sequenced (D70).
- **D70: after test 1: Meadow tweaks, then test 2; the D29 brief now, design only; the tester now (PM
  decision, KC can override, 2026-12-10; D42, D69).**
  - **Build lane, in order:** (1) the batch 13 easy wins and the already-specced Now items (#56, the spec batch,
    tutorial follow-ups); (2) the Meadow tweaks once designed (#120–#126); (3) test 2, steps 7–8, after the PM
    refreshes them (scope question #48); (4) play test 2; (5) the D29 slice build.
  - **Design lane, in parallel:** the PM writes the D29 slice brief now. The game designer reconciles D29's seed
    track with what test 1 built (line seeds, Let it stay, the tutorial's held seeds, D61's "lettuce back as a
    Relative") once the batch 13 pass is done. No Almanac v2 polish meanwhile (D42 holds).
  - **The tester's first full pass runs now,** on main as of the tutorial (e0f0211 and the easy wins that land
    meanwhile), covering the test 1 flow end to end: first visit, tutorial, Hive, Almanac, Let it stay, Rooted,
    Meadow, line seeds, pots. Test 1 and the tutorial are both finished and spot-checked, so this is the
    checkpoint. Its bugs are triaged before test 2's build starts. Items still in build are named as known.
  - **Why test 2 before D29:** it's the heart (feeling 5, the hatch), and KC's verdict was "worth continuing".
    It's about 3 commits against D29's big rework, and its design exists while D29's doesn't yet reconcile with
    B+. D29 also changes the well's flow, so seats for mothers would shift under test 2 mid-test if it landed first.
  - Rejected: D29 built before test 2 (big, its design isn't reconciled, and it retunes the Meadow's water under
    test 2); both in the build lane at once (two big changes under one play test, so KC can't tell which one
    changed the feel); the tester after test 2 (it has never run, and waiting puts it three features deep).
- **D71: disabled buttons keep the arrow cursor (PM decision, KC can override, 2026-12-10; KC feedback #118).**
  `button:disabled` drops `cursor: not-allowed` (from slice 1) for the default cursor. Every disabled button now
  says why on its face (D46, D58, R2 #15), so the 🚫 cursor only scolds. The dashed "not yet" look stays.
  Honest note: KC named the cursor on 2026-12-09 (L3 #15). The triage fixed the missing feedback and never
  logged the cursor. Rejected: keeping it (it's a browser convention, but a second "no" after the reason, on
  the screen KC hit twice).
- **D72: a flower sent to the Hive doesn't open the Hive; the Hive's rail entry shows it arrive (PM decision,
  KC can override, 2026-12-10; KC feedback #116).** The harvest stays in the bed. The artist designs a small
  arrival moment on the Hive's rail entry (the place-opening glow or a flower flying in), visible on phone and
  desktop with no tap. Rejected: opening the Hive (KC's first idea; it pulls you out of the bed mid-harvest, and
  several ready flowers would bounce you back and forth); a Hive link in the toast (KC's alternative; a second
  control in a 4-second toast that holds Undo and on phone sits under the plot; the rail entry is a tap away).
- **D73: a rooted plant's details always show their state line, in the same place (PM decision, KC can
  override, 2026-12-10; KC feedback #122).** Drinking gets a line too (`Drinking: 1 💧/hr from your well. Their
  gift keeps growing.`, the word pending #45), held at two lines' height, so Drink ↔ Rest changes words and
  never moves the gift box. Rejected: hiding the note while drinking (today; the jump makes the switch look
  like it changed the whole card).
- **D74: Undo returns you to the screen you were on; no change (PM decision, KC can override, 2026-12-10; KC
  feedback #117).** Undo only restores the game state (`useGame.ts`). The one popover KC saw is Let it stay's: it
  opens the new friend's details, and after Undo the same popover shows the ready crop's choices, which is where
  the player pressed Let it stay. Every other undoable action closes its details first, so nothing opens.
  Rejected: closing the details on Undo (you'd tap the plot again to make the choice you were already making).
- **D75: the first D29 slice is the Bees corner only (PM decision, KC can override, 2026-12-10; D29, D42, D70).**
  KC: "i thought research wasnt going to give the roomy hives and lavender upgrades directly?" Slice 1 makes the
  first hour after the Hive D29-true and nothing more: (1) two Relative steps, sunflower → lavender and peas →
  clover, through 🌾 Go to seed; (2) one Hive knob, 📦 Boxes (coins, builder), replacing Roomy hive (Bees 2) and
  "+1 room" (Bees 5); (3) the 🐝 Bees chapter rewritten as % knobs (Busy wings, Rich comb), honey only. Soil, Water
  and Herbs stay v2 placeholders (D42) until slice 2. Design now; build after play test 2 (it bumps the save, which
  would wipe the test-2 Meadow). Rejected: replacing every chapter in slice 1 (that's D29's whole build: every
  later plant needs a parent Relative and a category, plots 7–12 move to a Field building, and Water lore → Slow
  spring changes the water the Meadow's mothers drink); patching Bees without the seed track (D42's rejected
  third rebuild, and it doesn't answer where lavender comes from). Honest cost: for one test, flowers come from
  seeds while corn, fruit and herbs still come from study. [Brief](briefs/2026-12-10-d29-progression-slice.md).
- **D76: D29 slice 1's seed step: two verbs, result-first, opens at the first honey, costs the harvest and the
  plot's time (PM decision, KC can override, 2026-12-10; D29, D75, #50).** From the designer's
  [slice 1 proposal](proposals/2026-12-10-d29-slice-1.md) (§1–3), taken as recommended (A, S1, the first-honey
  gate) with one change. (1) **Two verbs, as D29 wrote them.** In slice 1 Go to seed (sunflower, peas) and Keep
  (radish, pumpkin) never share a plant, so the popover holds at most four controls at 390 px and nothing
  collides. (2) **The button leads with the result and drops the process icon (PM change, per D59):**
  `🪻 Lavender · 4m`, subline saying it goes to seed and gives up this harvest; the artist words it. D59 keeps
  icons only where they add meaning (👷, 💛); the result plant's emoji does, 🌾 doesn't. That also takes 🌾 off
  the button, so chives keep 🌾; the seed head's look on the plot is the artist's (#51). Go to seed leaves a
  kind's popover once its Relative is learned. (3) **Opens at the first honey** ("the bees have been busy", so
  flowers set seed); the gift sunflower is out by the gate itself, no special rule. Before then the packet ghost
  says `🔒 after your first 🍯 honey`. (4) **Cost: the plot's time (2 × the child's grow time) and the harvest,
  no honey** (closes D29's seeding-cost placeholder for slice 1; the later, longer heads are checked with slice
  2's pacing). Rejected: B (one `Let them stay…` door) for slice 1, because there's nothing to fold yet; it's
  the default for slice 2, judged after KC plays slice 1. C (choose seeding at planting) and S3 (harvest and
  still seed) held as fallbacks if B's extra tap feels bad. S2 (5 🍯 to seed): the first honey would be pulled
  three ways on the busiest return (Soil 1 / Water 1, Bees, seeding). Gating seeding on the first Bees study:
  makes the plant track wait on research, D29's mix-up in reverse. D (the seed track inside the Keep cycle):
  breaks the first return (lavender days away, not minutes); the designer recommends against it and so does the
  PM, so it isn't put to KC unless KC asks (#50 stays open for slice 2). **Accepted cost, watch in play:**
  ready peas lose their one-tap sell until clover is learned (D24's rule: two choices open the popover); it ends
  the moment the player seeds once. *(Part 3 amended by D160, 2026-12-10: going to seed opens with 🌱 Soil 2.)*
- **D77: Bees level 1 is felt: front-load the first level of each knob, subject to a sim run (PM decision, KC
  can override, 2026-12-10; D29, D75).** The designer found that `+5%` Rich comb rounds to nothing on a 1–3 🍯
  flower, so Bees' first study changes no number you can see, which breaks D29's "the result is a number on the
  thing". Taken: B1, Busy wings L1 `−20%` then `−4%` a level, Rich comb L1 `+50%` then `+5%`, same caps (−60%,
  +75%), each L1 about 5–10 🍯 `[PLACEHOLDER: B1's numbers until the simulator's Run 1 (proposal §Runs)]`. **PM
  addition to the run:** the same rounding problem comes back after L1 (a 2 🍯 sunflower sits at 3 🍯 from
  L1 to L5 and reaches 4 only at the cap, if rounding is to nearest), so report the visible step at every level for 1, 2 and 3 🍯 flowers, and try B1 + B2 (honey
  kept with its fraction, shown whole) as a variant. Clover at Rich comb L1 (`1 → 2`) must not undo D33's
  roles; the designer's `+34%` fallback stands. Run 1 is requested now, behind anything test 2 needs; it must
  land before slice 1's build, not before test 2. **PM change to the runs:** Boxes is in slice 1, so whether its
  5-flower hold ever binds moves into Run 1 (same profiles, no #38 prices needed; if it never binds, Boxes starts
  at 3 or holds fewer, or it's a dead knob in slice 1). Only Boxes' effect on the builder numbers rides on #38's
  next run, which waits on KC's #38 / D26 answer. Rejected: B2 alone (honest but invisible per flower); B3 (study from
  the Hive's panel) for this slice: a layout change, sent to the artist with #35's researcher chip instead.
- **D78: a rooted plant is Awake, Napping or Resting (☀️ 😴 🌙) (KC, 2026-12-10; #45, #123).** Replaces
  "drinking" everywhere a rooted plant's state shows (switch `☀️ Wake | 🌙 Rest`, rail `5 of 8 awake`, kind line,
  state line, toasts). "Drink" keeps one meaning: the fruit's one-off drink. Words per the designer's Set A
  ([proposal §1](proposals/2026-12-10-meadow-tweaks.md)); marks on dark discs per the artist's M1 (#121).
- **D79: a seed take that doesn't fit the pouch splits the gift (KC, 2026-12-10; #47, #126).** The designer's P2:
  each seed costs a third of the gift; the seeds that fit go to the pouch and the rest of the gift comes with them
  (`Take 1 🎃 seed + 128 🪙`). Full pouch: `Pouch full`, disabled. **Rounding (KC asked to define it; Claude's
  call, KC can override):** the gift share you keep rounds **up**, never below 1 (cozy: rounding never takes from
  the player; the difference is at most one coin, honey or note). Rejected: P1 seeds only when all three fit
  (turns wanting seeds into "plant two first"); P3 choose seeds before the gift ripens (reopens KC's step 6; watch
  in test 2 whether a big sweep feels like stop-and-decide).
- **D80: late research levels may cost coins (KC, 2026-12-10; #38, amends D26).** KC: "yes coins on research is
  okay. want to find the right balance of costs though." D26's "coins are for physical things" no longer holds
  for the late levels; honey stays the research currency. The prices (candidate R's builder-free sinks at k2:
  trees 2,400–12,000 🪙, Soil 5 / Water 5 / Herbs 3 at 24,000 🪙) are `[PLACEHOLDER: until the balance run]`.
  Next: a simulator run to find the costs, including the variant that leaves Soil 5 coin-free to avoid the
  active player's week-1 research stall (+42%).
  **Prices set (KC, 2026-12-10):** a flat **28,000 🪙** on each of Soil 5, Water 5 and Herbs 3, with trees at
  2,400 / 6,000 / 10,000 / 12,000 🪙 `[PLACEHOLDER: until D29's research tree is built]`. KC accepts the active
  player's week-1 research wait (about 36 h moves from days 5–7 to days 23–36; it's the coin limit arriving early,
  for active players only). Rejected: Soil 5 coin-free (fails three other lines), rising study prices (fewer
  switches). [Sim follow-up](sim/2026-12-09-midgame-coins.md).
- **D81: the Meadow is one fenced meadow with C's lively feel (KC, 2026-12-10; #49, #120).** The artist's B
  (one grass field in the panel, picket fence, plants on soil mounds with name pills, no card boxes, a sunny
  clearing for test 2's hatch), borrowing C's liveliness (sky band, more flowers, fuller art) without C's scene
  swap. Marks on dark discs (M1, #121). [Proposal](ui/2026-12-10-meadow-lift.md).
- **D82: care is flat 6 💧 for +1½ portions in test 2; after test 2, a second care (F2) (KC, 2026-12-10; #46,
  #125).** F1 for test 2 (two numbers, no new rule). After test 2: F2, "🥕 Share a harvest" leaning the gift to 📖,
  one care per gift (water or share). Rejected for now: F3 (care grows the plant, not the gift); C1/C2 (no point
  passed the sim's band, [care sim](sim/2026-12-10-care.md)).
- **D83: a fruit's pick pours its drink in the same tap (PM decision, KC can override, 2026-12-10; KC feedback
  #127, amends D54).** KC: "Watering berries requires an action now? why? … You can't just harvest and walk away."
  The drink per berry stays (D54's S1: without it a pick costs no water and spare plots fill with free fruit, for
  all six fruits; the sim found no number that fixes that). What goes is the second tap: when the well has the
  drink, the pick takes it and the next fruit starts at once. When it doesn't, the plant waits as today and its
  tap gives the drink later (`WaitingDetails`, unchanged). The pick shows its `−N 💧` up front, so nothing is
  spent unseen. Reason: the designer flagged the one-tap version as "a PM/UX call" in the S1 proposal and nobody
  made it; the sim's bots pour every time they can, so the separate tap is a chore, not a choice, and it hurts most
  on long fruit (cherry 2h, apple 4h, lemon 8h regrow). **Before the build:** the game designer confirms or pushes
  back in one pass (is there a reason to keep a "pick only"?), and the artist words how a one-tap pick shows its
  💧 (the ready tile's tag and the harvest buttons). No sim: the bots already play this way. Rejected: reverting
  S1 (the free-fill problem returns); **the plant drinks on its own whenever the well has water** (walk-away even
  when short, but it spends water you may have saved for a crop, unseen; a passive drain); **a season of drinks
  paid at planting** (the designer's bold alternative to weigh: fewer taps, but a bigger number to judge up front);
  S3, one of each fruit for life (a D29 question, KC's call; kept in mind there).
  [Proposal](proposals/2026-12-11-first-hour-crops.md) · [sim](sim/2026-12-11-strawberry-drink.md).
- **D84: the Seeds rail entry drops the price (PM decision, KC can override, 2026-12-10; KC feedback #131, amends
  D47's status line).** KC: "I don't think the seeds category button needs the cost listed." A seed you can pay for
  shows its name alone (`🫜 Radish`). The details that say a plot tap won't plant stay (`need 3 🪙`, `well too
  small`, `need a 🪴 pot`), and so does `3 left` (free seeds). Reason: the line answers "what does a plot tap plant";
  the price is on the card beside it. Rejected: dropping every detail (on desktop, with another place open, the rail
  is the only spot that says why a tap does nothing).
- **D85: the Hive's rail line says `Send flowers` (PM decision, KC can override, 2026-12-10; KC feedback #132).**
  `Send it flowers` is 98.6px in a 96px line on desktop; `Send flowers` is 85.9px and fits. Rejected: a wider rail
  (it's D47's desktop fit; one string isn't worth moving the layout).
- **D86: a busy builder chip's tap glows its job (PM decision, KC can override, 2026-12-10; KC feedback #134,
  amends D45).** The tap still goes to the job, and now glows its target once (the plot tile, the pot, or the
  place's title) every time, even when it's already on screen. Reason: on desktop a plot being cleared is already in
  view, so the tap did nothing visible. Rejected: making the busy chip not a button (D45: a busy tap opens its job,
  and a dead control in the bar's most visible spot is worse than one that points).
- **D87: dev presets to skip ahead (PM decision, KC can override, 2026-12-10; KC feedback #130).** A `Jump to` row
  in the dev panel with five presets (`After tutorial`, `Hive + Almanac`, `Kept friend`, `First rooted`, `Meadow
  (mixed)`), each replacing the save after a confirm. Built from the real rules where they exist, so they stay
  valid. Built right after the D78/D79/D82 merge (the Meadow preset needs those states). Rejected: a state editor or
  custom saved presets (a tool project, not what KC needs to feel test 2). [Build list](ui/2026-12-09-kc-feedback-l3.md)
- **D88: a fix KC has reported twice closes only with a screenshot KC has seen (PM decision, KC can override,
  2026-12-10; KC feedback #129).** When KC raises the same thing a second time: (1) the triage says plainly whether
  it was built yet; (2) before anyone specs it, the PM confirms with KC *what* looks wrong if the words are open to
  more than one reading; (3) the fix is checked by measuring that exact thing on a screenshot, and the after
  screenshot goes to KC with the build. Reason: #106 → #115 → #129 was fixed for what we could measure, not for
  what KC sees.
- **D89: the rest switch names the state: `☀️ Awake | 🌙 Resting` (PM decision, KC can override, 2026-12-10; KC feedback
  #143, amends D78).** KC: "Wake/rest feels inconsistent with the text awake/resting … probably the latter." The switch
  sets a state, so it says the state, like the kind line, the state line and the spots. The paused gift note says it
  too: `Paused · Napping` / `Paused · Resting`; the swap toast `· 🌙 Bean is resting`. The one real action stays a
  verb: `☀️ Wake Bean now`. Rejected: verbs everywhere (`Wake` / `Rest` on the spots and lines too: a plant's state
  isn't a command).
- **D90: the Well's rail line is water only (PM decision, KC can override, 2026-12-10; KC feedback #147, amends D78's
  rail line).** `80/160`, no ` · 5 of 7 awake`. The Meadow's rail entry says who's awake; the Well's panel keeps the
  cups line where the water cost is explained. The count came from the designer's Set A table, not the artist; the
  artist's batch 14 spot-check had flagged it wrapping. Rejected: `80/160 · 5/7 ☀️` (the artist's shorter version: still
  the Meadow's news on the Well's entry).
- **D91: the Seeds rail entry drops `N left` (KC decision, 2026-12-10; KC feedback #149, overrides D84's keep).** KC:
  "The x left is what can be omitted imo." Line 2 shows only why a plot tap won't plant (`Need 3 🪙`, `Well too
  small`, `Need a 🪴 pot`); the packet keeps its `4 left`; screen readers keep the count. PM read of where: the Seeds
  rail entry (desktop), for line seeds and held gift seeds; the after-screenshot goes to KC (D88).
- **D92: nothing on the bed covers a pip (PM decision, KC can override, 2026-12-10; KC feedback #152).** A tile's
  `✓ Ready` / `✓ Gift` pip stacks above any neighbour's selected ring or lift; popovers and their pointer stay on top.
  Reason: the pip is the bed's main signal. Rejected: accepting the overlap (it hides "ready" exactly when you're
  looking at the bed).
- **D93: More info gives a gift's size in 🪙 / 🍯 / 📖, never portions (PM decision, KC can override, 2026-12-10; KC
  feedback #144, second report of #86).** `Gift size: 192 🪙, or 16 🍯, or 16 📖`, from the friends-words spec's
  "readable numbers" ([proposal](proposals/2026-12-11-friends-words.md)), which was designed for #86 and never built.
  The watering sub-line waits on #55. Rejected: removing More info's numbers (the B+ layered-disclosure layer). Closes
  with a screenshot KC has seen (D88).
- **D94: test 2 keeps radish and pumpkin as the kinds that can stay, and the game shows which ones (PM decision, KC can
  override, 2026-12-10; KC feedback #137).** Every kind that stays needs stage times, a colour range and tinted art, and
  test 2's pairing is radish × pumpkin; every plant becoming keepable is already D29 slice 2's plan (#50). Until then
  the artist picks one mark (PM lean: a small 💛 on the packets of kinds that can stay; nothing added to the ready
  popover). Rejected: making every kind keepable before test 2 (art and numbers for ~20 kinds, ahead of the slice that
  plans it); a disabled `Keep` on other kinds' ready popovers (a dead button on every harvest, KC's batch 1 point).
- **D95: test 2 ships without care; care hides behind a flag (KC, 2026-12-10; #55).** KC: "hide it". The gift
  goes back to its base size; the redesign of what care is for (#55) continues with the designer. Hiding it for
  the test isn't a vote to drop care from the game.
- **D96: speaking in the garden comes back next session, Meadow first (KC, 2026-12-10; #57, D51 option B).**
  KC: "yes". A thin slice in the Meadow field (D81), where a bubble sits on open grass; the bed follows if it
  works there.
- **D97: care becomes care rings (R1), with C's hue nudge (KC, 2026-12-10; #55).** KC: "for care: r1" (after "c is
  best of them … i also like the control of the hue nudge via care"). A plant earns one ring at each stage (Friend,
  Grown, Rooted); each ring is a real-world care that grows one trait for good (singing: gifts sooner; fertiliser:
  bigger gifts; weeding: more line seeds); a ring costs one gift. The hue nudge stays a separate free care once per
  gift. Ring sizes `[PLACEHOLDER: until the simulator's R1 run: a fully ringed plant stays under 0.9× a plot]`.
  Watering as care (D82) is retired; care stays hidden for test 2 (D95). [Proposal](proposals/2026-12-10-care-and-plots.md).
- **D98: rename edits in place (R1) (KC, 2026-12-10; #58, #145).** The name becomes the field at the same spot and
  size; Enter/Done saves, Esc cancels. KC: "the check button appears near the x button that closes the popover so
  its a little weird. not sure a fix or if it even matters" → the artist settles the ✓ / ✕ placement before the
  build. [Spec](ui/2026-12-10-batch15.md).
- **D99: one plot ladder (KC, 2026-12-10; #56, #136).** KC: "use the designers numbers". Plots 2–12: 10s / 1m / 3m /
  10m / 30m / 1h / 2h / 4h / 8h / 12h / 16h at 10 / 25 / 45 / 70 / 110 / 180 / 300 / 500 / 800 / 1,200 / 1,800 🪙.
  Accepted costs: plot 5 lands on the first return, not session 1; plots-first players get the Hive ~45 min later.
  [Sim](sim/2026-12-10-plot-ladder.md).
- **D100: the Meadow drops the middle column's stagger (PM decision, KC can override, 2026-12-10; KC feedback #153,
  amends D81's spec).** Every spot starts on the same line; `--meadow-stagger` and its padding rule go. KC read the
  on-purpose offset (14 / 18px, from C's lively feel) as a layout bug, and because it was padding, a selected middle
  plant's highlight was taller with empty space on top. Rejected: making it read as intentional (a different offset on
  every spot and a highlight that hugs the plant: a look project for a feel the fence, flowers and sky already give);
  a smaller offset (any one-column offset on a 3-column grid reads as misaligned). The artist may bring a staggered
  field back next session if the field reads as a table without it.
- **D101: a toast stays long enough to read: 6s, 9s with a hint (PM decision, KC can override, 2026-12-10; KC feedback
  #154, follows #54).** An ordinary toast stays `--dur-toast` 6s (was 4s); one that carries a hint after ` · ` (`+1 🎃
  Pip's seed + 11 🍯 · tap an empty plot to plant`) stays `--dur-toast-long` 9s, like a callout with a subline. Errors
  stay 8s; hover and focus still pause; the next toast still replaces it. Rejected: toasts that stay until tapped (they
  pile up as chores on a busy harvest); a time per message (a table nobody keeps up). #54 had fixed callouts and error
  toasts only.
- **D102: More info's odds read `Gift odds: 34% 🪙 · 33% 🍯 · 33% 📖` (PM decision, KC can override, 2026-12-10; KC
  feedback #159).** One percentage per currency, each pair kept on one line; no base → final while nothing shifts the
  odds (care is hidden, D95, so the arrow showed the same numbers twice). The personality stays in the kind line. When
  care rings (D97) come back, their spec says how a ring shows here. Rejected: keeping `Generous 34/33/33 → …` (the
  slashes need a legend and the arrow promised a change that wasn't there).
- **D103: the 💛 keep mark shows only once keeping is open, and the seed card's 💛 sits on the rose disc (PM decision,
  KC can override, 2026-12-10; KC feedback #161, #162, amends D94).** The packet marks, the `💛 Can be kept when it's
  ready` note and the screen-reader words appear once Soil 1 or Water 1 opens keeping (`friendsUnlocked`); before that a
  new player would meet a promise for a verb they can't use. The note's 💛 uses the inline disc (`--mark-inline`) in the
  packet mark's rose. Rejected: always showing it (KC: "weird to see 'what does kept mean' to a new user"); a "coming
  later" line (more words for a thing you can't do yet).
- **D104: test 2's seedling hatches in the Meadow's clearing, between its parents, and is planted afterwards
  (KC, 2026-12-10; H1).** KC: "hatch between parents, but needs to be planted afterwards". The seedling goes to the
  seed tray (`Take the seedling`) and is planted like a line seed; this replaces the B+ design's "you see it at
  sprout". [Plan](plans/2026-12-09-bplus-playable-test.md) · [proposal](proposals/2026-12-10-test2-pairing-hatch.md).
- **D105: a hatched plant can be kept (KC, 2026-12-10; amends D94).** KC: "yes can be kept". It uses its kind's
  stage times. **PM-level calls taken with it (main session, KC can override):** same-kind pairs are allowed
  (radish × radish), per the designer's lean; the save migrates (no wipe), so KC's Meadow carries into test 2.
- **D106: the glossary (KC, 2026-12-10; #59, #155–#158, #160).** KC: "yes take all the recommendations". Rules
  R1–R7 in [glossary](ui/2026-12-10-glossary.md): Coins, Honey, Notes and Water (the 💧 you have) are capitalised
  mid-sentence; states are lower case mid-sentence, capitalised as labels; the Meadow's title is plain `Meadow`;
  the Hive's idle line is `No flowers yet`; icon alone only with a number, a sentence has icon and word; "the Well
  has water for N awake" replaces cups/short; plant and harvest, not crop; gift grows / is ripe / waits; "keep" is
  only the 💛; "put down roots" everywhere; the Awake/Resting switch carries fixed sublines (#160, option A).
  Applied in one developer batch after test 2's build (both touch the same files).
- **D107: going to the Meadow is "Move to the Meadow"; once there the plant is "Rooted" (PM decision, **KC approved 2026-12-10: "those are good"**;, KC can override,
  2026-12-10; KC feedback #166, amends D106's R5 row "put down roots everywhere").** KC: "Puts down roots might be
  unclear. Sounds like it's staying put and getting stronger. Maybe just 'moves to meadow'". The button is read before
  the move, and "put down roots" describes after it. The act: `🌳 Move to the Meadow` (subline `5 of 7 awake there`),
  the toast `🌳 Pip moved to the Meadow`, the lock line `… once they're ready to move.`, the Well's next-to-wake lines
  `… the next to move to the Meadow …`. The stage label `Rooted` and the plants' voice lines stay (true once they're
  there, and that's where the warmth lives). Rejected: `Transplant` (the right gardener's word, but a technical verb on
  the friendship moment); keeping "put down roots" (KC's reading is the natural one). Strings in the
  [feedback log](ui/2026-12-09-kc-feedback-l3.md) build list; built in the glossary batch. The artist updates the
  [glossary](ui/2026-12-10-glossary.md) R5 row.
- **D108: batch 17's copy joins the glossary batch (PM decision, **KC approved 2026-12-10: "those are good"**;, KC can override, 2026-12-10; KC feedback #167–#170).**
  `6 more plots for your garden`; the 🪨 details head `Clear it to plant here` and the builder's row `One more plot to
  plant`; `I can build one thing at a time` (KC's words); Notes' callout `You get them from harvests. Spend them in the
  Almanac.` Rejected: `…allows a new plant here` (KC's suggestion for #168: rules-speak; the two places get the words
  for their own job instead); one shared string for the 🪨 head and the builder's row (one says what clearing gives,
  the other what the job is). [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **D109: a currency's callout shortcut goes to the place that makes it (PM decision, **KC approved 2026-12-10: "those are good"**;, KC can override, 2026-12-10; KC
  feedback #171, amends #51).** Water → `Well ›` (unchanged), Honey → `Hive ›` (was `Almanac ›`), Notes → `Almanac ›`
  (no place makes them, so the place that uses them), Coins none. The Honey line still says `Spend it in the
  Almanac.` Rejected: two shortcuts on Honey's callout (a second button in a one-line tip); keeping the Almanac
  (a player tapping a count is asking "how do I get more?").
- **D110: a 🪨 plot looks like soil with rocks on it, not grass and not gray (PM decision, **KC approved 2026-12-10: "those are good"**; on direction, KC can
  override, 2026-12-10; KC feedback #164, supersedes #95's stripes).** KC: "gray bg … Or better yet, just covered in
  rocks in a fun way". The green made it read as grass, the same family as the fenced More land, which is locked. A
  🪨 plot is part of the bed, the bed's soil with the big 🪨 and scattered pebbles; the fenced land stays green and
  striped. The artist designs the look (#61). Rejected: gray (it reads as disabled, and a 🪨 plot is the cheapest,
  most tappable thing on an early bed); #95's green stripes (still grass). Closes with an after-screenshot KC has seen
  (D88: second report of the 🪨 look).
- **D111: pairing is pollinating, and a bee does it (KC, 2026-12-10; test 2, D104).** KC: "pollinate good framing and
  i like the bee" (after asking whether pairing read as plants having sex). The button is `🐝 Pollinate`, the picker
  `Pollinate Pip with:`; a bee carries pollen between the two plants while the timer runs; no lean-in, no 💐. The
  rest of the hatch spec (the seed opens in the clearing, the seedling card, Dipped two-tone) goes ahead as the
  artist recommended. The verb lives in one constant. **Toast (KC, 2026-12-10):** `🐝 A bee is pollinating Pip and Moss` (the bee does
  the pollinating). KC on the bigger rock: "rocks look good".
- **D112: the wide clear tag is minus first, `Clear · −25 🪙` (PM decision, KC can override, 2026-12-10; KC feedback
  #172).** Style guide §4a puts the minus first on every price; the narrow tag (`−25 🪙`) and the build button
  (`−60 🪙 · 2m`) already do, so only the wide form disagreed. Rejected: dropping `Clear ·` on wide tiles too (the
  verb says what the tag is for where there's room). Built in the glossary batch (same file).
  [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **D113: the ripening gift chip shows its likely currencies as icons, `🎁 🪙 🍯` (PM decision, KC can override,
  2026-12-10; KC feedback #173, KC's suggestion; an exception to D106 R6).** Eager `🎁 🪙 🍯`, Generous `🎁 🪙 🍯 📖`,
  top odds first, the same cut as today's words; screen readers keep the words (`Coins and Honey`, R1). Reason: with
  care hidden (D95) the chip never changes, and in words it repeats the personality note right above it. Rejected:
  the words (a third sentence for one fact); no label (a bare 🎁 next to `Ripe in 4h 48m`). Built in the glossary batch.
- **D114: when the Awake / Resting state box goes (#160), it stays for napping and pairing (PM decision, KC can
  override, 2026-12-10; KC feedback #174).** KC: "Is from your well needed?" The Awake line KC quotes is the box #160
  removes (D106 option A), so it goes; test 2 shows its pairing line (`Awake · pairing with Moss · 40s`) in that same
  box (D73's place), so the box renders for napping and pairing. After-screenshot to KC (D88).
- **D115: a plant's personality and first gift belong to the plant, not the tap, so Undo can't re-roll them (PM
  decision, KC can override, 2026-12-10; KC feedback #175, a bug).** Keep → Undo → Keep rolled again (`Math.random` on
  each tap). The roll is now seeded from the plot (`plantedAt` and tile). Line and seedling crops inherit as before;
  the seedling is rolled when pollinating starts and stays hidden past the Undo toast, so it needs no change.
  Rejected: removing Undo from Keep (D31: Undo instead of asking); hiding the personality until the toast is gone (the
  first meeting is the moment that should show it).
- **D116: a tap outside the dev panel closes it (PM decision, KC can override, 2026-12-10; KC feedback #178).** Escape
  too; the outside tap still acts; taps inside the Reset / Jump confirm don't count.
- **D117: a dev `Learn` row, one button per Almanac chapter (PM decision, KC can override, 2026-12-10; KC feedback #179,
  extends D87).** Each learns that chapter's next level now, free, plus any level it needs, and keeps the garden (no
  wipe). Rejected: one preset per level (18 buttons that wipe the save); a "finish the study" button (`Skip +1h` does
  it).
- **D118: the free builder chip's subline is `What should I build?` (PM decision, KC can override, 2026-12-10; KC
  feedback #177).** KC asked for first person and an invitation; `Let me show you what I can build` is 260px against
  today's 189 in the top bar at 1440 (measured), `What should I build?` 210. It matches the popover's first-person
  words. Built in the glossary batch.
- **D119: a phone tab bar is designed now and built after test 2 (PM decision on order, KC can override, 2026-12-10;
  KC feedback #180; whether to change D47 for phones is KC's, #62).** The artist proposes options and a mock per the
  [brief](briefs/2026-12-10-phone-tab-bar.md). The build goes after test 2 merges and after the glossary batch, before
  D29 slice 1. Reason: test 2 should play on the layout KC knows, and a shell change would collide with both merges.
  Size: medium-large. Rejected: building it before test 2 (delays the hatch, collides with its merge).
- **D120: phones and tablets get a bottom tab bar: A "Rooms" with C's raised Garden button in the centre (KC,
  2026-12-10; #62, #180).** KC: "A with the raised garden in the center from c. minor concern with that is when/if
  we add another one a scroll horizontal will be weird." Five slots, Garden raised in the middle; each tab swaps
  the whole screen; desktop unchanged (D47). **No horizontal scroll, ever:** a sixth place takes a `More` slot
  (the artist's plan), keeping the bar symmetric. Built after the glossary batch, before D29 slice 1 (D119).
  [Proposal](ui/2026-12-10-phone-tabs.md).
  - **Addendum: the developer's four build calls (PM decision, KC can override, 2026-12-10; main 11d1aeb).**
    (1) **The Meadow gets `New` when it first opens**, confirmed: it's a place opening like the other three, and the
    badge table only left it out because it listed the Meadow's own badges; a hatched seedling's `New` and the gift
    count take over after the first visit. (2) **`New` lasts for the session, like the rail's glow**, confirmed: one
    rule on both layouts, nothing new to save. If KC misses an opening in play because of a reload, the glow and the
    badge move to the save together, not the badge alone. (3) **A dev preset jump counts as opened**, confirmed: dev
    only, and it's how KC and the tester get to see the badge at all. (4) **The phone's Garden reuses the `seeds`
    place id, remembered on phones**, confirmed: one place, one id, so seed and kind links need no phone case;
    desktop still opens on Seeds (D47 unchanged). Rejected: a separate `garden` id (two names for the same room, and
    every link needs a branch). The tab-navigation e2e steps (there's no `e2e/` yet) are written in the tester's first
    full pass, after the artist's spot-check, not now: the tester runs once per finished feature.
- **D121: the coin-short packet drops its coin bar; a bar means time (PM decision, KC can override, 2026-12-10; KC
  feedback #181).** KC: "I'm concerned it'll be interpreted as a timer bar like basically all the others. Not sure if
  its really needed." Agreed: every other bar and ring is time passing; this one fills on harvests. Short of Coins is
  still said by the dashed edge, the price in warning colour, the seed card's `Need N more 🪙` line and the
  screen-reader label. The warning colour now goes only on what you're short of: a well-too-small packet stays dashed
  with its price in the normal colour (without the bar the two looked the same). The build details' job box drops its
  coin line too (it sat under `Costs 80 🪙 · 30m`; the button says `Need 52 more 🪙`). Retires #163's fix and the
  tester's overlap check. Rejected: keeping it (the timer read, and three position fixes: #98, #133, #163); a numeric
  `12 / 95` on the packet (player maths, and the card says it). After-screenshot to KC (D88).
  [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **D122: a seed you own reads `−1 🫜 seed` on the seed card (PM decision, KC can override, 2026-12-10; KC feedback
  #182).** KC: "Reads as 'minus one radish my seed?'" One pattern, number · kind icon · noun: `−1 🫜 seed`, a line seed
  `−1 🎃 seed`, a seedling `−1 🫚 seedling` (its kind's icon, not 🌱). Whose it is stays in the card's title and the
  personality tag. Rejected: `−1 🫜` alone (reads as the crop); keeping `Pip's` on the sticker (repeats the title).
  Built in the glossary batch.
- **D123: play test 2 is over (KC decision, 2026-12-10).** KC: "we can call test 2 complete at this point. nothing
  major." Earlier in the same play, on the hatch (feeling 5a): "this is fucking adorable already. good work."
  Pollinating and the hatch stay as built. Feeling 5b's first read is that the wait doesn't land ("The 1 minute
  pollinate feels negligible"), which goes to the designer with KC's longer-times ask (#64). 5c and 5d weren't
  answered and aren't chased. Follow-ups are KC feedback batch 19 (#181–#185).
  [Plan](plans/2026-12-09-bplus-playable-test.md)
- **D124: after test 2: the glossary batch, then the phone tab bar, then D29 slice 1; #64 feeds D29, not slice 1 (PM
  decision, KC can override, 2026-12-10; D119, D120, D123).**
  - **Build lane, in order:** (1) the glossary batch, in flight (D106, batches 17–19 copy, #175, #63, #178, #179,
    #176), then #181 / D121 right after it merges; (2) the phone tab bar (D120); (3) D29 slice 1 (D76, D77; the
    simulator's Run 1 must land before its build).
  - **#64 (the pairing leg's times, and what a same-kind seedling is) is D29 design work.** Where pairing opens and
    how slow it is belong together, so the designer's answer is an input to D29's placement of the pairing leg. It's
    not in slice 1 (lavender, clover, Boxes, Bees) and doesn't block it; the designer takes it in the design lane
    while the tab bar is built. Nothing about pairing is rebuilt until that slice.
  - Rejected: retuning test 2's numbers now and replaying (KC called the test; the numbers should be set where
    pairing sits in progression, which D29 decides); putting #64 into slice 1 (grows a slice that's already scoped).
- **D125: the alpha launch waits for the tutorial and KC's #65–#68, then goes out in two waves (PM decision, KC can
  override, 2026-12-10; KC's alpha intent; first drafted as D67, renumbered on merge).** Backlog: Next session, not Now. Order: (i) the
  tutorial (D62) is built and KC has played it (done: 13620e7, test 2 over, D123), and KC has settled #65–#68; (ii) wave 1, friends and family, 1–2 weeks;
  (iii) wave 1's fixes, the save policy (#67) and EU consent (#68) settled, then wave 2, LinkedIn.
  Testers are told up front: single-player, one browser and device, neighbourhoods not built. Why:
  the first ten minutes are what a stranger meets, and today's ladder is the flow KC already found
  confusing; launching first would also put wave 1 on a save version the tutorial drops. Now stays
  on what KC feels in play next. Rejected: launching now on the test-1 build (testers meet the old
  first session and lose their gardens at the tutorial's save bump); one big wave (a public post
  before the obvious bugs are found). [Brief](briefs/2026-12-10-alpha-launch.md).
- **D126: rooted plants stay put; the bee travels between them to pollinate (KC decision, 2026-12-10; feedback
  #186, amends D111 and the hatch spec's clearing).** KC asked whether plants that put down roots and then get up to
  pollinate read as weird. Picked option 2: while pollinating, both parents stay in their own Meadow spots and the bee
  flies back and forth between them; the clearing is where the seed appears and opens (a little nursery), without the
  parents' faces beside it. `Rooted` stays honest, and it matches "the bee does it" (D111) and real gardening.
  Rejected: keeping the walk and renaming the stage (Settled, Home); both (plants lean or wave from their spots while
  the bee travels), which stays possible as polish if the artist wants it. Artist specs the bee's path, the parents'
  spots while pollinating, and the clearing without parents (reduced motion included); developer builds after.
  [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **D127: keep `Rooted`, with 🌳 beside it (KC decision, 2026-12-10; after D126).** KC wondered about `Settled`;
  the game designer and artist both recommended keeping Rooted, which D126 makes literally true (parents stay put).
  The rooted details subline gains the stage icon the other stages have: `Generous radish · 🌳 Rooted · ☀️ Awake`, so
  the stages read 🌱 Young · 🌿 Grown · 🌳 Rooted. Rejected: Settled (reads like a person settling down or done
  growing, flat as an adjective, awkward beside the rest states); Home (taken: the Meadow and pots are "a home for");
  no third word, the Meadow as the stage (the designer's runner-up; longer lock lines). Built (one string, in
  `RootedState.tsx`). [Proposal](proposals/2026-12-10-rooted-stage-name.md)
- **D128: while D29 slice 1 waits in design, the developer takes the ready small items (PM decision, KC can override,
  2026-12-10; after D124).** D124's first two steps are built (the glossary batch 5615768 with #181 c81b1df; the phone
  tab bar, D120). Slice 1 can't start until the simulator's Run 1 (D77) and the artist's seed head (#51) land and the
  PM scopes the build. Meanwhile, in order: the tutorial follow-ups 2–6 (small), #29 a hash URL per place (KC
  approved routing b; small, and D120 already shares place ids between tabs and desktop), #67 the researcher chip A
  (KC picked A). #29 and #67 move from Next session to Now. The tester's first full pass runs now, on a build that
  includes the tab bar. Rejected: the developer idles until slice 1 (wasted time on approved work); starting slice 1
  on the proposal's placeholder Bees L1 (D77 says Run 1 lands first, and slice 1 bumps the save, so a rebuild costs
  a second bump); building #186 / D126 now (the artist's spec isn't written, and D124 holds pairing rebuilds until
  the slice that places pairing).
- **D129: the pairing leg takes the designer's recommendation, pending the simulator (KC decision, 2026-12-10;
  answers #64).** KC: "Move forward with designer times for now with simulator testing to verify." Pollinating stays
  12 h (one gift each); the hybrid crop 1 h · 💧 64 · sells 380; a kept hybrid 14 d → 28 d; same-kind seedlings keep
  their kind's stages; no gate (opens with two awake rooted plants). Same-kind seedling: **S3, "Grow up here"** (it
  can grow up in the Meadow beside its parents). Test pace: Pairing ÷60 by default, stages ÷720, the crop on real
  time. The simulator runs the proposal's three checks (hybrid crop never the best plant; leg timeline about day 8 /
  22 / 50; S3's two routes, neither winning for every profile) and the designer's fallback numbers apply if a check
  fails. Not built until D29 places the pairing leg. [Proposal](proposals/2026-12-10-pairing-leg.md)
- **D130: the sim follow-ups to D129 and D77 Run 1 (main session as PM, best fit while KC is away, KC can
  override, 2026-12-10).** KC delegated ("make best fit decisions"); the game designer's recommendations are taken:
  (1) **S3, amended:** Meadow-raised seedlings grow at their kind's normal pace and give ¾ gifts from day one
  `[PLACEHOLDER: ¾, sim rerun]` (was 1.5× stages and no gifts until Rooted; the sim found the plot route always won).
  Intent unchanged: a reason to want this plant to stay, a split by player type rather than a solved pick. **KC should
  see this one:** it changes text KC approved in D129. (2) **Rooted upkeep 4 → 2 💧/h** (rule: a day's drinking is at
  most half a day's gifts), so resting every rooted plant isn't the solved pick. (3) **Bees' later levels, smaller
  steps:** Busy wings −20% at L1 then −3% a level (cap −60% near L14–15); Rich comb +50% at L1 then +2% a level,
  max level 14; plus B2 (honey keeps its fraction, shown whole). Rejected: max levels 6 / 11 (cuts D27's late climb).
  (4) Drop the +34% fallback; Boxes starts at 5; round to nearest. Reruns, none blocking D29 slice 1: Run 1's
  per-level table with the new steps; upkeep at 2 💧/h; then S3 at gift shares ½ / ⅔ / ¾ / full.
  [Proposal](proposals/2026-12-10-sim-followups.md) · [sim](sim/2026-12-10-pairing-leg.md) ·
  [Run 1](sim/2026-12-10-d29-run1.md)
  - **Reruns (2026-12-10, [report](sim/2026-12-10-d130-reruns.md)):** Bees' smaller steps pass (D33's roles hold;
    Rich comb shows in labels only at L1 and L14, otherwise in the bank). Upkeep 2 💧/h: resting every plant is no
    longer the solved pick, but "drinking ≤ half of gifts" only holds from about day 60 / 30 / 14 (casual / regular /
    active); back to the game designer before the Meadow's slice. S3: ¾ splits only active players; the sim proposes
    **¾ on D29's plot ladder, ⅘ on today's**; never full (Meadow weakly solved) or ⅔ and below (plot always wins).
    S3 ships with the slice that places pairing, so the share is set then.
- **D131: D29 slice 1's build scope (PM decision, KC can override, 2026-12-10).** Plan:
  [d29-slice-1-build](plans/2026-12-10-d29-slice-1-build.md), six commits, one save bump (v23 → v24). In: going to seed
  (sunflower → 🪻 lavender 4m, peas → 🍀 clover 2m; opens at the first honey; the seed puff, #51 option A), 📦 Boxes
  (holds 5, +1 a level), Bees as two knobs (Busy wings, Rich comb, D130's steps, B2), and two Bees knob rows in
  today's Almanac (the research-tree layout waits on KC). Calls: rose and tulip are parked until slice 2 (they're
  Relatives of clover and marigold there), but a save that learned them keeps them; the migration takes nothing away
  (Bees 1 → lavender and clover learned, Bees 2 / 5 → Boxes 5 / 6, Bees 3 → Busy wings 3, a Bees level in progress is
  refunded); the Almanac change is the two knob rows only. Defaults for open items are in the plan.
- **D132: the research tree (the Almanac under D29) is layout B, the shelf (KC decision, 2026-12-10).** Every chapter
  is a row with its level and next goal or lock line; one row opens in place to show its knob cards. Rejected: A
  ribbons (one chapter at a time hides the choice of which to grow); C the tree (kept as a later "cover" view once
  there's real art). Built after D29 slice 1. [Mocks](ui/2026-12-10-research-tree.md)
- **D133: counts, not chances (KC decision, 2026-12-10).** KC: "Trickier to develop but yes I like it." No research
  knob shows odds or a % chance: a chance becomes a count you can see, e.g. Second picking is "every 12th 🥕 carrot
  comes double", the packet shows how many picks to go, and the plant wears a 🍀 when its next harvest is the double.
  A rule for every future knob. [Proposal](proposals/2026-12-10-research-tree-questions.md)
- **D134: KC accepts D130's change to S3, if the simulator and designer agree (KC, 2026-12-10).** KC: "I'm not married
  to that idea, I just want it to be different and scale upwards to mid game." They do agree (D130 reruns): Meadow
  seedlings at normal pace with ¾ gifts on D29's plot ladder, ⅘ on today's. The test for any later change: a Meadow
  seedling plays differently from a plot one and stays worth having into the mid game.
- **D135: gardens grow (near) endlessly, with rising costs (KC direction, 2026-12-10; answers #12).** KC: "Ideally
  endless or near with rising costs. Confer with designer and sim." The designer proposes how land keeps growing past
  12 plots (areas, shapes, what each costs and how long it takes) and the simulator checks it against #38's coin pile-up
  and D27's slowing. Not before D29 slice 1 lands.
- **D136: Grown influence (B+ step 7) is dropped; "raised by Pip" badges are in; colour drift waits on a colour
  analysis (KC decision, 2026-12-10; answers #48's leftover).** KC: "Drop the grown buff idea. But I want that stage to
  still be meaningful." "Raised by Pip is cute. Badges are fun." "Not sure about color drift though... I want the color
  system to be analyzed before we do any more with it." So: no neighbour bonus at Grown (the sim showed +1–4% for planned
  gardens, losses for casual and random ones, and Generous as a solved pick). Option 3's family badge and name ("raised
  by Pip") are liked; the colour drift part is held. Open: is the Grown stage meaningful with the D97 care ring alone,
  and is "Grown" the right name (KC: "I don't love grown"; "Mature"?). The designer answers both; the colour system gets
  its own analysis first (what colour is for, benefits and banes, which players, which stage, how much control).
  Proposal: [grown-influence](proposals/2026-12-10-grown-influence.md).
- **D137: KC's play test notes, phase 1, triaged (PM decision, KC can override, 2026-12-10).** [Notes](playtest-2026-12-10.md),
  [backlog](backlog.md) Now. All design lane. None of it blocks D29 slice 1, which stays next in the build lane. The
  copy and UI fixes land as one small batch after slice 1. Owners: the artist audits disabled states, garden pills,
  one-line buttons, link underlines, `Clear · −n` and the Almanac layout
  ([audit](ui/2026-12-10-consistency-audit.md)). The Almanac build waits for slice 1, which changes its rows. The game
  designer and simulator take the Well upgrade time and the intended path per player type (starting from
  [target-audit](progression/target-audit.md)). The PM briefs lock lines, wallet popovers, helper text and the tab
  title ([brief](briefs/2026-12-10-playtest-consistency.md), #72–#75, for KC). The tab title is Next session, and a
  ready count in it goes to Stretch with web push. `Adds 6 more plots` is done (3b0fc7a). Rejected: holding slice 1
  for the audits (they're copy and UI, and slice 1 touches different screens); building any of the brief's items
  before KC answers (#74 pushes back on KC's own idea).
- **D138: the player spread is option C: new kinds of play on a calendar, counts on a loose band (KC decision,
  2026-12-10; replaces the 1.3–1.5× band of #19 and target audit Q1 as the sim's spread target).** KC: "c".
  - **Kinds** (a new kind of play or plant family: the Hive and honey, going to seed, the first friend asked to stay,
    Soil 2, Soil 3 / blueberry, Water 2 / water lily, Herbs 1, Soil 4 / grapes, Soil 5 / trees, the first pairing) follow
    the [intended path](proposals/2026-12-10-intended-path.md)'s day per player type: ±1 day in week 1, ±20% after.
  - **Counts** (plots, Well and other levels, Bees and Boxes knobs, pots, coins) get a loose band and are flagged only
    outside it: active ÷ regular 1.2–2.0×, casual 2/day ÷ regular 0.5–0.8×, once a day ≥ 0.3×.
  - **Day 1** is measured in visits, not days.
  - **The proposal's questions 2–4 come with C as written** (PM reading, KC can override): regular (4 visits a day) is
    the reference; the once-a-day player meets every kind by about day 30, with a floor and no count band; a racer may
    run up to ~2× regular on counts, and no more than ~2 days ahead of active on kinds. The intended path's day tables
    (mostly the designer's `D` rows) become the kinds calendar as they stand.
    `[PLACEHOLDER: the bands and the kinds calendar, simulator, then KC]`
  - **Next:** the simulator runs C's checks on today's build, then number levers only, in the proposal's order: Soil 2
    priced below the first bee levels, then the 🍯 / 📖 mix of the later kind gates. Per-visit progress (option D's
    lens) is a report, not a gate. The Well isn't changed in these runs: it's parked (#82), so the two don't get tuned
    against each other.
  - **KC should see one thing when results land:** the second lever moves the kind gates' cost from honey toward 📖
    and Coins, which bends D19 B (honey as the active player's edge) for those gates. The honey edge moves to counts.
  - Rejected: A, one band from week 2 (treats a new plant and a seventh plot alike, and tunes counts that already
    pass); B, a band per phase (the fallback, same reason); D as the gate (kept as a report). Nothing is built.
  [Proposal](proposals/2026-12-10-player-spread.md) · [visit shortfall sim](sim/2026-12-10-visit-shortfall.md)
- **D139: every place has one always-visible "about" line; no "What's this?" toggle (KC decision, 2026-12-10; answers
  #74).** KC: "im willing to concede the toggle for a better approach." One muted sentence per place, in the same
  spot, saying what the place is for. It's the same sentence as a locked place's second line (D140), so a player
  meets it before the place opens and it stays after. The Hive keeps #107's line. The Meadow's line splits: the about
  line, then `Awake plants use N 💧/hr` as status. The Almanac's honey hint (D58) stays a separate status line. Seeds
  has none (the seed card does that job). Hiding them all ("I've played before") stays in Stretch. The artist writes
  the words. Rejected: a toggle per tab (KC's first idea; new players don't open toggles, it's a second disclosure
  beside `More info ▸`, and D23 asks for state shown, not explained); tap the place's title for a popover (hard to
  discover; may come later as an addition if panels feel wordy). [Brief §c](briefs/2026-12-10-playtest-consistency.md)
- **D140: every lock line says how to open first, then an optional "about" line (PM recommendation, accepted on KC's
  reply with no objection, KC can override, 2026-12-10; answers #72).** Line 1 is always the 🔒 condition (`Opens
  when …` / `Opens with …` / `Needs …`, one hop, #33). Line 2 (muted, one sentence, optional) is the place's about
  line (D139). Meadow, working copy: `Opens when a plant you keep is ready to move.` + `A home for the plants you
  keep.` (amends D68's wording). Exact words are the artist's. Rejected: the condition only (loses the "what is this"
  KC liked in the Meadow's line); a preview card (a new pattern for a one-line job).
  [Brief §a](briefs/2026-12-10-playtest-consistency.md)
- **D141: every wallet popover has one link, always shown, to where you get more (PM recommendation, accepted on
  KC's reply with no objection, KC can override, 2026-12-10; answers #73, amends D109).** Water → `Well ›`, Honey →
  `Hive ›`, Notes → `Almanac ›`, **Coins → `Seeds ›`** (D109 had no link on Coins). The links no longer hide while
  the Hive or Almanac is locked (a check carried over from #51 that nobody decided); a link to a locked place lands on
  its lock line, which now says how to open it (D140). Rejected: links only to open places (they come and go, which
  is what KC noticed); no links at all (undoes #51 and D109); two links on Coins, Seeds and the rocky plots (D109
  already rejected a second button in a one-line tip, and the rocky plots are in view).
  [Brief §b](briefs/2026-12-10-playtest-consistency.md)
- **D142: the browser tab title is `Place · Garden name` (PM recommendation, accepted on KC's reply with no
  objection, KC can override, 2026-12-10; answers #75).** `Hive · Sunny Patch`; on phones the Garden tab reads
  `Garden · Sunny Patch`. The place goes first because browsers cut tab titles from the right. Next session, tiny,
  beside `usePlaceHash`. `[PLACEHOLDER: exact format and separator, artist]` Rejected: leaving `Garden` (the back
  history reads `Garden` five times since #29); a ready count in the title (a pull signal; Stretch with web push).
  [Brief §d](briefs/2026-12-10-playtest-consistency.md)
- **D143: the Seeds rail entry drops `Need N 🪙` (KC decision, 2026-12-10; consistency audit item 4b, amends D84 and
  D91).** KC confirmed the Seeds rail entry is the "Need n coins" button from the play test and wants it gone. Tapping
  an empty plot already says what's short (`Need 3 more 🪙`), and so does the seed card, which retires D84's reason
  for keeping it. A coin-short pick shows its name alone (`🫜 Radish`); the screen-reader sentence keeps the shortfall
  (as D91 kept the count). `Well too small` and `Need a 🪴 pot` stay (KC named only the coin line); whether the rail
  becomes one line in every case goes with #79 (settled in D144 item 4). Builds in the playtest batch with D139–D141
  (after D29 slice 1 per D137; moved ahead of it by D145).
  Rejected: keeping it (KC: gone). [Audit §4](ui/2026-12-10-consistency-audit.md)
- **D144: the artist's consistency audit, as recommended (KC decision, 2026-12-10; answers #76–#81).** KC: "yea go
  with the recommendations".
  1. **Blocked taps (B):** every tap on something that can't act answers the same way, with a soft shake and the
     reason. Rejected: A, disabled stays silent (keeps the dead taps KC flagged); C, nothing shakes (drops the shake KC
     approved in R2, and a callout alone is easy to miss under a thumb).
  2. **Tile pills (B):** a bottom pill holds a number only, gold for a gain and paper for a cost. `Plant`, `🌱 Soil 2`
     and `After 🎃` go; the ghost sprite, the 🔒 / 🪧 sign and a tap say it. Rejected: A, one look per kind (keeps six
     pills); C, no pills (prices leave the bed).
  3. **The rocky plot's tag (1):** `−25 🪙` at every width; the rocks say "clear". Rejected: `Clear −25 🪙` (still a verb in a
     pill, and 4-digit prices fit only at 1440); `Clear` (loses the price you're saving toward).
  4. **Never wrap (4a):** buttons, tabs, tags, pills, chips and rail statuses are one line, with an ellipsis if they
     overflow and shorter words rather than a second line; only prose wraps. Fixes W1–W8 as listed in the audit. PM
     call on D143's leftover (KC can override): the Seeds rail entry is one line, the pick. `Well too small` goes too,
     because the plot tap's callout already says it and links to the Well. `Need a 🪴 pot` goes only if the developer
     confirms a tap already says it; otherwise it stays and comes back to the PM.
  5. **Links with icons (A):** the underline goes under the words only, never the icon or the space after it.
     Rejected: B, a chevron with no underline (colour-only in a sentence, and `›` already means "more"); C, a chip
     (reads as a tag, against item 2).
  6. **The Almanac (B, the shelf):** one chapter open at a time, with A's tidy row rules inside. Rejected: A alone
     (still everything at once, 13+ rows under D29); C, covers with a page per chapter (always one more tap, comparing
     chapters means going back and forth, and a new back layer on phones). **This doesn't reopen the research tree:** D132 had already picked layout B,
     the shelf, for it. This is the same layout, so today's Almanac and D29's research tree are one design, and
     nothing about the research-tree layout is left open.
  The artist adds the five rules to the style guide (§3, §4, §4a) and `src/theme.css` (one new token,
  `--tag-pad-tight`). Build order: D145. [Audit](ui/2026-12-10-consistency-audit.md)
- **D145: the playtest batch is built now, before D29 slice 1; the Almanac shelf stays after it (KC direction,
  2026-12-10; overrides D137's "after slice 1").** KC wants to test the result. The developer builds D139–D141, D143
  and D144 items 1–5 now, then D29 slice 1. The Almanac shelf (D144 item 6) still waits for slice 1, which changes the
  Almanac's rows (two Bees knob rows), so the shelf is built once, on the final rows. The tab title (D142) stays Next
  session. While the artist writes the about lines and lock words (D139, D140), the developer starts on the items that
  need no new words.
  *Correction (PM, 2026-12-10):* the "before / after D29 slice 1" order here was moot. Slice 1 was already built and
  on main (3360813 … 7e026e7, spot-check fixes 6c7aab7) when the playtest batch was built (5e0d019), so KC's play test
  ran on a build with slice 1. The shelf's reason to wait (build it once, on slice 1's final rows) is met; it's
  re-sequenced in D158. The decision itself stands.
- **D146: Soil 2 costs 5 🍯 + 4 📖, below the first bee levels (KC decision, 2026-12-10; first D138 lever).** KC: "yes
  do the recomendations". The sim ([spread-c-levers](sim/2026-12-10-spread-c-levers.md)) put Soil 2 on target for
  every profile at any total under ~20 (regular d4 → d1–2, casual 2/day d7 → d2–4, once a day d13 → d4–8); ±20% doesn't
  flip it. Built in the D145 batch. The second recommendation is a playtest note, not a build: KC records what they
  study first and why, which settles the research order the D138 calendar assumes before later kinds are tuned. The
  honey→📖 cost mix (bends D19 B) and longer study times on kind levels stay untested proposals.
- **D147: phase 2, friends and herbs: items 1, 3, 5, 6 and 8 as recommended (KC decision, 2026-12-10).** KC took the
  game designer's recommendation on every item except 2, 4 and 7 (those are D148–D150). The words are working copy;
  the artist sets the final words (glossary R-rules).
  1. **Personalities (A):** More info on a friend *and* a rooted plant says what the perk does and where, under the
     odds: `Eager: plants from their seeds grow in 15% less time` / `Generous: plants from their seeds sell for 15%
     more 🪙`; a friend who isn't rooted yet adds a muted `Their seeds come once they're in the Meadow.` Eager's note
     drops `Can't wait to grow` (it promised the friend grows faster; it doesn't). No rule change. Rejected: B, the perk
     in the note (stat lines where identity goes first); C, the perk acts on the plant itself (a new rule that moves the
     balanced friend economy; kept in mind for D29 after a sim).
  3. **Pollinating stays awake-only (A):** a not-awake plant shows `🐝 Pollinate` blocked with its reason (D144's
     blocked tap); sleeping partners show blocked, last, in `Pollinate Pip with:`. **KC asked why sleeping plants can't
     pollinate.** Pollinating plants keep their seat and drink Water while their gifts pause, so the Water is the price
     of a seedling. If a resting plant could pollinate, pollinating would cost nothing, and "rest them, then pollinate"
     would be the solved pick. The recommendation stands unless KC objects. Rejected: B, wake and pollinate in one flow
     (stacks two choices, who rests and who pairs, into one tap; a later shortcut if A feels slow in play).
  5. **Moving to the Meadow (A):** the next-step note says the gift comes along (`Their gift comes with them, and this
     plot frees up.`); the button's subline warns only when there's no seat (`No room to wake · they'll rest`).
     Rejected: B, on the button every time (too long for one line at 390px, and only the first move needs it).
  6. **Herb pots: a pot-placing mode (B, KC's idea), with no dim corners ever.** Outside the mode the bed shows only
     real pots; `🪴 Place a pot` enters it from the Herbs tab, the `1 🪴 pot waiting` chip and an herb seed's `Need a 🪴
     pot` line; in it, only useful corners show ＋, and a tap previews the plots it helps. The herb's popover states its
     help in one line. Look: D151 item 6. Rejected: A, Herbs tab only (still 10–20 marks there); C, pots only where four
     plots meet (changes a decided layout to fix what B fixes).
  8. **`Make herb pot`** (KC's words), and never "pot" without 🪴. Rejected: B, the verb alone (vague); C, `planter`
     (renames a built word).
  [Proposal](proposals/2026-12-10-phase2-friends-herbs.md)
- **D148: napping and resting are one state; its name is still open (KC decision, 2026-12-10; designer item 2 C;
  amends D78 and D114).** A plant is awake or not. The Well's case and the player's rest become one state, with the
  reason as a subline (`… until the Well has room`, and they wake on their own; otherwise until you wake them). 😴 and
  "napping" go; D50's nap line becomes the line for the Well's case. No rule change: both already pause the gift and
  drink nothing. **The word is `Resting` (D153).** Was open (#84): KC asked "call it dormant anyways or keep resting?". The build can start
  on today's word, since it's one string. Rejected: A, two words (`Dormant` for the Well, `Resting` for the player)
  and B, `Napping` · `Tucked in`: both keep two states for one effect, which is the blur KC noticed.
  [Proposal §2](proposals/2026-12-10-phase2-friends-herbs.md)
- **D149: the Meadow keeps its name; the clearing where seeds open is the Nursery (KC decision, 2026-12-10; designer
  item 4 A).** **KC asked whether the player ever sees "Nursery".** Yes, in three places: the clearing's pill, the
  hatch toast (`🌱 A seedling in the Nursery`) and the seedling card. Both of KC's meanings (young plants raised, baby
  plants made) are true there. Rejected: B, renaming the Meadow (a nursery is where young plants start, so "Rooted in
  the Nursery" reads backwards for grown friends, and it reopens D56, D68, D107 and D140); C, two places (big, a sixth
  place in the phone bar's `More`; a D29 question, not now). [Proposal §4](proposals/2026-12-10-phase2-friends-herbs.md)
- **D150: herbs: keep D16's rule and say it, Undo on the snip, Pick → Snip; the snip's value waits on the sim (KC
  decision, 2026-12-10; designer item 7 A).** One sentence for every plant: *a plant gives its seed back until it
  first gives you something* (a grown herb's help counts). Dig up's subline before is KC's `The seed comes back, the
  Water does not`; after, it says nothing comes back and why. The herb's pick gets Undo like every harvest and is
  renamed `Snip`, for herbs only, so it no longer reads as `🪴 Pick up pot`. This also answers the brief's e′ (herb
  Undo) and the Dig up row of its (e). **Open (#85):** KC worries snipping is useless (6 🪙 against an hour of help on
  up to four plots). The simulator is checking it now ([herb snip](sim/2026-12-10-herb-snip.md)); if it's a solved
  "never snip", the fix is the snip's value (numbers), not a new rule. Rejected: B, the seed always comes back
  (reopens KC's D16 and changes the fruit economy without a sim). [Proposal §7](proposals/2026-12-10-phase2-friends-herbs.md)
- **D151: phase 2 visual items, all as recommended (KC decision, 2026-12-10).**
  1a. The drawn rose heart everywhere for keeping (on a cream disc on rose buttons and the dark toast). Rejected: 💛
  everywhere. 1b. A heart on the ready tile while keeping is new. Rejected: always, or none.
  2. `🐝 Pollinate` is a plain sticker; rose means keeping and kept plants. Rejected: bee gold, or gifts leaving rose.
  3. The Move button's 🌳 in the leading-icon slot (the builder pattern). Rejected: a big left-aligned icon.
  4. Desktop ≥1200px: the page never scrolls; only the place panel does. Rejected: B, fixing sticky with a
     tracked bar height (fragile across three heights). This supersedes bug #189's stopgap at ≥1200px.
  5. One box holds `🐝 Pollinate Pip with:` and the faces, sleeping partners last and blocked (also `Who rests
     instead?`). Rejected: a plain legend. KC's question here is answered in D147 item 3. With D148 the sleeping
     disc is 🌙 only.
  6a. The calm bed and the 🪴 placing mode's look (D147 item 6), a tile preview instead of the yellow outline, no
     hover tips on pots. 6b. A green progress ring on a growing pot.
  7. Progress bars: a slow glint and a smooth fill on running timers only; none with reduced motion. Rejected: moving
     stripes (stripes already mean "going to seed"), a breathing tip (needs taller bars).
  [Proposal](ui/2026-12-10-phase2-visual.md)
- **D152: a code cleanup of obsolete words, as a low-priority chore (KC request, 2026-12-10; Stretch is a PM call, KC
  can override).** Remove "mother" and other retired words from `src/` (the list is in the [backlog](backlog.md)'s
  Stretch). Nothing a player sees changes. **Saves must keep working:** the save's `mothers` field and the
  `garden.tab` value `mothers` are stored in players' browsers, so either a save migration renames them or they keep
  their stored names behind a renamed type. Rejected: doing it now (no player-facing gain while the phase-2 batch
  waits, and it touches ~100 files).
- **D153: the merged rest state is called `Resting` (KC decision, 2026-12-10; answers #84).** KC: "keep resting".
  `Dormant` rejected: dormancy is never chosen, but players rest plants themselves. The Well's case keeps its subline
  (D148).
- **D154: the PM's phase-2 calls, all as recommended (KC decision, 2026-12-10; answers #83).** KC: "everything else is
  good", after reading (a)'s reasoning. (a) keep the researcher chip as is; a free researcher says `Pick a chapter in
  the Almanac`. (b) tapping away from a name field cancels; only ✓, Enter or Done save (amends D98). (c) moving a plant
  to the Meadow goes there, the newcomer glowing; on desktop the garden stays in view. (d) a capital after every ` · `;
  alternatives say "or", never "and"; "or" lists drop the commas (`192 🪙 or 16 🍯 or 16 📖`). (e) the brief's words
  (Notes line, label colons, Dig up, the herb note), with the artist's one-line forms where KC's words don't fit.
- **D155: playtest phase 3, triaged: one small batch after D29 slice 1, two items punted (PM call, KC can override;
  2026-12-10).** Under KC's standing direction (the PM decides what's addressed now and what's punted "so we dont
  waste time on things that may change"). No bugs. **Batch, after slice 1:** (1) `Take the seedling` goes to Seeds
  with its packet picked and glowing (D154(c)'s rule); (2) a seedling's personality says what it does
  (`Generous: sells for 15% more 🪙`) on the packet and the seedling card, replacing the ` · Generous` tag and the
  friend's gift note; (3) the artist rewrites the Well's Meadow rows in one pass after the Resting merge (`All plants`,
  no share math), KC reacts to a before/after; (4) the dev panel shows each timer's design time. **Answered:**
  pollinating is 1 min at ÷720 (design 12 h, D129); the default stays ÷720. **Punted:** a seedling discard button
  (comes back with #186), More info explaining Eager / Rooted / Awake (comes back if a word still stalls KC after the
  phase-2 build). **Rejected:** gift odds on a seedling (it gives none until kept). Rejected for the take flow: Seeds
  with nothing picked (an extra tap), staying put (the seedling vanishes into the tray).
  [Brief](briefs/2026-12-10-playtest-phase3.md)
  *Correction (PM, 2026-12-10):* "after D29 slice 1" assumed slice 1 was still to come; it was already on main. The
  batch now follows the phase-2 batch (item 3 needs its Resting merge), per D158. "Comes back with #186" for the
  discard button: #186 is built (8532bdb), so it comes back with D29 slice 2. The default pace line is overridden by
  D156.
- **D156: the game plays at real time by default (KC decision, 2026-12-10; overrides D155 call 1).** KC: "can the
  default values for growth be the real ones for the speeds on everything? this keeps coming up where i think its too
  fast". Friend stages, gifts and pollinating start at ÷1 (`PLAY_PACE`); the dev panel still offers ÷60 and ÷720, and
  a pace KC set there earlier stays saved in the browser until changed. Rule tests keep the fast ÷720 pace
  (`BPLUS_PACE`). Crops, builds, the Well and research already ran at real time (dev clock speed 1×).
- **D157: hybrids as later-game content: already decided by D129; build D129's crop numbers now (PM call, KC can
  override, 2026-12-10).** KC: "hybrids should be more than their origin, right? its supposed to be later game content
  than just planting so it should be more cost and more reward. unless theres a reason not to?" No reason not to, and
  KC already decided it: this is #64 / feedback #183 again, answered by D129 (radish × pumpkin moves up the ladder to
  **1 h · 💧 64 · sells 380**, 4× a pumpkin's coins: best coins per hour of the hourly row, worst coins per water at
  5.9, so still sideways), and the simulator passed it ([sim](sim/2026-12-10-pairing-leg.md): never the best plant
  for casual or regular players, 3% of active check-ins). The gap is the build: db91734 set D34's older test-2
  numbers (2 min · 32 · 95), which D129 superseded. **Now (developer, tiny):** the hybrid crop takes D129's numbers in
  `content.ts` (one line and its comment, plus any test that pins 95 / 32 / 2 min); it fits today's Well (160) and
  today's hourly row (onion, melon, corn), and at D156's real-time pace it follows a 12 h pollination, so it reads as
  later content. The rest of D129 (kept hybrid 14 d → 28 d, S3) still waits on D29 placing the pairing leg.
  **Punted (Next session, game designer, with D29 slice 2 / the pairing leg's placement):** the other ~15 hand-made
  hybrids in D34's proposal are on the minutes ladder; when they're built, each gets D129's treatment (moved up to
  where the leg sits, more cost and more reward, one clear weakness, the sim's solved-pick check). Level 2+ waits for
  neighbours (D34 (2)). Rejected: a new designer proposal now (it would re-answer D129 with no new information).
  [Pairing leg proposal](proposals/2026-12-10-pairing-leg.md) · [first hybrids](proposals/2026-12-09-first-hybrids.md)
  *Correction (PM, 2026-12-10):* the Now item is built (d88284f). Where this places the hybrid against "D29 slice 2",
  slice 1 is already built; slice 2 is still the next D29 step, so the punt stands as written.
- **D158: what's built next, after the phase-2 batch: the phase-3 batch, the tester's first full pass, then the
  Almanac shelf as the next feature (PM call, KC can override, 2026-12-10).** The backlog had fallen behind: D29 slice
  1 was built before the phase-1 batch, so every "before / after slice 1" in D145 and D155 is moot (corrections noted
  there). Order:
  1. The phase-2 batch (in build), then the artist's spot-check. *(Correction, PM 2026-12-10: the batch is built,
     dc5244e; the spot-check is next.)*
  2. The phase-3 batch (D155's four items, tiny to small): cheap, decided, and item 3 needs phase 2's Resting merge.
  3. The tester's first full pass (D70), which has never run: it covers everything since the tutorial, D29 slice 1
     included. It runs alongside item 4's build, and doesn't block it.
  4. **The next feature is the Almanac shelf** (D132, D144 item 6; medium): every chapter a row with its level and
     next goal or lock line, one open in place. Today's four chapters and slice 1's two Bees knob rows only; no new
     knobs or milestones. Why: it answers a feeling KC had in play ("Almanac feels busy and lots of whitespace … might
     need click throughs"); it's fully decided; its wait (slice 1's rows) is over; and it's the frame D29 slice 2's
     knobs go into, so it's built once. Design step: a short artist build spec mapping today's chapters onto layout B
     (the mocks show D29's five chapters), then the developer.
  Rejected for next: **D29 slice 2** (big, with open design questions #50 and #52, and D75 scopes it after KC has
  played slice 1, which no play note covers yet; the designer works its questions in parallel); **alpha launch prep**
  (parked by KC, and it needs KC's answers to #65–#68 first; small plus medium analytics once it's unparked); **the
  browser tab title, D142** (tiny; it stays Next session, or rides along with the shelf if the artist's format is
  ready). [Mocks](ui/2026-12-10-research-tree.md) · [backlog](backlog.md)
- **D159: going to seed reads as a discovery, now; the Relative pairings are revisited with D29 slice 2 (PM call, KC
  can override, 2026-12-10).** KC, on slice 1's going to seed: "what is this going to seed system supposed to be
  solving or adding? it feels weird that a sunflower is turning into a completely different flower, one which you can
  plant later. is it intended that all items go to seed this way or only certain crops?" Main explained the seed track
  (Relative → Trick → Heirloom, [tech tree §3](progression/tech-tree.md); every plant gets one), and KC agreed to both
  follow-ups ("yes send both"). Two calls:
  1. **Now (phase-3 batch, item 5; tiny):** the Relative step's words say the plant's seed head *brings* a new plant
     to your shop, not that the plant turns into it. Covers the ready plot's button and subline, the first-time New
     line, the start toast, the seeding plot and its details, and the done toast (all in `seedingLabels.ts`). Game
     designer gives the fiction in a few lines, artist writes the strings, developer swaps them. Why now: a cheap
     word change in an area whose mechanic stays (slice 2 adds steps; it doesn't remove the Relative), and it cuts
     against the heart (plants as friends) every time it's read. [Brief, item 5](briefs/2026-12-10-playtest-phase3.md)
  2. **Punted to D29 slice 2's design pass (Next session, game designer):** the relative_gives table gets botanical
     families where possible (some already are: radish → broccoli, rose → apple; many aren't: sunflower → lavender,
     lettuce → marigold, eggplant → basil), and the designer asks whether the step should be framed differently
     (cross-pollination by visiting bees, which the New line already hints at, or seeds traded with a neighbour
     later). Why punt: changing pairings moves which plant unlocks when, so it belongs with slice 2's scoping, not a
     word batch. Open as #86.
  Rejected: rewording and re-pairing together now (the re-pairing reshapes the unlock order mid-batch, and slice 2
  may change it again); leaving the words until slice 2 (KC already stumbled on them, and the fix is cheap). Whether
  going to seed is a real choice against harvesting is a separate simulator run,
  [seeding choice](sim/2026-12-10-seeding-choice.md) (in progress); its answer feeds #86, not item 5.
- **D160: going to seed opens with 🌱 Soil 2, not the first honey (PM call, KC can override, 2026-12-10; amends D76
  part 3).** KC, in play: "right now you get a completed sunflower and have to learn two things: honey and seeding both
  from the same plant. id think seeding comes after honey, maybe even after research before meadow? but negotiable".
  In the build the first return opens honey, the Almanac and going to seed together. New order, one new verb per
  step: Hive and honey → the Almanac → 📖 notes and 💛 Let it stay (Soil 1 / Water 1) → **Soil 2: plots 7–12 and going
  to seed** → 🪻 lavender, 🍀 clover → the Meadow. Plots 7–12 are a count, so Soil 2's return teaches one thing, and a
  seed head's plot time pinches less at 12 plots. Regular players meet it day 1 late to day 2 (D138's ±1 day); casual
  can be a day past the old calendar row, and the simulator checks it in the next D138 run. Build: tiny, in the
  phase-3 batch (item 6): the gate in `seeding.ts`, the packet's lock line, Soil 2's Almanac row, tests; old saves
  keep heads and kinds they have. The seeding-choice sim doesn't change the gate (only a honey price on seeding would,
  and Soil 2 already needs honey). Rejected: keeping the first-honey gate (KC's complaint); after the first study
  (usually Soil 1, so it lands with notes and Let it stay, two new things on the heart's return); after the first
  keep (lands in the same sitting, and a player who never keeps never gets the seed track); when the Meadow opens
  (~day 8, a week late for two early flowers); its own Almanac level (new content; Bees is knobs only, D130). D76
  rejected a research gate because the plant track would wait on research. Here it opens the verb once, and each
  Relative still comes from plants. [Brief, item 6](briefs/2026-12-10-playtest-phase3.md)
- **D161: two phase-2 build notes: no "keep resting" pin; the pairing block order stands (PM call, KC can override,
  2026-12-10; follows D148, D147 item 3, D151 item 5; built in dc5244e).**
  1. **No pin.** With one Resting state (D148), a plant resting for the Well wakes on their own when there's room, and
     the switch's Resting half can't keep them down (the old `resting` flag still exists in the rules, it just isn't
     reachable from that state). That's fine: waking on their own is the kind default, and a player who'd rather wake
     someone else taps that one's Awake and picks who rests instead (the swap, one tap more). A pin would bring back
     the two kinds of rest D148 just merged. Comes back if KC, in play, wants to choose who gets the next free seat.
     Then it's cheap: tapping Resting on a Well-rested plant sets the flag, and the subline changes to `until you wake
     them`.
  2. **Pairing's block order, logged as built:** pollinating, kind, wake, busy, then no one awake, with the line `No one
     awake to pollinate with`. One thing for the artist's spot-check: in `pairing.ts` that line fires only when there's
     no other pairable plant *at all*, awake or not (resting partners show in the list, blocked), so "awake" may be the
     wrong word there. The artist checks it and words it (e.g. `No one to pollinate with yet`).
- **D162: going to seed is told as birds bringing a seed (KC decision, 2026-12-10; answers the seeding-words
  proposal).** KC: "i like birds idea". Birds visit the ripe seed head and leave a seed of a new kind, yours for good;
  nothing transforms ([proposal](proposals/2026-12-10-seeding-words.md)). The artist finalises the strings for the
  phase-3 batch (D159 item 5, D160 item 6). Text only for now; a bird animation like the bee's (#186) is Stretch
  (KC: "eventually id like a bird animation like the bee polinating. can wait on it though"). KC also checked that
  Soil 2 isn't easy to miss: for a new garden, going to seed is the only way to get 🪻 lavender and 🍀 clover (old
  saves that learned Bees 1 keep them, D131), and every player studies Soil 2 for plots 7–12.
- **D163: Flowers shows one ghost packet for the next seed-track flower, in the phase-3 batch (PM call, KC can
  override, 2026-12-10; answers #34 for seed-track seeds; KC feedback #63).** KC, in play: "right now flowers seems
  dull and seems like 'oh theres only sunflowers in this game i guess'. veggies just pop in so users will see it
  happen dynamically so i feel like veggies dont need any changes." Takes the game designer's option A
  ([proposal, #34](proposals/2026-12-11-lock-lines-seed-sources-researcher.md)), narrowed to the seed track; (a)–(c)
  were already answered there, so no new design pass.
  1. **Which seeds can be a ghost:** only a seed-track child (`RELATIVES`) whose parent is already in your seeds and
     that you haven't learned yet. Today that's 🪻 lavender (parent 🌻 sunflower) and 🍀 clover (parent 🫛 peas), both
     Flowers. It shows **before** Soil 2 opens going to seed: the early tray is exactly where KC felt "only
     sunflowers", and the card names the gate. Never a ghost: coin seeds (they're D39's priced "next" packet, so
     veggies are untouched, as KC asked), research-locked flowers (marigold, tulip, rose…), hybrids (D34: hatching stays
     a surprise), and a child whose parent you don't have yet (two steps away).
  2. **How many:** at most one ghost per kind. If two qualify, an authored order picks: 🪻 lavender before 🍀 clover,
     so clover shows only once lavender is learned (and you have peas). One locked thing at a time, never a list
     (KC #4).
  3. **When it goes:** the moment birds bring the seed (the child is learned), the ghost becomes a real packet with
     the usual New line; the next qualifying ghost, if any, takes its place. When none qualifies, the tab shows no
     ghost ("you have them all", for now).
  4. **What it does:** tappable; it selects like any seed (D36) and the seed card says where it comes from, with
     links to the parent and the gate, in D162's birds wording, e.g. `🐦 Birds bring it when [🌻 Sunflower] goes to
     seed · after [🌱 Soil 2]` (side-by-side requirements, so #33's one-hop rule holds). It can't be planted. The
     artist finalises the words and the ghost's look next to the dimmed "next" packet and the D36 short packet
     (shows the plant faded, not a "?"); the developer adds the selection rule in the tray, the card line and
     tests.
  5. **Timing:** item 7 of the phase-3 batch, last: it touches the same seeding words (D159, D162) and the Soil 2
     gate (D160), so the artist words them together once. If it grows past the rule plus the card line, it splits
     off and ships right after the batch, before the Almanac shelf.
  Rejected: clover as a second Flowers ghost at once (two locks in one tab is the start of the list KC didn't want,
  and clover comes from a veggie, a second idea to read); research-locked flowers as ghosts now (D29 slice 2 moves
  where research sources sit, D42, so their source lines would change soon; they come back with slice 2's design);
  showing the ghost only after Soil 2 (misses KC's complaint, which is the early tray); option C's parent line alone
  (the going-to-seed button already says it at the plant; KC's note is about the tray); ghosts in Veggies (KC: coins
  reveal them as they come).
- **D164: one sign at the end of each seed tab, with the next flower faded on the Flowers sign (KC decision,
  2026-12-10; amends D163).** KC: "go with B, show faded next flower on sign". From the
  [unlock signposts proposal](proposals/2026-12-10-unlock-signposts.md), option B: Veggies, Flowers and Fruits each end
  with a generic sign ("More flowers"). Its card says how more of that kind come (Veggies: coins; Flowers: birds after
  🌱 Soil 2, and the Almanac; Fruits: the Almanac) and, where it won't go stale, a `Next:` line (Flowers only for now:
  🪻 lavender, then 🍀 clover, by D163's selection rule). The Flowers sign shows that next flower faded on its face.
  Every seed card says where its plant came from ("🐦 Birds brought it from your 🌻 Sunflower"). D163's lavender
  ghost packet becomes this sign. Rejected: A (generic, no names), C (a description line per tab). Fruits' and
  research flowers' `Next:` lines, a Herbs sign and a seed-track view wait for D29 slice 2. Builds in the phase-3 batch
  (item 7); the artist sets the look and words.
- **D165: hybrids get their own seed tab, which appears once you have one (PM call, KC can override, 2026-12-10;
  KC's play note).** KC: "i wonder if hybrids get their own section not into veggies? are we planning on having
  flowers go to meadow and can make hybrids? if so then maybe they just go into their own category like they are".
  Yes on both: pumpkin × sunflower is planned for test 3 (sunflower keepable, so flowers go to the Meadow), and D34's
  plan is about 16 hybrids across kinds (veg × veg 8, veg × fruit 4, veg × flower 3, flower × fruit 1). Decided:
  1. **A separate Hybrids tab** after the kind tabs, shown only once you own a hybrid seed (like `seenKinds`). Radish
     × pumpkin moves there from Veggies. It avoids filing a cross-kind plant under one parent, and it keeps hybrids
     feeling later-game and special (D157).
  2. **The tab is where you find it, not what it does.** A hybrid keeps its own rule kind (radish × pumpkin stays
     `kind: 'veggie'`); the tab comes from it being a hybrid (`unlock: 'pairing'`), not from a new kind. The rules that
     read kind today (the Hive takes flowers, fruit regrows, herbs go in pots) are untouched. Which rule kind each
     later hybrid gets is the game designer's call when that hybrid is scoped ([#87](#open-added-by-claude-2026-12-08)).
  3. **No "More …" sign on the tab** (dec0200's rule already skips hybrids): hybrids come from pairing, and the
     garden's pairing hints are their signpost.
  4. **Name:** "Hybrids" or a cozier word, the artist's call at build time.
  - **Timing: Now, small,** after the Almanac shelf (in build). Cheap, the seed tabs are settled since D164, and KC
    meets the hybrid in play. It goes before the tester's first pass so the pass covers it.
  - **Rejected:** keep hybrids in their first parent's tab (a cross-kind plant would sit in the wrong place, and
    which parent is "first" is arbitrary); show a hybrid in both parents' tabs (the same packet twice, two places to
    look); wait for the second hybrid (KC sees the question now, and it's a tab plus a filter either way).
- **D166: respace and trim the weak mechanics (option B), with KC's real-time play (D) as its test (KC decision,
  2026-12-10; answers the [mechanic density review](reviews/2026-12-10-mechanic-density.md)).** KC: "b, ill try d but
  i want to keep working on this too". B: take out what doesn't yet give a decision in days 1–10 and move things off
  day 1, behind flags and gates, nothing deleted: (1) herbs hide behind a flag, (2) going to seed starts as one beat,
  🌻 sunflower → 🪻 lavender, with 🍀 clover deferred, (3) one Bees knob first, the second later, (4) the designer
  and the artist fix the repeated harvest choice. Meanwhile KC plays a real-time save on the play build (`npm run play`,
  no dev tools, port 4173; 8705373) and notes every "what's this?" and every chore. KC liked C most in principle: "to
  make things feel real and enhanced not just mechanics smushed together. whatever answer we go with should be a story
  of some kind", and is open to changing, adding or removing mechanics completely, as long as the heart stays true. So
  C goes to the game designer as a proposal (#88, below), and B is built so that C can replace it cheaply.
  On herbs KC left it to the PM: "i dont care about herbs either way to either hide it or keep it for the test", and
  earlier: "in principle im okay with free money to opt into. its doing something else so its just a nice icing on
  the cake. but negotiable." The PM's call is D167.
  Rejected: A alone (leaves the four non-earners in place, and check-ins stay a to-do list); C now (core direction, so
  it goes through the designer's proposal and KC first, and it's a full re-sim); D alone (KC wants to keep building).
  [Brief](briefs/2026-12-10-density-trim-b.md)
- **D167: how B is built, herbs, and a rule for the pipeline (PM call, KC can override, 2026-12-10; follows D166).**
  1. **Herbs: hidden for the test.** The Herbs chapter, herb seeds, pots and pot builds stop being offered behind a
     flag (as care was, D95). Old saves keep what they have. Why: the snip sim (#85) says the help is worth ~0 to
     check-in players, so for most players it's a chore that pays a little; pots made the garden "visually busy" (KC,
     phase 2); and hiding them makes KC's test a cleaner read of the core. KC's "free money to opt into" still holds:
     herbs come back with a job (#26) or a story (C, or slice 2), aimed at week 2–3. Rejected: keeping them for the
     test (one more day-1-to-day-5 system KC already has notes on, and the test is about what's left without the weak
     ones); deleting them (nothing is lost by a flag).
  2. **The Well's upgrades stay as built.** The review's option A moves them off day 1, but that's #82, which KC
     parked, and water is the limit that binds everyone, so it needs its own sim. Rejected: moving them in B (it
     reopens a parked question through the back door).
  3. **🍀 Clover:** going to seed gives 🪻 lavender only; peas → clover is off until slice 2 gives clover a reason to
     be planted (the seeding sim: clover never pays). Old saves keep clover. This answers the "clover never pays" note.
  4. **B's build order** (backlog Now): part 1 flags and gates (developer) → the phase-3 fixes F1–F6 → the artist's
     spot-check of the Almanac shelf and B's screens → the tester's first full pass. In parallel, the designer picks
     the first Bees knob and when the second knob and 📦 Boxes open (quick), and proposes options for the repeated
     harvest choice (item 4). The 5-tab desktop fit, F7 and the hybrid-seedling card gap wait (backlog Next session,
     with reasons). Nothing gets polished that C may rework.
  5. **C goes to the game designer** as a proposal for D29 slice 2's design pass (#88): every new system arrives
     through a friend, with a story, in days 10–30, and it may re-space day 1's core four. KC decides it (core
     direction).
  6. **Pipeline rule:** every new mechanic (proposal or brief) names the day it arrives for each player type (active,
     regular, casual) and what it competes with (🍯 honey, plots, 👷 the builder, 💧 water, attention). If it lands in
     days 1–2, something already there has to move. Rejected: a hard cap on new things per day (a count would be
     gamed; naming the day and the competition makes the designer and the PM look at the calendar every time).
  7. **Re-sim:** one D138 calendar rerun after part 1 (herbs out of the research order removes a honey sink, so
     kinds may land earlier and refill day 1). It doesn't block the build. #85 and #82 don't rerun now.
  [Brief](briefs/2026-12-10-density-trim-b.md)
- **D168: B part 1's three edge cases, as built (PM call, KC can override, 2026-12-10; the developer's questions on
  c5e89da).** KC's play save is fresh from c5e89da, so none of these reach KC's test; they cover older saves only.
  1. **Old saves keep their pots and herbs visible and working.** They stay on the bed and keep helping; the player
     can pick up a pot, dig up an herb or set down a waiting pot, but can't snip, plant herbs or see herb seeds. Why:
     hiding something a player owns reads as losing it (the no-punishment promise), and every allowed action is a way
     *out*, so nothing new grows from it. Rejected: hiding old pots (things vanishing from your garden); keeping snip
     on (it's the herb loop the flag turns off, and #85 says it's worth ~0).
  2. **The three refusal lines** ("Herb pots are closed for now", "Herbs are closed for now", "That chapter is closed
     for now") are rule-layer guards; the UI never offers the action, so no player sees them. No artist check. If one
     ever shows on screen, it's a bug, and the artist words it then. Rejected: an artist pass now (wording text no one
     reads, in an area C may rework).
  3. **An old save mid-study on an Herbs level:** it finishes; the researcher chip points to a shelf book that isn't
     there. Won't fix for now (bug #192): old dev saves only, harmless, and gone once herbs return. Comes back if
     herbs stay hidden past slice 2 or a real player save hits it. Rejected: a fix now (code for a state no live save
     is in).
- **D169: what waits for #88, and this session's order (PM call, KC can override, 2026-12-10; amends D167 item 4).**
  1. **B item 5 (the first Bees knob, and when the second and 📦 Boxes open): the designer picks now; it builds with
     the next playtest build, not this session.** It survives #88 either way: the story proposal keeps the second-knob
     trim and says counts (knobs, Boxes) stay at play speed, not on story beats. But it's day-1 timing, KC's save is
     frozen on c5e89da, and building it now would change what the tester covers and what Simon simulates mid-run.
     Rejected: building it now (nothing KC can feel; shifts day 1 under every other check); waiting on #88 (the pick
     holds under every option).
  2. **B item 6 (the repeated harvest choice): paused until KC decides #88.** Story option B (notes only from friends'
     gifts) removes the notes route from the harvest choice, which is most of what item 6 would fix. The designer
     doesn't draw options until #88 is decided. Comes back as is if KC picks story A, C or neither. Rejected: going
     ahead (designing a screen the recommended option deletes). D167's note "C changes when systems arrive, not how a
     harvest is routed" no longer holds under story B.
  3. **Order for the rest of the session:** (a) F1–F6, in build. In parallel, none touching KC's play build (port
     4173) or the dev server (5173): (b) Simon's D138 calendar rerun with herbs and clover off (tools only, can start
     now); (c) Arthur's spot-check of the Almanac shelf (can start now; F1–F6 don't touch it); (d) the designer's knob
     pick (item 1). Then (e) Arthur checks B's screens (the shelf without Herbs, the Flowers sign after lavender)
     once F1–F6 land, since F3/F4 change the seeding words on those screens; (f) Manny's first full pass, after (a),
     (c) and (e) and any must-fixes. Manny may set up `e2e/` (config, a fresh-save helper, own port) early, but the
     pass and its bug list run once, on the finished build. Weight days 1–10; herbs and clover are off by flag, so
     herb and clover flows are out of the pass (old-save cases per item 1 above only).
  4. **The play build stays frozen.** F1–F6 are UI fixes; if `npm run play` is ever rebuilt for a bug KC hits, they
     may ride along, but no day-1 timing change (item 1) does until KC starts the next playtest.
- **D170: playtest phase 4 (KC's first real-time notes, ~20 min in, play build c5e89da), triaged (PM call, KC can
  override, 2026-12-10).** [Playtest](playtest-2026-12-10.md) phase 4. None is a blocker, so the play build on 4173
  stays frozen (D169 item 4): everything below lands in the next play build at the earliest. Checked against #88
  (story option B keeps the tutorial, the sunflower → Hive beat and the water as they are, so only item 3 is reshaped).
  1. **The dry well ("I have money but no water and nothing building/growing … Id probably quit"): design now, KC
     decides.** The strongest note. Not a blocker: it's the real first hour, which is what the test is for, and a
     mid-save change would spoil the read. **No quick number change now:** start water and the batches are KC's (D18,
     D27), a bigger start may only move the wall later, and it shifts the calendar Simon just measured. Desmond draws
     options (one bold) and Simon measures dry-and-idle minutes per profile, then KC picks (#89).
     [Brief](briefs/2026-12-10-dry-well.md). Survives #88.
  2. **The sunflower and the 10-minute Hive ("feels bad harvesting it, feels bad keeping it"): next play build;
     Desmond picks the fix.** It's the first bee moment and it stacks on item 1 (builder busy, well dry, the one plot
     held). Small: numbers (the Hive's build time) or letting the bloom go to the Hive while it's built; Desmond says
     which, Simon checks D64's first session if a time changes. Survives #88 (beat 2 is unchanged).
  3. **"Just doing peas for a while" after the Hive: punt, no change.** KC: "unsure if good or bad". Simon reports the
     first-hour planting mix inside item 1's runs (peas may simply be the best use of scarce water, which item 1
     changes). Reshaped by #88: story B moves the Almanac off day 1 and leaves "Wells and Boxes for two days", which may
     lengthen this stretch, so it's an input to KC's #88 call. Comes back if KC calls it dull in a later session.
  4. **Researcher book icon off centre:** next play build. Artist (the fix in `theme.css` or the exact CSS), developer.
  5. **The More sign and a seed both show the green selected highlight:** a bug, next play build. Developer; one
     selection at a time across packets and the sign.
  6. **Water and Bees references show a plain 💧 / 🐝 that reads as a cost:** next play build. Artist sets one rule:
     a mention of an Almanac chapter or level (lock lines like `🔒 Needs 💧 Water 2`, goal lines, seed cards, the
     sign's card) uses that chapter's circle badge from the shelf, never the bare resource emoji; audits every chapter
     (KC: "i don't think the others are affected?"). Developer builds it. Stable under #88 (chapters stay).
  7. **The Water nav fill has no sheen:** next play build. Artist confirms it should match the other fills (the D151
     bar glint), developer.
  8. **Seeds button emoji cut off at the bottom:** a bug, next play build. Developer; artist checks at 360 and 390.
  9. **Potato and melon show as disabled packets before you can afford them:** next play build. As built, it's D39's
     one dimmed "next" coin seed, which D163 / D164 deliberately left in Veggies. KC expected the sign to replace it,
     and the Flowers sign already shows its next flower faded on its face, so: **the Veggies sign takes over the next
     coin seed** (faded on the sign's face, a `Next: 🍈 Melon · 60 🪙` line on its card), and the dimmed coin packet
     goes. Amends D39 (one next seed, now on the sign). Artist reuses the Flowers sign's look, developer builds.
     Stable under #88 (coin seeds are unchanged). Rejected: keeping the dimmed packet (two "locked" things in one tab,
     the list KC didn't want, D163); dropping it with no `Next:` line (loses the goal rails 1B gave the tray).
  - **Who and when:** Manny's first pass is running on the current build, so items 4–9 start after it (the developer
    doesn't change the working tree under the pass). Arthur can spec 4, 6, 7 and 9 now. Items 5 and 8 go to
    `bugs.md` with Manny's list (the PM doesn't edit it while Manny writes it).
- **D171: the Bees knob and 📦 Boxes gates: Desmond's option A with Simon's refinement (A′) (PM call, KC can override,
  2026-12-10; B item 5, D169 item 1).** Busy wings is the first knob (with the Hive and Almanac, as built). 📦 Boxes
  opens when both 🫐 Soil 3 and 💧 Water 2 are learned; Rich comb opens with 🍇 Soil 4:
  `BEES_OPENS_AFTER = { busyWings: [], boxes: ['soil3', 'water2'], richComb: ['soil4'] }`. Why: Simon's rerun found
  Soil 3 alone lands on day 1 for 3 of 10 active seeds (kinds first); A′ gives 0 of 10 in both orders, at ~1 day's
  cost for away players. Day 1 drops from 4 new things to 2 on a regular player's second visit. Holds under #88 (the
  gates name Soil and Water levels, which every story option keeps). Builds with the next play build (D169 item 1).
  **Known cost, accepted for now:** a casual player in the cheapest research order sees a full hive from day 2 and
  gets Boxes around day 12. Watch it in play; Simon's option 3 says the real cause is the research order. **Recheck:**
  if #89's fix changes Water 1 / Water 2's price or order, Simon reruns check 1 (Boxes off day 1) before the build.
  Also: Herbs 1 / 2 come off D138's calendar rows while herbs are flagged off. Rejected: A (Boxes on day 1 for some
  actives); B (both at Soil 3: three new things on one visit, and Simon found it slows Soil 4 for everyone in the
  cheapest order); C (Rich comb waits for a story: the biggest honey cut, on a Soil 5 day that's a guess); Simon's
  📖 cost lever for Soil 4 / Water 4 (punted: story B makes notes come only from gifts, which reshapes the 📖 pile it
  fixes; comes back if KC passes on story B). [Proposal](proposals/2026-12-10-bees-boxes-timing.md) ·
  [sim](sim/2026-12-10-calendar-after-b.md)
- **D172: Manny's first pass triaged, and what happens to the unverified fixes (PM call, KC can override, 2026-12-10).**
  First pass at ddd3700 (`npm run e2e`, 19 flows plus axe). **Next play build batch (D170 item 2a), developer:** #193
  focus back to the plot, #195 focus rings, #197 the guarded Clear plot button shows the blocked look, #194 no lift on a
  locked book's glow: real bugs or cheap fixes in areas #88 doesn't reshape. **Punted:** #196 (labels sweep) to Next
  session, before alpha wave 1: no screen-reader players yet, and D170 item 6 and #88 move those labels. D170's two
  phase-4 bugs logged as #198 (one selected highlight; built with item 9's sign) and #199 (Seeds emoji cut off).
  #62 and #191 verified, Fixed. **The unverified "Built, waiting" list gets a targeted second pass** after the batch and
  Arthur's spot-check, with the changed flows plus rooting and the Meadow; #61 is checked through D170 item 9; #76 with
  a non-herb case. Herb-only #190 and #92 are parked until herbs return; pairing and the Well upgrades wait on #88 / #89.
  Rejected: closing the list unverified (none is fully moot: only #190 and #92 sit behind the herbs flag, and #88
  reshapes none of them outright); a second pass before the batch (it would run twice on the same screens).
  [Bugs](bugs.md)
- **D173: Arthur's phase-4 visual spec approved, with three PM calls (PM call, KC can override, 2026-12-10; D170
  items 4–9, #198, #199).** §1 (researcher badge class), §3 (water line glint) and §4 (#199: the desktop rail's Seeds
  status line height, not a phone issue) as written.
  1. **The Fruits sign takes over the next coin seed too**, when `nextSeed` is a fruit (🍓 Strawberry). One next seed,
     always on its kind's sign. Rejected: leaving the one dimmed 🍓 packet in Fruits (breaks the rule KC asked for in
     D170 item 9).
  2. **One green (#198): the sign on drops the packet's highlight; the pick is remembered, but an empty-plot tap while
     the sign is on doesn't plant.** It turns the sign off and brings the pick's green and card back; the next tap
     plants. Same on desktop. Rejected: planting the remembered, unseen pick (Arthur's default: saves a tap, but on a
     phone it spends water and coins on a seed nothing shows, against D23's state shown); a true unpick (needs a "no
     seed picked" tray state that doesn't exist today, for the same one-tap cost).
  3. **The chapter mark is split.** Next play build: the 9 screen places (spec table 1–8 and 16, the last with D171's
     Boxes lock line). Next session: places 9–15, error toasts whose words are baked into game-rule strings in six
     files; brief, mostly hard to reach, and #88 / #89 may reword them. Rejected: all 16 now (grows a visual fix into
     a rules refactor ahead of a playtest); dropping the toasts from the rule for good (a bare 💧 Water 2 would stay
     where KC's confusion started). Comes back sooner if KC hits one in play.
  [Spec](ui/2026-12-10-phase4-visual.md)
- **D174: the dry well is option E, the gardener's gift waters something slow, plus the sunflower goes to the Hive
  once it's started (team pick under KC's delegation; KC reviews at the next playtest; 2026-12-10; #89, D170
  items 1–2).** KC, handing it over: "do whatever the group thinks best. so much iteration ill just review at the end or
  when its ready to test". Desmond, Simon and Paige agree on:
  1. **The gardener's tutorial gift water 1 → 16 💧.** It lands after the tutorial, so the first free choice has an
     onion's worth (14 💧) of water: 120/120 runs, whatever the player planted first.
  2. **Start water 24 → 30 💧. This changes KC's D18 (24); flagged for KC's review.** D18's shape stays (one big first
     tank, slow refill). Why 30: at 24 the tutorial ends with 134 🪙, so the onion and the new plot leave 67, short of
     the 90 🪙 Hive; the Hive slips from 8:10 to 17:02 and a third of Hive-first players don't start it in session 1.
     At 30 the tutorial buys one more pumpkin, and the onion and the Hive both go in by ~8:10 (Water 1 stays on the
     same visit).
  3. **The sunflower bloom can go to the Hive once its build has started** (D170 item 2, Desmond's pick). The bee
     carries it home: it leaves the plot, waits in the Hive's first slot shown on the build, and its honey starts when
     the Hive is done. Before the build starts, nothing changes (D65). Passes T8 (the bloom waits 0:04). The 10-minute
     Hive build stays: it's the builder's promise over minutes 8–18.
  **Result (Simon, E 16 / start 30):** T1 0 / 0 dry-and-idle minutes at 30 / 60 min, T4 59 min of promise at the
  natural end (18/18), T5 and T7 pass, D171 check 1 stays 0/10. **Not fixed (open follow-up, Next session):** later
  day-1 visits fit a long crop only ~70% of the time (T9; about half water-short, half coin-short), and T2 fails in
  every option, today included. The cause is the 5 💧 batch against the onion's 14 (the same cause as KC's peas); its
  home is the Well's ladder, #82, reopened below. **Unexplained:** the pick (item 3) dropped the stay-and-tap player's
  dry-and-idle visits from 8–9 of 16 to 0/16, and Simon couldn't say why. Nobody relies on that until it's checked; it
  was also run at start 24, not 30. **Confirm run (Simon, in parallel with the build, not blocking):** E 16 / start 30
  with the pick, D171 check 1 and the tapper result explained. Rejected: A-48 (start 48: works only if the tutorial
  leaves ≥ 14 💧, a cliff the tutorial drinks into, and +24 💧 against E's +21); E 16 at start 24 (keeps D18 but
  starts the Hive ~9 min late, behind the onion); E 20 (adds nothing, Water 1 later for some); a Hive ≤ 65 🪙 to keep
  start 24 (not run, and it moves a price D54 set); a 2-minute Hive (the wall comes 8 min sooner); B, digging the well
  (fails D171 check 1 and has a possible solved pick; back to #82 for the mid game); C, smaller batches (fails the
  targets, trickle play); D, the well waters planted crops (treats the "no" tap, not the missing fit). The tapper
  stays a watch item: D19 says a player who only plants quick crops runs dry, as long as a long crop truly fit.
  [Proposal](proposals/2026-12-10-dry-well.md) · [sim](sim/2026-12-10-dry-well.md) · [brief](briefs/2026-12-10-dry-well.md)
- **D175: playtest phase 4, second batch (and the Meadow note), triaged (PM call, KC can override, 2026-12-10).**
  [Playtest](playtest-2026-12-10.md) phase 4. KC's play build stays frozen; "Now" items join the D174 rebuild as
  batch j, after h / i and Arthur's spot-check fixes, before Manny's second pass (so he checks them).
  1. **No new goals, the flat ramp, the objective list, gardener vs discovery: goals first, then #88 goes to KC as
     one decision.** The biggest note, and core direction: it is the problem story B (#88) claims to solve. Desmond
     writes the targets first (KC's #89 rule): the wait ladder per player type, how often a new goal appears, which
     goals the gardener states and which are discovered. Simon measures today's ladder and E's (gaps between
     meaningful actions over two hours). Then #88 goes to KC with the rebuild, framed by this evidence, with the
     objective list as one option inside it, not a separate build. [Brief](briefs/2026-12-10-goals-and-ramp.md),
     question #90. Rejected: an objective list built now (a new system the gardener (D5, D12) and story B would
     reshape); putting #88 to KC today (no targets to judge it by, and KC hasn't felt E).
  2. **The Meadow route is invisible: Now (j1), cheap.** A real "I'm lost": Let it stay opens with Soil 1 or Water 1
     (`notesOpen`) and nothing says so. One line where KC looked: the ready popover shows a muted lock line for Let it
     stay until it opens, and the Soil 1 / Water 1 rows name it as what they open. Arthur words it (D140's lock
     pattern), Devin builds. If story B changes the condition, only the line's words change.
  3. **Batches as a Well upgrade, Bees knobs as a Hive upgrade, an early faster Well: punt into #82 and #88.** Fits
     D21 (buildings make numbers go up), but it moves Almanac chapters and the Well's ladder, both open. Desmond takes
     "the batch size lives on the Well" as an option in #82's pass, and "the Bees knobs live on the Hive" into #88's
     pass. Comes back with #82 (after KC plays E).
  4. **Unclear unlock and effect words: Now (j2).** Corn's unlock shows what corn is (time, water, coins, as its seed
     card does), and the knob's `🌻 Sunflower in the Hive: 1m → 48s` says what it means in words (Arthur's rule #54;
     Desmond confirms the meaning). Stable under #88: rows keep their format.
  5. **The 🍯 icon on the flower's harvest button: Now, folded into h** (Devin is changing that button for D174 item
     3). The button says where the flower goes (the Hive), not a payout; Arthur picks the label.
  6. **Bee boxes pointless early: no change.** D171's gate (Boxes after Soil 3 and Water 2, 743cd89) is built after
     KC's play build, so KC sees it on the rebuild. Simon's casual full-hive item stays in Next session.
  7. **Plot location has no meaning: no change, punt.** Nothing depends on adjacency while herbs are hidden (D167).
     Comes back with herbs or any neighbour effect (D29 slice 2): then the plot picker must nudge.
  8. **No water refund for a misplaced seed: Now (j3), small. Planting gets Undo**, like harvest and dig up (D31):
     the toast's Undo gives back seed, coins and water, only until anything else changes. Amends D16 for that window
     only; D16's reason against a full refund (free plot-holding, water undo) doesn't apply to a seconds-long Undo.
     Arthur says whether the toast shows on every plant. Rejected: refunding water on any dig-up (D16, KC's).
  9. **A browser tab title for the play build:** the main session is doing it now. D142's full `Place · Garden name`
     stays Next session.
- **D176: story progression is option B, "a garden that grows from friends" (KC decision, 2026-12-10; resolves #88).**
  KC: "okay finished. i dont love option a. c seems too much. lets go with b." 📖 notes come only from friends' gifts, a
  friend's first gift is a related seed in place of going to seed, Grown gives a trick; shipped in halves, act 1 (B-1)
  first. This reopens D26, D32, D76, D160, D29's seeding and slice 1's built seeding code, and Grown's job (B's trick
  vs the Grown stage proposal's G2); each is settled in B's design pass, not here. Rejected: story A (KC: "i dont love
  option a"); story C (KC: "c seems too much"). **B's build waits on #91 (the core loop and its expansion)**, KC's
  concern with B: "im concerned by moving things over to this that you dont get a fast loop that progressively gets
  slower". [Proposal](proposals/2026-12-10-story-progression.md)
- **D177: what waits on #91, and this session's order (PM call, KC can override, 2026-12-10, at 5e42de7).**
  Checked against git: D174's h and i (edf37f2) and D175's j1–j3 with the spot-check fixes (276d6b3, 5e42de7) are built.
  1. **Simon's water-rhythm run finishes, as an input to #91 only.** It measures one candidate for the core loop's water
     pace; it isn't built or tuned on its own. Its report goes to Desmond's core-loop proposal and gets scored against
     #91's goals once they're written. D174's confirm run (the tapper's 0/16) folds into it: E itself may change.
     Rejected: building the rhythm now (it sets the loop's pace before the loop is defined); stopping the run (it is
     the evidence the proposal needs).
  2. **#82 (the Well's ladder and the batch size) folds into #91.** The Well's flow and batch size are the depth axis of
     the water loop, so they're answered inside the core-loop proposal, not in a separate pass. KC's "batches on the
     Well, an early faster Well" (D175 item 3) go with it. Rejected: a separate #82 pass (would tune a ladder #91 may
     replace).
  3. **The rest of D175 and D174:** j is built. Item 3 (upgrade homes) goes to #91 (the Well) and B's pass (the Bees
     knobs on the Hive). Items 6, 7 and 9's Next-session part unchanged. **Manny's second pass waits** until #91 and
     B-1 settle (a big rework; he's on call, D172's waiting bugs stay listed); Devin keeps `npm run e2e` green. **The
     play build rebuild waits** too: the next build KC plays is the core-loop slice, since E and the tutorial pace are
     what #91 reshapes. KC can ask for the current build any time (cheap). Rejected: rebuilding now (KC would judge a
     pace that's about to change).
  4. **B item 6 (the repeated harvest choice) is dropped:** D169 paused it for #88, and B removes the notes route it
     fixed. Comes back if B's design leaves a repeated harvest choice. Rejected list in the backlog.
- **D178: what #92 (the plant-friend vision) pauses, what carries over, and this session's order (PM call, KC can
  override, 2026-12-10, at a4b61fa).** Checked against git: the Meadow start POC (70f3293) and the cute-first
  proposal (fa55c3c) are in. #92 itself (the direction) is KC's to decide; this only sets the backlog around it.
  1. **Paused, not deleted:** #91's build and pass, Simon's water-rhythm run, story B's build (D176, B-1), the Hive and
     honey economy, the Almanac / book and D29 slice 2, herbs, #82, Manny's second pass and the play build rebuild.
     Each comes back only if #92's design reuses it. D176 stays KC's decision on record; "friends are the source"
     carries into #92, the acts wait.
  2. **Carries over:** the Meadow, pairing, personalities and sayings, colour and "takes after", the bee, #91's
     fast-then-slower ladder and offset tracks, the water rule (water may set the pace, never stops the garden).
  3. **Order:** KC plays the Meadow start POC at real pace (2–3 days); Desmond writes #92's goals and activities
     ([brief](briefs/2026-12-10-plant-friends.md)) in parallel; KC decides #92; the PM cuts a thin slice on the POC.
     Nothing else is queued for Devin.
  4. **Risks the brief carries:** (a) not Pokémon or Tamagotchi: the starter pick and breeding are genre conventions,
     but no borrowed names, creatures, looks or catchphrases, and **no neglect** (a friend never gets sad, sick or dies
     when ignored; that would break the no-punishment promise); (b) scope creep: terrain, weather, neighbours and
     colour-breeding depth are later layers, named only; (c) too many friends: a big collection makes each one cheap
     and the endgame a list ("lost after you get 2-3 graduated", KC). Desmond answers how many friends a player should
     have, and what friend #20 is for, as part of #92.
  Rejected: building #91 or B-1 now (both rebuild the crop-to-coin path #92 may replace: "speeding up
  disappointment"); designing #92's activities after the POC test only (the two answer different questions and can
  run side by side); pulling terrain or weather into #92's first pass (scope).
- **D179: the first week is shape A, one friend at a time (KC decision, 2026-12-10; part of #92).** KC: "first week
  you have one, maybe two friends. agree with A". You raise one friend from the master gardener's seed, then the
  second (one of the two starters you didn't pick); each joins the Meadow in turn. "Maybe two" leaves room for the
  second friend arriving while the first is still growing; Desmond sets the exact timing. Not picked: shape B (the
  gardener's Meadow from minute 1) and shape C (bold: the plant leads). Neither was rejected outright; KC named only
  A. [Proposal](proposals/2026-12-10-plant-friends.md) §2.3
- **D180: the endgame is E1, family and mentoring, with a visible lineage (KC decision, 2026-12-10; part of #92).**
  KC: "end game: e1 is fun. i also like the thought of being able to see the lineage \"Pip's g-g-grandchild\"".
  Graduates raise the next generation (pairing, mentoring, wishes, the family book), and KC adds that a friend's
  ancestry shows by name, e.g. "Pip's g-g-grandchild". How it shows (a line on the friend, the family book, both) is
  Desmond's and Arthur's to propose. Not picked: E2 (the Meadow as a living place) and E3 (bold: pass it on). Neither
  was rejected; E2's group verbs and E3 (needs neighbours, Stretch) stay available as later layers.
  [Proposal](proposals/2026-12-10-plant-friends.md) §2.4
- **D181: triage of KC's Meadow start POC notes and the rest of the #92 response (PM call, KC can override,
  2026-12-10, at 7675616).** KC's words: [playtest](playtest-2026-12-10.md), "Meadow start POC + #92 response".
  1. **Now, in progress (Devin): shorter POC waits.** KC: "waiting a whole hour for this thing im interest in makes it
     unfun from the start", and "Planting a hybrid feels too long ... I'm eager to see what I got". The pairing ladder
     becomes 10 s, 30 s, 1 m, 2 m, 5 m, 10 m, then 15 m repeating, and the child's look shows quickly. These are
     playtest numbers, not the game's: the real ladder is set in #92's slice. Rejected: waiting for round 2 (KC can't
     test the hook at the current pace, and it's a cheap number change).
  2. **In design, round 2 (Desmond): breeding depth.** Colour, texture ("a blue pumpkin with spots") and dials, mostly
     generative with some named, prescriptive hybrids ("you got a dog-pumpkin"), how deep lines go (KC: "5,6,7 levels
     deep"). **Candidate core hook:** KC was "already thinking 'oo I want to make a blue pumpkin!'" three minutes in.
     This changes the brief's scope: colour-breeding depth was out of scope as a later layer; it's now in round 2's
     design. Whether it becomes the core hook (beside or ahead of the activities) is core direction, so KC decides
     after round 2. Build punted until then. Size warning: 5 dials × 20 options that all show visually is a big art
     and rendering job; the first slice should prove the reveal with two or three dials. Our own creatures only: the
     named hybrids can't borrow Steven Universe's watermelon creatures (brief, "our own, not borrowed").
  3. **In design, round 2 (Desmond): the reveal pacing.** How fast "see what you got" lands, as the main loop if
     breeding is the hook. Item 1 is the stopgap for the POC.
  4. **In design, round 2 (Desmond): a spend currency** ("some currency like water to spend on them"). Was out of
     scope in the brief; now in round 2 at KC's request. Build punted. Guard: spending is a gift, never upkeep, and
     never a meter that drains while away.
  5. **In design, round 2 (Desmond), then KC: the "how rude, you left us!" greeting.** Checked against the no-neglect
     non-goal (D178 item 4a). PM lean: fine as playful words that warm up within the visit, with no effect on what the
     friend does, gives or grows; not fine if being away changes anything mechanical or the sulk lasts. Since it
     touches the no-punishment promise, KC confirms the final form in round 2.
  6. **Stretch: showing off to neighbours** ("Could give a reason to visit/show off to neighbors"). Neighbours stay
     Stretch until KC says otherwise; textures are a good reason when they come.
  7. **Next (the #92 slice): the lineage line** (D180). Punted from the POC: the POC is a test bed, and the family book
     and wording are Desmond's and Arthur's. Comes back in the first #92 slice the PM cuts.
  Rejected: building any breeding depth in the POC now (round 2 is still choosing the dials, and it may change; "speeding
  up disappointment"). *(Correction, PM 2026-12-10 at 7ee5ae2: round 2 is in (c2f752d, 1179c51) and KC's direction is
  D182; the Looks slice now builds a first part of breeding depth on the POC.)*
- **D182: the Looks slice goes ahead, generative first (KC decision, 2026-12-10, at 7ee5ae2; part of #92; item 4 is
  a PM call, KC can override).** KC, after the red/yellow/blue start: "i think theres something here ... if there were
  also textures that can be influence that would be super fun. i really want to lean towards generative configurations
  like the color is right now, not unique sprits". [Proposal](proposals/2026-12-10-plant-friends.md) R2.1–R2.6 ·
  [art read](ui/2026-12-10-looks-dials.md) · [brief](briefs/2026-12-10-looks-slice.md)
  1. **KC decision: build the Looks slice on the Meadow POC** (Desmond's R2.6 slice 1), cut to one build by the PM.
     Whether breeding looks is *the* core hook stays open in #92 until KC has played it.
  2. **KC decision: patterns (KC's "textures") are a dial the player can influence**, generated from rules and masks,
     not hand-made per friend.
  3. **KC decision: unique-sprite folk forms move to later (not rejected).** This overrides Desmond's "two folk forms"
     in the slice (R2.6 item 5) and Arthur's "affordable for the POC". The generative space is the main joy (Desmond's
     own pushback 2); folk forms may come back as a rare layer once the generative dials are felt.
  4. **PM call, KC can override: colour keeps today's paint-mix blend, not L1's "take after one parent, matching
     parents step one neighbour".** Why: KC likes colour "like the color is right now", and the red/yellow/blue start
     was built for exactly this (KC planned a blue pumpkin by mixing). Mixing paint is a rule every player already
     knows (red and blue make purple), so it passes L2 (plan without maths) with no new rule to learn, and it's the
     most generative of the options. Desmond's drift worry (L5, families converging) is real but mild here: hues average
     round the wheel, not to grey, and the starters stay in the Meadow forever, so any line can be pulled back toward a
     pure colour. We watch it in play; Simon checks only if families start to look samey. Desmond's step rule moves to
     **patterns**, where values are separate and can't be mixed. Arthur's accessibility point is kept differently:
     every colour shows the **name** of the nearest of 16 named hues in words; the colour itself isn't snapped.
     Rejected: L1 for colour (KC likes the blend, and "take one parent's colour" loses the paint-mixing KC is chasing);
     snapping colours to 16 tokens (less generative; names give the readability without it).
  5. **PM call, KC can override: how patterns pass on.** A child takes one parent's pattern together with that
     pattern's colour (50/50); if both parents share a pattern, the child gets the next one along a fixed ring (plain →
     spots → stripes → rings → patches → dipped → plain). A new pattern's colour mixes the parents' pattern colours (a
     plain parent counts its body colour). Pattern and its colour travel together, so nothing is hidden: everything a
     child can get is on a parent. Arthur's three tweaks are in: named hues, pattern colour set to at least 3:1
     lightness against the body by the art, dipped instead of speckles. `[PLACEHOLDER: the ring's order and the
     starters' patterns, Desmond]` Rejected: pattern colour as its own dial (a plain friend would carry an invisible
     one, a hidden gene); a random next pattern for matching parents (luck where a plan is possible).
  6. **Out of this slice:** the huff (H1), a spend currency (C2), folk forms, leaves and shape. Desmond's R2.7 picks for
     those stay open in #92 for KC.
- **D183: nursery spots and pace for the Looks slice, from KC's "more slots" and "faster upgrades" (PM call, KC can
  override, 2026-12-10, at 7ee5ae2).** KC: "the timelines rn are too long to make it interesting but maybe thats
  intentional as its a play and leave game. but i keep wanting more slots for the nursery so i can do more than one, i
  want faster upgrades so i can get more colors". **What the PM found walking the POC:** a kept child shows "Full-grown
  in 167h 59m" and can move to the Meadow only after 21 days (pumpkin; 7 for radish), since friend stages run at real
  pace. So only the four starters can ever pair (orange, green, purple, the hybrid), and new colours stop after the
  first few pairings. That's the "faster upgrades" KC wants. [Brief](briefs/2026-12-10-looks-slice.md)
  1. **Now: a kept child is ready to move to the Meadow at once in the POC** `[PLACEHOLDER: 0; the first-friend slice
     sets real raising time]`. "Upgrades for more colours" in the POC means this: generation 2, 3 and 4 within a
     session, plus patterns to find and nursery spots that open. No building, no currency.
  2. **Now: everyone in the Meadow stays awake in the POC** (no water seats; today the 6th friend naps and can't
     pair). The water seat rule is paused with the water economy (D178). Resting by choice stays.
  3. **Now: nursery spots start at 2, a 3rd opens after the 3rd pairing, a 4th after the 10th** `[PLACEHOLDER]`.
     Free and automatic, shown ahead ("Opens after N more pairings"): a fast first unlock, then a longer one, the
     each-track-starts-fast rule. Two from the start because the four starters make exactly two pairs. Rejected: 3–4
     from the start (the starters can't fill them, and an opening spot is the "upgrade" KC asked for); spots bought
     with coins (reopens the currency question C2 that's still KC's in #92).
  4. **Per spot, not shared: each nursery spot climbs its own ladder** (10 s, 30 s, 1 m, 2 m, 5 m, 10 m, then 15 m), so
     a new spot starts at 10 s. Rejected: one shared ladder (more spots would push everyone to 15 m faster, and a new
     spot would open slow).
  5. **The ladder's numbers don't change in this slice.** Items 1, 3 and 4 already multiply the rate of new looks many
     times over; changing the ladder too would hide which change fixed "too long". It's a play-and-leave game, so the
     15 m hold stays as the leave point; with 2–4 spots a player is never waiting on just one. Comes back if KC still
     calls it too long on the new build.
  Rejected: building more beds, a bigger tray or a coin cost for spots now (beds clear for 25 🪙 already; the tray of 3
  isn't the limit).
- **D184: art for colours and patterns is parked until sprites (KC decision, 2026-12-11, at 30f59b5).** KC: "I don't
  think we need to spend too much time on art right now for the color schemes. These are all placeholder veggies. Once
  we get into sprites we'll do a full pass. If things don't pass a11y right now that's fine and if it looks bad on the
  bf right now that's fine." ([playtest](playtest-2026-12-10.md), "Meadow + Looks slice play")
  1. **Parked:** Arthur's pale-pattern options A–C ([options](ui/2026-12-11-pale-pattern-options.md)). None picked,
     none rejected; they come back with the sprite pass.
  2. **Colours and patterns are placeholders.** Accessibility misses (the 3:1 pattern rule) and patterns that look
     bad on light bodies ("bf", read as body fill) are accepted for now. A full art pass comes with sprites.
  3. **Noted for that pass:** Arthur's direction bug (the 3:1 rule picks lighter or darker by the body, not by the
     shorter way; options §Recommendation). Not fixed now.
  4. **Direction note, nothing to do yet:** "Eventually I'm thinking plants v zombies art sequence with our own take.
     Mostly just how they have faces and animations." Plants get expressive faces and idle animations, in the spirit
     of Plants vs. Zombies but our own take. PvZ is someone else's property: borrow the idea (faces, life in idle
     motion), not its characters or look. Fits D182's generative-first rule as long as faces and motion are shared
     layers, not per-friend sprites (Arthur's to propose when the sprite pass starts).
- **D185: hide what the Meadow builds don't use (KC decision, 2026-12-11).** KC: "Hide the awake switch for now. I
  think we can hide the gifts, honey, research for now too."
  1. **Hide the Awake / Resting switch** in the Meadow builds: Desmond's option A
     ([proposal](proposals/2026-12-11-awake-resting-meadow.md)). Options B–D not picked; C and D stay as later
     fallbacks per Desmond (D, mentoring, inside the first-friend slice or E1 if rest comes back).
  2. **Hide gifts, honey and research** in the Meadow builds. Devin is building it now. Hidden, not deleted: they're
     paused with the economy (D178), not rejected.
  3. With those gone, **pairing is the whole loop** of the Meadow builds, which fits D186 item 2 (no currency in the
     test build).
- **D186: #92 round 2's picks, the PM's recommendations adopted (KC decision, 2026-12-11).** KC: "Do recomendations on
  the blossoms and such." Recommendations: [feel-test sheet](briefs/2026-12-11-feel-test-and-waiting-picks.md);
  options: [proposal](proposals/2026-12-10-plant-friends.md) R2.3, R2.5.
  1. **The huff: H1**, a one-line tease that ends warm in the same breath, spicy/bossy friends only, no state. Not
     picked: H2 (KC's "mad then warm" sulk you tap through: leaving would cost something, against the no-neglect
     promise), H3 (no huff). Lands with the first-friend slice.
  2. **The currency: C2 (blossoms) is the direction, but the test build uses C3** (the pairing timer alone, no
     currency). Blossoms are added only if a trigger fires: a flood of seedlings in active play, or a return after a
     day that feels flat. Rejected: C1 (water spent on care rations affection).
  3. **The first pollination: R2.5, yes.** The gardener's bee brings pollen from an elder in session 1, so the first
     "what will this be?" seed comes inside ~15 min. In the first-friend slice (Next session). Not picked: the first
     pairing at day 3–5.
  4. **The 15 m hold stays** (D183 item 5); see D187 item 3.
- **D187: what KC felt playing the Meadow + Looks slice (KC's notes, 2026-12-11; triage is a PM call, KC can
  override).** KC: "I played the demo. It's solid framework. Much more fun and interesting going straight into meadow."
  1. **The Meadow start is more fun.** Confirms the cute-first / Meadow-start direction
     ([cute-first](proposals/2026-12-10-cute-first.md); #92). Whether breeding looks is *the* core hook stays open in
     #92: KC played a demo, not real days.
  2. **"overwhelmed with too many choices at the start. Fine for demo, note for final tutorial."** Punted (PM call):
     the first-friend slice reshapes the start (shape A, D179: one friend, then a second). Logged for the final
     tutorial's design (backlog, Next session). Nothing changes in the demo.
  3. **"times feel decent starting point."** D183 item 5 is answered for now: the ladder (10 s → 15 m hold) and 2–4
     nursery spots stay. KC filled the waits by looking: walking the Meadow, the "Child of" line, the dialogue,
     planning combos, opening plots. **Visual engagement counts** as something to do while waiting; keep that in mind
     when sizing waits (more to look at can carry a longer wait). Simon isn't needed unless a later build feels long.
- **D188: delete the three merged remote branches (KC decision, 2026-12-11).** KC: "Delete old branches if
  they've been merged". focused-wright-wx1os2, gracious-cray-iiglbz and inspiring-keller-obf90v are fully on main
  (triage in the [feel-test sheet](briefs/2026-12-11-feel-test-and-waiting-picks.md)). The cloud session can't delete
  them (its GitHub access covers only its own branch), so KC deletes them on GitHub.
- **D189: the first-friend slice's opening leans O3, O1 acceptable; it must feel special (KC decision, 2026-12-11, a
  leaning; final shape waits on Desmond's round 2).** KC: "O3. O1 feels too much like Pokémon. Is that a bad thing?
  Problem with o3 is you're starting with a hybrid so that might not work. Honestly o1 or 3 can work I just want it to
  feel special." ([proposal](proposals/2026-12-11-first-friend-slice.md) fork 1;
  [his words](playtest-2026-12-10.md), "first-friend slice's forks")
  1. **Leaning O3** ("make your first friend"); **O1 is an acceptable fallback.** The bar for either: the opening
     must **feel special**.
  2. **O3's hybrid problem:** the main session told KC it has a cheap fix (only radish × pumpkin makes a hybrid, so
     the first pairing offers only the three pumpkin pairs). Desmond's round 2 leads with O3 plus that fix and a
     "feel special" moment, with O1 as fallback. **Waits on Desmond's round 2, then KC confirms.**
  3. **Rejected: O2** (literal shape A, no Meadow until the first friend graduates): "too slow".
  4. **The Meadow opens in session 1, session 2 at the latest**: "right away or after 5-10 of active play but
     negotiable" (read as 5–10 minutes).
  5. **The Meadow is the core loop for the initial playtest**: KC's leaning, "not a hard requirement". Feeds #92's
     open question (is breeding the core hook) and #95.
- **D190: a new friend's raise time is R2, a placeholder to feel (KC decision, 2026-12-11, a leaning).** KC: "Might
  need to experiment and feel it out. But leaning r2. R3 too long." R2 (a short visible raise; the friend pairs once
  they flower) goes in the slice with its numbers `[PLACEHOLDER: raise time, to feel in play]` (Desmond's ~10 m
  flower for the second friend is a starting point). **Rejected: R3** (days, literal D179): too long. R1 (pairs at once,
  as the POC) not picked; stays the comparison if R2 drags. Numbers wait on Desmond's round 2.
- **D191: the first pollination's partner is P2, the player picks an elder (KC decision, 2026-12-11).** KC: "Probably
  not p1. Need choice here to jump start the emotional investment." **Rejected: P1** (the gardener picks): the choice
  is what starts the emotional investment. Settles D186 item 3's who-picks.
- **D192: D179 is read as "one at a time" (KC decision, 2026-12-11, going with Desmond's recommendation).** KC: "Unsure
  right now. Go with desire recommendation. We'll pull Simon in soon but not yet." Desmond's pushback 1 adopted: each
  new friend gets your attention while they grow up; D179's "one, maybe two friends the first week" is **not** a cap
  on the week. KC is unsure, so this is a working reading, open to change after play. **Simon: soon, not yet**
  (backlog, Next session; likely the pacing of one-at-a-time raising against the pairing ladder).
- **D193: the first-friend slice shrinks, but no door closes (KC decision, 2026-12-11).** KC: "I'd like to keep some
  of it but can delay full design work somewhat. Ideally there are actions to do with your friends in some way outside
  of breeding. Undecided if the breeding is the game or just a piece of a larger game and it just starts with
  breeding. We can shrink the slice but not close the door on anything yet"
  1. **Desmond's pushback 2 adopted for this slice:** round 1's slice 2 (per-kind verbs, treats, errands, chat memory,
     four personalities × 25 lines) is out of the first-friend slice; the slice adds only the raising.
  2. **Delayed, not rejected:** KC wants **actions with your friends outside breeding**. Full design work on them waits;
     how much of slice 2 to keep in the slice ("keep some of it") is for Desmond's round 2 to propose.
  3. **New open question #95:** is breeding the game, or the first piece of a larger game that starts with breeding?
     Nothing in the slice should close either door.

  **Waits on Desmond's round 2 (then KC confirms):** D189 items 1–2 (O3 with the hybrid fix and its special moment, or
  O1), D190's numbers, D193 item 2 (what of slice 2 stays). Settled now: O2 and R3 rejected, P2, the "one at a time"
  reading, Meadow in session 1–2.
- **D194: the first friend's "special" moment is S2 plus S3's parents' greeting lines (KC decision, 2026-12-11).**
  KC: "1. Recommendation". Desmond's round 2 recommendation adopted
  ([proposal](proposals/2026-12-11-first-friend-slice.md) §2; [his words](playtest-2026-12-10.md), "round 2"): the
  seed shows the look you planned, the seed card holds back the personality, the friend's first line at sprout reveals
  their voice, *then* the name prompt; after naming, both parents greet their child (two lines, by voice, writing
  only). **Not now:** S1's long handover and S3's root mark; they come back only if play shows the moment needs more
  weight. Settles D189 item 1's "feel special" bar, pending how the start itself changes (D198).
- **D195: N1 Chat goes in the first-friend slice, optional and cut first (KC decision, 2026-12-11).** KC: "2. Sure.
  Is this just theme or mechanics too?" Pick two friends and Chat: each says one line to the other by voice; the pair
  is remembered ("Fern and Biscuit have talked"); no reward, no timer. **Mostly flavour now;** the stored pairs are a
  hook for later (friendships between friends, mentoring, errands), so they're kept in the save. Last item in the
  build; Devin cuts it first if the slice grows. The first concrete "action with your friends outside breeding"
  (D193 item 2). KC's needs/happiness bars idea is a tabled brainstorm, not part of Chat (backlog, Stretch).
- **D196: a friend may pair with their own parent (KC decision, 2026-12-11).** KC: "3. Yesallow pair with parent. That
  happens in real life right?" Desmond's ★ adopted; the code already allows it. It's a real **backcross** in plants
  (and self-pollination is common), so it's not weird the way it is for animals. Pairing back with a parent deepens a
  look. **Inbreeding vigour** (long inbreeding weakens outcrossers like squash and corn) is a possible later mechanic,
  noted in the backlog's Stretch as a brainstorm, not decided; the no-punishment promise would shape any version of it.
- **D197: breeding is the first piece of a larger game (KC, 2026-12-11; partial answer to #95).** KC: "I think
  breeding is the first piece to a larger one but unsure what that larger one is." A leaning, not final: build
  breeding as the opening and keep the door open to what comes after (D193 still holds: no slice closes a door). What
  the larger game is stays open in #95.
- **D198: the start leans primaries without patterns; patterns are a later unlock; a three-kinds start is under
  consideration (KC, 2026-12-11; a leaning, waits on Desmond's round 3).** KC: "the initial choice with all pumpkins
  are just three colors and no patterns yet. Can be a fun unlock moment to learn about patterns later. Seems like we
  need to give the player primary colors somewhat early so they can then iterate as they choose and aren't locked. I
  want to find a fun way to do that. Also, I'm thinking the initial choice is a red beet, yellow squash, blue...
  something? I'd still like o3 but I want to consider all that too."
  1. **Leaning:** the first choice is **three primary colours with no patterns**; **patterns arrive later as an
     unlock moment** ("learn about patterns later"). This changes the Looks slice's starters (Biscuit's plum spots,
     Moss's stripes; #93 placeholders) for this start.
  2. **Primaries early, never locked:** the player gets red, yellow and blue early enough to iterate freely. KC
     wants "a fun way to do that"; Desmond proposes how.
  3. **Under consideration: three kinds** (a red beet, a yellow squash, a blue "something"). **Conflict:** today two
     different kinds always make a hybrid, and hybrids can't pollinate yet (#94), so a three-kinds O3 start would
     make every first friend a hybrid. Desmond's round 3 works this out (and whether Pip's late bloom and the spicy
     elder, round 2's other ★ calls, still apply).
  4. **O3 still preferred.** O1 stays the fallback.

  **Waits on Desmond's round 3, then KC picks:** D198 items 1–3 (the start's kinds, colours and pattern unlock),
  round 2's open ★ calls (Pip as the late bloomer, one spicy elder). Then Paige writes the slice brief and Devin builds.
  - **2026-12-11, KC on round 3:** D199–D203. Item 1 leans K4 (one kind); item 3 leans PU2/PU3; item 2 (primaries
    early) still open. Waits on Desmond's round 4.
  - **2026-12-11, KC on round 4:** D204–D209. Nothing waits now: the start is F2 with corn in three primaries (K4),
    patterns arrive at the 4th pairing. Next: the [slice brief](briefs/2026-12-11-first-friend-slice.md).
- **D199: the start leans K4, one kind in three primaries; K1 only if Desmond judges the confusion acceptable (KC
  decision, 2026-12-11, a leaning; waits on round 4).** KC: "I think we just go for k4. I'm concerned that if we
  cross the elders initially but not a hybrid and then later when the player does it it'll be a disconnect. If desire
  thinks that's acceptable confusion then k1. ... If we go k4, I think we save pumpkins for later exciting unlock.
  Fine for placeholder." ([round 3](proposals/2026-12-11-first-friend-slice.md))
  1. **Leaning K4:** the three elders are one kind, red, yellow and blue, no patterns (D198 item 1). Kinds and the
     cross-kind rule are decided later, when a second kind arrives.
  2. **K1 only if Desmond judges the disconnect acceptable:** KC's worry is that crossing two kinds at the start makes a
     normal friend, while a later cross of two kinds makes a hybrid, and that inconsistency would confuse. Desmond
     answers in round 4.
  3. **Pumpkins saved for a later, exciting unlock:** under K4 the starting kind needn't be pumpkins; pumpkins stay
     as the build's kind for now. `[PLACEHOLDER: the starting kind under K4; pumpkins until KC or Desmond names
     another]` (listed in #93).
  - Rejected for now: **K2** (a 50/50 kind roll: chance where KC wants choice); **K3** (hybrids as full friends: big,
    and needs a kinds chart; #94 stays open separately).
  - **2026-12-11, round 4: settled → K4, see D208.** Desmond judged K1's disconnect not acceptable; the kind is corn.
- **D200: the first friend should be a primary, not a blend (KC decision, 2026-12-11; how waits on round 4).** KC:
  "But I don't think we should blend the colors here. The point is to give a primary color initially. Is my concern
  about primary colors not shared?" The main session shares it: under O3 the first pairing blends two elders, so the
  first friend is orange, green or purple and the player never owns a primary; the same tension makes PC2 undercut the
  first choice (D203). **Open for round 4:** how O3's first pairing gives a primary (or how O3 changes) while keeping
  the choice that "sparks the emotional investment" (D191). This reopens part of D189/D198 item 4 (O3 as a cross).
  - **2026-12-11, KC on round 4: settled → F2, see D204** (pick one elder; their own seed is your first friend).
- **D201: the blue kind would be corn, likely moot (KC decision, 2026-12-11).** KC: "2. Corn but may be irrelevant as
  above details." Applies only if a three-kinds start returns (K1); under K4 (D199) it waits for when kinds arrive.
  - **2026-12-11: no longer moot.** Corn is the slice's one placeholder kind under K4 (D208).
- **D202: patterns lean PU2 or PU3, at a set time, with a foreshadowing line (KC decision, 2026-12-11, a leaning;
  waits on round 4).** KC: "3. Leaning pu2 or 3. Could be a set time and something like \"there's a mutation you got
  spots!\" Or \"you got spots! There must be something else pollinating nearby...\" as a foreshadowing to neighbors
  and/or next cropnunlocks or something."
  1. Patterns arrive at a **set time** (PU1's timing) as a spots moment that reads as PU3's sport or PU2's outside
     origin, with a line that **foreshadows neighbours and/or the next crop unlocks** (e.g. "something else
     pollinating nearby"). Desmond blends these in round 4; KC's lines are examples, wording last.
  2. Still holds from round 3: plain × plain stays plain until patterns unlock (one small rule change to
     `inheritPattern`, whichever option).
  - Not picked: **PU1** alone (passive, nothing you did; KC keeps its set timing only).
  - **2026-12-11, KC on round 4: settled → T2, the 4th pairing, see D207;** item 2 becomes "always" (D209).
- **D203: primaries early stays open; PC2 worries KC, PC4 is a maybe (KC, 2026-12-11; no decision; waits on round
  4).** KC: "4. Pc2 removes the choice from your first one. If you get all 3 quickly, then why give a choice at all?
  Maybe that's okay. Tutorial is more linear. But I liked the choice as it sparks the emotional investment. Maybe pc4.
  Unsure on this one tbh." Open for round 4: get all three primaries early without killing the first choice. PC1
  (backcrossing, no build) stays true regardless; PC3 not raised.
  - **2026-12-11, KC on round 4: settled → G1 on PC1, see D205** (a tutorial-sake cost KC accepts); PC4 is G3, tabled
    (D206).
- **D204: the first act is F2, pick one elder; their own seed is your first friend (KC decision, 2026-12-11).** KC:
  "1. F2". ([round 4](proposals/2026-12-11-first-friend-slice.md) §2; [his words](playtest-2026-12-10.md), "round 4")
  1. **Your first act is picking one elder.** The gardener offers each elder's own seed; you tap an elder, hear their
     voice, and pick one. The bee visits that one flower (selfing, built rules: the blend of a colour with itself), so
     your first friend is **a true primary** (red, yellow or blue, a few degrees off the elder's) and visibly theirs.
  2. **The first cross comes when your friend flowers** (~3 min, R2): you pick which elder the bee brings to *your*
     friend (P2, D191). That's where the planning hook lands, and your first blend starts from your friend's colour.
  3. Settles D200 (the first friend is a primary) and replaces O3's "pick two parents" at second 1 (D189 item 1, D198
     item 4): O3 bends to "pick one parent, cross at minute 3". Desmond's honest con stands: it's closer to O1; what
     keeps it ours is picking a *parent*, not a creature, and the elders stay.
  - Rejected: **F1** ("takes after": the first pairing would teach a rule that minute 3 contradicts, the same
    disconnect KC rejected K1 for); **F3** (a blended first friend: KC's primary concern stands).
- **D205: the other two primaries arrive by G1, one per return; accepted as a tutorial-sake cost (KC decision,
  2026-12-11).** KC: "2. G1 makes sense mechanically for progression, but would cheapen the choice of the initial one.
  Maybe we just need to accept that for tutorial sake."
  1. **G1, on PC1:** each elder you didn't pick offers their own seed later, **one per return** (the first open after
     ≥ 4 h away `[PLACEHOLDER: 4 h]`), with a gardener line. An offer waits forever; nothing is lost by not coming back.
     PC1 stays true (the elders never leave, keep their colours and are always partners).
  2. **KC's cost, on record:** G1 cheapens the first pick a little. Accepted for the tutorial's sake; the first pick
     still leads (it's the only primary you own in session 1, and your first cross starts from it). Revisit if play
     shows the first pick stops mattering.
  - Rejected: **G2** (one primary only: a friend × friend line could never reach the other two). G3 tabled (D206).
- **D206: G3, "a colour that remembers", is tabled for later, with KC's nudge idea (KC, 2026-12-11; not now).** KC:
  "I like G3 as later. Players can nudge the percents through various items or actions. Table it for now." A friend
  carries a visible keepsake of a grandparent's colour, and two friends keeping the same one can throw back to it,
  pure (round 3's PC4). **KC's addition:** items or actions could nudge those chances. Stretch, brainstorm (backlog).
  Raise when it returns: the chance must stay visible and earned through play, never bought (the no-paying-for-random-
  rolls line), and "nudging percents" must not become player maths.
- **D207: the spots moment is T2, a set pairing, the 4th (KC decision, 2026-12-11).** KC: "3. T2. Unsure in the timing
  being 20 mins (fine placeholder) but I think a set pairing is right"
  1. **A set pairing, not a clock:** the seed from the player's 4th pairing `[PLACEHOLDER: 4th]` opens with spots,
     whoever its parents are, in a spot colour none of the family or the elders has `[PLACEHOLDER: colour]`, with
     KC's line: "You got spots! There must be something else pollinating nearby…" (wording last).
  2. **The timing is a placeholder:** Desmond's ~15–20 min at R2's numbers `[PLACEHOLDER: ~15–20 min]`; KC is unsure
     about 20 minutes. The count is one number to tune after play.
  3. Settles D202: PU2's outside origin (the line points past the garden, toward neighbours or the next crop unlock)
     at PU1's set beat. The pay-off is later and open.
  - Rejected: **T1** (a set time: play time must be counted, and an idle player hits it with nothing to see); **T3**
    (the first own pair: a player who only pairs with elders never sees it, and "something nearby" says outside).
- **D208: K4 is confirmed, one kind in three primaries; corn is the placeholder kind (KC decision, 2026-12-11,
  settled by Desmond's round-4 answer).** D199 asked Desmond whether K1's disconnect was acceptable; Desmond: no ("the
  first rule a player learns should never be the one you later take back"), so K4 stands. The three elders are
  **corn** `[PLACEHOLDER: kind; names last]` in red, yellow and blue, all plain, voices spicy (red), eager (yellow) and
  generous (blue) `[PLACEHOLDER: voices]`. Corn was KC's pick for blue (D201) and Desmond's suggestion for all three,
  overridable without a decision. **Pumpkins are saved for a later, exciting unlock** (D199 item 3); kinds and the
  cross-kind rule are decided when a second kind arrives (#94). Pip (the radish) and the hybrid leave the slice's
  start. K1, K2 and K3 not picked (D199).
- **D209: plain × plain stays plain, always (rule fix, 2026-12-11; follows from KC's T2 pick, D207).** Desmond's round
  4 §4: today `inheritPattern` steps two same-pattern parents along the ring and counts plain, so plain × plain makes
  spots, and F2's selfed elder would come out spotted. Change: plain × plain never steps; the same non-plain pattern
  still steps (spots × spots → stripes); mixed pairs still take one parent's, 50/50. Patterns enter the world only at
  D207's moment and spread by inheritance. Replaces D202 item 2's "until unlocked" and the Looks slice's
  "plain × plain → spots" check (#93).
- **D210: T2's count goes from the 4th pairing to the 5th (PM decision, KC can override, 2026-12-11; the brief's PM
  call 1).** On the built slice (5bbfac8) spots landed at 6:32 in Paige's phone walk; Simon's sim: ~7 min (eager),
  ~8 (typical, busy), 27–38 min one at a time. That's well under the 10-minute line, and the spots arrive mid-flurry,
  before the first cross is raised. Count 5: busy players ~8–12 min, one at a time ~16 play-min (~67 min by the
  clock). Still a set pairing (D207), one constant (`FIRST_FRIEND.spotsAtPairing`). **KC's play wins:** if his spots
  at 4 felt right today, it stays 4. Rejected: keep 4 (under the line for busy players); 6 (lands on a 10-minute rung,
  slower than 7 for fast players); 7–8 (hours for one-at-a-time players and a water squeeze); a slower first-friend
  raise (doesn't reach 10 alone and delays the ~3:00 pride beat). [Quick check](playtests/2026-12-11-first-friend-quick-check.md) ·
  [Simon](sim/2026-12-11-spots-minute.md).
  - **2026-12-11, held (PM, after KC's play):** not built; the count stays 4. KC's notes raised inheritance ("can't
    get more spots", "hybrids lose spots"), not the minute, and Desmond's patterns batch may change how spots enter
    (#98). The count is set with that batch.
- **D211: the Meadow builds hide the seed shop, coins and water; paused, not removed (PM decision, KC can override,
  2026-12-11, from KC's play notes).** KC: "Probably should remove the whole planting system. Not the garden but the
  seeds… Maybe this is fine for placeholder and testing" and "Coins and water feel needless… water just stops me from
  planting my hybrid I just made which feels bad". In `meadow` / `meadow-dev` only, as D178 and D185 did for honey and
  research: no seed tray, no Coins or Water in the header, no Well tab; the bed stays for raising friends, and
  planting a friend's seedling costs nothing. `dev` and `play` unchanged. Whether coins and water come back at all is
  part of the direction question (#97). This drops the first-friend brief's item 8 (the staged opening: nothing left
  to stage) and makes bug #200 moot. Rejected: removing them from the code (the direction is undecided; hiding is
  reversible); keeping them until the direction pass (KC felt the water block, a real "feels bad" today); free water
  only for friends (keeps a shop KC doesn't want and still crowds the start). Open for Devin: how many bed plots open,
  and the rocks, builder and fenced land (`[PLACEHOLDER: the open plots as today; rocks, builder and land hidden]`).
  [Quick check, KC's notes merged](playtests/2026-12-11-first-friend-quick-check.md).
- **D212: a plant is in one pollination at a time (PM decision, KC can override, 2026-12-11; Desmond's batch A, A1-1).**
  KC (#203): "can a plant pollinate with more than one at the same time? Answer will define bug fix." No. While a bee is
  with a plant, nobody can pick them, as starter or partner, from any sheet, list or later pollinate mode; an elder
  with a bee can't give a G1 seed until it leaves. An elder's own seed (first choice, G1) counts as their one
  pollination. Busy plants **show as busy with the time left, not hidden** (the look is Arthur's call; a plain "with a
  bee, 0:40" until then). The #203 fix is one partner check. Rejected: A1-2 any number at once (pairing your favourite
  with everyone becomes the solved play; spots land even sooner); A1-3 pollen giver vs seed bearer (a new mechanic for
  a bug fix; Desmond weighs it in batch B for K17). [proposal](proposals/2026-12-11-pollination-batch-a.md)
- **D213: a cancelled pollination never happened (PM decision, KC can override, 2026-12-11; batch A, A2-1).** KC (K7):
  "Can't cancel a pollination once started. Intentional or oversight?" An oversight. Any time before the seed is ready,
  from the seed's spot or either parent's sheet, one tap calls the bee back `[PLACEHOLDER: words]`, with Undo and no
  confirm (D31/D74). The seed is gone unseen; both partners are free at once (gift clocks resume); the spot's ladder
  rung and the total pairings count go back one; a spot already open stays open; a cancelled G1 seed goes back to
  waiting as the offer, and a cancelled first-choice seed goes back to the choice. A cancelled spotted seed: the next
  one carries the spots (brief, PM call 2). Rejected: A2-2 keep the rung and count (a hidden cost for changing your
  mind, and start/cancel climbs to new spots); A2-3 redirect the bee instead (doesn't give your friend back; a ladder
  trick). [proposal](proposals/2026-12-11-pollination-batch-a.md)
- **D214: a ready seed waits wrapped until you tap it open (PM decision, KC can override, 2026-12-11; batch A, A3-2;
  KC's own idea, K14).** At time-up the bee leaves and the parents are free; the seed stays closed in its spot, marked
  ready `[PLACEHOLDER: a wiggle and the parents' two colours; Arthur's look later, art is temporary]`. One tap opens it
  in place (look, "Takes after…", the parents' greetings for a cross, then Take), **replacing today's first tap, so no
  extra tap**. T2's spots line plays on the open. Seeds never spoil and never nag (no growing badge, no push). **PM
  call on Desmond's open point:** no hatch reveal toast; a short "🌱 A seed is ready to open" note instead, so a player
  on another tab knows, without spoiling the look. Return order: the huff, then the gardener's G1 offer, then the
  seeds wait in their spots. This also fixes the quick check's friction 3 (the spots line no longer holds the
  gardener's bubble while a seed waits). Guard rail (the "no gambling" line): keep the open soft and short; no rarity
  flash, no suspense spin, nothing paid near it. If "ready" proves too quiet in KC's play, a gentle toast comes back.
  Rejected: A3-1 keep auto-open (the reveal often happens offscreen); A3-3 a basket of saved presents (a new container
  for a problem we don't have; leans toward hoarding unopened rolls). [proposal](proposals/2026-12-11-pollination-batch-a.md)
- **D215: UI and layout polish waits for a full UI/UX pass, on phone and desktop, unless an action is blocked (KC
  decision, 2026-12-11).** KC: "can deprioritize phone layout changes right now. unless theres an issue that an action
  is blocked, awkward ui is acceptable. will do a full ui ux pass when mechanics feel solid and stable. applies to
  desktop too tbh". Extends KC's same-day "art is temporary" note. In practice (PM): layout, truncation, spacing and
  visual polish go to the UI/UX pass; only a blocked or unreachable action is fixed now. UX thinking (e.g. Arthur's
  pollinate-mode note) can still happen; its UI waits. [Playtest log](playtest-2026-12-10.md).
- **D216: T2-a, the stowaway (KC decision, 2026-12-11).** KC: "t2-a. this opens the door of a pairing can make two
  seeds. is that a rule we're applying across the game? i think im okay with that. can have a lot of design space
  longevity". The T2 pairing's present opens with the planned child exactly as the picker showed, plus a second
  seedling beside it: the same parents' colour, wearing spots in the outside colour, with KC's spots line. Nothing a
  player planned is overridden. "Can't be missed" stays: an untaken stowaway means the next present carries one.
  Whether a pairing can make more than one seed elsewhere goes to Desmond (#105). Rejected: T2-b (a found seed: the
  spots belong to a stranger, not your family); T2-c (a "might" on every pair: a chance shown as a warning). [proposal](proposals/2026-12-11-patterns-and-bees-batch-b.md) ·
  [KC's words](playtest-2026-12-10.md), "Answers to batch B (revised)".
- **D217: breeding is the game; the harvest loop is set aside as it was (KC decision, 2026-12-11; settles #95, answers
  #92's "core hook").** KC: "breeding is the game now. its emotional, cute, hits the plants are friends intention.
  harvesting was a means to an end, and a bland one. can bring those back as successors if applicable but for now toss
  them as they were." The Meadow game (friends you raise and pair) is the game. Crops, coins, water, the Well, the
  shop, honey and research, as built, are not coming back in their old form; anything that returns comes as a new
  design serving breeding (a successor), through the brief flow. **PM reading (KC can override):** the `dev` and
  `play` builds stay as they are (no deleting code until a successor needs the room); new work targets the Meadow
  builds only; the old systems' open items are parked, not deleted (backlog). #104 follows (D219).
  - **Amendment (KC decision, 2026-12-11):** "minor amendement or consideration, crops/seeds should be on the high list
    to come back as it pairs with hybrids, right? should unlock new crops through various ways that opens new paths of
    breeding." **New plant kinds return high on the list, as breeding stock, not as the old harvest loop:** each kind
    is unlocked through one of several routes and opens new breeding paths. Ties: #94 (hybrids pollinating, the
    second kind and the cross-kind rule), #93 and D199 item 3 (pumpkins saved for an exciting unlock), D201 (blue corn),
    D199 (K4: three kinds was set aside for one kind first), and B2-3 (dusted bees bringing what the family lacks) as a
    possible unlock route. **Next:** Desmond scopes the unlock routes and the second-kind rules (#94) after the timing
    pass; the routes and the cross-kind rule are KC's pick (they shape progression); the order on the list is a PM call. [KC's words](playtest-2026-12-10.md), "Answers to batch B (revised)".
- **D218: B1, pattern passing: go to a genetics-101 model, skip B1-2 as a stepping stone (PM decision on KC's
  direction, KC can override, 2026-12-11).** KC: "b1-2 is meh ... id like to explore pundent square b1-3 though. good
  for kids to learn about it, fun for adults who know genetics 101 ... i dont want to create throw away code ...
  paige should weigh the direction short and long term". Paige's weighing:
  1. **B1-2 first would be throwaway.** Its rule (the seed wears the bearer's pattern) is replaced, not extended, by
     any two-copy model; only its tie-break survives. So no B1-2 build.
  2. **The lasting part is the model:** every friend holds **two copies** of the pattern trait (shown or carried),
     as in genetics 101. Build that once; how it is shown can grow later.
  3. **KC's override, scoped:** this explicitly overrides the standing "no player math or lookup tables" **for this
     one system**, because learning Mendel is now a goal. The guard stays: nobody has to do arithmetic to play; the
     game shows outcomes before the bee flies.
  4. **The real fork inside B1-3 (for KC, after Desmond scopes it):** Desmond's B1-3 is deterministic (two carriers →
     spotted, always), which isn't true genetics 101; true Mendel has odds (carrier × carrier → 1 in 4), which brings
     back the dice KC disliked ("roll 10x and still never get what you intended"). One way to have both, for Desmond
     to weigh: **the pod is the Punnett square:** a pairing's present opens as a pod whose seeds are the square's
     outcomes, so you see the ratio *as seeds*, you always get the result you wanted, and nothing is a roll. It uses
     D216's "a pairing can make more than one seed" and needs an answer for crowding (#102).
  5. **Art and dev cost:** a drawn 2×2 grid explainer is the expensive part; it waits for the UI/UX pass (D215). Short
     term: the carrier state as a plain text mark and the picker's outcome line.
  **Next:** Desmond scopes B1-3 (two-copy model; deterministic carriers vs true odds vs the pod; size and art for each);
  one KC pick; then the build. Rejected: B1-2 as a start (throwaway, per KC); B1-1 (passive); B1-4 as written (odds
  you roll against). [proposal](proposals/2026-12-11-patterns-and-bees-batch-b.md).
- **D219: one place, the Meadow (PM decision, KC can override, 2026-12-11; settles #104's direction).** KC's own rule
  (#104): "Are harvests still planned to come back ...? If yes maybe still separate, if no maybe we just have one
  location." D217 says no, so: one place. Friends are planted, raised and paired in the Meadow; the Garden stops being
  a separate place in the Meadow builds. It also answers K10 (KC wants to stay and watch them grow). How (where a seed
  is planted, how the Meadow scrolls with more friends, #102) is a small Desmond + Arthur sketch before a brief; the
  look waits for the UI/UX pass (D215), but the flow change doesn't, since it changes what the player does. Not a KC
  fork: it follows his stated condition.
- **D220: batch B's PM calls (PM decision, KC can override, 2026-12-11).** **B2-1:** the ring stays, made honest: the
  picker labels a same-pattern pair "Something new, not spots" `[PLACEHOLDER: words]`; the gardener's one-time hint;
  a line on each new pattern's first seed. B2-3 (dusted bees) parked as the next layer. **B3: keep 4** (with D216
  nothing is overridden, so an early surprise costs nothing; D210's hold ends here). **B4-1: bees, mechanically the
  same** (#100): 2 bees, a 3rd after the 3rd pairing, a 4th after the 10th `[PLACEHOLDER]`; each bee its own ladder;
  a wrapped seed waits in the nursery and doesn't hold a bee. **Pollinate mode:** Arthur's option 2 (KC's mode with a
  partner tray) is the direction; built with the UI/UX pass (D215), with the carrier details from D218. **#204:** the
  "New" pill comes off empty spots; a newly opened spot (soon a new bee) keeps its arrival pop only. The pill sat over
  the neighbouring cell and misled about state; dropping it is the smallest fix and survives B4-1. [proposal](proposals/2026-12-11-patterns-and-bees-batch-b.md).
- **D221: the pod is the Punnett square (KC decision, 2026-12-11; settles D218's fork and #98's "how patterns pass
  on").** KC: "c pod / d1". Every friend holds two copies of the pattern trait (one from each parent); a pairing's
  square has four cells, and the present opens as **a pod of four seeds, one per cell**. The picker shows the pod's
  contents before the bee flies `[PLACEHOLDER: words]`; at the open you tap the seed you raise (that tap replaces
  Take); a pod whose four seeds match opens straight to it. Seeds all share the pair's blended colour, rolled once.
  The elders and G1's seeds carry two plain copies; the stowaway two spots copies; old saves convert (spotted → two
  spots, plain → two plain). Genetics 101 with no dice. Rejected: A deterministic carriers (the wrong ratio for
  genetics 101; Desmond drops it); B true odds (dice KC disliked). The drawn grid, carrier marks on bodies and the pod
  (or ear) art wait for the UI/UX pass (D215). [proposal](proposals/2026-12-11-two-copy-patterns.md).
- **D222: plain hides patterns; patterns are recessive (KC decision, 2026-12-11).** KC: "d1". Spotted × true plain →
  four carriers, all plain-looking; carrier × spotted → two spotted, two carriers; carrier × carrier → 1:2:1. A friend
  reads "shows X" and, if the copies differ, "carries Y". Cost: the next spotted friend of a new colour is two
  pairings away (Simon checks in the timing pass; the later flower time is the lever). Rejected: D2 patterns dominant
  (less puzzle). [proposal](proposals/2026-12-11-two-copy-patterns.md).
- **D223: the pod's PM calls (PM decision, KC can override, 2026-12-11; as Desmond recommended).**
  1. **"Something new":** a pod whose four seeds would all wear the same pattern (not plain) has one seed that's the
     next pattern on the ring instead, two copies, in the parents' pattern colours mixed. Spotted × spotted → three
     spotted, one new. Plain × plain never steps (D209). **The last pattern on the ring stops** (four of it), rather
     than wrapping to plain: "something new" must never be plain. (Desmond left it open.)
  2. **Between patterns, the newer on the ring shows** over the older `[PLACEHOLDER: order]`.
  3. **Seeds not raised drift off on the wind** `[PLACEHOLDER: line]`; they were never anyone (no voice, no name).
     The line stays light: never a loss.
  4. **#105, settled:** a pairing can make more than one seed, **only by a visible rule known before the bee flies**
     (the pod's square, the stowaway); never a chance of a bonus seed. By default a pairing gives one friend to raise;
     extra friends only from a named rule (D216 today), so crowding (#102) doesn't grow.
  5. **Words:** Desmond's drafts, placeholders (names last).
  Build split as Desmond's: part 1 the model (unit tests), part 2 the text the player sees, part 3 the art with the
  UI/UX pass. [proposal](proposals/2026-12-11-two-copy-patterns.md).
- **D224: two-copy model details for the build (PM decision, KC can override, 2026-12-11; Devin's part 1).**
  1. **A carrier counts as the family having that pattern.** Any non-plain copy, shown or hidden, means the family has
     it, so a carrier also stops further stowaways (D216's "can't be missed" rule). A carrier only exists because a
     spotted friend was kept, so the spots moment was not missed, and the carrier's "carries spots" line shows it.
  2. **Until the pod card exists (part 2), the stand-in pick is the seed wearing the newest pattern.** Temporary; the
     player's own pick (D221) replaces it in part 2.
- **D225: one place is A, the cradle row, with the leaves coming on their own, and no tab bar (PM decision, KC can
  override, 2026-12-11; settles D219's how).** Desmond's recommendation with Arthur's layout note:
  1. **The cradle row:** the nursery and the bed become one row at the top of the Meadow. A pod waits wrapped in it;
     the seed you pick is planted in that place in the row (the pick is the planting, no "plant it now?"); sprout,
     name, leaves, bloom tap, then they step into the Meadow. A stowaway takes the next place. No fixed size (bees are
     the limit). The Meadow shows bloomed friends only. Arrival order, never sorted; a summary line on top ("2 ready ·
     1 to name") answers the return glance. The Garden's plots are gone from the Meadow builds.
  2. **A bee in flight shows as a dashed ghost cell at the row's end** that becomes its pod when it lands (Arthur's
     ask; not a slot).
  3. **L1, the leaves come on their own** (same times; the stage stays to see, the tap goes). **This amends D190**
     (R2: each step waits for a tap) for the leaves only, on KC's own note (K5: "Leaves action feels pointless"). The
     bloom keeps its tap (a moment, and it ends the raise). L3 (a leaves choice) stays in batch C (#97).
  4. **No tab bar** in the Meadow builds until a second place earns one (#103, neighbours).
  5. **The look waits (D215):** a uniform row reads as a production queue (Arthur, Desmond); the UI/UX pass must make
     it cradles, not slots. **Simon's timing pass reports how long the row gets mid game** (past ~10 cells it stops
     working as a glance); if it's long, that comes back to Paige. If B (planted among the family) returns with a
     drawn Meadow in the UI pass, decide then whether the summary strip stays.
  Rejected: B, planted where they'll live (scatters "what's ready" across a scrolling Meadow; needs a drawn field,
  D215; kept alive for the UI pass); C, the bed comes along (a second fixed limit beside bees and an empty "plant it
  now?" tap). Old saves: friends on beds move into the row keeping their times; a due Leaves tap counts as done.
  [proposal](proposals/2026-12-11-one-place.md) · [brief](briefs/2026-12-11-one-place.md).
- **D226: the timing pass's run order (PM decision, KC can override, 2026-12-11).** **Run 0 first:** D225 as briefed
  (no beds, leaves on their own, today's timers, the pod + D222), with Desmond's **choosy** policy added to price D228.
  Report row median and peak (days 2–7), friends and near-twins (days 1, 3, 7), days to spotted and to stripes per
  profile, and the "something new" pacing effect (one striped × one spotted reaches rings). Simon models D225 in
  `tools/` now, in parallel with Devin's build, and rechecks against the build when it lands. **Run 1:** A-flat vs
  A-early only; A-rhythm waits on KC's batch C rhythm answer (Q1), as does the pairing ladder's top. **Run 2**
  (breadth: bees after [3, 10] vs [5, 15]) only if run 0's row or Meadow is too big; **run 3** (option C, the bee waits
  with their seed, a KC fork) only if runs 0–2 leave the row past ~10 cells. [proposal](proposals/2026-12-11-timing-flow.md) · [Simon](sim/2026-12-11-timing-flow.md).
- **D227: A-early, the raise ladder's low end (PM decision, KC can override, 2026-12-11).** The flower time (counted
  from planting) by friends raised so far: **3, 3, 3, 3, 5, 10 min**, the last repeating `[PLACEHOLDER: run 1 tunes
  it]`. It replaces the first/later split (D190's R2, PM call 7): the first friend's 3 min is the ladder's first step.
  Sprout stays 10 s. Built with D225 (the raise moves into the row anyway). Its top (A-rhythm: up to 60 min) is KC's
  rhythm call (batch C, Q1). [proposal](proposals/2026-12-11-timing-flow.md) · [Simon](sim/2026-12-11-timing-flow.md).
- **D228: a pod can raise none: "let them all drift" (PM decision, KC can override, 2026-12-11; extends D223 item 3).**
  The pod's card offers one more answer beside the seeds, `[PLACEHOLDER: "Let them all drift"]`, with D223's light
  drift line; an all-same pod opens to its sprout and offers the same. No extra tap for anyone who raises. Unraised
  seeds were never anyone (no name, no voice), so nothing is lost; the words stay light so it never reads as throwing
  a friend away. It is a choice-shaped brake on crowding and doesn't pre-decide #102 (no friend leaves). Built with
  D225. Also recorded: **the pod's "something new" fires on what all four seeds wear**, not their copies (as built in
  7867e07; Desmond confirms it's D223 item 1's intent: a visible-state rule). [proposal](proposals/2026-12-11-timing-flow.md) · [Simon](sim/2026-12-11-timing-flow.md).
- **D229: a bee comes only when you can use them (PM decision, KC can override, 2026-12-11; KC's pod-build note
  P1).** KC: "I have multiple slots in the nursery but early game only one plant can be pollinated. Feels weird. New
  nursery slots should only open when I can actually use a second one". Every pairing needs at least one friend of
  yours (never elder × elder) and a friend is in one pairing at a time (D212), so bees beyond your bloomed friends can
  never fly. **Bees = the fewer of B4-1's schedule (2, a 3rd after the 3rd pairing, a 4th after the 10th) and your
  bloomed friends.** You start with one; the second arrives when your second friend blooms (if the schedule allows),
  with the bee's arrival pop. Changes B4-1's start from 2 bees to 1 (#100: KC asked for it). Built in the D225 build;
  Simon's run 0 models it. Rejected: keep 2 at the start (the unusable slot KC felt); a fixed later schedule (still
  ignores whether you can use it).
- **D230: the elders' gift ripens where you can see it (PM decision, KC can override, 2026-12-11; P7 B; amends D205
  and the brief's PM call 5).** KC (P7): "The 4 hour get a new seed was underwhelming. I didn't know it was coming as a
  user and I just refreshed the page and the gardener told me." At your first pick, the next elder starts a wrapped
  cell in the row, "Linden's gift · ripe in 4 h" `[PLACEHOLDER: 4 h; words make it a promise, not a queue]`. It ripens
  whether you stay or leave (start + duration, computed on read); tap it open, the elder's line, and it opens straight
  to the sprout (a selfed plain pod, all four alike). When it's taken, the third elder starts theirs. G1's trigger
  changes from "a return after 4 h+" to a visible timer, so open-tab players get the other primaries too; the H1 huff
  keeps the last-seen time. Built in the next small build after D225. Rejected: A, a foreshadowed present on return
  (open-tab players never "return"); C, the gift earned when one of theirs blooms (a KC fork, offered to him). [proposal](proposals/2026-12-11-pod-build-notes.md).
- **D231: repeats are marked, never refused (PM decision, KC can override, 2026-12-11; P5 A).** A seed whose look
  matches a friend you have (same colour name and shown pattern) reads "looks like Thimble" `[PLACEHOLDER: words]` on
  the pod card, and in the picker before the bee flies when all four would match; a differing carrier still shows
  "carries spots". D228's "let them all drift" is the brake. No currency (D211, D217), no "you already have that".
  #102 and batch C Q3 stay open. Built with D230. Rejected: B, a wider colour wiggle (numbers hide the cause); C,
  giving unraised seeds away (needs neighbours; later, with Q3). [proposal](proposals/2026-12-11-pod-build-notes.md).
  - **Also (P8):** Simon's run 1 adds Desmond's three pairing-time variants (per bee, by generation, the longer of the
    two) beside D226's runs; KC picks after the run (rhythm, batch C Q1). D227 is unaffected.
- **D232: one place, Part 1 rulings (PM decision, KC can override, 2026-12-11; Devin's questions on 3ecebe8).**
  1. **Row order is when each bee left,** not when it landed: a slow bee's ghost cell can sit ahead of a seed that
     landed sooner, and no cell ever moves. OK (D225's "nothing moves under the thumb").
  2. **Drifting is offered on the pod card, before planting, even when all four seeds are alike;** once planted,
     a seed is raised. The ~10 s "drift until it sprouts" window is too short to be a real choice, and after the voice
     they are someone (D223 item 3). So an all-alike pod opens to its card (the one seed, raise it or let them all
     drift) instead of straight to the sprout: one tap, but now a real choice (amends D221's "opens straight" and
     D228's all-same line). **Except** the first friend and the elders' gifts (D230): they open straight, no drift.
  3. **"Friends raised so far" (D227) counts Meadow friends plus named friends still growing,** so two raised at once
     get different ladder steps. OK: the ladder is by friends, in the order they're raised.
  4. **#206: the stowaway takes the end of the row,** not the place beside its sibling, so no cell shifts. OK.
- **D233: the rhythm is plan, leave, look forward (KC decision, 2026-12-11; batch C Q1, #97).** KC: "a". After the first
  session the game is a few real decisions, then leave and look forward to coming back; the first hour stays dense
  (D227). This opens the raise ladder's top (A-rhythm) and the pairing ladder's top for Simon and Desmond to tune.
  Rejected: an active game of many short timers and 30-minute-plus sessions. [KC's words](playtest-2026-12-10.md), "Answers to KC's open questions".
  - **2026-12-11, reworded and provisional (D239):** under the bloom clock it reads "leave when you like; blooms are
    why you return"; it falls if no clock wins (D240).
- **D234: personality is a breedable trait with a visible effect (KC decision, 2026-12-11; batch C Q2, #97, K17,
  K21).** KC: "a". Who they are, plus a small visible, inherited effect that both carers and planners see. Desmond's
  batch C options design the effects. Rejected: a full bred trait to plan around; voice and story only. [KC's words](playtest-2026-12-10.md), "Answers to KC's open questions".
- **D235: a friend leaves only by the player's choice, as a happy send-off; elders never leave on their own (KC
  decision, 2026-12-11; batch C Q3, #101, #102).** KC: "a". Never taken from you, never sold. How a send-off works,
  and whether "let them all drift" (D228) and the "looks like" mark (D231) are enough for crowding, goes to Desmond's
  batch C options. Rejected: no one ever leaves. [KC's words](playtest-2026-12-10.md), "Answers to KC's open questions".
- **D236: KC confirms the one-place and pod-notes calls (KC decision, 2026-12-11).** Leaves on their own (D225 L1):
  "agreed, open to new mechanic in the future" (a leaves choice can come later, batch C). Bees only when usable (D229),
  the raise ladder (D227), raise none (D228) and the "looks like" mark (D231): "rest are good". [KC's words](playtest-2026-12-10.md), "Answers to KC's open questions".
- **D237: the elders are Old Rowan (red), Old Linden (yellow) and Old Yew (blue) (KC decision, 2026-12-11; P2).** KC:
  "a". The gardener may drop the title in casual lines. **Follow-on (PM):** no tree names or titles join the stock name
  list (`FRIENDS.names`), so the elders always stand out. Rejected: Marlowe / Ellery / Winslow, Rubra / Aurea /
  Caerulea, the long line. [Proposal](proposals/2026-12-11-pod-build-notes.md).
- **D238: the elders' gift is earned by what the player does, not waited for (KC decision, 2026-12-11, negotiable;
  overrides D230).** KC: "b. i dont like the waiting and its non obvious to players when or if they get it. so we
  either need to communicate that 'you'll get more later' or make it happen after player actions like b says.
  negotiable if we can solve my concerns". KC's concerns: the waiting, and that it's not obvious when or if the gift
  comes. Direction: Desmond's option C (an elder gives their seed when you raise one of theirs), with the gift's
  condition shown from the start (a bundle by each unpicked elder saying what earns it). **Open for Desmond (short
  revision):** C as written lands all three primaries in the first sitting (Desmond, Simon); a trigger one step further
  (e.g. a grandchild of that elder blooms) may keep a reason to come back. D230's timer is not built.
  [Proposal](proposals/2026-12-11-pod-build-notes.md) · [KC's words](playtest-2026-12-10.md), "Answers to KC's open questions".
- **D239: the core is the bloom clock, provisionally; no clock stays open (KC decision, 2026-12-11; rethink Q1).** KC:
  "b. lets keep b for now and once i play a real time game ill see how i feel so keep c open". **The bloom clock (core
  C in the proposal):** pairing, opening and raising happen inside the visit (seconds to a minute); the wait sits on
  the friend, who rests in real time after pairing ("blooming again tonight") before pairing again. You come back to
  see who's in bloom. **No clock** (core B: requests and discovery carry the weeks) stays open; **the slow clock**
  (core A, today's build) is the comparison. Provisional until D240's real-time days. **D233 is reworded under it:**
  "leave when you like; blooms are why you return" (it falls if no clock wins). Risk noted: a rest on each friend looks
  like an energy system; "buy a bloom" is never sold (paying to escape a wait we made). [proposal](proposals/2026-12-11-rethink-from-play.md) · [KC's words](playtest-2026-12-10.md), "Answers to the rethink".
- **D240: Q1 is decided after Simon models it and KC plays a real day on each (KC decision, 2026-12-11; rethink Q2).**
  KC: "a". Simon models the slow clock vs the bloom clock for all profiles; then KC plays one day at 1× on each. The
  pairing-time question (#107, by generation) folds into this comparison. [proposal](proposals/2026-12-11-rethink-from-play.md).
- **D241: the long game chases discovery and family first (KC decision, 2026-12-11; rethink Q3).** KC: "open to all,
  might be different stages. start with a as the primary and we'll see if b and c come naturally later". Lead: a deep
  generative look-space, lineage, a collection you can show. Requests (the gardener, then neighbours) and care (needs
  and moods) may come as later stages if they arise naturally. [proposal](proposals/2026-12-11-rethink-from-play.md).
- **D242: neighbours stay, as the late-game destination (KC decision, 2026-12-11; rethink Q4).** KC: "a, as described
  above". Showing off, rare stock, "something else pollinating nearby"; designed after the solo core is fun. [proposal](proposals/2026-12-11-rethink-from-play.md).
- **D243: an elder's gift is earned when a child of theirs blooms (KC decision, 2026-12-11; E1; settles D238).** KC:
  "1a". At your first pick, each unpicked elder speaks once and a bundle appears by them with its condition written on
  it, "Old Linden's seed · when a child of Linden blooms" `[PLACEHOLDER: words; Arthur owns the look, D215]`. The first
  time a friend with that elder as a parent blooms, the bundle becomes a wrapped cell at the end of the row and opens
  straight to the sprout (no drift, D232) with the elder's line. Each elder is independent; no push, no nag. It
  replaces G1's return trigger (D205); H1's last-seen time stays for the huff. Works under both cores (D239, D240):
  the trigger is a bloom, not a clock. Rejected: E2 a grandchild (Simon: it spreads the gifts only for slow players;
  E1 is simpler); E3 asking in the pod. [proposal](proposals/2026-12-11-pod-build-notes.md).
  **PM additions (KC can override):**
  1. **The picker says it:** a pairing with an elder whose gift isn't earned yet reads "Counts for Linden's gift"
     `[PLACEHOLDER]` before the bee flies, so "when or if" is answered where you choose.
  2. **A safety net for loyal players:** someone who only ever pairs with the elder they picked never earns the other
     gifts. After your **3rd pairing** `[PLACEHOLDER]` with a gift still unearned, the gardener says one line, once per
     waiting elder, pointing at them ("Old Linden's been hoping to meet one of yours") `[PLACEHOLDER: words]`. No
     forced gift and no timer: the bundle already shows what earns it, and the choice stays the player's. Simon's
     chase profile showed this player exists (a pattern-focused player stops pairing with the remaining elder).
- **D244: the rethink's goals N1–N6 replace batch C's G1, G2 and G8 (KC decision, 2026-12-11).** KC: "2 confirm". N1
  every friend feels like someone; N2 curiosity is the engine (the reveal within the same visit as its choice); N3
  control first, surprise on top; N4 a look-space deep enough for weeks (under 1 in 4 kept friends a near-twin on day 7
  `[PLACEHOLDER]`); N5 you decide when to stop, and stopping costs nothing; N6 each phase's feel is set by what you're
  breeding toward. Batch C's G3–G7 stand. [Proposal](proposals/2026-12-11-rethink-from-play.md).
- **D245: the opening never sits idle (PM decision, KC can override, 2026-12-11; KC at 1×).** KC: "the timers are way
  too long to start. 10s for first seed to be ready and 10s more for spout to come. too long. players lost interest
  immediately". New placeholders `[PLACEHOLDER: Simon rechecks]`, shared by both cores (D239, D240):
  - **each bee's ladder gains a 3 s first rung:** 3 s, 10 s, 30 s, 1, 2, 5, 10, 15 min (the first friend's seed opens
    in 3 s; the first cross on the same bee in 10 s);
  - **sprout 3 s** after planting (was 10 s): the voice and the name come almost at once;
  - **the flower ladder** (D227) starts lower: **30 s, 1 min**, then 3, 3, 5, 10 min (the first friend blooms 30 s
    after planting; naming fills about half of it).
  Target: no stretch over ~15 s in the first five minutes where the player has nothing to look at or choose.
  The comparison of cores (D240) starts after this opening, so it is the same under both. [KC's words](playtest-2026-12-10.md), "Real speed (1×)".
- **D246: the leaves stage is cut (PM decision on KC's note, KC can override, 2026-12-11; L2; amends D225's L1 and
  D236).** KC: "why is leaves even a thing? its just a 2:45 timer with a trenchcoat on." A stage with no choice and no
  reveal fails G6 ("every tap is a choice or a reveal") and N2 (the reveal soon after the choice). Raise is sprout →
  flower. KC's "open to new mechanic in the future" (D236) stands: leaves may return only as a choice (L3, a later
  stage), never as a timer. Rejected: keep L1 (a visible step with nothing in it, KC's "trenchcoat"). [KC's words](playtest-2026-12-10.md), "Real speed (1×)".
- **D247: the bloom clock for KC's real day is "Cbee": the wait sits on the hive, not on friends (PM decision for the
  test, KC can override, 2026-12-11; D239, D240).** Simon: the bloom clock as written (friends rest after pairing)
  grows without limit, since every new friend arrives rested. For the test:
  - **pairing (a bee's flight): 10 s; raise:** sprout 3 s, flower 30 s for the first friend, then **1 min** for everyone;
  - **each bee rests after a flight:** 0, 0, 0 (a free hive start), then 5 min, 30 min, 1 h, then 4 h for every later
    flight `[PLACEHOLDER: Simon's numbers]`; bees still come only when usable (D229);
  - **friends don't rest** (dropped for the test: it isn't the brake and would stack a second wait); a friend's rest may
    return later as personality flavour (D234);
  - everything else as built (pod, drift, gifts, stowaway).
  Simon: reveals land in the visit that caused them (95–100%), typical stripes ~3.3 h (21 min with the free start),
  the returner's stripes on day 1 (vs 54 h). **For KC:** this moves D239's wait from the friends to the bees; whether a
  resting bee reads as an energy system is his to feel on the day. A bee's rest is never sold (💰 risk: paying to escape
  a wait we made). [Simon](sim/2026-12-11-slow-vs-bloom-clock.md).
- **D248: the slow clock for KC's real day is Simon's A (PM decision for the test, KC can override, 2026-12-11).**
  Today's build with D245's fast opening and the raise ladder (30 s, 1 min, then 3, 3, 5, 10 min), and **each bee's
  ladder goes on past 15 min: 30 min, 1 h, 2 h, 4 h** (so it is a slow clock, not today's 15-min top). Known from
  Simon: for a returner it plays the same as the build; it only slows eager and typical players. [Simon](sim/2026-12-11-slow-vs-bloom-clock.md).
- **D249: both cores show when the next thing is ready (PM decision, KC can override, 2026-12-11).** The row's summary
  line names the next event and its time: a countdown under 10 min ("next bee home in 4:10"), a clock time beyond
  ("next bee home at 14:20") `[PLACEHOLDER: words]`. So a visit is never wasted guessing (Simon: 36–40% of visits had
  nothing to do). Not a push notification (later, with web push). [Simon](sim/2026-12-11-slow-vs-bloom-clock.md).
- **D250: an opening ladder: the first minutes are tiny timers, each opening the next thing (PM decision, KC can
  override, 2026-12-11; amends D245, D247, D248).** KC: "the first few minutes should be lots of active play, very
  little waiting ... a tutorial explanation can work for new players, but veteran players on a new save not so much.
  like ogames first several minutes". **Option a now** (short timers under both cores); **b later** (fill waits with
  real actions: that needs the actions with friends outside breeding, D193, batch C); tutorial text is no answer, since
  veterans skip it. Numbers `[PLACEHOLDER: Simon rechecks]`:
  - **flower (from planting), both cores:** 5 s, 5 s, 10 s, 15 s, 30 s, then the core's own (slow: 1, 3, 3, 5, 10 min;
    bloom: 1 min);
  - **sprout:** 3 s (unchanged; the voice and naming cover it);
  - **each bee's flights, slow core:** 3 s, 5 s, 10 s, 15 s, 30 s, then 1, 2, 5, 10, 15, 30 min, 1, 2, 4 h;
  - **bloom core:** flights 3 s, 5 s, then 10 s; each bee's rest after a flight 0, 0, 0, 0, 0, then 1 min, 5 min,
    30 min, 1 h, 4 h (five free flights instead of three).
  **What a veteran sees, minutes 1–5:** pick → seed 3 s → plant, sprout 3 s, name → flower 5 s → pair (5 s) → pick,
  sprout, flower 5 s → second friend blooms, a second bee arrives (D229) → pairings at 3–15 s, the first earned gift,
  spots around minute 2. The longest wait in minutes 1–5 is about 30 s; the first 1-minute wait comes after minute 5.
  Rejected for now: b alone (no real actions to fill waits yet); a tutorial (veterans skip it).
- **D251: an all-alike pod opens straight to its sprout again, with no drift card (PM decision, KC can override,
  2026-12-11; amends D232 item 2).** KC: "Once a seed is done, you need to click to start the seedling. A pointless
  click as there's no choice ... While drift off technically a choice, its not really for early game". Back to D221's
  rule: four alike → straight to the sprout. Drift stays on mixed pods (a real pick). Rejected for now: drift on every
  pod (D232; KC: not a real choice early). The open tap itself (D214) and the bloom tap (D225) go to Desmond with #108.
- **D252: the opening's goals and targets, provisionally (KC decision, 2026-12-11; #108 Q1).** KC: "1a. gotta play it
  to know if its good or not though. tbh i feel like less, like 2-3 at minute 5, but we need other things to do so go
  with a but draft ideas to expand mechanics. previously we had lots of crops early which was a good flow but crops
  disappeared so you dont get overwhelmed. need to find something here." Desmond's O1–O4 stand to play: 3–4 friends at
  5 min, ~6 at 10, ≤ 1 seed waiting, ≤ 3 taps per friend `[PLACEHOLDER]`. KC leans fewer (2–3 at 5 min) once there's
  something else to do. **KC's insight for Desmond:** early crops gave flow because they were transient: they came and
  went and never piled up. Desmond drafts early activities with that shape. [proposal](proposals/2026-12-11-opening-moments.md) · [KC's words](playtest-2026-12-10.md), "Answers to #108".
- **D253: the open tap stays only where it reveals; the bloom happens on its own (KC decision, 2026-12-11; #108 Q2).**
  KC: "a". A pod opens on a tap only when it holds a choice or something unseen; the bloom comes by itself and becomes
  the gardener's "Who should they visit?" (amends D214 and D225's bloom tap). Rejected: both automatic; both as they
  are. [proposal](proposals/2026-12-11-opening-moments.md).
- **D254: no cap on friends early; the pace comes from numbers (KC decision, 2026-12-11; #108 Q3, option A).** KC:
  "a". Rejected: room for a few that grows at milestones (B). [proposal](proposals/2026-12-11-opening-moments.md).
- **D255: Introduce comes after KC feels option A (KC decision, 2026-12-11; #108 Q4).** KC: "a, ties into answer on 1".
  Something to do with a friend while you wait waits until A is played; with it, Desmond drafts other early activities
  in the crops' transient shape (D252). [proposal](proposals/2026-12-11-opening-moments.md).
- **D256: triage of KC's opening-framework notes (PM decision, KC can override, 2026-12-11).**
  1. **Bug #209 (the bee sits in the top-left corner): Now**, Devin (fixed, 80de51d). **KC's steps 0–5 are not decided** (KC,
     2026-12-11: the numbers were rough; Desmond weighs them), so they aren't built.
  2. **The whole first session (step 0 to ~5 min) and "who are these plants and why do I care": Now, design only**,
     one brief for Desmond (#109, #110), with KC's steps 0–5 as a rough framework to weigh and adjust; the later steps
     are where growth stages and care land. Goals first, to KC with the options.
  3. **Care (pests or similar), a longer growth phase with a moment per stage: in that design**, not built yet.
  4. **Tools that upgrade to make things faster: one option inside the design, not built.** Reason: it adds a speed
     lever while the timeline is being set~~, and paying for speed is a monetization question (stays Stretch)~~.
     **Correction (PM, 2026-12-11, from KC):** KC meant tools paid with **game currency**, not real money ("i didnt mean
     paying money i meant paying game currency"). Not a monetization question; see D262.
  5. **Desmond's four early-activities picks are withdrawn, not asked**, and folded into the brief. Reason: KC's notes
     reorder them: shape the sprout is the closest to "each stage something special happens"; visitors are the base
     for care or pests; wildflowers as a bee's partner add pairings right where KC says "too many too fast".
     Rejected: asking the four as written (wildflowers would lead against KC's newest note).
  6. **The real-day core comparison (D240) waits** until #110's direction is picked. Reason: a longer growth phase
     moves where the wait sits, which is what the comparison tests. Rejected: playing it now (tests a pacing likely to
     change).
- **D257: the first session's direction is B, tend them while they grow; C, friends raise friends, is the next layer
  (KC decision, 2026-12-11; #109, #110, Q1).** KC: "1a". Desmond's option B: the stage ladder (sprout, leaves, bud,
  bloom) with a moment per stage (name, shape, "what they love") and care through visitors (a pest; the ladybug that
  stays as a keepsake). C (a grown friend watches each sprout) comes once a player has grown friends who aren't elders.
  Rejected: C now (the most to build before KC has felt care at all); A alone (no care, bare 25–35 s waits).
  [proposal](proposals/2026-12-11-first-session-and-care.md).
- **D258: "2–3 friends at minute 5" counts friends who have bloomed (KC decision, 2026-12-11; Q2).** KC: "2. a". A
  sprout you've just met is on the way, not counted. Rejected: every named friend (needs the second flight near 4 min).
  [proposal](proposals/2026-12-11-first-session-and-care.md).
- **D259: an untended pest slows growth, never pauses it; each more pest slows it a bit more (KC decision, 2026-12-11;
  Q3, a variant of b; settles #110's fork).** KC: "not pauses but slows down. for each pest itll slow down more and
  more (slightly more than linear?). weeds, grubs, aphids, anything else we can think of not bug related?"
  - Pests stay until tended and slow the friend's growth; each extra pest slows it more, slightly more than linear
    `[PLACEHOLDER: curve and numbers; Desmond proposes, Simon checks]`. Growth never stops.
  - Kinds: weeds, grubs, aphids, plus non-bug ones Desmond finds.
  - **This bends F4 ("care, never punishment") softly: KC's call.** Neglect now costs time, never what you had. Still
    out: death, wilting, harm, looking worse, lost progress, and paying (any currency) to clear a pest.
  - **PM guardrails for Desmond's revision (KC can override):** a floor on the slowdown so no stack of pests comes
    close to a pause; a cap on pests per raise, so a player who steps away for hours returns to a slower friend, not a
    stalled one (Simon's steps-away profile checks it); tending brings back the normal pace, never faster (care still
    never gives speed, D261); friend 1 stays pest-free.
  - **Future idea, not decided (KC):** cascading effects, e.g. "parent was infected with aphids. needs extra care at
    the start to get back to health" or "parent was infected at pollination by aphids. youre now slightly green than
    expected"; "each pest nudges it somewhere". **KC's own concern:** a colour nudge "becomes an intended min maxer to
    get the right color which is not desired". In the backlog's Stretch; comes back with the long game.
  - Rejected: (a) never slows, the pest wanders off (Desmond's lean; KC wants stakes); (b) as written, a pause (a wait
    the game made, a stalled friend). [proposal](proposals/2026-12-11-first-session-and-care.md).
- **D260: goals F1–F6 stand, with Desmond's sharpenings (KC decision, 2026-12-11; Q4).** KC: "4a". F1 lessons may be
  about friends, not only time; F2 the wait sits under a friend; F3 each stage gives a choice, a reveal or a line; F4
  care gives something that stays, is seen and is theirs (bent by D259: neglect may cost time); F5 counts bloomed
  friends (D258); F6 stages and care never make a resource or change odds. Rejected: changing some.
  [brief](briefs/2026-12-11-first-session-and-care.md) · [proposal](proposals/2026-12-11-first-session-and-care.md).
- **D261: Desmond's "decided for you" items stand (Desmond's calls; KC saw them and didn't override, 2026-12-11).** KC's
  steps 0, 1, 4, 5 kept; bloom 6 s counted from the name (was 4 s from the sprout); "join the Meadow" folded into the
  bloom; leaves return only as the shape choice; wildflowers wait past the first session; tools not in the first
  session; care never gives speed. [proposal](proposals/2026-12-11-first-session-and-care.md).
- **D262: tools are paid with game currency, not real money (KC decision, 2026-12-11; corrects D256 item 4).** KC:
  "note: i didnt mean paying money i meant paying game currency". Tools that upgrade to make things faster stay an
  option **after** the first session (D261), as a game-currency sink, not a monetization item. The row Desmond logged
  in [monetization-ideas.md](monetization-ideas.md) ("Tool upgrades that shorten a friend's growth stages") is removed:
  it came from the misreading, and paid speed-ups already have their own row. **Open tension:** no game currency
  exists in the Meadow builds (D211 hid coins; D217 set the harvest loop aside), so tools need one to come back as a
  successor serving breeding; see #111. Desmond's other concern stands: speed shortens the growing-up D257 adds.
- **D263: B's thin slice, in four Devin batches (PM decision, KC can override, 2026-12-11).** From Desmond's slice and
  her pests revision, with Simon's run (c52b851). Meadow builds only, the shared opening, so both cores get it.
  1. **Batch 1:** the stage ladder (sprout → leaves → bud → bloom; friends 2, 3, 4 at 15/20/30/40 s, 15/30/45/60 s,
     20/45/60/90 s; 5 on at friend 4's ×1.5), counted from the sprout, nothing before the name, friend 1 blooms 6 s after
     the name; the elder's pick opens at once; flights 10 s, 2:30, 3 min. **Batch 2:** sun or shade at leaves, "what
     they love" at the bud. **Batch 3:** the slowdown (10 / 22 / 36%, cap 3, lifted when tended, gone at the bloom) and
     aphids with the ladybug. **Batch 4:** thirst 20 s into the bud, a fact when tended. Then KC plays.
  2. **Simon's proposals taken:** bloom 6 s after the name; flight 2 at 2:30; a mid-bud moment (thirst at 20 s, not the
     wish); 10 / 22 / 36%. **Built as placeholders until KC answers:** pests only while open (#112), second sprout 15 s
     (#113); each is one flag or one number.
  3. **Stages count from the sprout, not the name** (as Simon modelled); a moment, pest or bloom due before the name
     waits for it. Rejected: counting from the name (adds a typical player's ~8 s naming to every friend, pushes the
     3rd bloom past 5:00).
  4. **Thirst in, the wish out:** Simon's run needs one mid-bud moment; thirst is in Desmond's pest list anyway, so it
     costs one pest kind on batch 3's engine, not a new mechanic. Rejected: both (more writing before KC has felt
     either); neither (Plum's bud is a 35 s gap).
  5. **Left out (Next session):** the wish, the butterfly, the ladybug's read, C, the other pests, stage art. Old Meadow
     saves may start fresh if migration is costly (KC plays fresh saves for this). One developer: all four batches touch
     the raise and the cradle card. [slice brief](briefs/2026-12-11-first-session-slice.md) ·
     [proposal](proposals/2026-12-11-first-session-and-care.md) · [sim](sim/2026-12-11-first-session.md).
- **D264: pests land by stage, the same away or here; Simon's tending numbers (PM decision on KC's lean, KC can
  override, 2026-12-11; closes #112).** KC on #112: "ideally b [pests can land while away] ... issue with a: why keep it
  open? incentivizes players to leave. built as is is fine for now" ([KC's words](playtest-2026-12-10.md), "Pests and
  tending"). Desmond withdrew "only while open" and found the way to b: pests come by stage, not by the clock
  ([proposal](proposals/2026-12-11-first-session-and-care.md), "Tending that isn't a chore", f2cd162). Simon's run
  ([pest tending](sim/2026-12-11-pest-tending.md), 885d85d) set the numbers. For batches 3–4, whichever way KC answers
  #114–#116:
  1. **By stage, away or here:** at most one pest per stage, early in it; cap 3 per friend; the `pestsWhileAway` flag
     goes. Replaces D263's "pests only while open".
  2. **One stage in two** gets a pest (~one every 70 s in the first session). Rejected: every stage (~35 s, close to
     the whack-a-mole KC named); one in three (little care in the first 5 min).
  3. **One helper; tending takes it 10–15 s early, then a tenth of the stage.** Rejected: 30 s (a queue on return);
     a second helper at the first spots (only helps the hourly player; held).
  4. **Slowdown stays 10 / 22 / 36%**; tending only restores the normal pace (D261). Rejected: 10 / 25 / 45 (changes
     only the let-everything-be player).
  5. **A pest leaves when its stage ends, not at the bloom** (Simon's rule a): a return only ever has the current
     stage's pest, so no backlog. Replaces D263's "gone at the bloom". KC asked "its not for good, you just remove it the
     same way as the others at bloom right?": yes, nothing lasts today; whether a mark does is #115.
  6. **Tools paid with game currency wait for the long game** (they bring a currency back, D217; #111).
  Simon's rule b (only a pest you saw and left leaves a mark) rides with #115's option a.
- **D265: tending, marks and the cascade (KC decision, 2026-12-11; closes #114, #115, #116).** KC took Desmond's
  recommended option on all three ([proposal](proposals/2026-12-11-first-session-and-care.md), "Tending that isn't a
  chore"). Items 4-8 of the "Decided for you" list (D264, #113 as 15 s) stand, not overridden.
  1. **#114 = a:** a pest can be let be or tended; tending sends the one helper, busy for a while (D264 item 3);
     an untended pest leaves a mark. Rejected: helper only (pests are just a problem); one walk-round per visit.
  2. **#115 = a:** a mark of what they lived through, only for a pest you saw and left; seen, never inherited, never
     colour or odds (D261). Rejected: nothing (pests just leave).
  3. **#116 = a:** the cascade comes later, as story, with no slowdown. **KC is interested in later iterations where
     the cascade means something mechanically** (a parent's untended pest changing the child's start): kept in the
     backlog Stretch as a future item, not built, not designed. Rejected for now: with the pest batches; no.
  4. Effect on the slice: batches 3-4 rewritten in the [slice brief](briefs/2026-12-11-first-session-slice.md); the
     marks push batch 3 to medium-large (a note there).
- **D266: stage timings and bee flight times stay as built, marked placeholder (KC decision, 2026-12-11).** All stage
  durations and bee flight times stay exactly as built `[PLACEHOLDER: KC decides after the mechanics]`. Reason: mechanics are
  missing or flat (nothing to do in the waits; the sun/shade lean does nothing; pests are flat), and changing them changes
  the numbers, so any timings KC wrote now would feel wrong again. KC tests new mechanics with the dev speed-up meanwhile.
  **Order: mechanics first** (Desmond: wait-filling things, a sun/shade consequence, pest interaction), **numbers after.**
  Replaces PM's earlier ask that KC write a timings table (dropped). Rejected: KC writing timings now (they'd churn).
- **D267: growth stages are a noun plus an action (KC decision, 2026-12-11; closes #117).** Pod → pollinating → Seed →
  cracking open → Sprout → stretching → Leafling → growing → Bud → opening → Bloom (Bloom has no action; Rooted stays, D127).
  Built in `src/ui/cradle/stageWords.ts`: the pill shows noun + time; the card shows `action → next noun · time`; popover
  headers on the pod and seed cards. Words are placeholders KC may swap `[PLACEHOLDER: KC may swap words]`. Rejected:
  unfurling and Germinating (gardener words), Leaf (reads as one leaf), Young plant (not cute), swelling, leafing out,
  repeating verbs like budding into a Bud. [proposal](proposals/2026-12-11-growth-stage-names.md)
- **D268: the mechanics round, KC's answers (KC decision, 2026-12-11; amends D261 and the proposal's G5).** KC answered
  [the mechanics brief](proposals/2026-12-11-mechanics-goals.md). (1) **Honest small speed, reopens D261: yes.** A fixed,
  visible bite of one stage's wait, once per stage per friend, never stacking, no touch on colour or odds; **Simon sizes it.**
  (2) **Currency: not coins; two jars, dew AND nectar** (option b: dew from shade friends, nectar from sun friends; sinks:
  the lens and the can, nectar's sink still to design). (3) **Wait-filler: 1A gather dew from friends, "maybe" 1C the foraging
  bee** (tied to the bee-friends idea, #118). (4) **Lean: 2A (the lean is their gift), 2C as flavour, 2B dappled patch a
  possible eventual**; two currencies are fine for now. (5) **Pests: 3A (both outcomes shown up front) plus 3C
  (first-time-safe guest note).** **G5 amended:** "KISS is not right when building a whole new mechanic"; a new currency, tool
  or micro-game is allowed, and players must have something to DO, not just a text story. Rejected: reviving coins (carry the old
  harvest loop), 1B and 3B for now (repeat gestures; revisit after feeling 1A). Sizes, PM call, KC can override: **big** =
  the two jars (currency engine, gather tap, jar UI), the lens and can tools, the speed bite (needs Simon first); **medium** =
  1A gather, 2A lean-as-gift; **small-medium** = 3A, 3C. Suggested batch order in [backlog.md](backlog.md) Now.
- **D269: bee friends, KC's first answers (KC decision, 2026-12-11; part of #118, which stays open).** [proposal](proposals/2026-12-11-bee-friends.md)
  (1) **Option B with A's dialogue inside** for the slice/POC; **C (a bond-shaped family member) is the long-term goal.**
  (2) **They/them for all bees in the slice;** KC chooses per bee as the goal. (4) **Open-ended:** bee knacks grow as the
  mechanics grow, aiming for about 5 garden tasks per bee over time. **Knacks MAY change odds in theory** (reopens "knacks
  never touch odds"); colour and parentage stay untouchable unless Desmond raises a reason. (3) The bee spec model is
  undefined; Desmond is defining options, so it stays open.
- **D270: the bee spec model (KC decision, 2026-12-11; closes the open part of #118 for the slice).** (1a) **Option 1 now:**
  a strength and a weakness per task, shown as bright and dim icons; **Option 3 (knacks learned from pollinated friends) is the
  goal.** (2a) Task roadmap OK: pollinate, forage, gather, watch, nurse; carry and hum later. (3a and 3b) **Odds are allowed on
  free finds, pest chance, and the kind of wild pollen a pairing draws.** (4b) **Plain bees allowed** (not always exactly one
  strength and one weakness). **Pod outcome and colour may be touchable in theory but NOT in the slice;** only with a good
  reason, and never as a "nudge a colour" min-max (D259, D265). Sizes (PM, KC can override): **big** = the bee spec
  (per-bee tasks, icons, several bees); build in small batches, one task per batch. Order in [backlog.md](backlog.md).
- **D271: nectar's sink is the nectar table (KC decision, 2026-12-11).** **C now:** the nectar table (one dish, one friend, a guest visits) is where nectar is spent. **B (the bee's treat; the foraging bee as a guest) folded in when bees get tasks. D (neighbors-only gifts) eventual late game.** The lens stays on dew (separate). Desmond's risks stand: ship about 3 guests first to feel it before more; never paid rerolls. Rejected: A (cheapest in rules, but leaves nectar waiting on the lens). [proposal](proposals/2026-12-11-nectar-sink.md)
- **D272: triage of KC's nectar/dew playtest round (PM decision, KC can override, 2026-12-11).** Now: (1) a dev panel with dew/nectar/stage buttons, (2) button states (enabled / disabled with a reason / hidden) across jar, can and dish, (3) reword "draws" in the dish button, then Arthur reviews the nectar UI. Punt: elder "looks like child" line (looks pass), "Carries spots" repeats beside "plain" (placeholder content; back if it reads wrong after the looks pass). Gather with no sun/shade chosen: Desmond is answering separately; the button must not error meanwhile (disable with a reason). Backlog: Now items 1-3.
- **D273: a friend whose lean was never answered: 1E + F (KC decision, 2026-12-11).** **E Open-handed:** an unasked-lean friend lets the player pick dew or nectar per gather, at a smaller bite. **F Settle later:** a once-only, forward-looking invitation, "From now on, X shares dew" (or nectar). Bite gap between asked and unasked is a [PLACEHOLDER: size of the smaller bite]; Simon runs numbers after Devin builds, and they may sway the call. Rejected: A random lean (G2, nothing random decides what a friend is), C bloom asks about the past ("rewrites history", KC), D self-answer. [proposal](proposals/2026-12-11-unanswered-lean.md)
- **D274: the right-hand panel layout is B2 (KC decision, 2026-12-12).** A docked right column; the scene stays visible while the player acts. Resources (dew, nectar, guest book) are chips in the top bar next to the garden name; no separate title row. Rejected: A pantry strip, C card-only (both hide or crowd the scene), B1 (B2 keeps the scene visible while acting). [wireframes](ui/2026-12-11-meadow-layout-wireframes.md), [mockup](ui/mockups/meadow-layout-B2-desktop.png)
- **D275: drop "Meadow", back to "Garden" (KC decision, 2026-12-12).** The place where plants grow is the **Nursery**; grown plants are moved to the **Garden**. KC: "We'll pull Meadow back in the future if we want another new zone/place." Supersedes the Meadow strings in D56, D67, D68, D81, D104, D107. Desmond's option A in [meadow-title](proposals/2026-12-12-meadow-title.md) is overtaken.
- **D276: rename timing (PM decision, KC can override, 2026-12-12).** Player-facing strings change **only on screens Devin touches in the B2 build** (tab, top bar, headings, toasts there); the rest of the strings follow in one sweep later (small-task path, any time). **Code names stay** (`mothers`, `Mothers*` files, `meadow` content file, `meadow:dev` scripts, save keys, CSS classes): renaming them risks the save and buys the player nothing; revisit with the next save migration. Also: "Nursery" vs "Garden" copy on each screen is Desmond's call when a string is unclear.
- **D277: the gardener overlay (KC idea, 2026-12-12; PM scoped, not decided).** The master gardener's comments become an absolute overlay dialog in front of everything instead of a layout row (it is empty about 90% of the time). Possibly two kinds: **flavour** ("oh, a butterfly"; dismissable or auto-fading) and **tutorial** ("don't miss this"; can't be dismissed until the player does the action or presses dismiss). Owner: Desmond (two-kind rules, what blocks), Arthur (the look, wireframe). Size: medium (touches every gardener line and the tutorial flow). PM call: Arthur wireframes the overlay look first; Devin builds B2 after that so the row is not built twice. Risk to raise: a blocking tutorial dialog can feel like punishment; Desmond should keep "press dismiss" always available unless the step is truly required.
- **D278: gardener overlay placement and scope (KC decision, 2026-12-12; follows D277).** Placement **A: bottom-centre of the scene** ([mockup](ui/mockups/gardener-overlay-desktop.png)). Rejected B (top-left): far from the dock target and the thumb. Stretch goal (KC): tutorial overlays later sit close to and highlight the action item, moving between targets as in many tutorials. KC: no art and no development for the overlay yet; it stays Next session / Stretch. Devin's B2 build simply drops the gardener bubble row from the layout. Supersedes D277's PM call that Arthur wireframes first and that B2 waits on it.
- **D279: triage of KC's second play-test round (PM decision, KC can override, 2026-12-12).** (1) **Elders gathering, leaning, dishes: waiting on Desmond** (#119); no call here. (2) **First friend's speed: intended, so punt; do not hide the choices.** The elder's pick is built to be instant (sprout 3 s, blooms 6 s after the name, `RAISE_STAGES` in `src/game/content/meadow.ts`; D210's "~3:00 pride beat"), and friend 2 and 3 already slow (15 s sprout; stages 20-40 s, then 30-60 s). Missing the lean costs nothing: D273 (Open-handed, Settle later) covers it. Hiding choices on friend 1 would be new onboarding design the gardener overlay (D277/D278, tutorial highlights) should own. Back if KC's next play still feels rushed on friends 2-3: then teach there (slower sprout, one line each), not on friend 1. Rejected: hiding friend 1's choices now (builds a one-off screen that the overlay replaces); slowing friend 1 (loses the first pride beat). (3) **"Ignore it" on the pest card: now, small, UX only** (fast path, Devin, after the B2 layout lands since the card lives in the right column). Same outcome as waiting (D264 item 5: the pest leaves when its stage ends); the button just records the choice and the card says it's let be, with Tend still available until the stage ends. No new rules; it may later serve as #115's "saw and left" signal, not decided here. Rejected: making Ignore end the pest early (changes D264 numbers, needs Simon).
- **D280: the Nursery and the Garden are one scene with two zones (KC decision, 2026-12-12).** One scene, two zones: a **Nursery area** where plants grow and a **Garden area** for bloomed friends. No separate screens and no navigation between them; the dock card works as now. Rejected: (a) separate Nursery and Garden screens (brings back the navigation KC just removed; biggest build); (c) names only, no spatial split (the two words would mean nothing on screen). Today's build has one scene with a cradle and bloomed friends together; the zone split is designed, not built. Open dependency: the dew/nectar unlock pick ([jar-unlock](proposals/2026-12-12-jar-unlock.md)) is still pending KC. Next: Arthur re-does the Nursery zone wireframes, then Devin.
- **D281: unlocks: friend 2 opens dew and nectar, friend 3 opens leaning (KC decision, 2026-12-12; the trigger is a PM call, KC can override).** KC: "makes logical sense". At **friend 2** the dew and nectar chips, jar buttons, dish and guest book appear; until then they are hidden; once opened never re-hidden. At **friend 3** the lean (sun/shade ask) opens when they reach the **Leaves stage** (the ask is open from the leaves to the bloom, so a flower trigger would be too late for friend 3 itself). Friend 1, once dew/nectar are open, gives them **Open-handed** ([D273](open-questions.md)); **Settle later** only once leaning is unlocked. **PM call, KC can override:** "friend 2" means **their first flower** (not naming): the moment there is a bloom to gather from and something to spend on. Friend 3's lean opens at their **Leaves stage**, not their first flower. The reveal is plain and quiet for now (chips appear plus a toast); Desmond's option 3 (friend 2 holds out the first dew as a gift) can come later with the gardener overlay. Proposal closed: [jar-unlock](proposals/2026-12-12-jar-unlock.md). Rejected: the other unlock timings in that proposal (later or earlier triggers).
- **D282: elders give a seed only (KC decision, 2026-12-12; closes #119).** No jars, dishes or lean on elders. They can gain dew/nectar later only if Simon's analysis (D273's sim) shows income too slow. Supersedes Desmond's option 2 in the elders-and-jars proposal.
- **D283: Nursery over Garden, stacked band (KC decision, 2026-12-12).** Option A: the Nursery band on top, the Garden bed below ([nursery-layout](ui/2026-12-12-nursery-layout.md)). Possibly C (a shelf) later if problems appear. **B (side by side) is definitely rejected** (KC). Refines [D280](open-questions.md).
- **D284: three Nursery/Garden details (PM call, KC can override).** (1) **Move** picks the first free Garden spot. (2) **Pests apply to growing friends in the Nursery only**, not bloomed ones. (3) The number of Garden spots is a placeholder, **12** `[PLACEHOLDER: D284 Garden spot count]`. Rejected: choosing the spot on Move (an extra tap for no gain now).
- **D285: triage of KC's B2 playtest feedback (PM call, KC can override, 2026-12-12).** (1) Dialogue feels far from the plant: **Now, but Arthur proposes first** (where the line shows: a bubble by the plant in the scene vs the card; it serves the heart, no core change). (2) Hide the docked friend card when nothing is selected: **Now, bundled with (1)** since both decide how the dock and scene share space; Arthur's proposal must say whether the scene reflows or the card overlays. Not built before the zones (D283) so the band is laid out once. Rejected: building (2) now by itself (the scene would jump width when a friend is picked; Arthur should say how to avoid that).
- **D286: tonight's order (PM call, KC can override, 2026-12-12).** Zones (D283/D284) first, then the dock and dialogue batch (after Arthur), then the first bee batch (pollinate, D270). The bee spec moves ahead of the lens because it is KC's own priority and lives in the Garden zone; the lens stays Next. Simon's bite-gap sim runs in parallel (tools/ only, no file clash). Batches of 1-2 items each.
- **D287: bee slice-1 question sent to Desmond (PM call, KC can override, 2026-12-12).** Exactly: for the first bee batch (pollinate only, D270), what does the player do and see: how a bee is obtained (the first bee after which friend?), what pollinate does between two flowering friends, the bright/dim strength and weakness icon on that one task, and what the weakness costs, with no punishment and nothing paid. Desmond proposes 2-3 options with a recommendation; no spec for forage, gather, watch or nurse yet.
- **D288: bee slice 1 = Desmond's option A, quick or steady (PM call, KC can override, 2026-12-12; KC: "do the bees tonight").** Per [the proposal](proposals/2026-12-12-bee-slice-1-pollinate.md). Bee 1 gets its name and icons at the first pairing; bee 2 arrives after friend 3's first flower. A bee's weakness is only time, never a failure or a cost (no-punishment promise holds). Pollinate only: no forage, gather, watch or nurse yet (D270, one task per batch). Rejected: shipping several tasks at once (big, and the slice should be felt first).
- **D289: bee batch 2 = meet and see (KC's ask; PM call on the hows, KC can override, 2026-12-12).** KC, after playing bee slice 1: meet the bee at the first pollinate, all bees on the main screen, tap a bee like a plant for a pop-over with its name and details. PM hows, Desmond's recommended option on each of four questions, per [the proposal](proposals/2026-12-12-bee-batch-2-meet-and-see.md): (1) the bee is introduced by a voice line at its first lift-off; (2) bees are drawn in the scene, with a hive-row fallback; (3) the pop-over is the plant-card style, no buttons; (4) "Which bee?" stays in the pairing picker and is skipped when only one bee is home. Devin is building it. Rejected: the alternatives in the proposal (see there); no new tasks, pollinate only (D270, D288).
- **D290: the can's "used" / "nothing left" states stay disabled-with-reason (PM call, KC can override, 2026-12-12; closes the open point in D272 item 2 for the can).** The can's button now carries its state and ties its reason line to it, like the jar and the dish (0e6594d). D272 was silent on whether a spent can is **disabled with a reason** or **hidden**. Call: **disabled with the reason shown** ("used this stage", "nothing left"), because the player can see the tool exists and why it's waiting (visible state, no guessing), and it matches the jar and the dish. Rejected: hidden once used (the button pops in and out; a player can't tell a bug from a rule). Also in [#122](open-questions.md) for KC.
- **D291: bee voices built as Desmond's recommended "Same garden, different pace" (PM call, KC can override, 2026-12-12; #118, D269).** Per [the proposal](proposals/2026-12-12-bee-voices.md): Pip, Mimsy and Bram each get a meet line (the first-lift-off toast), plus home, flying and resting lines and a pop-over line (1d3fb44). **Beyond the proposal:** the bee card also shows a **mood line** for the bee's current state (home / flying / resting), which the proposal didn't spell out; KC can drop it. Names and lines stay placeholders (names last). Rejected for now: the bolder set where bees name the plant they just visited (needs a last-plant lookup; revisit with bee task 2).
- **D292: Arthur's spot-check fixes and the D276 rename sweep accepted (PM call, KC can override, 2026-12-12).** [Arthur's spot-check](ui/2026-12-12-spot-check.md) found the bubble had two tails and drifted on desktop; Devin's fix (208452c; titles eb0e77c): one tail, centred on desktop, and from row 2 the bubble opens **below** the plant; zone titles now match and take their own size. **Known assumption:** the row-2 rule assumes the Garden's **3 columns**; if the column count changes, re-check it. The D276 sweep (66cd3d8) changed 11 strings in 8 files to Nursery or Garden; the dev preset "Meadow (mixed)" and the tab titles were kept on purpose. A side effect: the old non-Meadow build now has two places called "Garden", harmless because Meadow builds hide seeds. **Not checked by Arthur (back if play shows it):** pan-clear at column 3, long-run pest/dew copy, deselect on a phone. **Copy that still says the old thing:** The gardener's fragment and a "Nursery panel". **Tests** asserting the old wording, auto-bloom and the old bee says are stale; per the no-tests rule (KC, 2026-12-11) they wait until tests come back, before the alpha.
- **D293: bloomed friends count for unlocks at bloom (KC, 2026-12-12; closes #120).** A friend waiting in the Nursery with "Ready: move" counts as a friend for the jars, the lean and bee 2 from the moment they bloom; Move is not a gate. Rejected: count only once moved (a missed Move tap would hold back unlocks).
- **D294: a bloomed friend nobody moves is auto-moved after a while (KC, 2026-12-12; closes #121).** KC picked the auto-move over "they simply wait". The friend goes to the first free Garden spot, the same spot Move picks (D284). The wait before the auto-move is `[PLACEHOLDER: #126, how long before the auto-move]`. If the Garden's 12 spots are full, the friend keeps waiting in the Nursery until a spot frees `[PLACEHOLDER: #126, full Garden]`. Rejected: no auto-move (main session's recommendation).
- **D295: the gardener overlay starts as Option 1, the quiet gardener (KC, 2026-12-12; closes #123 for now).** Per [the proposal](proposals/2026-12-12-gardener-overlay.md): flavour fades after ~6 s, tutorial lines stay until done or dismissed, always dismissable, never blocks. **KC's ideal is Option 3** (the gardener only points; plants and bees do the talking), but KC isn't sure it will work, so it comes back later as **polish** (Next session list). Option 3 would change D12. Rejected for now: Option 2, ask-first (weak for onboarding).
- **D296: bee task 2 is A, the treat errand (KC, 2026-12-12; closes #124).** Per [the proposal](proposals/2026-12-12-bee-task-2-forage.md): pay a little nectar, the bee forages and brings back a find (dew, nectar, now and then a wild seed). Numbers stay placeholder (D266). The build still waits on KC's glance that the bee flies (80de51d). Rejected: B wander free (no nectar sink); C postcard and wild seed (bigger; may return later).
- **D297: the lens is C, no tool: friends tell you in their own voice (KC, 2026-12-12; closes #125).** KC prefers C; A (one look, one dew price) is acceptable as a fallback if C doesn't land in play. Per [the proposal](proposals/2026-12-12-the-lens.md), C is cheap to build, and dew keeps one sink (the can). The ladybug's read and the lens as a tool (#111) are dropped unless A comes back. Rejected for now: B pod preview (removes the surprise).
- **D298: lens lines, trigger A; plain friends speak too; the line stays on the card (KC, 2026-12-12; follows D297).** Per [the lens lines proposal](proposals/2026-12-12-lens-lines.md): a plain-looking friend says their line once, after their 3rd watering `[PLACEHOLDER: 3]`, in their own voice. A carrier names its hidden pattern. A plain friend with nothing hidden says the "what you see is all of me" line, because KC counts plain as a visual design of the plant, like any other pattern. Desmond's pushback is agreed: a line said once is easy to miss on a phone, so the friend's card keeps it as a quote `[PLACEHOLDER: Arthur's look]`. Rejected: B at the bee visit (close to the rejected pod preview); C at bloom (too late for breeding).
- **D299: order after the lens and errand (PM decision, KC can override; 2026-12-12).** Next is KC playing the lens (D298) and the errand (D296). Simon sizing the errand numbers waits for that play (numbers are placeholder, D266, and KC's feel may move them). Zones part 2 (D283) and the gardener flavour kind wait on KC's play too. The separate phone audit is dropped: spot-check 2 covered the blocking part and the blocking fix is built (b73bd2f); the rest is polish for the UI/UX pass (D215): `.lens-quote` ribbon, "Your Pip2's flowered" copy, phone card safe-area, overlay pulse ring and arrow, a dev "Force pest" button. Arthur's dock-clipped-at-1280 item did not reproduce; watch in play.
- **D300: the gardener's flavour kind is Option B, "sometimes" (KC, 2026-12-13; follows D295).** KC approved [the gardener flavour proposal](proposals/2026-12-13-gardener-flavour.md) with its recommendations: B over A (firsts only) and C (only when you pause); the pest lines stay; the two gentle nudges ("Go and see", "keep in your pocket") stay. Built as written (8 moments, priority, 90 s cooldown, 4 a visit, no same kind twice in a row, idle once a visit after 60 s, fades after 6 s, any tap clears it and passes through; all `[PLACEHOLDER]`), with two changes the main session made, KC can override: (1) the proposal's "a kind's first time ever skips the cooldown" is left out, because knowing "ever" needs saved state and B was meant to need none; (2) a moment that lands while a toast is up waits for the toast to go (up to 10 s `[PLACEHOLDER]`) instead of being dropped, because most actions say something and the pairing line would otherwise never be heard (cards and the guest book still drop it, as proposed). Cooldown, idle and fade use real time, not the dev clock. Words in `content/gardenerFlavour.ts`, rules in `gardenerFlavour.ts`, the visit state in `ui/firstFriend/useGardenerFlavour.ts` (not saved, no save change).
- **D301: elder voices are R3, R2 the backup; KC's edits to the lines; reactions in (KC, 2026-12-13).** Per [the elder voices proposal](proposals/2026-12-13-elder-voices.md): your history with an elder picks the tier (old friends once `[PLACEHOLDER: 2]` of their children have bloomed; derived from the family tree, no save change), the visit picks the line inside it. If R3 doesn't feel right, fall back to R2 (history only). KC's edits: they/them for all three elders, "garden" only (never the Meadow, which is archived), and the elders grew up in another garden and are visiting this one; the sketches and lines are revised to match. The rest of the proposal is approved, the three optional reactions included. Built choices (main session, KC can override): the old-friends tier adds its 2 lines to the 5 `given` lines rather than replacing them; the reactions show in the elder's card in place of a `given` line (a child of theirs bloomed in the last `[PLACEHOLDER: 10 min]`, or you came back after `returnMs` in the last 10 min), and the pattern line joins the rotation while a child of theirs wears a pattern; a visit is the page load or the latest return, so a phone tab left open still gets fresh lines; a parent's greeting is picked per child (the same each time that child's card opens) rather than per visit. Same pass: the gardener's flavour lines (D300) drop "she/her" and "meadow" to match.
- **D302: a bond is B1, bond moments, for now (KC, 2026-12-13; part of #129).** Per [the care and bond proposal](proposals/2026-12-13-care-and-bond.md): each friend has a short set of shared moments shown on their card (no numbers); a full set brings a new friend's seed. "For now": the direction itself (#129) is still open. KC's idea alongside it, not decided: each stage opens by something you do, not only by time, with mechanics per stage that build on the last (notes in the proposal's Discussion).
- **D303: pause the breeding build while the core direction is rethought (PM decision, KC can override, 2026-12-13).** KC's later words on the bond draft (the bond is not a mechanic; breeding and staged friends conflict) reopen #129 and #130. Paused: zones part 2, errand sizing, stale tests, polish. Desmond proposes options from [the brief](briefs/2026-12-13-rethink-core-direction.md). Recommend D302 is treated as one candidate for Desmond's options, not as the direction: as drafted it fills game-measured leaves, which is what KC rejected. Rejected: keep building the breeding build meanwhile (it may be reshaped).
- **D304: the core direction is Option A, seed bench and beds, with the hybrid clock (KC, 2026-12-13; answers #129 and #130 for now; supersedes D302).** Per [Desmond's proposal](proposals/2026-12-13-rethink-core-direction.md): experiments end at a nameless seed you open (shelve it in an uncapped seed jar, or plant it); a friend is born only when you name a seed you chose to raise; about 2 beds, each stage opened by a doing that stays; a grown friend is the helper or the parent (one job per visit). Clock: R3, hybrid, where only dawn takes real time and there is no "end the day" button, with the clock a setting in the slice. KC's reasoning: it's the recommendation; he rejects B and C because they lose what he found fun in testing (the dialogue of young plants and elders; hybrid experiments and unexpected "spots"; the bee flying around; growing attached to seeds as they grow into adults), so those four are a protect list; a cozy tycoon is fine; days as a mechanic felt too close to Stardew, which the hybrid avoids. "For now": the slice (2 kinds, 2 beds, 1 helper job) tests it, and if per-stage doing is a chore, test B next. KC's Kitchen Rush lens (a plant has an order, you carry it out by doing; calm; "something to DO for a plant, not a menu that affects personality") is in the proposal's Discussion for Desmond. D302 (B1 bond moments) is superseded: the bond is felt by the player, never a game-measured gate. D303's pause on the breeding build stands until the slice is scoped; Paige scopes the slice next.
- **D305: Option A's design answers (KC, 2026-12-13; follows D304).** Per [Desmond's Option A design](proposals/2026-12-13-option-a-design.md): (1) the six need shapes are right, more later; (2) first three to test: one Catch, one Route, one Seek; (3) a temper is set by marks by manner **and** by what you did (P-A and P-B together; richer is better, the slice may use P-A alone; Desmond defines how they combine); (4) waiting a dawn leaves a Spicy mark, as written, for the slice, `[PLACEHOLDER: the mapping]`; Eager, Generous and Spicy are a starting set and the list should grow later; (5) no cap, hands and beds are the limit; (6) goals first: the book plus the elders' wishes; neighbours later; (7) a raised friend can take over a chore you've done a lot (earned automation); (8) the lean is set by doing, with no menu. **KC's longevity warning is a design requirement:** a visit must not repeat; "going to the well again for the umpteenth time" ends the game. Needs must vary by kind, stage, temper and over time, and the slice must test the sixtieth visit, not only the first. Answers to questions 1 and 2 fire the stack review trigger (#131): Paige asks Devin for the one-page review next.
- **D306: the replay engine is R1, wishes pull, hands shape, history remembers (KC, 2026-12-13; follows D305).** Per [Desmond's replay engine proposal](proposals/2026-12-13-replay-engine.md): (1) R1 is the engine we test; (2) skill stays, some, elective and tiny, with results that differ in kind; (3) when a helper does a need, the helper's temper lands as the mark; (4) Catch becomes "pick the drop" (drops are visibly different kinds, always catchable, plus one optional fast bright drop); (5) plan a few late-opening axes with slow reveals; (6) run the one-tap comparison (Tap, Catch, Pick) first. **KC's caveat: "reluctant it'll be fun."** R3 (no skill games) is the live fallback if the comparison shows tapping from about visit 3; the comparison should also say whether any mode is fun at all, not only which one wins. Next: scope the comparison build (Paige, then Devin).
- **D307: the comparison build is an isolated test with one friend, three modes plus the bee (PM decision, KC can override, 2026-12-13; follows D306).** Per [the brief](briefs/2026-12-13-comparison-build.md): dew need only; Tap, Catch (two drop kinds, can be missed gently) and Pick chosen on the order card each visit; the bee's temper mark lands on a handoff; one built friend that blooms and restarts so ~10 dawns loop; one elder wish; dawn clock as a setting (30 s `[PLACEHOLDER]`); a local tally of modes chosen. **Isolated from the real save** (own localStorage key, throwaway). Rejected: wiring it into the garden (slower, and a save change for a test). Three steps, each playable. All numbers and words in the brief are `[PLACEHOLDER]`.
- **D308: walk-and-tend test = Option A, "for now" (KC decision, 2026-12-13; answers #133).** KC picked Option A (tap-to-walk gardener on the existing grid) as the test. Per [the proposal](proposals/2026-12-13-walk-and-tend.md) and [the brief](briefs/2026-12-13-walk-and-tend-test.md). **Timing (PM call, KC can override):** Desmond recommended testing only after #132 is answered; KC did not say to wait, so the throwaway starts now, isolated (own localStorage key, like D307), and doubles as KC's way to answer #132 by feel. Rejected: B free-walk (controls, rebuild; see D310), C scenes (later, the friends half), d wait.
- **D309: walking is a gate on purpose (KC decision, 2026-12-13).** KC disagrees with Desmond's framing that walking is a bad gate: finite speed and reach is the point, the garden's physical layout becomes part of the game (no poorly accessible areas), as in Stardew; "if you could teleport everywhere it isn't a game, at least early on." So walking, reach and tools carried are a feature to design well, not a cost to minimise. Effect on the proposal (PM call, KC can override): the "go instantly" long-press is dropped from the test slice, so the gate can be felt; layout and reach are things the test must tune, and a later unlock (a faster walk, a cart) stays open. Rejected: treating walking as a toll to shave.
- **D310: platform lean, not a decision (KC, 2026-12-13).** KC is "learning more and more that this won't be a phone game; we'll see as time goes on." A lean only. **It would loosen:** keys/WASD, free-walk (Option B), hover, denser screens. **Stays as is until KC decides:** CLAUDE.md's phone-preview workflow and the D2 browser stack (the stack review, #131, already says stay on web). The test slice stays tap-first so it works either way.
- **D311: neglect may nudge a trait, option b of #134 (KC decision, 2026-12-13; answers #134).** KC chose b: soft consequences that shape traits but never remove anything, "open for c if b is too boring." **Direction:** b is the direction for the walk-and-tend test. c (a full consequence system) stays open, to revisit if b feels too boring in play. **The no-punishment rule is relaxed only as far as b:** nothing is lost, shrunk, locked or removed; a trait leans (e.g. aphids left past x seconds make the offspring more aphid-vulnerable), and the next generation can lean back. **Test slice (PM call, KC can override):** a thin version is a second step of [the brief](briefs/2026-12-13-walk-and-tend-test.md), after the first visits, one pest and one trait only, so the first slice stays small. Rejected: a strict rule (KC chose b), c now (too big before b is felt). Placeholders: the "x seconds" and the size of the lean.
- **Walk-and-tend slice findings (KC playtest of 30ecd04, 2026-12-13; findings, not decisions).** (1) Walking had no toll: "quaint, I liked it"; KC walked to explore what everything did (supports D309). (2) Diagonals felt slower (Manhattan geometry, known; call-out only). One carried tool was interesting for the slice; unsure it carries to more complex mechanics. (3) Friends are still "just a picture on a grid"; the water and aphid wants felt like invitations at first, but KC worries they become a to-do list after a couple of minutes. (4) "Fun enough for a slice"; unsure it scales. (5) Once the layout and icons were learned, waiting was boring; KC thinks more plants and things to do, and a finite energy/time budget or other restriction (#136), could solve it. (6) Kinda wanted keys, not worth doing now; he wants to scale other things first; worry is pathing once there are obstacles. (7) No bugs. **What it says for #132:** walking answered "something to do" for a few minutes but not "friends": the waiting problem is eased, the friends problem is untouched. **PM calls, KC can override:** keys, pathing and the diagonal feel are punted (a different input or obstacles would reshape them); no bug fixes needed; the slice stays throwaway. Next-step forks: #135; budget idea: #136.
- **D312: scale the walk slice up, option a of #135 (KC decision, 2026-12-13; answers #135).** More plants, more to do, a pacing budget. **Desmond goes first** (design options for the scale-up, including how plants feel like friends and how wants avoid becoming a to-do list), then Devin builds; see [the brief](briefs/2026-12-13-walk-and-tend-scale-up.md). Rejected for now: step two (aphid nudge, D311) and keys/pathing (KC: not now); friends-inside-the-slice is folded into Desmond's options rather than built alone.
- **D313: a pacing budget, "for now" (KC decision, provisional, 2026-12-13; answers #136 a).** Pacing only: you rest, nothing is lost (fits D311 b). **Provisional:** KC "just threw ideas out, not committed to any" and wants Desmond pulled in soon, before going too far; Desmond's options may reshape it. Rejected: a budget that costs progress (D311 c, a core-direction rewrite, not needed yet).
- **D314: build the Option E slice, "juggle the needs", as a throwaway test (KC decision, 2026-12-13; supersedes the A-led scale-up in D312).** KC chose E from [the scale-up proposal](proposals/2026-12-13-walk-and-tend-scale-up.md) "but I want to keep discussing": nothing is locked in, he may reshape it after playing. Slice: 4 plants, 4 personalities, 2 needs, one breed chain, one soft consequence (own save key, no scores or bars). D313 (pacing budget) stays provisional. Brief: [walk-and-tend-juggle](briefs/2026-12-13-walk-and-tend-juggle.md). Rejected for now: A (replaced, its behaviours become E's voice), B (meter), C (later answer layer at most).
- **D314 findings: KC played the Option E slice (2026-12-13; KC's words, PM's reading).** (1) No triage: KC picked plants nearly at random (saw a water icon, went to the well, next icon); every need could be solved before anything bad happened. After the first needs, one popped up now and then: fix, then wait. Boring after 4-5 things ("more of the same"; a comment on the slice, not the direction). Idle once all were solved; saw the cold emoji eventually, fine. (2) Speech bubbles were cute and closer to friends than the walk slice, but still not friends; personalities all read the same (flavour, not mechanics); KC assumed the speech was random. (3) Consequences never showed (he always solved in time). (4) Breeding: he wanted to try it but could not discover it, and could not work out the nursery even when told; he did it only when hand-held ("so complicated"). The chain is six steps (sprig from a plant with no call, carry to nursery, repeat, fetch the bee box from the shed, wait ~15 s, carry the seed to the plot); walking to the nursery empty-handed says only "A quiet nursery", a dead end. (5) Controls: cannot redirect while walking (mis-clicks); tried arrow keys first (supports the keys lean, D310). KC: some breeding problems are art (visual cues), some need design. **What it proves:** demand must exceed what the player can finish, or triage never exists; personalities must change what happens, not just the words; breeding must be doable by a first-timer in about two steps (KC's constraint); cues for valid targets and carried items are Arthur's, the rest is design. **KC's idea, not decided:** judge consequences at the end of a ~2-minute day (is the issue still present?) with a grace rule so late-spawning needs do not count. KC wants to keep "plants as friends" and keep breeding, personalities and friends combined (not "Overcooked but garden"). Slice closed; it stays a throwaway.
- **D315: next step after the juggle slice (PM decision, KC can override, 2026-12-13).** Desmond designs a revised version that fixes the three proofs above (demand above capacity, personalities that change what happens, breeding in about two steps) and tries KC's day-end consequence idea (with a grace rule) and the friend evening scene; Arthur advises on cues (valid targets, carried items, nursery). Small fixes only if the slice stays in use (Devin, fast path): redirect while walking, a hint at the empty nursery. Rejected: tuning numbers on E as it is (the findings are design, not balance); building keys/pathing now (punted). The day-end idea touches the no-punishment rule only softly (nothing lost is not yet decided); if Desmond's version loses progress, it goes to KC.
- **D316: build Option A, "a day with a price", batches 1-2 first (KC decision, 2026-12-13).** Supersedes D315's open design step (Desmond's revision is done). Batch 1: a ~2-minute day, 6 plants, cap 4 calls, 2-pour can, 15 s rule, plain end card listing who still waits, plus tap-to-redirect while walking and arrow keys. Batch 2: gift breeding (a helped friend glows and holds a gift; carry it to a second glowing friend; seedling in a free cell after ~15 s; no nursery, box or sprigs). KC plays, then decides batches 3 (personality rules) and 4 (evening scene and morning line). Still a throwaway slice; D313 (pacing budget) stays provisional. Rejected: B numbers only (does not answer the findings), C neighbours (multiplayer is Stretch). Brief: [juggle-day-and-gift-breeding](briefs/2026-12-13-juggle-day-and-gift-breeding.md); proposal: [juggle-revision](proposals/2026-12-13-juggle-revision.md).
- **D317: day clock and day-end wording (KC decision, 2026-12-13).** From the D316 play: KC missed the small sun icon, so no visible timer. (1) The day clock is a sun-arc across the top (morning left, evening right, progress shown, not a countdown); a plain seconds number shows in the Dev panel only, for testing. (2) The day-end is words only, no counts: with numbers it felt like a score. Rejected: a countdown number (a score-like pressure), keeping the icon alone (missed).
- **D318: why breed? Option F (KC decision, 2026-12-13; closes #137).** KC chose Option F from [the why-breed proposal](proposals/2026-12-13-why-breed.md): a ghost preview of the child plant, plus B (a meeting book) plus C (history and a small want). Batches 3-4 of the juggle slice stay waiting; F is the next build. Requirement (PM, KC can override): breeding needs an explicit gesture so it can never happen by accident (e.g. an action to carry pollen), and the preview makes it a choice. Brief: [why-breed-f](briefs/2026-12-13-why-breed-f.md). Other options: see the proposal (not chosen).
- **D319: KC's feedback after the D317 fixes (b27630f), PM calls, KC can override.** KC: day-end text is "a giant wall of 'x did y.' that means almost nothing"; walking past the beehive on the way to water picked it up (wrong thing); breeding felt accidental (one on purpose, rest by walking at the right things) and "just another task"; arrow keys now walk, pause, walk, pause. Calls, now (Devin): (1) day-end text at most 3 short lines, only notable moments, no per-friend list (amends D317's wording, not its no-counts rule); (2) interact only at the destination cell for tap-to-walk, and with keys a separate action key (Space/E) to pick up or give, so passing a cell never picks anything up (KC's own "action button" idea); (3) arrow keys: hold to keep walking smoothly, buffer at most one next step, still finite speed (D309; replaces D316's ignore-keys default). "Breeding is a chore" goes to F (D318). Rejected: an inverse fix by auto-pickup priority (the opposite accident).
- **D320: KC's feedback after the D319 fixes (ab98460), PM calls, KC can override.** (1) "Space to act" hint made the layout jump: Devin reserves its space (now, bug). (2) KC is annoyed at going back to the source for each item; picking up water, he expects all the water actions at once: tools hold several uses, shown as small icons (now; PM default, KC can override; Devin sizes the uses, no player math). Rejected: carrying one item per trip as the juggle point (KC reads it as a chore, not a choice). (3) Breeding mismatch, logged as a finding: "i picked up the pollen and walked to a bee and it did nothing." KC expects the bee to be involved; the build's pollen goes friend to friend. F's ghost card may or may not fix this; F batch 1 was started anyway. Not a fix now. (4) A nursery idea, not committed: #138.
- **D321: KC's feedback after F batch 1 (d1475d8) and fixes (94a8d82), PM calls, KC can override.** Positive: breeding is easier, "figured it out finally" (ghost card and explicit confirm helped). Done: ladybugs replace the bee box (they kill aphids); the clock pauses on the ghost card (text was unreadable under the day timer, tasks lost); Space/E drops pollen on a non-friend cell. Now: Devin retunes to about 24 needs demanded vs about 16 reachable (D316), because with fewer trips to the sources "the game is too easy, kept up with every issue". Not now: "why do I want more tasks next day?" (planting new plants unclear) is what F batch 2 answers (meeting book, history, small want); no change before it is built. He planted 4 sunflowers unintended, "walking through the bee with the pollen i had was just what happened, not something i chose"; Devin found no bug (likely the faded seedling ghost reads as a planted sunflower, or several confirmed gives); the dedicated-area idea is folded into #138. Free movement is #139.
- **D322: Where breeding happens (#138), KC's answer, 2026-12-13. KC decision: c.** A bee or ladybug carries pollen between friends, and a nursery or dedicated area is where the seedling grows. It must stay at about two steps (D314: E's six were too many). His dedicated-area idea fits: it prevents accidental plantings (D321's four sunflowers). Rejected: a (pollen only, bee stays flavour), b (carried cuttings only). Next: Desmond specs the two-step flow; not yet built.
- **D323: Free movement (#139), KC's answer, 2026-12-13. KC decision: a lean, not for this slice.** KC chose **b** (free movement, grid kept for placement) as the likely direction, "probably c (free movement everywhere) when slices are more stable and more decisions have been confirmed". Nothing built now; grid stays (D319). Revisit when the slices settle. Rejected for now: a (keep grid forever), c now (too early).
- **D324: KC's lean on #140 is option D, "this is a different game" (KC, 2026-12-13; a lean, not a final decision on the heart).** KC: "i dont think a timed game like this can have the emotional impact i want. i dont love this timed game. but i havent loved any version we've made to date. everything is missing something." **Treated as a lean:** CLAUDE.md's heart stays untouched until KC confirms. **Paused until KC decides:** the juggle slice's batches 3-4 (personality rules, evening scene), F batch 2 and the D322 bee-carries-pollen rework (PM call, KC can override: no point building on a loop KC doesn't want). Desmond is writing a proposal in parallel. Options as listed in [the friends audit](proposals/2026-12-13-juggle-friends-audit.md) (a-c as in #140, D = a different game). Core direction, KC's call.
- **D325: Key finding, the closest moment to the feeling KC wants (KC, 2026-12-13, answering "what was the closest moment?").** KC: "the best moment was when i bred a plant hybrid for the first time. seeing the dialogue of the plants, seeing a new color appear with a new shape of something i didnt see before. it was surprising in a good way, it was cute, the bees pollinating it animation was charming. it made me want to try other experiments and i was bummed that we only had one." **PM reading:** the peak was a reveal from experimentation (surprise, charm, plants talking, wanting a second try), not tending under pressure. **Which build:** most likely the Meadow pairing with the Looks slice (patterns, colour names; eb02506, 2026-12-10) and the bee's pollination route (#186); KC's play notes are ec4238e (2026-12-11). Unsure if it was that build or the first Meadow POC; KC can say. **The tension:** that same build had the timers KC calls "a gate for a gate's sake" and pointless gates (pairing ladder, 12 h design length), so the peak came despite the clock, not from it. Synthesis: [what we learned](proposals/2026-12-13-what-we-learned.md).
- **Finding (KC, 2026-12-13, not a decision): a second charm moment, animals visiting in the dew build (D307).** KC: "i liked the animals visiting. leaving dew out or whatever the currency was so that a butterfly came to visit. that was cute, but visually flat. if art was developed that could be really cool." **PM reading:** visitors drawn by something you leave out is optional, invitation-shaped, with no obligation; art could carry much of it. Fits Desmond's [discovery-first](proposals/2026-12-13-discovery-first.md) option C (neighbours/visitors, optional waiting as anticipation) and the earlier visitors-not-bees feedback under #132. Synthesis: [what we learned](proposals/2026-12-13-what-we-learned.md).
- **D326: Next build is a small discovery/breeding test, Option A (KC decision, 2026-12-13).** KC: "i want to do discovery and breeding as a small test next." This is Option A (thin test, no clock) of [the discovery-first proposal](proposals/2026-12-13-discovery-first.md). **It is a test, not a direction change:** #132 and #140 stay open, CLAUDE.md is unchanged, D324 (the lean) stands, and the test is judged by KC's playtest questions in [the brief](briefs/2026-12-13-discovery-test.md). **Supersedes, for this test only:** the paused juggle batches and D322's ghost card and the book grid (the test has no ghost preview and no grid; the juggle slice stays in the repo, untouched). **Rejected:** B (wishes) until the playtest shows a want for direction; C (neighbours) needs a server and is the long game; D (bolt the reveal onto the juggle) squeezes the reveal between chores, the original problem. Built as a separate throwaway prototype with its own save key, like the dew, walk and juggle tests.
- **D327: Triage of KC's discovery-test playtest (2026-12-14). PM call, KC can override.** (1) Bug, no selection highlight and no cancel/deselect: **Now**, fast path, Devin (bugs.md #209). (2) Bred plants shrink to a dot after one look, so attachment cannot be tested: **Now**, a persistent shelf showing each plant's shape and name (test-only, throwaway-safe). (3) Parent lines about the new child are what KC reads each time, "promising, potentially a complex system": logged as a finding; expansion is **Next session** (#141), after the shelf is retested. (4) Names go dull by gen 3; KC liked the earlier random generator plus a genealogy: random names **Now** (cheap), genealogy trace **Next session**, a line on the shelf card first (#141). Rejected: a full family tree now (big, before we know lineage matters). Brief questions 1-5 stay open until the retest. Related: #132, #140, D326, [brief](briefs/2026-12-13-discovery-test.md).
- **D328: KC answers #141 (2026-12-14, corrected same day: Q1 is a, not b). KC decision; timing is PM call, KC can override.** Parent-voice expansion: Desmond proposes an expanded version next (a); no wait for the retest. Lineage: a "child of X and Y" line walkable up the chain in the slice (a); a full family-tree view eventually (b). **PM timing:** build the tree only after the retest shows players (KC) following the chain by hand, e.g. walking 3+ generations up, or asking "who was this plant's grandparent", or keeping a plant because of its ancestry. If the line is ignored, no tree. Not before the shelf and walkable line exist. Related: D327.
- **D329: Triage of KC's retest of the discovery test (2026-12-14). PM call, KC can override.** KC's feedback: after about 10 slow plants he was clicking at random, not reading or caring what he picked, "just to see what happens"; the game got old in about 3 minutes. The glowing mutation was a cool moment ("how did that happen?"), but breeding a glowing plant with others did nothing special. It felt like Little Alchemy (start with basics, combine into the next things): a fun puzzle, deterministic and boring after one playthrough. He pressed skip on the breeding every time but the first. The bred list was a wall of text he didn't look at. **The brief's five questions, as far as this answers them:** (1) first child surprised him (the mutation); by the third he named no pairing, he clicked at random: **no**. (2) Waiting/ceremony: the bee flight was a gate after the first; skipped every time: **a gate, not charming** (the three-stage reveal was never really tested). (3) Child over parent: **no sign**; the mutation was the one exception. (4) Pull to finish a list: **yes, it felt like Little Alchemy**, but a list of fixed results is solved by one playthrough. (5) Back tomorrow: **no sign**. **Now vs punt:** *Now, fast path, Devin:* the bred shelf shows one line per plant (swatch, shape, name) with the detail on tap, so it is not a wall of text (a cheap fix to throwaway UI). *Punt:* the skip button and the bee ceremony (logged: ceremony loses value on repeat; revisit only if breeding stays), more trait/shape content, any polish: the area will change with #132. *Next session (Desmond, goals first):* mutation inheritance and legibility (#142) and why a pick should matter (#143). *Logged, no fix:* determinism, a finding for #132/#140, not a slice bug. **Bearing on #132/#140/D324 (not decided):** this supports D324's lean. A discovery/combining loop with no stakes held about 3 minutes and was "a phone game I played", not plants as friends. The D325 best moment (surprise plus plant voices) is real but did not repeat, because picks had no meaning and results had no memory. It does not settle whether a different game is right; that stays KC's call. Rejected: building more breeding content before goals are written (tuning before the fun, the repeated lesson); a full tree (D328's rule stands). Related: D326, D327, [brief](briefs/2026-12-13-discovery-test.md).
- **D330: Next test chosen: the company garden (KC, 2026-12-14). KC decision.** KC read Desmond's why-a-pick-matters options ([proposal](proposals/2026-12-14-why-a-pick-matters.md)): **Option A is shelved** (nice, but it won't change the feel); **B maybe tested later**. KC chose the **company-garden slice** ([spec](proposals/2026-12-14-company-garden-slice.md)) with **crossing option A (moods choose)** as the next test. Devin builds it as a **test row only**, no polish. The **cultivar workshop** ([rethink-core-direction.md](proposals/2026-12-13-rethink-core-direction.md) Option C) is **parked** as a possible different-game direction, not dropped. KC's context: he moved away from the board game because plants-as-friends fits a virtual game better than a board game, which is why this repo exists. Rejected: retesting the old discovery slice (#144); building A now (won't change the feel). #132/#140 stay open until KC has played this slice.
- **D331: Triage of KC's play of the company-garden slice (2026-12-14). PM call, KC can override.** KC: "i keep trying to make each plant happy and i cant so it feels bad. there also doesnt seem to be a motive... i just keep going to the next day, sending things to the meadow until i get everyone happy. is that the goal of this game?" **Read:** (1) mainly a **spec gap** (the slice names arranging goals but gives no player motive or reason to return tomorrow), plus a **direction finding** that feeds #132/#140 (the same missing 'why'); possibly a small bug if some rules make all-happy unreachable (Devin to check, not yet verified). (2) **Values hit:** cozy / no punishment (fretting faces read as failing; the spec's 'no penalties' is true in rules but not in feel); no solved best pick (all-content became the solved target, goal 4 'no one right layout' failed). (3) **Now vs punt:** do not patch the build; punt art, copy and number tweaks. Desmond writes a motive/goal proposal first (goals before solutions), mood as flavour not a score. Smallest test later: no 'fretting' face (content or at ease only), dawn always crosses the closest pair, mood only colours the child's line and mix, plus one reason to care about a child. Proposal file: to come ([#145](open-questions.md)). Rejected: adding a score or happiness meter (makes all-happy the goal officially); more rules (makes it harder, not more motivated).
- **D332: Theme chosen: pitch 3, "The Star Gardeners" (KC, 2026-12-14). KC decision.** From [theme-pitch](proposals/2026-12-14-theme-pitch.md). KC likes that it combines space and garden. It feels a bit close to the film Hail Mary (Ryan Gosling); KC says that may be okay, but **keep a crew (not a lone survivor) and a distinct tone and world**. The heart stays: plants that feel like friends and the garden board game's roots, via befriended alien plant species with voices. **Rejected, with reasons:** 2 Spirits of the Land (too close to Spirit Island); 6 Last Orchard (KC: no hidden-traitor mechanic, so the optional traitor mode in pitch 3 is dropped too); 4 Lighthouse Keepers (most original, but weak on growing; KC liked it, parked); 5 Workshop of Small Wonders (cute, but would mean dropping the garden; parked); 1 Garden (open to it, kept as fallback only). **Next:** Desmond develops pitch 3 into a fuller concept (world, crew roles and powers, the opposition, chapter arc, how it avoids Hail Mary and Sentinels sameness), options with a recommendation. Medium, fate of this repo, pillars and first test (what-game-do-i-want decisions) still open.
- **D333: Build and prove ONE standalone session first, then expand to a campaign (KC, 2026-12-14). KC decision.** Narrows D332. KC: designing a campaign from the start feels daunting; he wants a proof of concept on mechanics and theme before committing to a larger story. So the first thing is **a single planet you save, playable in isolation, about 30-60 minutes**. Campaign/legacy moves from "core" to "later layer": carry-over, chained chapters, scars/boons are deferred. **Leave seams, don't build them:** plants as named individuals with voices; crew powers as discrete, swappable things. **Stays in scope for one session:** the variable pool (roles x opposition x world) and unique roles/powers. **Rejected:** campaign-first (too big before the mechanics are proven). Supersedes the "chained 2-3 session chapters" lean and the chapter-arc part of D332's Next; the first-test question (a) is now a single-session test. Medium, repo fate and pillars still open. **Next:** Desmond writes a single-session concept for Star Gardeners (crew, powers, opposition, the small engine, how one planet is won or lost; campaign hooks listed as future seams only).
- **D334: Star Gardeners concept answers (KC, 2026-12-14). KC decision, except item 8 (PM-recorded default, KC didn't object).** Proposal: [star-gardeners-concept](proposals/2026-12-14-star-gardeners-concept.md). (1) **Opposition hurt = Fork 1C, a rival garden:** Devourer seedlings grow on the same ladder and you tend them into friends; the per-faction "how it hurts" slot is kept, open to different hurts per faction. Rejected: A (tracks/event cards, reads as Pandemic), B (blight spread). (2) **Turn = 3 actions from a menu, fixed role card, powers as clip-on half-cards (Fork 2A)**; open to other models later. Rejected for now: B personal power decks, C loose power tokens (breaks identity first). (3) **Win = one Dawn-vs-Dimming track (3A)**; the three gifts (Water, Warmth, Song) come later as world variants. (4) **One role card per player for the first test (Fork 4A)**; the species card (draft, or first befriended friend) is a campaign-session 2-3 seam. (5) **Role weight is an OPEN DIAL, settled by playtest:** lighter (Pandemic/Forbidden Island) vs heavier (Spirit Island, unique mechanics); KC welcomes complexity. (6) **Win/lose = the Light dilemma; ramp b (one threat early, two later) for the test, c (table sets 1 or 2) as a variant.** Rejected for the test: a (two threats from round 1, may overload turn 1). (7) **The Fade is a parked open item** (boring as a clock). (8) **A devoured plant drops two stages** (no dormant, no seed-in-hand). **Still open:** medium, repo fate, CLAUDE.md pillars, first test (#1-4 in pick-up-here).
- **D335: KC's answers to the four direction questions (KC, 2026-12-14). KC decision, except where marked.** (1) **Medium = 1a:** co-op board/card game, paper first, single session ([D333](open-questions.md)), Star Gardeners ([D332](open-questions.md)). KC ALSO wants digital prototyping, not as a game variant but so no paper is wasted: a throwaway tool to test and reach conclusions before printing. (2) **Browser slices parked, content (plants, voices) kept as card text (2a).** KC asks "maybe move to a new repo?": **NOT decided**, see #146 (Desmond and PM recommend staying, adding a prototype folder). (3) **CLAUDE.md left as is until the paper test proves the direction (3b;** KC: "I think?"**)**, then rewrite per 3a. (4) **First test = a thin digital hot-seat (4b),** chosen over the paper single session because it fits the paper-saving goal. **This changes the earlier default "no Devin or Quinn work until the paper test":** a thin digital hot-seat prototype of the single session is now allowed (PM call, KC can override: scope it small, PM writes the brief, backlog Next session; kept distinct from the paused web-game slices). Rejected: paper-first test (KC prefers not to burn paper), digital-first co-op as the product (D3 stays closed).
- **D336: The board-game work moves to a new repo, `star-gardeners` (KC, 2026-12-14). KC decision.** Closes #146 (option b, new repo now). This repo (the web game) is **paused**; work continues in `../star-gardeners` (github `kcdrez/star-gardeners`), which has a fresh CLAUDE.md and carries D332-D335 forward. Desmond and PM had recommended staying; KC chose a clean slate. Supersedes D335 item 3 (CLAUDE.md there is now written fresh).
- **D316 findings (KC played one day, 2026-12-13; PM calls, KC can override).** Fix now: arrow keys queued during the walk ("up up up left left") and skipped the gate (D309): PM default, ignore keys while walking. Retest after that fix: triage (18 answered, 1 unattended, 1 crop went "frozen" with no visible cause: the cause must show). Breeding: two things planted without knowing how, a fun surprise but felt random; discoverability unsolved. Biggest: a second day would be the same, and breeding is only a cost: see #137 (tied to #132). Punt: batches 3-4 until #137 is answered.
- **D27: how play slows down over time (KC + Claude, 2026-12-08; direction, nothing built).**
  Keep the water batches (they stop trickle play at every stage). Get OGame's "everything takes
  longer" from content: builds and Almanac levels get longer; long crops pay best per water; the
  hive and later fruit trees are our "mines" (passive production), so play shifts from replanting
  to checking in. **Short crops are weakened relatively, never directly** (no nerfs: losing value
  feels like punishment, and the radish is the anti-stuck seed). Main lever: Water lore makes
  batches bigger and less frequent (e.g., +5/15m early, +40/2h later), so long crops become the
  best use of water. Others: valuable plots (trees, herbs), Almanac unlocks that favor long things.

## Open (from the brainstorm)
1. Which endgame goals to prioritize.
2. Neighborhood size, and how inactive neighbors get refreshed.
3. Moving costs and cooldown details.
4. Exact hybrid mechanic.
5. Progression pacing (day 1 vs. month 1).
6. Monetization (leaning cosmetics over speed-ups).
7. Art style.
8. Build/research queue structure: one shared queue, separate queues, or an unlockable second slot.

## Open (added by Claude, 2026-12-08)
9. ~~First playable slice~~ → decided, see D1.
10. **Tech stack (server side):** backend, database, hosting. Prototype stack decided, see D2.
11. ~~What carries over from the board game~~ → parked (see Parked under D4–D7). Originally: **What carries over from the board game** (`kcdrez/garden-game`): plant personalities, weather
    and seasons, "plants as friends"?
12. **How big gardens get, and how they grow (long term).** **KC direction (2026-12-10): near-endless with rising costs, see D135.** Today: a 4×3 grid in two fenced 2×3
    areas, the second behind Bigger garden research (see `plants.md` 4b). Questions: more areas
    after 12 plots? A cap, or endless with rising costs? Areas of other shapes, or buying
    rows/columns? Does growth come from research, coins, or both? Must keep neighbors fixed (herbs)
    and fit a phone (4 wide today). Ties into progression pacing (5) and endgame (1).

## Placeholders (slice 1, 2026-12-08)
Numbers and art Claude filled in so the skeleton runs. All live in `src/game/content.ts`.
- **P-bite (2026-12-11, KC: placeholder, not a decision):** the can's once-per-stage bite cuts 25% of a stage's wait for 10 dew [PLACEHOLDER: Simon's sizing, [design/sim/2026-12-11-dew-bite.md](sim/2026-12-11-dew-bite.md); safe range 20-33% and 6-15 dew; judge feel on stages of 4+ min, not the dev timings; revisit after KC plays].
- **P1:** art is emoji and plain shapes [PLACEHOLDER: art style is open, #7].
- **P2:** starting resources, well rate and capacity [PLACEHOLDER: pacing is open, #5].
- **P3:** the 3 plants, their seed prices, water costs, grow times and sell prices
  [PLACEHOLDER: pacing #5; plant identity first, then numbers, then names].
- **P4:** no board game carryover in slice 1 [PLACEHOLDER: #11; plant personalities could be a
  slice 2 experiment].

**UI copy and small choices the developer filled in (2026-12-09, runs A and B; the UI designer's copy pass decides):**
- **P5 (run A):** callout sublines ("Sell a harvest to earn them", "Wait for it to fill", "Study it
  in the Almanac"), `src/ui/actions/nudges.ts` [PLACEHOLDER: copy].
- **P6 (run A):** the note under the Meadow's cups ("They drink 5 💧/hr. Tap a friend for their gift
  and to rest them."), `src/ui/mothers/labels.ts` [PLACEHOLDER: R2 mockup copy].
- **P7 (run A):** 🔁 for a fruit plant's regrow time on the recipe strip, `src/ui/garden/recipe.ts`
  [PLACEHOLDER: icon].
- **P8 (run A):** herb recipe stickers: an herb's outcome is its pick (🪙) plus its help as a sticker
  ("nearby plots grow 1.5× faster"), and a 🪴 pot-price sticker on the input side [PLACEHOLDER: stickers].
- **P9 (run B):** the one guide line when a plot first has a new choice ("New: now you can keep one
  as a friend.", "New: flowers can go to the bees for 🍯 honey.", "New: any harvest can go into the
  Almanac as 📖 notes."), `src/ui/garden/labels.ts` [PLACEHOLDER: copy].
- **P10 (run B):** the "next" seed shows its price (not the mockup's "soon"), so it reads as a goal
  [PLACEHOLDER: KC's "goal" vs R2's "soon"].
- **P11 (run B):** the naming step: "💛 What's their name?" + a text field + **💛 Stay**; rename is a
  "✏️ Rename Pip" link in the friend's details; names up to 24 characters; the text field style is
  built from control tokens (the style guide has no text field yet) [PLACEHOLDER: copy, look, length].
- **P12 (run B):** the suggested-name list without names that read as girls' names (Clementine,
  Rosie, Poppy, Tilly, Hazel, Olive → Acorn, Pickle, Moss, Teacup, Thimble, Puddle) [PLACEHOLDER: list].
- **P13 (run B):** gift size `[0.8 h]` of well flow, `[12]` 🪙 per 💧, 7 portions + ½ per petal;
  Generous ×`[1.15]` value and Eager ×`[0.85]` grow time stored but not applied (line seeds aren't
  built); garden name default "My Garden"; ↩ Return as a small button beside the recipe strip;
  🌳 for Put down roots and the ready corner pill [PLACEHOLDER: numbers, icon, placement].

## Open (onboarding, 2026-12-08)
12. ~~Starter plant~~ → decided 2026-12-08: no special starter. The radish is the regular 1-coin
    seed; you start with one. Rejected: a special unbuyable starter (an extra special case).
    Tuning note: the radish should earn the fewest coins per water, so fast ≠ best.
    Revised 2026-12-11: start with 1 🪙 instead of the seed, see D35.
13. **Master gardener's personal name** (on hold until the first real art pass, KC 2026-12-10; placeholders are fine until then) (shared title with the prestige rank is fine, D13).
14. ~~**What opens after the straight path**~~ → decided, see D62 (the gift sunflower, then the hive on its bloom; the other starting seeds by price). Originally: **What opens after the straight path** (well upgrades? something else?), the first-hour design.
15. **First-session numbers** (first tuning pass 2026-12-08, see `src/game/content.ts` and
    `npm run sim`; KC set grow times radish 10s, sunflower 20s, carrot 45s, strawberry 60s, one 5m
    crop, placeholder pumpkin). Seeds the well can't hold can't be bought (shop shows "Needs a
    bigger well"). Refill is slow (1 per 3 min) so the tank and upgrade fills are the session's
    water. Early well upgrades build in 5s, 20s, 45s and arrive full. The pumpkin is cheap in coins
    and gated by water, so the last upgrade's fill goes into it. Sim (eager player): radish 0:00,
    sunflower 0:16, carrot 1:10 (first 30s+ wait), strawberry 2:29, pumpkin 4:20, session ends
    5:19 with the pumpkin growing and water empty. Still to judge in play. Original question: initial well capacity, refill rate, plant water costs, prices and
    grow times, well upgrade and second plot costs, tuned so D8 and D9 hold. Also decides whether
    the upgraded well arrives full.
16. ~~**Soft-lock safety net (found in play, 2026-12-08):**~~ → decided 2026-12-08 (KC), see the three decisions below; resolved. Originally: you can end up with 0 coins, nothing
    growing, an empty basket and only seeds you can't plant.
    - Decided 2026-12-08: unplanted seeds can be returned to the shop at full price, any time
      ("oops, clicked too many times"). Rejected: master gardener gifts a radish (KC preferred a
      general undo); ordering gates (only fixes the tutorial).
    - Decided 2026-12-08: a build (plot unlock, well upgrade) is refused if it would leave you
      unable to ever plant again ("Keep enough coins for a seed first!").
    - Decided 2026-12-08: there is always a seed that costs 1 coin (not free): the radish.
      Rejected: a free seed (risks becoming the money printer).
    - Result: `npm run stuck` finds no dead ends in 50,000 random sessions. Resolved.
17. **Harvest uses (ideas to consider later, as the game grows; KC 2026-12-08).** Each would
    bring the basket back, since harvest would hold a choice:
    - **Flowers feed the beehive** (sell for coins, or give to the bees for honey). KC is
      leaning towards this one as the first second use; not now, to keep things simple. Gives
      flowers their own identity (D14).
    - **Orders / requests** from the master gardener or neighbors (e.g. "3 carrots"), paying more
      than the market or something special. Short-term goals; later ties to neighbors.
    - **Seed saving for rare plants** (keep one as seed vs. sell), mainly for hybrids and other
      seeds you can't buy. For shop seeds it's a near-pointless choice. Already in the brainstorm
      research list.
    - **Gifts / helping neighbors** with harvest: friendship or a hybrid chance. Needs neighbors.
    - **Compost:** extra harvest into fertilizer (faster growth or bigger yield). Brainstorm left
      compost as optional.
    - **Collection book:** first harvest of each plant fills a page. A goal, not a choice.
    - **Cooking / combining** veggies into dishes worth more. Big system; later, if ever.
    - Rejected for now: **changing market prices** (sell now or wait). Math-heavy; pushes
      optimizing over cozy.
18. ~~**Leaving with nothing growing (found by `npm run dry`, 2026-12-08).**~~ → decided 2026-12-08 (KC): accept it, see below. Originally: With the big tank no
    player runs dry in the first 3 minutes, but ~78% of random eager players run dry at minute
    3–5 after spending water on quick crops, and leave with nothing growing (no reason to come
    back). The eager "newest seed" player is fine (pumpkin growing when the session ends).
    Options: accept it (player's choice); a master gardener nudge to save water for a long crop;
    something else.
    - Decided 2026-12-08 (KC, after an "only radish" run): accept it for the first session. Running
      dry is the cost of fast crops; nothing breaks and the well refills. An optimal path is fine
      (OGame players enjoy working out the math); what to avoid is one path that's best for
      everyone. Guard: the best crop should depend on how you play (active: fast crops earn more
      per minute; leaving: long crops earn far more per water). Master gardener nudge stays an
      option for later.
19. ~~**Play-style balance (tuning pass 2026-12-08, `npm run sim -- styles`).**~~ → the target is replaced, see D138 (KC, 2026-12-10: kinds on a calendar, counts on a loose band). Originally: Targets (KC): after a
    day, vs. checking in hourly: every 5 min ≈ 1.3–1.5×, every 3 h ≈ 0.8×, every 8 h ≈ 0.6×.
    Changes made: one shared build slot; the well starts with 24 water but holds 160 (~8 h of
    refill); upgrades mainly add capacity; coins per water roughly flat across crops; two long
    placeholder crops (melon 1 h, potato 8 h; potato needs a bigger well); cheaper, slower builds;
    longer level tables. First session unchanged (pumpkin at 2:31, ends 4:55 with it growing).
    Findings:
    - Results swing more with the simulated player's strategy than with the numbers, so the
      ratios can't be pinned down by simulation yet. Real play is the better test now.
    - Structural: with one build slot, activity only pays while builds are shorter than the time
      between check-ins (roughly the first day). Later everyone is limited by build time.
    - Players away for hours are limited by plots, not water: they need big long crops (added)
      and get one build per visit.
    - Possible levers if play confirms the gaps: a short build queue (helps absent players),
      the beehive track (B, a lasting edge for active players).
20. **Honey after research (step 2 sim, 2026-12-08).** Once the five research items are done,
    honey has nothing to buy; frequent players pile up thousands of it in a week. Step 3 (well
    refill rate costing coins + honey) is the first planned sink. Also seen: a player who feeds
    every flower to the bees earns little coin and stops building. That's a real choice (coins vs.
    honey), but the sim's policy overdoes it, so don't read the ratios yet.
    - Step 3 (2026-12-08): the well's refill path costs coins + honey (D21), so frequent players now
      have a use for honey. Simulated after a week (the player feeds bees only until it has honey
      for the next purchase): every 30 min ≈ 46k coins earned, every hour ≈ 24k, every 3 h ≈ 26k,
      every 8 h ≈ 25k. The active edge is back, maybe too strong (~2× vs. hourly; target was
      1.3–1.5×). Sim caveat (#19) applies.
21. ~~**Trickle play**~~ → decided, see D21's amendment (KC, 2026-12-08: no continuous play; the well fills in batches). Proposal: the well fills in batches
    (`design/water.md`). Originally: **Trickle play at fast refill (step 3 sim, 2026-12-08).** Once the well refills every 45 s, a
    player can plant a 1-water crop each time a unit arrives, so a session never "runs out" (D9).
    Options: accept it (the well still limits how much you earn); keep the fastest refill slower;
    make the cheapest crops cost more water. Not urgent; real play will tell.
22. ~~Basket vs. selling straight away~~ → decided, see D24. Originally: **Basket vs. selling straight away is confusing (KC, 2026-12-08).** Flowers go to the basket,
    veggies sell on harvest; even KC wondered "where'd my coins go?" after harvesting a flower.
    Rethink the harvest UX. Circle back after KC tries step 3.
24. ~~**The Almanac's direction: inspired by OGame, not an OGame reskin (KC, 2026-12-08).**~~ → decided, see D29 (build status: D42). Originally: After the
    v3 draft (levels as prerequisites for separately built upgrades, cross-chapter requirements),
    KC: "are we just building an ogame reskin? … ogame was supposed to be an inspiration, not a
    definition." Claude's honest read: real-time timers and one builder slot are deliberate
    inspiration; batches/slowing down (D27) solve our own problem; **the Almanac's structure (v2
    chapters + levels, v3 prerequisite tree) is copied shape.** Ours: the harvest choice
    (sell / bees / notes), herb pots and placement, fruit that stays, the fenced garden, no
    punishment, neighbors ahead, and the heart: *plants that feel like friends.* Nothing in the
    research expresses that yet.
    - **Status:** v2 stays built. v3 is paused (kept in `research.md` for reference, not built).
    - **Idea to sketch next time (KC asked to wait): the field journal.** Each plant has a page;
      growing and harvesting it fills the page (harvest counts already exist). A filled page teaches
      a lesson tied to that plant (lavender → the hive holds more; sunflowers → bees work faster;
      corn → bigger fields/plots 7–12; thirsty plants → bigger water batches). The choice becomes
      *what to grow next*. Honey and notes might pay to "write up" a lesson. Ties to the master
      gardener line and a collection book (neighbors can compare later). Risks: chore lists ("grow
      50 radishes"), changes what notes are for, another rebuild. Could also be a separate
      collection book alongside research rather than replacing it.
    - KC's v3 answers, kept in case v3 returns: levels may scale one thing as a visible number
      (OGame energy → fusion); seeds need no build step; upgrades use the shared builder slot;
      times/costs iterate later.
25. **The sim is behind the game (2026-12-08).** `tools/sim.ts` doesn't plant fruits or herbs or
    use 📖 notes, so it can't study past most level 1s. `tools/stuck.ts` covers notes harvests and
    dig-ups. Update the sim only when a balance question needs it.
26. **Herbs feel weak early (2026-12-08).** Chives can't lower a 1 💧 crop and mint turns 1 🍯 into 2;
    they matter with thirsty crops and richer flowers. Fine if herbs arrive around the end of the
    first week; today 🌿 Herbs 1 only needs 🌱 Soil 2, which is much earlier. Also: three harvest
    buttons are small on phones (fallback: tap the plot, choose under the garden like pots).
23. ~~UI pass~~ → done 2026-12-08 (D23). Originally: **UI pass (KC, 2026-12-08).** Not polish, but fix the awkward parts. Circle back after KC tries
    step 3.
27. **Gift size vs crop income (KC, 2026-12-09).** B+ round 12 says gift size tracks the player's
    crop income, but the build keeps no income history. Test 1 sizes gifts from the friend's own
    kind's crop value (~0.6×). Decide the real rule after the test.
28. ~~Decided (KC, 2026-12-09): (a) L3 · (b) yes, Undo toast after step 6 · (c) yes, Radix for overlays only. Also: fix the dig-up prompt to count basil's growth help.~~ Was: **UI libraries and confirm boxes (PM, 2026-12-09), for KC.** (a) L1 or L3? This decides whether
    Radix Popover comes in before test 1 (rec: L3). (b) Replace the native "are you sure?" box on 💛
    Let it stay and 🎓 Graduate with acting at once plus an Undo toast, as one small commit in test 1
    after step 6? It sits right on feeling 1 (rec: yes). (c) OK to add the first runtime dependency
    besides React, for overlays only (rec: yes). See D31 and the PM review in
    `design/plans/2026-12-09-ui-libraries.md`.
29. ~~**Pages with their own URLs, like OGame? (KC feedback #10, 2026-12-09), for KC.**~~ → decided (KC, 2026-12-11: (b), hash URL per place), built, see commit dfa7dc4. Options:
    (a) no routing; (b) the URL follows the open place (`#/well`, `#/shop`): bookmarkable, back
    button steps between places, the garden stays on screen; (c) real separate pages (the garden
    becomes one page among several). PM rec: **(b) with a ~30-line hash hook, no router library,
    built right after play test 1** (Next session, not before: it isn't on feeling 1 and the test
    order from #28 is set). (c) would hide the garden and undo L3. Deep links to a single friend
    wait for neighbours. See `design/plans/2026-12-09-routing.md`.
30. ~~Desktop fit: play without scrolling on a laptop~~ → decided, see D47 (KC, 2026-12-11: option B
    with the softening list). Originally: **Desktop fit: play without scrolling on a laptop (KC feedback #42, 2026-12-11), for the UI
    designer.** At ≥1200px the scene column stacks the bed above the dock (seed tray + seed card),
    so on a 1280×720 or 1366×768 laptop KC scrolls down to read the card and back up to tap a plot.
    Question: 2–4 layouts (one bold) where the bed, the seed tray and the selected seed's card are
    all visible without scrolling at a 1280×720 window (about 650px of page under the browser bar),
    with the place rail and panel still beside it; say what each costs on phone (must not change)
    and in build size. Ideas to test, not a brief: the dock beside the bed instead of under it; plot
    size from the window height; the seed card inside or over the bed; a short, wide bed.
    Brief: `design/briefs/2026-12-11-desktop-fit.md`.
31. ~~**Showing the one builder (KC feedback #44, 2026-12-11), for the UI designer, then the game
    designer.**~~ → decided (KC, 2026-12-11: an emoji builder chip, asleep / working; the walker is Stretch), built, see commit 48281ed (later D45, D86). Who the builder is stays open for art polish. KC: the builder is a single queue but the UI doesn't say so. Fact: the style guide
    already specs a top-bar **Slot chip** ("🔨 Builder free" / "26m left", tap opens what's being
    built) that was never built. Ask: (a) a quick static mock of the slot chip as specced, as the
    cheap baseline; (b) KC's bold idea as a **skeleton**: a small builder character idles in the top
    bar, walks to the thing being built (a 🪨 plot, the Well, the Hive), works there, walks back when
    done; 3–4 storyboard frames on desktop and phone, what happens when the target is off screen, and
    the reduced-motion version. Game designer, one line: is the walker a new character or the master
    gardener (D5), and does it carry identity (a name, a face) before the guide exists? PM read:
    build the slot chip next session; the walker waits for KC to see the mock (Stretch).
    Brief: `design/briefs/2026-12-11-builder-visibility.md`.
32. **Early crops go obsolete in ~15 minutes (KC feedback #49, 2026-12-11), for the simulator, then
    the game designer.** KC's path: 3 radishes → peas → pumpkin → 3 pumpkins → a coin surplus, after
    which nothing below the pumpkin is worth planting; lettuce and carrot are skipped from the start.
    Paper check (`content.ts` BASELINE): coins per 💧 radish 4, lettuce 6, carrot 6, peas 9,
    pumpkin ~12; coins per minute per plot flat at 18–24 (lettuce and peas lowest). So once coins
    stop binding, water binds and the newest crop wins; lettuce is dominated everywhere. That's the
    D18 guard failing in the first hour. **The one question (simulator):** in the first hour, per
    profile (eager, casual, the leaver), which crops get planted and when does each stop being
    planted; and which number changes (prices, water, grow times; no new mechanics, no nerfs per
    D27) give every early crop a role (e.g. the active-play pick vs the leave-it pick). Only if
    numbers can't do it does the game designer propose options. Folded into the D27 crop-mix
    review as a new "first hour" stage ([brief](briefs/2026-12-10-crop-mix-pacing-review.md)).
    Open for KC: is a ladder where early crops retire acceptable in the first hour, as long as they
    come back as a choice later (friends, line seeds, notes)?
    **Partly answered (KC, 2026-12-09):** option A's numbers are built (D55); the strawberry fix S1
    and the hive at 95 🪙 are delegated to the designer and sim (D54), sim running.
33. ~~**The Almanac's lock line should be the same from the start (KC feedback #62, 2026-12-11), for
    the game designer and UI designer together.**~~ → decided (designer's one-hop lock lines, 2701c37; spec 6a479b4), built, see commit b17784a. Bug: before the hive unlocks, the Almanac shows the
    Hive's condition (first 🎃 harvest), then switches to its own (Hive built). PM lean: each place
    states only its own gate, from minute one; the chain lives in a link (`🔒 Opens when your
    [🐝 Hive] is built.`, the polish batch's #50/#51 line). **Game designer:** is one hop (Almanac →
    Hive's own pumpkin line) clear enough, or must the Almanac name the pumpkin too? **UI designer:** does a
    locked Hive panel reached by that link read as the next step (its pumpkin line, the build row)?
    Answer in the polish batch.
34. ~~**How a player learns where each kind's new seeds come from (KC feedback #63, 2026-12-11), game
    designer first, then UI designer.**~~ → decided for seed-track seeds, see D163 (2026-12-10); research-locked
    ghosts and kinds with no seeds yet come back with D29 slice 2's design. Coins reveal veggies (and sunflower, strawberry), but nothing
    shows research-locked seeds: `nextSeed` skips them, and a kind with nothing seen has no tab. PM
    lean: a tappable ghost packet whose seed card says where it comes from as a link (`🔒 from
    [🐝 Bees 1]`), one ghost per kind at most (KC #4: no overwhelming locked list). **Game
    designer:** (a) one ghost per kind, or keep D39's one goal overall; (b) which seeds may be a
    ghost (coin-, research-, later seed-track-locked); (c) how a kind with no seeds yet (fruit, herbs)
    is announced, given #56's tabs; (d) word the source so it works for D29's Relative steps too.
    **UI designer:** the ghost's look next to the dimmed "next" packet and the D36 short packet, and
    the card's source line. Not built until D42's direction is clear on sources.
    *(2026-12-09)* KC #99 (corn lit with a bar, potato greyed without one) is the same look
    question; see #41.
35. ~~**A researcher chip like the builder chip (KC feedback #67, 2026-12-11), UI designer and game
    designer.**~~ → decided (KC, 2026-12-11: option A), built, see commits a00976e, 5f4c48d. The researcher's identity stays open for art polish (lean master gardener, #43). The "Studying …" row at the top of the Almanac moves into a chip in the bar (same
    frame as the builder chip: asleep when free, studying when busy). **UI designer:** where it goes
    on phone (the style guide says the bar has no room left), and what the Almanac shows instead.
    **Game designer:** who studies: the master gardener (D5; research.md's "lessons from the master
    gardener") or a new character, and can that wait for the guide (an emoji placeholder, as 👷)?
36. ~~**A new friend's words don't teach what a friend is, does or wants (KC feedback #79, #82–#87,
    2026-12-11), game designer and UI designer together, one pass.**~~ → decided, see D50, D51
    (2026-12-11; the watering cost 5 → 2 💧 waits only on the game designer's agreement). KC's points: "Let it stay ·
    becomes a friend" feels off (`LetItStayButton.tsx:8`); "💧 drink petal" (lowercase, and what is a
    drink petal?); "🎁 a bit of everything, extra …" (lowercase, cut off, `gifts.ts:113-114`); "Grows
    up in" (the friend's stage timer, easy to read as crop growth); the personality ("Generous: what
    does that mean, in play and as a character?"; its perk text "bigger harvest" is also wrong, it
    sells for more, already an open call in "Pick up here"); "Gift size: 7 portions + 0.5 💧 = 7.5"
    (an internal unit, `GiftDetailsView.tsx:16`); petals (no idea what they do or why you'd want
    one, `PetalBox.tsx`). **Ask:** one coherent set of words for the friend's details and the Let it
    stay moment, 2–4 options with one bold, covering: the Let it stay button and subline; the stage
    timer label; the personality's first appearance (when you name them) and its one-line meaning
    in play and in character; the gift label's short form (fits the chip, capitalised); the petal's
    name, what it's for (for the friend, not just the numbers) and its button; and More info's
    numbers in readable words (keep the numbers layer, the B+ "glance + details" pattern; no
    undefined units). **Game designer:** the meanings, and whether petals should hide until a
    later step if one line can't explain them (bold option welcome). **UI designer:** where each
    line sits and its length at 390px; what stays on the glance, what goes to More info. **Master
    gardener (D5/D6, not designed):** may carry first-time teaching (KC named it for "Grows up in");
    PM condition: every label must still make sense with no tutorial (returning players, a second
    friend weeks later). Neutral language holds (they/them; KC's neutral-language rules). Names
    stay placeholders for test 1 (KC: names last); aim for clear, not final.
    **Partly answered (KC, 2026-12-11, batch 8 round; proposal
    `design/proposals/2026-12-11-friends-words.md`):** watering **P2** (💧 Water, shown after the
    first friend's first gift); stages **Young → Grown → Rooted** for now (KC will try them). Still
    open: the keep button (KC isn't sure about "friend" language in the game at all, so neither K1
    nor K2 yet); the first meeting (KC likes the bold **V2**, the friend speaks, but wants mocks
    first, UI designer); and whether watering is worth its water (simulator).
37. ~~**Should placing an herb pot take time? (KC feedback #89, 2026-12-11), game designer, then KC.**~~
    → decided, see D52 (KC, 2026-12-09: M3 lite, plot-ladder prices, free first pot). Originally: Today a pot is 50 🪙, instant, no builder, and Undo takes it back (`placePot`,
    `src/game/pots.ts`). KC: it feels odd when nearly everything else that costs coins takes time.
    PM framing: seeds cost coins and are instant too; the line the game draws is **built things
    take the 👷 builder** (a 🪨 plot, the Well, the Hive), **bought things don't** (seeds). So: is a
    pot built or bought? **PM lean: built, a short builder job** (`[PLACEHOLDER: time]`), because
    it's the one thing put on the bed that skips the builder, and it becomes a choice against the
    Well or a 🪨 plot. Costs: herbs are already weak early (#26) and this adds a wait before a 1 h
    herb; builder jobs can't be undone (D16), so a pot would open details first (D37, +1 tap) and
    lose its Undo; D45's builder list grows to four lines; D46's 👷 would mark the pot button.
    **Game designer:** 2–3 options (instant as a bought item; a builder job; one bold), with the
    effect on herbs' early weakness (#26). Pots stay instant in the build until KC picks.
38. **Coins stop mattering after two weeks (KC, 2026-12-09), game designer, then simulator.** KC:
    "2 weeks is way too short." Casual and regular players finish every plot and Well level by days
    12–16, then pile up 12k–30k 🪙 at about 6k a day ([sim](sim/2026-12-11-pot-ladder.md)). Direction
    decided (D53): numbers first, price changes to existing sinks only, tested by the simulator before
    any new mechanic. **Game designer:** price changes for existing sinks (plots, Well levels, pots,
    seeds, the Hive), no nerfs to what players already own (D27). **Simulator:** do coins stay a
    choice for casual, regular and active players into weeks 3–4+? In progress. Open for KC after
    the sim: how long coins should stay meaningful (a target day), if numbers alone can't hold it.
39. **Pot price cap (2026-12-09).** D52 caps pots at 1,200 🪙 `[PLACEHOLDER: the 12 h 🪨 plot price,
    chosen to match the plot ladder; not tested exactly, the sim ran 50 → 300 and a steeper ladder]`.
    Revisit with #38's sink prices; one sim run can confirm when active players buy each pot.
40. ~~**Build details say each fact once (2026-12-09, KC feedback #94), artist.**~~ → specced (0601a47), built, see commit 2ac0dab. The clear-plot
    details repeat the verb (title and button), the price (cost box and button) and the builder (row
    and button). The pot branch's "Make a pot here" details copy them. PM lean: the head names the
    thing, the button alone carries verb and price, the cost box shows only when short (its coin
    line is the goal), the time moves to the button's subline or the head (amends D46's "time
    beside the button"; PM can amend). Artist: one spec for both details.
41. ~~**One look for a coin-short seed (2026-12-09, KC feedback #99), artist with #34.**~~ → specced (0601a47), built, see commit 2ac0dab (amended by D121: the coin bar goes). Ghosts for research-locked seeds stay with #34. A
    research-opened seed you can't afford is a short packet with a coin line (D43, D36); the next
    seed you haven't reached is a greyed teaser with none (rails 1B, D39). Both mean "save for
    this". PM lean: same dashed look and coin line; the teaser keeps only its greyed sprite, and
    opens its seed card when tapped, as #34 proposes for ghosts. Decide with #34, not separately.
    *(2026-12-10, PM, KC can override)* No longer waits on #34: KC hit it again (#114), and one look
    for "save for this" doesn't depend on where research-locked seeds come from. The artist specs it
    now; ghosts for research-locked seeds still wait on D29 (#63).
42. ~~**More thematic tutorial crops? (KC, 2026-12-10), game designer, then KC.**~~ → decided, see D66 (KC: A, keep radish, carrot, pumpkin); built in the tutorial, commit 13620e7. KC: radish,
    carrot and pumpkin "are fine but if theres something more thematic that would be ideal". Each
    crop must still teach its lesson (now; longer but worth more; walk away). Doesn't block the
    tutorial build (D62): the crops are data, so a swap is names, emoji and numbers in
    `content.ts`. Identity first, names last.
    **Designer (2026-12-10):** recommends A, keep radish, carrot, pumpkin, and carry the theme in
    the gift line (pumpkin flowers need bees); B (lettuce takes the radish's row) only if 🫜 shows
    as a box on KC's phone or an older Android; C, the Three Sisters, set aside (45-second corn,
    and the name needs care and credit). PM agrees with A. For KC: A, or B after the emoji check.
    [Proposal](proposals/2026-12-09-first-session-choices.md#which-three-crops-2026-12-10).
    **Decided (KC, 2026-12-10): A, keep radish, carrot, pumpkin,** with the gift line about the
    pumpkin's flowers needing bees ("that's a fun way to do it"). See D66 and #44.
43. **Tutorial placeholders (2026-12-10).** The gift's water `[PLACEHOLDER: 1 💧, sim-tested]`
    (D62); the gardener's gift line `[PLACEHOLDER: copy, PM and artist; see the brief]`; the
    gardener's look and emoji `[PLACEHOLDER: no master gardener exists in the build yet; distinct
    from 👷; the researcher may lean master gardener too, #35]`; plots 3–4 held (D64): the
    simulator's quick check confirms it removes the pumpkin stall (every profile plants it by about
    0:02) and T3 still passes ([sim](sim/2026-12-09-first-session-choices.md)). KC judges them in play.
44. **The step down after the pumpkin (KC, 2026-12-10), game designer, later.** KC: "pumpkin is kind
    of an exciting thing. fits the tutorial but going from yay awesome pumpkin! to 'an onion? a
    potato? ehh'. might just be me though." The tutorial ends on its most exciting crop, and the seeds
    that open next (peas, strawberry, onion, melon, potato) can read as a let-down. For the designer
    to look at with the crop-mix stage (T4 and crop jobs): what makes the first post-tutorial seeds
    feel like a step up, not down (the gift sunflower and the bees may already carry it). Not urgent;
    judge after KC plays the tutorial.
45. ~~**A better word than "drinking" (KC, 2026-12-10, feedback #123), game designer.**~~ → decided, see D78 (switch words amended by D89). KC: "I don't love
    'drinking'. Any better ideas?" The word sits in the Drink | Rest switch, the cups line (`💧 5 of 8
    drinking`), the Well's More info, the kind line and D73's state line. **Ask:** 2–3 sets for all three states
    together (drinking / napping / resting today). Napping (the well is short, not your choice) and resting (your
    choice) must stay distinct. Neutral language holds. Names last: a clearer test word is enough.
46. ~~**Is care a real choice? (KC, 2026-12-10, feedback #125), game designer, simulator if needed.**~~ → decided, see D82; **reopened as #55** (KC, batch 15). KC: "Giving
    extra water to a plant seems like 'yea duh I'll do that it's basically nothing'. Does it scale or grow?" It
    doesn't: a flat 2 💧 for +½ portion and a tilt to honey, once per gift (D50, P2). After the 5 → 2 💧 cut it
    breaks even or better for every profile ([sim](sim/2026-12-11-watering-worth.md)), so it's a solved pick.
    **Ask:** 2–3 options that make care a trade-off or set it aside (one bold), e.g. the honey tilt with no size
    bonus, a cost that competes with planting, care hidden until it carries a choice. Note the sim's "Mixed" label
    edge (Generous flips at weight 19).
47. ~~**A seed take that doesn't fit the pouch (KC, 2026-12-10, feedback #126), game designer.**~~ → decided, see D79. With 4 of 5 in
    her pouch, taking seeds gives 1 seed and gives up the whole gift (`seedsFromTap`, `lineSeeds.ts`). KC: "maybe
    taking seeds is all of them but if it's going to fill the pouch then the remainder can be the rest of the
    gift? Or is that just part of the choice. Seems feel bad." **Ask:** KC's option and at least one simpler
    one. PM lean: never offer a short take (the button shows only when all 3 fit, otherwise `Pouch nearly
    full` with a plant-first hint): no fractions and nothing to judge.
48. ~~**Test 2's scope: Grown influence in or out? (PM, 2026-12-10), KC.**~~ → decided 2026-12-10 (KC delegated; step 8 only), test 2 built and played, see D123. Step 7 (Grown influence) dropped, see D136. Test 2 was steps 7 (Grown plants pass
    their personality to neighbouring plots, pick and stick) and 8 (pairing, hybrid, hatch). PM lean: build 8
    alone and hold 7 until after test 2, because the sim found its layout payoff small (+1–4%) and the hatch is
    the feeling test 2 exists for. Keep 7 if KC felt the Grown stage was empty in test 1 (the plan's named
    cost). [Plan](plans/2026-12-09-bplus-playable-test.md).
    **Decided (2026-12-10):** KC delegated ("whatever you think is best"); the PM lean stands: test 2 is
    step 8 only (pairing, hybrid, hatch). Step 7 (Grown influence) waits until after test 2.
49. ~~**The Meadow's look (KC, 2026-12-10, feedback #120, #121), artist.**~~ → decided, see D81. KC: "They went from being cute in the
    garden to just a bunch of tiles." **Ask:** a mock where rooted plants keep their bed look (sprite at size,
    colour, face, name) so the Meadow reads as a place. It must fit 5–10 and stay plain enough to redo at the
    reskin. Include the 🌙 / 😴 marks' contrast on cream (#121). Before test 2: the hatch happens here.
50. **Go to seed and Let it stay: one verb or two? (PM, 2026-12-10, D29 slice), game designer, then KC only if
    raised.** D29 and B+ both assume two deliberate plot actions (🌾 Go to seed for a new kind, minutes; 💛 Let it
    stay for a friend, days), plus line seeds from mothers. Nobody has seen them side by side on one ready plant.
    **Ask:** the designer reconciles them (options, one bold, e.g. the seed track inside the friend cycle) and
    checks the ready popover's button count at 390 px. If the recommendation changes D29's two-verb shape, KC
    decides (it touches the heart). [Brief](briefs/2026-12-10-d29-progression-slice.md).
    **Update (PM, 2026-12-10):** slice 1 is settled without KC (D76: two verbs, they never share a plant in slice
    1). The question now belongs to slice 2, when every plant can both seed and be kept and the ready popover
    reaches five or six controls. Designer's default then: B, one `Let them stay…` door with both lengths; C as
    fallback. D (the seed track inside the Keep cycle) is recorded and recommended against by the designer and
    the PM; KC sees it only if slice 2's popover can't be fixed otherwise. [Proposal](proposals/2026-12-10-d29-slice-1.md).
51. ~~**The seed head on the plot, and 🌾 (PM, 2026-12-10, D76), artist.**~~ → decided: option A, the seed puff (spec a9c3c51, D131), built, see commit 354c25c. 🌾 is chives' emoji (`content.ts`). D76
    takes it off the Go to seed button (result first, no process icon). **Ask:** how a plant gone to seed looks
    on the plot while its head swells (a timer state beside growing / ready), without 🌾 or anything that reads as
    an herb. PM lean: chives keep 🌾. Before slice 1's build, not before test 2.
52. **Slice 2 flags from the D29 slice 1 proposal (PM, 2026-12-10), game designer, later.** Held for slice 2,
    not decided: Heirloom's free seed overlaps line seeds (designer's lean: Heirloom keeps the ribbon and gets a
    power line seeds can't give, e.g. a showy look); lettuce's parent (designer's lean: radish → lettuce, broccoli
    moves down the radish line; simulator checks the veg reorder); Boxes' late prices beside #38's candidate R
    (with #38's next run; the hold check itself is in Run 1, D77). [Proposal §5](proposals/2026-12-10-d29-slice-1.md).

53. **Closed (KC, 2026-12-10: "it looks fine now, close it"; fixed in 2ac0dab).** ~~What I can build: which part isn't centred?~~ (PM, 2026-12-10, KC feedback #129), KC.** KC: "Builder what can I
    build > plot still not visually centered. I brought this up many times now." Measured on a89a852: the plot
    row's text sits 15.5px below its hairline and 15px above the bottom edge, and the cost is centred to the pixel
    (Chromium and WebKit; 390, 1280, 1440; with and without Soil 2). **Ask KC:** is it (a) the cost sitting between
    the two lines and not level with `🪨 A plot`, (b) the 🪨 beside `A plot`, (c) on desktop, the popover hanging to
    the right of the builder chip and not centred under it, or something else (a screenshot with a circle)? Then the
    artist specs it and D88 applies. History: #106, #115, built 2ac0dab ([feedback log](ui/2026-12-09-kc-feedback-l3.md)).
54. ~~**Capitalisation and punctuation rules (KC, 2026-12-10, feedback #135), artist.**~~ → done: the artist's rules in style guide §4a and the audit, built in 2aca752. KC: "Buttons sentence case or
    camel case? Helper text sentence or all lowercase? Use periods or none at all?" **Ask:** a short table in style
    guide §4a for each kind of text (buttons, titles, tabs, chips, row labels, helper text and sublines, callouts,
    lock lines, toasts, need lines, a plant's words, screen-reader labels), then an audit list (file:line → fix)
    for one developer batch after the D78/D79/D82 merge. PM leans, not decisions: sentence case everywhere; proper
    names keep their capital; no full stop on labels and phrases; a full stop only on full sentences; the toast's
    lower-case hint after ` · ` justified or dropped. The artist decides (KC can override).

55. **Partly answered: test 2 hides care (D95); what care is for is still open with the designer.** **Care, again: what is it for, and does test 2 ship it? (KC, 2026-12-10, feedback #139, #140, #142, #144; reopens
    #46), game designer, then KC.** KC: "6 water still feels negligible especially after a couple of well upgrades …
    Still feels like an obvious choice", "'Until their gift ripens: bigger, more 🍯.' … Sounds like guaranteed honey",
    "Care feels weird that it disappears when you go to the meadow … The whole care thing feels like a miss to me
    tbh. I like the idea but maybe we need to revisit it." F1 (D82) is built and plays as the sim predicted: free once
    the Well grows. **Ask the designer (one pass, 2–4 options, one bold):** what care is *for* in a friendship, not a
    better number (the sim showed none exists). Every option must (1) work in the bed **and** the Meadow, or make its
    stop visible and reasonable; (2) not be a solved pick for one player across visits; (3) say plainly what it does
    (odds are odds; one gift or every gift); (4) show its effect in units the player has (D93), never portions; (5)
    keep the no-punishment promise (nothing declines if you skip it); (6) not deepen the honey shortcut (#32). Starting
    points already on file: F2 (a second care, Share a harvest), F3 (care grows the plant, not the gift). Worth
    weighing as the bold: care with no economy at all (a ritual the plant answers in words, D50's voice), or care tied
    to test 2's pairing. Simulator only if the pick needs numbers.
    **For KC now: does test 2 ship care?** Options: (a) F1 as built (a known miss in the test); (b) **hide care for
    test 2** (a flag; gifts at their base size, already checked against a plot by the care sim), the PM lean: test 2
    is for pairing and the hatch, and a verb KC calls a miss only adds noise; the cost is that kept plants have one
    verb fewer, which at ÷720 is minutes, not days (P3 was rejected for the real game for that reason, D50/D51, and
    this isn't a vote to drop care); (c) wait for the redesign before test 2 (delays the hatch). Care is a heart verb
    and D82 is KC's, so KC decides. [Feedback log](ui/2026-12-09-kc-feedback-l3.md) · [care sim](sim/2026-12-10-care.md)
    · [proposal](proposals/2026-12-10-meadow-tweaks.md).
56. ~~**The plot ladder: one smooth climb for all 11 plots (KC, 2026-12-10, feedback #136), game designer, then
    simulator.**~~ → built, see D99 (4d4aece). KC: "Clear plot timings feel weird. 10s, 20s, 45s, then boom 10m 30m. Check with designer and sim for
    all unlock levels." Today (`PLOT_UNLOCKS`): 5s/10 🪙 · 20s/30 · 45s/60 · **10m/40** · 30m/80 · 1h/150 · 2h/300 ·
    4h/500 · 8h/800 · 12h/1,200 · 16h/1,800. The price dips at the 10m step, and since D64 the 20s and 45s plots open
    after the tutorial, when they're too short to notice. Pots (D52) and the Well were matched to this ladder. **Ask:**
    the designer proposes one ladder (time and price per step, what session each belongs to, how it sits beside the
    Well, the pots and the Hive's 10m); the simulator runs it against today's on the 5-minute, hourly, daily and
    plots-first profiles, days 0–7. Not blocking test 2. Numbers stay `[PLACEHOLDER]` until KC picks.
57. **Decided: D96 (yes, next session, Meadow first).** ~~Speaking in the garden: bring D51's option B back? (PM, 2026-12-10, KC feedback #151), KC.** KC: "I thought we
    were doing the plant text on the garden itself? Was that too hard and punted …?" D51 put B in Stretch with a
    revisit "when KC has played A"; that's now. The Meadow field (D81) has room around each plant and no harvest tiles to
    cover, which removes D51's main objection there. **PM lean:** next session, a thin B **in the Meadow first**: one
    greeting per visit, one bubble at a time, fades on its own; the bed later, if the Meadow version earns it. KC: yes,
    no, or the bed too?
58. **Decided: D98 (rename edits in place).** **Answered by KC (2026-12-10), now with the artist:** "it just jumps the ui a lot and feels disconnected. i press the pencil and something else shows up, not near my cursor or eye at all. i know this is a tricky thing to get right, ive never really seen it done well so im not sure. maybe a pop up dialog but thats intrusive but solves the issue but creates another". **Rename: which part feels clunky? (KC, 2026-12-10, feedback #145), KC, then artist.** KC: "Edit plant name ui
    feels clunky. Just me?" Rename has been touched three times (#27 pencil, #81 field width, #124 Cancel), each built,
    never looked at as a whole. Seen on 58921c8: on a phone the ✏️ adds a full-width field under the name (which still
    shows), then a Save + Cancel row, pushing the popover down ~150px; on desktop the ✏️'s focus ring sits on the name's
    last letter. **Ask KC (D88):** (a) the name shown twice, (b) everything jumping down, (c) two big buttons for a
    one-word edit, or something else? PM lean for the artist after: edit in place (the title becomes the field, same
    size, small ✓ / ✕), nothing moves; the same for the garden's name.
59. **Decided: D106.** **Partly decided (KC, 2026-12-10): the currencies are always capitalised, mid-sentence too (Coins, Honey, Notes). KC: "i disagree on the currencies. i think those should be capitalized even mid sentence." The rest is with the artist.** **The game's glossary: which words are names, which words we use, and icon + name (KC, 2026-12-10, feedback #158,
    with #155, #156, #157), artist proposes, KC decides.** KC: "All proper nouns need to be analyzed when it means
    something in the game. Not flagging any of these as must fix, flagging as needs decision or consideration on
    rule." The case rules (#135, style guide §4a) and the full copy sweep say *how* to write a word, not *which* words
    are names or which word we use for a thing. The artist writes a short glossary in the style guide and an audit
    (file → fix) covering: (1) **capitals**: currencies, places, stages, states, plant kinds, personalities, the Well;
    PM lean: one of a kind in your garden is a name (the Well, the Hive, the Almanac, the Meadow, your garden's and
    plants' names), things you have many of are ordinary words (plot, pot, radish, seed, gift, coins, honey, notes),
    so **not** `Notes` mid-sentence; states and stages mid-sentence the artist's call (PM lean: ordinary words), and
    `The Meadow` title → `Meadow` like the other places; (2) **vocabulary**: cups / seats (#155, PM lean: no metaphor,
    "the Well has water for 5 awake"), short / dry (#156, same fix), crop / plant / harvest, gift, keep / kept / stay,
    the Hive's rail line (#157, second report of D85, PM lean: the state `Waiting for flowers`, not a verb); (3) **icon
    + name**: PM lean, both in a sentence (`the 🪨 rocky ones`), the icon alone on counts, tags and chips (`−25 🪙`),
    with an audit. Starts from the swept text (the copy sweep has just changed the wallet words, the water line and
    the box heads). One developer batch after KC decides; the Hive line's after-screenshot goes to KC (D88).
60. **Decided (KC, 2026-12-10, round 2): Q2, a small drawn heart inside the packet's top-left corner, everywhere. (Look B was built, then rejected by KC as too loud.)** **The 💛 keep mark on a seed packet: where and how it's drawn (PM, 2026-12-10, KC feedback #165), artist proposes,
    KC picks.** KC: "feels off center in the circle and … like its covering too much of the seed packet. Not sure
    smaller is the right solution though." The 💛 emoji doesn't centre in the 26px rose disc (`.keep-mark.packet`), and
    the disc overhangs the sprite's top-left. PM lean: off the sprite (the packet's edge as a small rose tab or seal, or
    the price row's free side) and a drawn heart (CSS or SVG) that centres. One mark for the packet, the seed card's
    inline disc (D103) and a keepable hybrid's seedling packet (D105). Two looks in the hatch spec's packet section
    (test 2 changes the packet), measured at 390 and 1440 on `Kept friend`.
61. **Decided (KC, 2026-12-10): look A, untilled soil with pebbles scattered all over; KC: make the centre rock larger.** **The 🪨 plot's look (PM, 2026-12-10, KC feedback #164, D110), artist proposes, KC sees it.** Soil with rocks on
    it, clearly part of the bed and clearly different from the fenced More land; one or two looks at 390 and 1440 on
    `After tutorial`, including a selected and a cleared-in-progress 🪨 tile. After the hatch spec; built after test 2
    merges (bed tile CSS). D88: KC sees the before and after.
62. **Decided: D120 (KC, 2026-12-10), built.** ~~**A bottom tab bar on phones instead of scrolling? (KC, 2026-12-10, feedback #180; would change D47 for phones),
    artist proposes, KC decides.**~~ → decided, see D120; built, see commits 0b41d43, c338b2e, 11d1aeb (spot-check 14e904e). KC: "Many mobile apps have a toolbar on the bottom to switch between. I think id
    prefer that over the up and down scrolling. Would that work for us?" PM: yes, it can work. It's medium-large, so
    it's designed now and built after test 2 and the glossary batch (D119). The artist brings 2–3 options at 390 and
    360: which tabs, whether the bed stays visible, what happens to the rail's status lines, tap counts against today,
    tablets. KC picks from the mock. [Brief](briefs/2026-12-10-phone-tab-bar.md)
63. **Decided (KC, 2026-12-10): (a). A plant from a line seed shares its parent's personality, and the packet and the plant show it ("Generous, like Maple"). Test 2 stays on two personalities (Generous, Eager); KC: "a is fine for now that i understand the state". Designer's (d) (add Curious) noted for later.** ~~**Should a plant from a line seed always share its parent's personality? (PM, 2026-12-10, KC feedback #175), KC.**~~ → decided (a), built, see commit aa7251f (the Undo re-roll fix: D115, 3e988e6).
    KC: "I get generous every time. ii thought it was randomly generated?" A fresh plant's personality is a real 50/50.
    A line-seed crop always takes the rooted parent's (plan step 6), so after one Generous plant roots, every keep from
    their pouch is Generous too, and with two personalities that looks fixed. (The Undo re-roll is a bug and is fixed,
    D115.) **For KC:** (a) keep it: families share a personality, and test 2's pollinating (1 in N seedlings gets any
    personality) is the way to a new one; the keep moment says where it came from (`Generous, like Maple`; artist's
    words); (b) a line seed passes its personality on most of the time, not always (designer sets the odds); (c) line
    crops roll fresh like any plant (the line keeps only its colour and bonus). **PM lean: (a)**, because it makes
    pollinating matter, and the fault KC hit is that nobody could see the rule, not the rule itself.
64. **Decided (KC, 2026-12-10): the designer's recommendation, pending the simulator, see D129.** **Partly answered (KC, 2026-12-10): "i think its a test speed then": at 60× (12 min) pollinating felt like come back later, so the 12 h design time stands; the hybrid crop and hatched stages still go to the designer.** ~~**The pairing leg's times, and what a same-kind seedling is (KC, 2026-12-10, feedback #183, #184; D124), game
    designer, then KC.**~~ → decided, see D129 (sim follow-ups D130, reruns done; not built until D29 places the pairing leg). KC: "I feel like hybrids should take longer to grow? It's a later game feature so the same
    pumpkin + pumpkin hybrid should be more than just a pumpkin? Same with growing/maturing. I feel like time table
    should be longer on everything for this leg of the system" and "The 1 minute pollinate feels negligible. I feel
    like it should be a wait and come back action." Today (all `[PLACEHOLDER]`): pollinating 12 h design (one gift) →
    1 min at ÷720; the hybrid crop 1 min real time (faster than a pumpkin's 5m), a pumpkin's value, 2× its water; a
    hatched plant's keep stages a radish's (56 h → 7 d); a same-kind seedling is a plain crop of its kind with its own
    colour and personality. Two readings, PM thinks both hold: (a) the design times are too short for a later-game
    leg; (b) ÷720 squashes any wait into "stay here". The designer: design times for pollinating, the hybrid crop and
    a hatched plant's stages; the test pace for the next play with pairing; 2–4 options (one bold) for "more than just
    a pumpkin", sideways where possible, no player maths. Out of scope: level-2 hybrids, new kinds, the Well. Feeds
    D29's placement of the pairing leg (D124). **For KC (optional, any time):** set the dev `Pairing` pace to 60× (12
    min) for one pollination; if that feels like come-back, it's mostly (b).
    [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
65. **Repo visibility for the alpha (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") GitHub reports `kcdrez/garden-web-game`
    as public; CLAUDE.md says private. Design docs, KC's feedback log and `monetization-ideas.md`
    are readable today, and a LinkedIn post will send people looking. Options: (a) keep public and
    host on GitHub Pages from it; (b) make it private and publish only the built files (a second
    public repo for Pages, or a host that deploys from private repos); (c) private, hosted on KC's
    site. PM recommends (b) or (c). Check GitHub's plan rules for Pages on private repos at the
    time. [Brief](briefs/2026-12-10-alpha-launch.md)
66. **The alpha's URL (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") Saves live in localStorage, which belongs to the URL's
    origin, so the first URL is permanent in practice: moving later wipes every tester's garden.
    Options: (a) `kcdrez.github.io/garden-web-game/` (needs a Vite base path; saves tied to GitHub's
    address); (b) a subfolder of KC's site (shares origin and storage with the rest of that site);
    (c) a subdomain of KC's domain, served by any free host. PM recommends (c): the host behind it
    can change without losing saves. [Brief](briefs/2026-12-10-alpha-launch.md)
67. **Save policy for testers (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") Today `migrateSave` (`src/game/migrate.ts`)
    starts fresh for saves before v20, and the tutorial adds a save version. Options: (a) every
    save change ships with a migration from launch on (developer cost on each bump); (b) resets
    allowed behind a visible "Alpha: your garden may reset" notice; (c) both: migrate by default,
    reset only when a migration costs more than it's worth, announced in game ahead of time. PM
    recommends (c), launching on the tutorial's save version. A reset brushes the no-punishment
    promise, which is why this is KC's call. [Brief](briefs/2026-12-10-alpha-launch.md)
68. **Analytics for the alpha (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") About 10 events, each tied to a question
    (tutorial step reached and drop-off, return after a timer finishes, time between visits,
    day 1/3/7 return, crops planted). Tools: (a) PostHog free tier (events, funnels, retention);
    (b) Umami or Plausible (cookieless, simple, thin on funnels); (c) Google Analytics (overkill,
    needs consent). PM recommends (a), anonymous and without personal data. LinkedIn brings EU
    visitors, so a privacy note and possibly consent must be settled before wave 2. Pricing and
    consent details are unverified; check at the time. [Brief](briefs/2026-12-10-alpha-launch.md)
69. **Dev tools for testers (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") The dev panel (`src/ui/dev/DevPanel.tsx`: clock
    speed and skips, pace, give, reset) shows for everyone. PM recommends showing it only with a
    URL flag (e.g. `?dev`) and marking any save that ever used it, so analytics can leave those
    out. Alternative: keep it visible for testers (KC: "possibly keep dev tools"), which lets them
    skip the waits the test is meant to measure. [Brief](briefs/2026-12-10-alpha-launch.md)
70. **A feedback channel (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") PM recommends one quiet "Tell us something" link
    to a free form, in a corner, never a popup. `[PLACEHOLDER: form tool and wording not chosen]`
    [Brief](briefs/2026-12-10-alpha-launch.md)
71. **A `player-insights` agent (2026-12-10), for KC.** (parked by KC, 2026-12-10: "ignore alpha launch action steps rn") Proposed narrow scope: owns the tracking
    plan, reads the data, writes short reports in `design/insights/`, triages written feedback
    into the backlog and bug list for the PM, and compares real pacing with the simulator's.
    Proposes, never decides. PM recommends creating it once wave 1 has data, not before.
    [Brief](briefs/2026-12-10-alpha-launch.md)
72. ~~**Lock lines: one pattern (KC play test 2026-12-10), for KC.**~~ → decided, see D140 (B, accepted on KC's reply). Originally: The Meadow's `A home for plants you keep, once
    they're ready to move.` reads as info, while every other lock line says how to open. PM recommends (B): line 1 is
    always the 🔒 condition (`Opens when …` / `Opens with …` / `Needs …`, one hop, #33), and an optional line 2 (muted,
    one sentence) says what the place is for. Meadow: `Opens when a plant you keep is ready to move.` + `A home for the
    plants you keep.` Alternatives: condition only (A); a preview card (C).
    [Brief §a](briefs/2026-12-10-playtest-consistency.md)
73. ~~**Wallet popovers: one rule (KC play test 2026-12-10), for KC.**~~ → decided, see D141 (A, Coins → Seeds, accepted on KC's reply). Originally: The Honey and Notes links weren't removed. They
    hide while the Hive or Almanac is locked, a check carried over from #51 that nobody decided (D109's note says
    "whenever the Hive is on the rail"). PM recommends (A): one link each, always shown, to where you get more. Water →
    Well, Honey → Hive, Notes → Almanac, **Coins → Seeds** (amends D109's "Coins none"). Alternatives: links only to
    open places (B); no links (C). [Brief §b](briefs/2026-12-10-playtest-consistency.md)
74. ~~**Helper text and "What's this?" (KC play test 2026-12-10), for KC.**~~ → decided, see D139 (KC: A, the about line). Originally: PM pushes back on a toggle per tab: new
    players don't open toggles, it's a second disclosure beside `More info ▸`, and D23 asks for state shown, not
    explained. PM recommends (A): one always-visible "about" line per place, the same sentence as #72's line 2. "I've
    played before" stays in Stretch. Alternatives: KC's toggle (B); tap the place's title for a popover (C).
    [Brief §c](briefs/2026-12-10-playtest-consistency.md)
75. ~~**Browser tab title (KC play test 2026-12-10), for KC.**~~ → decided, see D142 (B, accepted on KC's reply; Next session). Originally: Today it's always `Garden` (`index.html`), so the back
    history from #29 reads `Garden` five times. PM recommends (B): `Hive · Sunny Patch` (place first, because tabs cut
    off from the right), tiny, Next session. A ready count in the title goes to Stretch with web push.
    `[PLACEHOLDER: exact format, artist]` [Brief §d](briefs/2026-12-10-playtest-consistency.md)
76. ~~**Blocked taps: one behaviour (KC play test 2026-12-10, consistency audit item 1), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: Some disabled
    controls wiggle, some do nothing. Artist recommends (B): every blocked tap answers the same way, a soft shake and
    the reason. Alternatives: disabled is silent and only normal-looking things shake (A); nothing shakes, a callout
    only (C). Small. [Audit §1](ui/2026-12-10-consistency-audit.md)
77. ~~**Tile pills: what they say (KC play test 2026-12-10, audit item 2), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: Six white pills mean four different
    things. Artist recommends (B): a bottom pill holds a number only (gold for a gain, paper for a cost); drop `Plant`,
    `🌱 Soil 2` and `After 🎃` (the ghost sprite, the 🔒 / 🪧 sign and a tap say it). Alternatives: one look per kind
    (A); no pills, a quiet bed (C). Small. [Audit §2](ui/2026-12-10-consistency-audit.md)
78. ~~**The rocky plot's tag `Clear · −n 🪙` (KC play test 2026-12-10, audit item 3), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: Artist recommends (1):
    `−25 🪙` at every width (the rocks say "clear"). Alternatives: `Clear −25 🪙` (2); `Clear` (3). Small.
    [Audit §3](ui/2026-12-10-consistency-audit.md)
79. ~~**Buttons and tags never wrap (KC play test 2026-12-10, audit item 4a), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: Artist recommends yes: one
    line always, an ellipsis if it overflows, shorter words rather than a second line; only prose wraps. Fix list
    W1–W8 (the selected `🍓 Strawberry` on the Seeds rail, the ready tag, kind tabs at 360, and others). Item 4b, the
    `Need N 🪙` part, is decided (D143); whether `Well too small` and `Need a 🪴 pot` also leave the rail goes with
    this rule. Small. [Audit §4](ui/2026-12-10-consistency-audit.md)
80. ~~**Links that start with an icon (KC play test 2026-12-10, audit item 5), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: Artist recommends (A):
    underline the words only, never the icon or the space after it. Alternatives: a `›` chevron and no underline (B);
    a soft chip (C). Small. [Audit §5](ui/2026-12-10-consistency-audit.md)
81. ~~**The Almanac's layout (KC play test 2026-12-10, audit item 6), for KC.**~~ → decided, see D144 (KC: the artist's recommendation). Originally: KC: "busy, and lots of whitespace".
    Artist recommends (B), the shelf: one chapter open at a time, with A's tidy row rules inside it. Alternatives: a
    tidy list (A); covers you tap through to a chapter page (C, bold). PM note: D132 already picked the shelf for the
    research tree, so B here is the same design and may need only KC's nod. The build waits for D29 slice 1, which
    changes the Almanac's rows. Medium. [Audit §6](ui/2026-12-10-consistency-audit.md) ·
    [research tree](ui/2026-12-10-research-tree.md)
82. **The Well's first upgrade: when, and how long (KC play test 2026-12-10), for KC.** (parked by KC, 2026-12-10:
    "hold for now") KC: "Well getting bigger is only 2m. Seems short as this upgrade will likely come after a few
    days." Designer recommends C′: start the well at a casual player's night, drop the minute-long early Wells, and make
    the first upgrade an hours-long build around days 3–5; B (hours, not minutes) is the fallback, A (keep it) the
    control. Also open there: whether the Well and friends sit off the spread (intended path §1). **Depends on D138:**
    the simulator's lever runs leave the Well alone so the two aren't tuned against each other; C′ gets its own run
    once those land. [Intended path §4](proposals/2026-12-10-intended-path.md) ·
    [sim](sim/2026-12-10-well-and-unlock-timing.md)
    - **2026-12-10: no longer parked (PM call, KC can override).** KC let #89 reopen it, and D174 hands it a job: later
      day-1 visits fit a long crop only ~70% of the time and T2 fails, because a 5 💧 batch is far from the onion's
      14. The question is now "the Well's ladder and the batch size", for the mid game, not the first hour. Options on
      the table: C′ (Desmond's earlier pick), B from the [dry-well proposal](proposals/2026-12-10-dry-well.md) (Well
      levels raise the flow; it failed D171 check 1 and may be a solved pick, so it needs its own fix), and the batch
      size itself (D27's Water lore lever). Next session: Desmond proposes, Simon scores T2 / T9 and D171, after KC's
      next playtest of E. Core loop numbers (D18, D27), so KC sees the pick at review.
    - **2026-12-10, KC's input (D175 item 3):** "Water bigger batches feels like it should be a well upgrade no
      research" and "maybe well needs an early upgrade to speed up water rate". Desmond includes "the batch size lives
      on the Well (a building upgrade, not Water lore)" as an option.
    - **2026-12-10 (D177 item 2): folded into #91.** The Well's flow and batch size are answered inside the core-loop
      proposal, not a separate pass.
83. ~~**Play test 2026-12-10, phase 2: the PM's five calls (2026-12-10), for KC.**~~ Decided: D154. (a) Researcher chip jumps, builder
    chip opens a list. PM recommends keeping it: both go to their work, and the Almanac is the researcher's list. (b) Tapping
    away from a name field: PM recommends cancel (amends D98; phones have no cancel today). (c) Moving a plant to the
    Meadow: PM recommends going there, the newcomer glowing. (d) Copy rules: a capital after every ` · ` (PM reads
    KC's "capitalized" as `· gifts`, since the currencies are already capitalised, D106); alternatives are "or", never
    "and"; "or" lists drop the commas (`192 🪙 or 16 🍯 or 16 📖`, as the seed card already does). (e) Final words for
    the Notes line, `Full-grown in:`, Dig up, and the herb pot's pause note; herb harvests get Undo (designer to confirm).
    Small overall. [Brief](briefs/2026-12-10-playtest-phase2.md)
    **Update (2026-12-10):** e′ (herb Undo) and (e)'s Dig up line are decided by D150 (KC's words; the herb pot note
    follows `Snip`). KC asked for the reasoning behind (a); it's in the brief's (a), "KC asked". (a)–(d) and the rest
    of (e) are still open.
84. ~~**The one rest state's word: `Resting` or `Dormant`? (KC, 2026-12-10; after D148), for KC.**~~ Decided: D153. KC: "call it
    dormant anyways or keep resting?" Designer's view: `Resting` (warm, already the switch's word, D89); `Dormant`
    is planty but colder, and close to "dead" for some players, and fits best when it's the Well's doing, which is now
    only a subline. KC is answering. One string either way; the D148 build doesn't wait on it.
    [Proposal §2](proposals/2026-12-10-phase2-friends-herbs.md)
85. **Is snipping an herb ever worth it? (KC, 2026-12-10; after D150), simulator, then KC.** An herb sells for 6 🪙
    against an hour without its help on up to four plots, so snipping may be a solved "never". The simulator is
    checking it ([herb snip](sim/2026-12-10-herb-snip.md)). If it is, the fix is the snip's value (numbers), not a new
    rule (D150). The Snip rename and its Undo don't wait on this.
    **Parked (PM, 2026-12-10):** herbs are hidden behind a flag (D167 item 1); this comes back with herbs.
86. **Which plant does each Relative come from, and how is the step framed? (KC, 2026-12-10; D159 part 2), game
    designer, with D29 slice 2's design pass.** Revisit [tech tree §3](progression/tech-tree.md)'s relative_gives so
    pairings are botanical families where possible (radish → broccoli and rose → apple already are; sunflower →
    lavender, lettuce → marigold, eggplant → basil and others aren't). Also: should the fiction change, for example
    cross-pollination by visiting bees, or seeds traded with a neighbour later? Options with a recommendation; keep
    the unlock order's pacing or flag what moves. Input: the simulator's
    [seeding choice](sim/2026-12-10-seeding-choice.md) run.
87. **Does a hybrid's rules ever follow a kind, and whose? (PM, 2026-12-10; D165), game designer, when the second
    hybrid is scoped (pumpkin × sunflower, test 3).** D165 puts every hybrid in its own tab but keeps a rule kind per
    hybrid. Open: does a flower-ish hybrid go to the Hive, does a fruit-ish one regrow, can one be an herb in a pot?
    Rule kind = the parent whose behaviour it carries (first-hybrids option B), a fixed kind per pair, or a new
    hybrid kind with its own rules? Not blocking D165's build: radish × pumpkin behaves as a veggie either way.
88. ~~**Option C: does every new system arrive through a friend, with a story? (KC, 2026-12-10; D166, D167 item 5),
    game designer, then KC.**~~ → decided, see D176 (KC: story B; its build waits on #91). KC liked C most in principle: "to make things feel real and enhanced not just mechanics
    smushed together. whatever answer we go with should be a story of some kind." KC is open to changing, adding or
    removing mechanics completely, as long as the heart (plants that feel like friends) stays true. The designer
    proposes it for D29 slice 2's design pass: which systems arrive through which plant and when (e.g. the Almanac
    when your first friend is Grown, going to seed when they move to the Meadow), whether day 1's core four (Hive,
    Almanac, 📖 notes, the first friend; D26, D32, D62, D160) re-space, what fast players do while they wait, and what
    the hidden herbs and clover come back as. Each new mechanic names its day per player type and what it competes
    with (D167 item 6). Core direction, so KC decides. Big if taken whole; a full re-sim. [Review §6 C](reviews/2026-12-10-mechanic-density.md)
    **Proposal in (2026-12-10, c234798):** [story progression](proposals/2026-12-10-story-progression.md). The designer
    recommends story option B, "a garden that grows from friends" (📖 notes only from friends' gifts, a friend's first
    gift is a related seed in place of going to seed, Grown gives a trick), shipped in halves, act 1 (B-1, medium) as
    KC's next playtest. Taking it reopens D26 (Almanac with the Hive), D32 (Let it stay), D76 and D160 (going to seed
    and its gate), D29's seed track by seeding, and slice 1's built seeding code; and it clashes with the Grown stage
    proposal's G2 (first seeds at Grown), so Grown's job is one choice. B-1 touches only D26 and D32. B item 6 waits
    on this (D169).
    **2026-12-10 (D175 item 1):** KC's second-batch note ("no new goals", the flat ramp) is the evidence for this call.
    It goes to KC as one decision with the D174 rebuild, once #90's targets are in; the objective list is an option
    inside it. Desmond's pass also takes "the Bees knobs live on the Hive" (KC's note).
89. ~~**The dry well: what does a player do when the water's gone and they still want to play? (KC, 2026-12-10;
    playtest phase 4, D170 item 1), game designer and simulator, then KC.**~~ → decided, see D174 (team pick under
    KC's delegation; KC reviews at the next playtest). KC: "I have money but no water and nothing
    building/growing. Feels bad cuz I want to play the game but the game is literally stopping me from doing it. Id
    probably quit if this was real." The well starts at 24 💧 (D18) and adds 5 every 15 minutes; coins can't become
    water. Desmond draws options (one bold) for ending a session on a promise, not a wall; Simon measures dry-and-idle
    minutes per profile and the first-hour planting mix (KC's peas note). Core loop (D18, D19, D27 are KC's), so KC
    decides. **For KC now, one question:** may the options reopen the Well's ladder (#82, parked)? PM recommends yes:
    the Well is the water, and #82's sim already found its early levels are coin sinks that don't help the players
    they're bought by (a bigger well doesn't refill faster, so it can't fix a dry first hour as built).
    [Brief](briefs/2026-12-10-dry-well.md)
    - **2026-12-10, KC:** yes, the options may reopen #82. KC asked that goals be defined before solutions; Desmond's
      [proposal](proposals/2026-12-10-dry-well.md) Part 1 holds them. **KC confirmed the restated goals (§1.7):** a
      player who keeps tapping short crops and runs dry is the game pacing them (D19), not a failure, as long as a long
      crop really fit; T1/T2 target players who plant long when it fits, plus the new T9 "fit" target. Desmond now
      recommends option E (the gardener's tutorial gift water, ~16 💧); Simon is running it. The fix is still KC's pick.
90. **Goals and the gradual ramp: what is the player's next goal, who tells them, and how do the waits grow? (KC,
    2026-12-10; playtest phase 4 second batch, D175 item 1), game designer and simulator, then KC with #88.** KC: "stuck
    just doing the same thing over and over waiting for more water and no new goals have been set up or described to
    me"; the waits should ramp "1s, 5s, 30s, 1m, 2m, 5m" until the player chooses to leave, where today it's "do a
    bunch of stuff, then you're done for a while"; maybe an objective list; a line between the master gardener
    explaining and discovery. Desmond writes the targets first, Simon measures today's ladder and E's, then #88 goes to
    KC as one decision with this as its test. [Brief](briefs/2026-12-10-goals-and-ramp.md)
    **The question for KC (with the rebuild, once the targets are in):** "Your 'no new goals' note is what story B is
    for. Do we build story B act 1 next (each new system arrives through a friend, the gardener names the goal and
    leaves the how to discover), or keep today's systems and add only an objective list?"
    - **2026-12-10: KC chose story B (D176); the follow-up is #91.** KC's note overturns the [goals-and-ramp
      proposal](proposals/2026-12-10-goals-and-ramp.md)'s restated R2, which dropped the 0–3 and 3–10 minute bands
      because the tutorial "fails them by design": the ramp starts fast from the first second, tutorial included (KC:
      "right now the tutorial loop is poor. 10s, 45s, 5min is huge"). The tutorial (D62) is reopened for pace. #90's
      other targets carry into #91's goals.
91. **The core loop and its expansion: what the core loop is, and how it grows in breadth and depth, with a ramp that
    starts fast from the first second (KC, 2026-12-10; D176), game designer and simulator, then KC.** KC: "im concerned
    by moving things over to this that you dont get a fast loop that progressively gets slower. is that in the design
    cuz i missed it if so. right now the tutorial loop is poor. 10s, 45s, 5min is huge and waiting for water sucks.
    those need to be decided early what the core loop is and how it expands outwards both in breadth and depth. i
    think theres potential". Goals first: Desmond defines the core loop, its breadth (new things to do) and depth (the
    same things growing), and a wait ladder that starts in seconds, tutorial included (overturns #90's restated R2);
    then options. Simon's water-rhythm run (D177 item 1) and #82 (D177 item 2) feed it. Core direction (the core loop),
    so KC decides. Story B's build (D176) waits on it. [Proposal](proposals/2026-12-10-core-loop.md) (in progress) ·
    [brief](briefs/2026-12-10-core-loop.md)
    - **2026-12-10, KC on Part 1:** the target ladder is "good in theory", with one change: **several ladders, offset.**
      KC: "i think there needs to be multiple wait lengths. so crops follow that track, research follows that track
      but on a different point, building same thing but at a different stage." **The water rule is confirmed:** "good in
      principle. go for it" (water may set the pace, never stop the garden; narrows D15). New idea for the tutorial:
      "i wonder if plot 1 is something you unlock as the first initial action. so they all start with rocks and plot 1
      is like 3s just to show how it works?" Desmond folds both into the proposal; Simon checks.
    - **2026-12-10, KC on the #91 package (verbatim):**
      - Hive: "Is the beehive actually doing anything? It just seems like another delayed currency. Why not just have
        it cash out like coins? Thematically I love it but mechanically feels annoying. 'Just give me the thing
        already'. queueing up and having finite amount you can get simulteanously feels like the intention, just unsure
        as a player"
      - Builder and book: "if we avoid 'I keep my builder and book busy'. then why have it? is it surving another
        purpose for the game?"
      - Tutorial: "Clear plot 1 / Radish loop 2-3x / Clear plot 2 / Carrot 2-3x / Clear plot 3 / *maybe do
        radish/carrot loop 2-4x here instead / Pumpkin 2-3 / Then the gift and the bees. its rewarding in games to get a
        lot of stuff (see borderlands or diablo). push a button get one thing is boring (relative). pushing lots of
        things getting lots of things is fun. ideally youre running 2-3 plots in the first 5 minutes and you get that
        dopamine hits of lots of things flowing fast (need to define what 'fast' actually means though) plant...wait a
        few seconds...pop harvest...plant plant...wait...pop pop harvest harvest...plant plant build...pop...plant...pop
        pop...harvest harvest...plant plant build...new thing! (arbitrary). we need to hook the players. make it
        rewarding fast. ogame does well too for s1"
      Not decided yet: Desmond revises the package.
    - **2026-12-10, KC on research and how a track joins (verbatim):** "another feeling is the current game research. i
      finally get enough honey and yay gunna get a cool new thing!!....oh...in an hour...ugh. ogame has each new thing
      start fast and rewarding. thats the pop pop dopamine theme i want to keep for s1-2 ogame: fast mines in s1...run
      out of mats / fast research in s2, couple of mines...out of mats / fast shipyard in s3, couple mines...done / etc.
      not all tracks in ogame are like that but the first few sessions are." So each new track starts at the bottom of
      its own ladder when it joins (fast, rewarding), rather than joining at a long offset.
    - **2026-12-10, KC confirms round 5 (verbatim):** "yea thats what i meant earlier. each new thing starts at the start
      of the track. theyre not all linear so research will catch up and surpass plants for example but the start should
      be fast on nearly all tracks until mid game basically or an intentional point."
    - **2026-12-10, KC steps back before approving #91 (verbatim):** "one thing i want to think about if not already: im
      not convinced the whole flow of grow plants, get honey, promote to meadow is a good hook. the parts ive loved about
      the game has been the meadow, the rest has been fine. the bee flying around, the pairing, the little bounces of the
      plants are already cute and only place holder. growing plants is fine. im wondering if we switch gears a bit and
      double down on the fun cute rather than the chore. id like to get desire's take on it to see whats salvagable or if
      we go with this new plan or switch or what." #91's build is on hold; Desmond gives a take first.
    - **2026-12-10, KC on Desmond's cute-first take (verbatim):** "1. kind of all of it. i find myself just being like
      'how do i get to the meadow as fast as possible. their little sayings are adorable 'i found a thing yay me!'
      'thanks for helping me grow roots!' or whatever they say; thats so simple and one of my favorite parts / 2. it
      feels like in phase 1 plants are just a means to a currency in phase 1 and then get promoted to the real game /
      yea i think a meadow start as a POC is a good idea." **KC decision:** build the "Meadow start" proof of concept
      ([cute-first](proposals/2026-12-10-cute-first.md)) and play it before any economy work. #91's build stays on hold.
      The 4173/4174 play builds are retired.
    - **2026-12-10, PM (D178):** paused by #92, KC's plant-friend vision. The ladder, offset tracks and water rule carry
      over; the crop → coin → honey loop waits on #92.

92. **A new vision: a plant-friend game (KC, 2026-12-10, after starting the Meadow start POC), KC's words verbatim.**
    "im leaning more and more towards this idea. im envisioning a master gardener like prof oak in pokemon 'i have 3
    seeds, pick one' and you plant it and within the first few minutes it sprouts, gets a name, has little dialog. you
    'feed' it, do tasks for/with it, etc. then you get a second seed and do the same thing but its a pumpkin instead of
    a corn so the activites are different in some way. then the first graduates to meadow and theres more tasks to do
    and take care of, etc. then you can breed them, color coordinate, get personalities, their quotes changes based on
    their personality 'spicy' ones have more spicy sayings. and thats the whole game. can still have more terrain types
    later, can have weather and the plants react differently. neighbors still can be a thing, breeding for colors can be
    a thing, etc. feels kinda like a tamogotchi, kinda like pokemon breeding. the things to do with your plant friends
    are what will make or break it so we need to think hard on what those can be. and a late game collection game might
    be lost after you get 2-3 graduated so need engame activities interesting too"
    Next: Paige briefs it; Desmond works out goals and the activities with plant friends, and the endgame. The Meadow start
    POC keeps running as KC's test of the feel. Core direction, so KC decides.
    - **2026-12-10, PM:** [brief](briefs/2026-12-10-plant-friends.md) written. What it pauses and what carries over:
      D178 (PM call, KC can override). Desmond's goals and activities next.
    - **2026-12-10, KC on Desmond's proposal (ce23654):** first week shape A (D179); endgame E1 with a visible lineage
      (D180). Still open: round 2 (breeding depth, reveal pacing, a spend currency, the "how rude" greeting; triage
      D181), then KC on whether breeding depth is the core hook, then the PM cuts the slice.
    - **2026-12-10, KC on the red/yellow/blue POC (7ee5ae2):** the Looks slice goes ahead, generative first; patterns
      are a steerable dial; folk forms later (D182). Nursery spots and pace: D183. Still open for KC: whether breeding
      looks is the core hook (after playing the slice), the huff (H1 vs KC's "mad then warm"), the currency (C2), the
      first pollination (R2.5).
    - **2026-12-11, KC after playing the Meadow + Looks slice:** round 2's picks are closed: ~~the huff~~ → H1,
      ~~the currency~~ → C2 as direction, C3 in the test build, ~~the first pollination~~ → R2.5 yes (all D186). The
      Meadow start is "much more fun" (D187). Still open: whether breeding looks is the core hook, after real days of
      play.
    - **2026-12-11, KC on the first-friend slice's forks:** O3 leaning (O1 ok), R2, P2, "one at a time", slice shrinks
      with no door closed (D189–D193). The Meadow is the core loop for the initial playtest (a leaning, D189 item 5).
      Whether breeding is the whole game is now #95.

93. **Looks slice placeholders (PM, 2026-12-10; D182, D183; [brief](briefs/2026-12-10-looks-slice.md)).** Filled in
    to keep the build moving, each `[PLACEHOLDER]` until KC plays: nursery spots 2, then a 3rd after the 3rd pairing
    and a 4th after the 10th; a kept child ready for the Meadow at once (POC only); the pattern ring's order (plain →
    spots → stripes → rings → patches → dipped); the starters' patterns (Bramble plain, Biscuit plum spots, Moss cream
    stripes, Pip plain); the 16 hue names and pattern names (Arthur; names last); the lineage line's wording. Desmond
    may change the ring and the starters before Devin starts.
    - **2026-12-11, PM:** added: the starting kind under K4 (D199 item 3); pumpkins until KC or Desmond names another,
      since KC would save pumpkins for a later unlock.
    - **2026-12-11, PM:** the starting kind is now corn (D208), listed in #96. The starters' patterns are gone from
      the first-friend start (all three elders plain), and the ring no longer steps plain × plain (D209).
94. **Hybrids as parents and pattern carriers (KC, 2026-12-11, after playing the Meadow + Looks slice; note only).**
    KC wanted to pair a hybrid and found it can't pollinate ("I know it's planned but it's a good sign that I was
    already interested to try it"), and that hybrids don't keep any patterns: "Something we need to figure out as
    that's going to be a lot of the discovery and repeat play is to experiment." Open: can hybrids pair (and with whom),
    and how do patterns pass through a hybrid? Strong signal that breeding experiments are the repeat-play hook. Nothing
    to build yet; for Desmond when KC asks, likely alongside or after the first-friend slice
    ([proposal](proposals/2026-12-11-first-friend-slice.md)). Verbatim in [the playtest log](playtest-2026-12-10.md).
    - **2026-12-11, PM:** touches the first-friend slice now: if the opening is O3, the first pairing avoids hybrids
      (only radish × pumpkin makes one, so it offers only the three pumpkin pairs; D189 item 2). The rules for
      hybrids as parents stay open here.
95. ~~**Is breeding the game, or the first piece of a larger game? (KC, 2026-12-11; D193.)**~~ → decided, see D217. KC: "Undecided if the
    breeding is the game or just a piece of a larger game and it just starts with breeding." Also: "Ideally there are
    actions to do with your friends in some way outside of breeding." Open: what else you do with your friends, and
    whether breeding stays the whole loop or becomes the opening of a wider one. Related to #92's "is breeding looks
    the core hook". Until KC decides, slices must not close either door. Comes back after KC plays the first-friend
    slice over real days.
    - **2026-12-11, KC (partial answer, D197):** "I think breeding is the first piece to a larger one but unsure what
      that larger one is." Leaning: breeding is the opening. Still open: what the larger game is. N1 Chat (D195) is
      the first small non-breeding action; Sims-style needs bars are a tabled brainstorm (backlog, Stretch).
    - **2026-12-11, KC leaning (to confirm, not a decision):** after playing the slice with batch A: "This is solid I'm
      liking it. I haven't played with real timers yet though only fast forwards. But I think this is worth more as a
      working game than the previous harvesting kind." Paige asks KC to confirm in the next round, together with #104
      (do harvests come back?), before it's recorded as a direction decision: it retires the harvest loop as the core.

96. **First-friend slice placeholders (PM, 2026-12-11; D204–D209; [brief](briefs/2026-12-11-first-friend-slice.md)).**
    Filled in to keep the build moving, each `[PLACEHOLDER]` until KC plays. From Desmond's round-4 build scope:
    - the kind: **corn** for all three elders (D208; names last);
    - the elders' voices: red spicy, yellow eager, blue generous; their names stay Bramble, Biscuit and Moss (names
      last);
    - the raise numbers (R2, D190): first friend sprout 10 s, leaves 1 m, flower 3 m; later friends sprout 10 s, leaves
      2 m, flower 10 m;
    - G1's return: the first open after ≥ 4 h away (D205);
    - T2's count: the **4th** pairing, and its timing, Desmond's ~15–20 min (KC unsure about 20 min; D207);
    - the outside spot colour (D207);
    - all of Desmond's draft lines, including KC's spots line as worded (names last).
    PM calls in the brief (KC can override), also placeholders: what counts as a pairing (every bee visit, the
    gardener's selfed seeds included); the spot colour as the named hue farthest from the family and elders; spots
    carried by the next seed if the first spotted one isn't kept; G1's order (red → yellow → blue, skipping your pick),
    one offer waiting at a time, H1's line before the offer; the staged opening on the first cross's seed; corn's
    primitive tinted body (Devin, until sprites, D184); the gardener says the spots line.
    Supersedes #93's "starting kind" note and its "plain × plain → spots" (D209).
    - **2026-12-11, PM:** D211 adds `[PLACEHOLDER: the open plots as today; rocks, builder and land hidden]`. T2's count
      stays 4 (D210 held).
97. **Idle-like or active: what kind of game is this becoming? (KC, 2026-12-11, first-friend slice play.)** *(2026-12-11: rhythm decided, D233; personality's job decided, D234; batch C goals still to confirm, then options.)* KC:
    "consider: is this turning from an idle game like game to an active tycoon game? What is better design for the
    direction we're going?" and "Personality types are cute for dialogue, but shallow mechanically right now… we need
    to reward both types of players: ones that care about personality and ones that care about mechanical min
    maxing". Core direction, so KC decides. Desmond's batch C, **goals first** (goals, targets, non-goals for KC to
    confirm), options only after that. It also holds: the future of coins and water (D211 pauses them), the Leaves
    step ("pointless… no choice", D190), the voices ("more refined, not the excited type"; lines that repeat), and
    what the gardener dialogue system must do (built right after the goals; Paige: wait one round). Related: #95.
98. **Patterns: how they pass on, and how more arrive (KC, 2026-12-11, first-friend slice play).** KC: "How to get
    more patterns? Probably not defined yet", "Hybrids lose spots? Sad, I was looking forward to the combo. Maybe
    something worth investing in sooner than later", "I can't get anything else to get spots… once spots appear, most
    users will want to do that nearly exclusively". As built (D209), a spotted × plain seed takes one parent's pattern
    50/50, and a later friend flowers in 10 minutes before it can pair. Desmond's batch B, options for KC; T2's count is
    set with it (D210 held). Folds in #94.
    - **2026-12-11:** more patterns and T2 settled (D220 B2-1, D216 T2-a, D220 keep 4); **how patterns pass on stays
      open** until Desmond scopes B1-3 and KC picks (D218).
    - **2026-12-11: settled → the pod and plain hides patterns, see D221–D223.**
99. **US or British spelling for players? (KC, 2026-12-11.)** KC: "some language is british (colour, centre). im
    american. doesnt bother me really just a footnote. will this matter for actual play? no need to change it right
    now, not worth the time". PM lean: US English on screen for players (KC and the likely first players are
    American); docs and code names can stay as they are. Decided with the text pass before alpha; no change now.
100. ~~**A bee count instead of nursery spots? (KC, 2026-12-11.)**~~ → decided, see D220 (B4-1). KC: "what if instead of limited to polinating slots
    in the nursery you have a bee count. its mechanically the same but more thematic?" Desmond's batch B, with T2's
    count (which shares the pairings counter that opens spots). To answer: does each bee climb its own ladder (as each
    spot does now), how new bees arrive, and where a wrapped seed waits (D214) when bees, not spots, are the limit.
    D212 holds either way (one bee per plant). PM calls it if it stays mechanically the same; KC picks if the pace or
    the limit changes. Arthur weighs visible bees in the pollinate-mode note.
101. **Elders leaving, and the other primaries (KC, 2026-12-11, round 2).** *(2026-12-11: elders never leave on their own, D235; the other primaries are earned, D238.)* KC: "Once a primary color is made, the
    elder of that color isn't needed (I believe) anymore so I think it can leave the meadow?" and "How to get other
    primaries after the first?" As built, G1 answers the second: each unpicked elder offers their own seed on a return
    after 4 h+ (D205). Open: should elders leave, how, and does it feel like loss (the heart, no punishment)? Desmond,
    goals first; KC fork. [playtest log](playtest-2026-12-10.md), "round 2".
102. **Identical or near-identical plants (KC, 2026-12-11, round 2).** *(2026-12-11: a friend leaves only by your choice, as a send-off, D235; Simon's run 0: 99% near-twins for busy players, so the send-off and more looks (#106, new kinds) matter.)* KC: "How to handle identical or near identical
    plants? If I have two red, or close to red, it's just making my meadow scrolling for little to no gain. Acceptable
    or problem?" Open: grouping, letting friends go somewhere (gifting, a gardener's home), or accepting it. Any answer
    touches letting a friend go, so KC fork; Desmond, goals first. [playtest log](playtest-2026-12-10.md), "round 2".
103. **The lineage line and a family tree (KC, 2026-12-11, round 2).** KC: "<plant>'s great grandchild text is cute, but
    what defines it? Is it always just the oldest one? Is it planned to visually have that open a whole tree? ... And
    can go infinite. I like the idea and prefer to keep some form of it". As built: it names the nearest of your
    first-generation friends up the line (elders skipped), with "great-" per generation. Open: what it should name,
    a cap on "great-", and whether a tree view comes (its UI waits for D215). Desmond; PM call unless it grows. [playtest log](playtest-2026-12-10.md), "round 2".
104. ~~**One place or two: do harvests come back? (KC, 2026-12-11, round 2.)**~~ → decided, see D217 (harvests) and D219 (one place). KC: "Not sure if theming of garden +
    meadow makes sense anymore. Maybe we just combine it into one since you aren't really picking harvests anymore?
    Are harvests still planned to come back in some fashion? If yes maybe still separate, if no maybe we just have one
    location". Core direction (with #95's leaning): KC fork, asked in the next round. D211 already hides the shop,
    coins and water in the Meadow builds. [playtest log](playtest-2026-12-10.md), "round 2".
105. ~~**Can a pairing make more than one seed, across the game? (KC, 2026-12-11, with D216.)**~~ → decided, see D223 item 4. KC: "this opens the door
    of a pairing can make two seeds. is that a rule we're applying across the game? i think im okay with that. can have
    a lot of design space longevity". Desmond. Paige's view: yes as a door, but only by visible rule, never by chance
    (no "bonus seed" rolls; that is the gambling line); count it against crowding (#102); D218's "pod is the Punnett
    square" is the strongest use of it.
106. **Is pixel art the late game, and what does "looks like" compare? (KC, 2026-12-11.)** KC: "if we come back to the
    pixel art idea from a while ago, a 'looks like x' wont be true if the color is very close but not identical hex.
    need to figure out if we're doing pixel art for late game (i like the idea in principle)". Pixel art in the Meadow
    was agreed in principle on 2026-12-09 (plant-friends B+, round 10: "late game, exact colour limited only by time ·
    pixel art in the mother garden"). Open: is it the late game; and does D231's mark compare colour names (as built)
    or exact colours. PM note: pixel art could give near-twins a purpose (a palette of close shades; #102). Later, for
    Desmond with batch C; not blocking.
107. ~~**Pollination time by generation (P8; KC, 2026-12-11).**~~ → folded into the core comparison, see D240. KC's answer wasn't clear; the main session is asking.
    Simon's run (one-place run 0–2): P8-gen alone raises near-twins by 124–178%, and P8-max barely differs from today.
    Paige recommends keeping today's per-bee ladder.
108. ~~**The opening is dense with meaningful moments, not volume (KC, 2026-12-11, both cores).**~~ → decided provisionally, see D252–D255 (to play). KC: "After playing for
    3-5 minutes, I had 5+ in the meadow and 8+ in the nursery waiting to bud. I was just click managing everything, not
    caring about any of the plants. Plants as friends was lost completely. Too many too fast" and "Most of the clicks
    felt pointless". D245 fixed "too slow" and D250 overshot into volume. **Desmond, goals first** (goals, targets,
    non-goals to KC, then options): few friends early, each one noticed (N1); every tap a choice or a reveal (G6);
    active, OGame-like first minutes (D250's intent) without burying anyone. Levers to weigh, not decided: fewer arrivals
    early (one bee for longer, gifts and stowaway spaced out), auto-advancing non-choice steps (the open tap, the bloom
    tap), making each new friend a moment (the sprout minute, S2/S3), real actions to fill waits (D193). **KC forks
    inside it:** a cap on friends early (a new limit), removing the open or bloom taps (D214 was KC's own present
    idea), and the goals themselves. The core comparison (D240) waits on this.
109. ~~**The first session, step by step from step 0 to ~5 min (KC, 2026-12-11).**~~ → decided, see D257, D258, D260, D261. KC's rough framework (step, timing,
    intended lesson): 0. first seed from the elder, immediate; 1. sprout 3 s, things take real time; 2. bloom 4 s,
    some actions are longer than others; 3. join the Meadow, 0 s; 4. pollinate 10 s, things get longer as the game
    goes on; 5. the second sprout 10 s, quite a bit longer, growth times aren't linear; 6. "not sure from here but
    should gradually get longer but have more actions. should spell out like this the timing and intended goal for the
    first ~5 mins/first session". **Not decided** (KC: the numbers were rough): Desmond weighs and may adjust steps 0–5
    and proposes the whole timeline, with #110 (one design); [brief](briefs/2026-12-11-first-session-and-care.md).
    Until then, option A's numbers stay. KC: "second pairing too long" (today 20 s).
110. ~~**Who are these plants, and why do I care? (KC, 2026-12-11.)**~~ → decided, see D257, D259, D262. KC: "i lost interest in you ... now i dont care
    about gen 2 ... oh i have a lot of guys now, meh im done. who are these plants and why do i care and why do i have
    so many?" His leads: a longer growth phase "where each stage something special happens"; something to take care
    of your plants (pests or similar; "not sure what taking care of them does though since theres no gifts anymore");
    tools that upgrade to make things faster. Desmond, goals first, then 2–4 options that fill #109's later steps.
    **KC fork inside it:** can a pest or neglect ever slow or pause a friend (bends the no-punishment promise)?
    [brief](briefs/2026-12-11-first-session-and-care.md).
111. **Which game currency pays for tools? (KC, 2026-12-11, D262.)** KC meant tools paid with game currency, but the
    Meadow builds have none (D211, D217). Open: what a successor currency is, what earns it without a harvest economy
    coming back by the side door, and whether tools are verbs (how care is done) or speed. After the first session;
    Desmond, with the long game. Not blocking.
112. ~~**Can pests land while you're away? (Desmond, 2026-12-11; D259, D263.)**~~ → decided, see D264 (yes, by stage; KC's "ideally b"). Desmond and Simon recommend only while the
    game is open: with it, a returner loses nothing (Simon: 0% vs +4–12% on the friend they come back to) and the
    slowdown never becomes a reason to check in. Built as `pestsWhileAway: false` `[PLACEHOLDER: KC decides]`.
113. **Is the second sprout 10 s or 15 s? (Simon, 2026-12-11; D263.)** KC's rough 10 s is felt for 0 s by a typical
    player (the pod's reveal and "who visits next?" fill it), so "growth isn't linear" doesn't come through. 15 s is
    felt ~5 s (eager 10 s) and moves the 3rd bloom to ~4:54. Built as 15 s `[PLACEHOLDER: KC decides]`.
114. ~~**How is a pest tended? (Desmond, 2026-12-11; KC's "a timer ... a tool thats busy".)**~~ → decided, see D265 (a). a: let it be or tend it;
    tending sends the one helper, busy for a while; untended leaves a mark (T3 with T1's helper; Desmond recommends);
    b: the helper only, pests are just a problem (T1); c: one walk-round per visit (T2, Desmond's fallback).
    [proposal](proposals/2026-12-11-first-session-and-care.md), "Tending that isn't a chore". Blocks batches 3–4.
115. ~~**Does an untended pest leave anything after its stage? (Desmond, 2026-12-11.)**~~ → decided, see D265 (a). a: a mark of what they lived
    through, seen and told, never inherited, never colour or odds; only for a pest you saw and left (Simon's rule b,
    so marks show a choice, not absence; Desmond recommends); b: nothing. Blocks batches 3–4.
116. ~~**The cascade: a parent's untended pest gives the child one extra care moment at the start?~~ → decided, see D265 (a, later as story; mechanical cascade kept as a Stretch idea). (KC's idea, D259;
    Desmond, 2026-12-11.)** a: later, as story, no slowdown (Desmond recommends); b: with the pest batches; c: no.
117. ~~**Stage-name ladder and timer display**~~ → decided, see D267. (Desmond, 2026-12-11.) **Stage-name ladder and timer display** Which names the growth stages get, and how the timer shows. [proposal](proposals/2026-12-11-growth-stage-names.md).
118. **Bees as friends with their own personalities and mechanics (KC idea, 2026-12-11; open, NOT decided).** KC: "GeorgeBee is
    good at pollinating but bad at collecting; SarahBee is slow at pollinating but great at some other mechanic"; bees talk
    with plants ("GeorgeBee is coming back for a visit, he pollinated me, he's like a godfather"); opens the door to the whole
    garden being friends, not only plants. KC: dialogue is what will bring the game to life. Desmond is exploring it. PM triage:
    **Next session, not Now** (core-direction-adjacent: extends "plants that feel like friends"; needs KC's call after Desmond's
    proposal). Touches: 1C (the foraging bee becomes per-bee: each bee's skill shapes what a trip brings) and the bee flights
    (D266 timings stay placeholder; per-bee speeds would be a new lever). Build nothing in the slice for it; keep the one bee's
    code from assuming "the only bee". Questions to settle after Desmond: how many bees, are they bred/earned, voice lines.
    **KC answers (2026-12-11, D269):** B with A's dialogue for the slice, C long-term; they/them; knacks grow to ~5 tasks per bee and may touch odds. **Still open: the bee spec model** (Desmond defining options).
    **Spec model answered (2026-12-11, D270); the open part is closed for the slice.**
119. ~~**Can elders gather dew/nectar, pick a lean, put out dishes? (KC, 2026-12-12; waiting on Desmond.)**~~ → decided, see D282. KC isn't sure if intended; Desmond is answering. Not decided.
120. **Do bloomed friends waiting in the Nursery count as friends for unlocks (jars, lean, bee 2)? (KC, open; 2026-12-12, from zones part 1, eb1ac00.)** Since zones part 1, a bloomed friend waits in the Nursery with "Ready: move" until moved to the Garden. Main session recommends **yes, count at bloom** (waiting on a Move tap shouldn't hold back the jar, the lean or bee 2). Other option: count only once moved (the Move becomes a gate). **Decided (KC, 2026-12-12): yes, count at bloom, see D293.**
121. **A bloomed friend nobody moves? (KC, open; 2026-12-12, from zones part 1, eb1ac00.)** Main session recommends they **simply wait** in the Nursery, no auto-move (no punishment, no surprise; a full Garden of 12 is the player's to manage). Other option: auto-move to the first free spot after a while. **Decided (KC, 2026-12-12): auto-move after a while, see D294; the wait and the full-Garden case are #126.**
122. **Should a spent or empty can be shown disabled-with-reason, or hidden? (PM, 2026-12-12; D272 left it open, D290.)** PM call: **disabled with the reason** ("used this stage", "nothing left"), like the jar and dish. Other option: hide it once used. KC can override.
123. **The gardener overlay: which option? (Desmond, 2026-12-12; D277, D278.)** [Proposal](proposals/2026-12-12-gardener-overlay.md). Desmond and PM recommend **Option 1, the quiet gardener**: flavour fades after ~6 s, tutorial stays until done or dismissed, always dismissable, never blocks. Others: 2 ask-first (tap a face to listen; weak for onboarding); 3 the gardener only points, plants and bees do the talking (bold; changes D12). Nothing built. **Decided (KC, 2026-12-12): start with Option 1; Option 3 is KC's ideal and comes back as polish, see D295.**
124. **The bee's second task: which option? (Desmond, 2026-12-12; D270, D271 B.)** [Proposal](proposals/2026-12-12-bee-task-2-forage.md). Recommended **A, the treat errand**: pay a little nectar, the bee forages and brings back a find (dew, nectar, now and then a wild seed). Others: B wander free (no nectar sink); C the bee brings back a postcard and a wild seed (bold, medium-big). Build also waits on KC's glance that the bee flies. **Decided (KC, 2026-12-12): A, see D296.**
125. **The lens: which option, and two details? (Desmond, 2026-12-12; #111, D271.)** [Proposal](proposals/2026-12-12-the-lens.md). Recommended **A, one look, one price** in dew: the ladybug reads one friend's hidden copy for good. Others: B a pod preview (strong planning, removes the surprise); C no tool, friends tell you (cheap, dew keeps one sink). Details: is the first look free (recommended yes), and does a read last forever (recommended yes). Medium to build. **Decided (KC, 2026-12-12): C preferred, A acceptable as a fallback, see D297.**
126. **The auto-move (D294): how long before a bloomed friend is auto-moved, and what happens with a full Garden? (Main session, 2026-12-12.)** Placeholders: a wait to be set by Desmond (timings stay placeholder, D266), and with all 12 spots full the friend keeps waiting until one frees. Not decided.
127. **Errand finds: a daily cap? (2026-12-12; D296.)** The proposal had one; as built there is none. Default as built, KC can override. Not decided.
128. **Errand finds: when the jar is full, is the overflow lost or kept? (2026-12-12; D296.)** As built the overflow of a find is lost. Not decided.
129. **The game's direction: caring for friends, and a new friend when a bond is made? (KC, 2026-12-13; reopens D217.)** KC: "breeding is the game" is obsolete, because you get overwhelmed with plants; the game is "taking care of your plant friends and slowly add more instead of aging them really fast", with "rich mechanics" per plant. KC's leanings, not decisions: the long goal is a friend story or bond, and "a new friend comes when an adequate bond is made with the previous one"; friends stay for good (open to ideas); how many at once, unsure; pixel art keeps its spirit, petals maybe. Options and a first slice in [the care and bond proposal](proposals/2026-12-13-care-and-bond.md) (B1 bond moments recommended). Supersedes [friend actions](proposals/2026-12-13-friend-actions.md), not decided.
130. **Is it still a real-time game? (KC, 2026-12-13.)** KC: "I'm not convinced this is a real time game anymore tbh. It seems to be breaking down more and more." The brainstorm's base (OGame-style real-time timers, "log off with timers running") meets the care and bond direction (#129, D302), where stages open by doing. Options discussed in chat: keep real time but light (a friend gets ready over hours); action-driven days you end yourself, with no real-time waits; or a hybrid where play is action-driven and "tomorrow" is the only real-time wait. Not decided; the main session suggested testing it with the thin slice, with the waits as a setting.
131. **When do we ask Devin to review the tech stack, and is a web game still right? (KC, 2026-12-13.)** KC: "if we're going heavier on mechanics, pure JS/react/css might not be the right stack anymore. Paige should consider when to ask Devin for a review on tech stack and even if web game is even right anymore." [Brief](briefs/2026-12-13-stack-review.md) with Devin's questions. PM call, KC can override: ask Devin **after KC answers Option A questions 1 and 2** (need shapes, which three to test first), **before Paige scopes the slice**; the cheapest experiment (one Catch need in the current stack, felt on KC's phone) comes before any migration. "Is a web game still right?" is asked separately. Not decided; nothing is asked of Devin yet.
132. **Is the garden game worth pursuing, and where should we backtrack to? (KC, 2026-12-13.)** After the dew tests, KC: the three modes are "a fancy menu", "making a menu into a game, not making a game"; Kitchen Rush "was a random thought, not a desired inspiration", not to be forced; "I want to backtrack a bit. Do we even have a game that's working? Is this worth pursuing? We've gone through many ideas and iterations, I'm not sure if this whole garden game idea is worth pursuing at all as we keep getting stuck." Not decided. Main session's options in chat: (a) pause, no loss; (b) play the existing build before more design, to see what is fun; (c) shrink to a small toy or short cozy arc. **2026-12-13: KC names the closest moment, a first breeding reveal (D325).** D304-D307 (the direction, answers and comparison) are on hold; nothing built after the dew test is wanted until KC decides.
    **KC's phone playtest notes, 2026-12-14 (a couple of minutes; notes only, no decisions):** (1) menus are busy; (2) dialogue is missed because of menus; (3) personality is missed because some dialogue needs a click, and then other dialogue is missed behind the menu; (4) **correction, 2026-12-14: this was about the collection of visitors (the nectar-table guests and the guest book: butterfly, moth, hummingbird), not the bees.** A cute concept, but the execution is abstract and hard to get to; KC doesn't think it should be made easier per se, just clearer in some way; (5) not sure this can work on a phone: previous versions were more interesting and fun on desktop because the menu clutter didn't exist. (6) **The bees have no visual personality like the plants do** (KC, 2026-12-14): "It's just a button with a number and menu."
    **KC's desktop playtest of the Meadow build, 2026-12-13 (PM triage, KC can override; notes, no core decisions).** *Changes what #132 asks:* the question is no longer only "is it worth pursuing", it now includes (i) **timers**: KC calls them "a gate for a gate's sake" that hold him back, wants something else to do while waiting or for it to move along (this tests the core loop and the real-time promise, with #130); (ii) **plants as friends not landing**: "crunching out as many plants", static image in a grid, bubbles don't make friends (the heart); (iii) **lost interest before getting spots**; (iv) **bees' purpose and personality** are not visible (joins 2026-12-14 note 6). Also: tutorial explains nothing (bees, nectar, dew, guests, how to get guests); "Nothing is lost or punished" helper text should be shown not told, and an unanswered need still feels like a problem to solve (ignoring it is not neutral; touches the no-punishment promise, KC's call); a plant's actions are missed if you navigate away and are not known to be retakeable. *Now, small-task fast path (Devin):* (1) garden not horizontally scrollable while the right panel has a selected plant; (2) gardener tip and Undo bar overlap; (3) seed-tile status text overflows the tile; (4) tips should auto-dismiss, not require Dismiss (a tip is not a required action; reverses the Dismiss-in-tip-row part of b73bd2f). *Needs design (Desmond/Arthur, after #132):* show-don't-tell for "nothing is lost"; away-actions visibility; tutorial and discoverability (bees, nectar, dew, guests). *Under #132, KC's call:* timers, friends, interest before spots, bees' purpose and personality. Related: D187 item 2 (tutorial), D267 (timer display), D215 (polish waits, except blocked actions: scroll and overlap qualify).
133. ~~Should you walk a gardener around the garden and tend plants in the world, instead of menu actions?~~ → decided, see D308-D309. Original: **Should you walk a gardener around the garden and tend plants in the world, instead of menu actions? (KC brainstorm, 2026-12-13, not a decision.)** Raised from KC's idea: a player character you move (keys, WASD or point-and-click), walk up to a plant and tend it with a tool, see "thirsty / aphids" on the plant, carry plants to the nursery, bring a bee box to pollinate. Audit and options in [the proposal](proposals/2026-12-13-walk-and-tend.md); relates to #132 (waiting, friends, show-don't-tell) and #130. Desmond's lean is to test only after #132 is answered. Not decided.
    - **a.** Test a small throwaway slice of Option A: tap-to-walk gardener on the existing grid, visible wants (max 2), carry one plant and one bee box. Not wired to the real save. (Desmond's lean, after #132.)
    - **b.** Free-walk garden with keys or a stick (Option B): the most "game", poor on phone, big rebuild.
    - **c.** Friend-visit scenes (Option C, bold): walking replaces the menu, with no chores; friends have arrival scenes.
    - **d.** Don't walk; keep the menus and answer #132 first. Other options considered: none yet.
134. ~~Neglect shaping personality~~ → decided, see D311 (KC chose b, open for c). Original: **Should neglect shape a plant's personality, and does that mean re-evaluating the no-punishment rule? (KC brainstorm, 2026-12-13; core direction, KC's call, not decided.)** KC: the longer something goes unattended, the more the plant's traits are affected (e.g. aphids left more than x seconds make the offspring more vulnerable to aphids). KC: it "edges into punishment, but maybe that's okay", and asks to re-evaluate the rule if it is held for gameplay reasons. **Where the rule came from:** the brainstorm's vision ("No raids or punishment. Players return because they look forward to it, not out of fear"), kept in CLAUDE.md; it is a promise of tone, not a measured gameplay need. **What leans on it:** the heart (plants as friends: a friend you can hurt by being away is a worry, not a friend), nothing wilts or is lost (D264, D288, the bee's weakness is only time), the show-don't-tell "nothing is lost" line in #132, the monetization line against paying to escape pain, and the cozy return-after-a-day check-in. **Pest note:** pests already exist (D264) and cost only a little time.
    - **a.** Keep the rule strict: neglect changes nothing; pests stay a nudge. Safest for the heart; no new design.
    - **b.** Soft consequences that shape traits but never remove anything (Paige's lean to test): neglect leans the offspring's personality, never kills, shrinks or locks anything, and the next generation is where you can mend it; shown as a trait, a story ("grew up among aphids"), not a penalty. Keeps "nothing is lost", adds meaning to attention; the risk is it reads as blame.
    - **c.** Full consequence system: neglect can cost growth, plants or progress. Makes tending matter most, but breaks the promise, the heart and the monetization line; a core-direction rewrite.
    - Playtest idea: Option A's walk-and-tend slice (D308) could show one neglect-shaped trait, so KC can feel (b) before deciding.
135. ~~Next step after the walk-and-tend slice?~~ → decided, see D312 (KC chose a). Original: **Next step after the walk-and-tend slice? (KC, 2026-12-13; not decided.)** Forks in the chat list: (a) scale the slice up (more plants, more to do, a budget), (b) step two, the aphid neglect nudge (D311), (c) make plants feel like friends inside the slice, (d) keys and pathing later. Findings: see the walk-and-tend findings under D311. Relates to #132.
136. ~~Energy or time budget in the walk-and-tend slice?~~ → decided for now, provisional, see D313 (KC chose a). Original: **Energy or time budget in the walk-and-tend slice? (KC idea, 2026-12-13; core direction, not decided.)** KC: waiting got boring after the layout was learned; more plants and things to do could fix it, plus "a finite energy/time budget or other restriction/consequence". A new direction that touches the timers (the OGame-style waits) and the no-punishment rule (#134, D311: nothing lost). A budget that only paces (nothing lost, you just stop for now) may fit D311 b; one that costs progress would be c. Not decided; KC's idea, not the PM's.
137. ~~Why would a player breed?~~ → decided, see D318. Original: **Why would a player breed? (open design question for the juggle slice; KC, 2026-12-13; Desmond is auditing, not decided.)** KC played one day of D316: the two grown crops were interesting, but "i have no reason to try to do that. why add more to my list of actions? that just seems like im making the game harder on myself." Breeding is only a cost today; it needs a reason. Tied to #132 (friends as the heart, losing interest: a second day would be the same again, so KC stopped). Not decided.
138. ~~Where does breeding happen?~~ → decided, see D322. Original: **Where does breeding happen: gift/pollen, a nursery, or a hybrid? (KC idea, 2026-12-13, "not committed"; core-loop adjacent, not decided; Desmond to option it, KC decides.)** KC: "i still dont get breeding" (bee did nothing when he brought pollen). Idea: breeding like the earlier version, a nursery section where you pick plants up and carry them there; he notes it may be thematically weird, uprooting someone and replanting them. Options: **a.** gift/pollen friend to friend, as in F (D318; the ghost card may fix the confusion; the bee stays flavour). **b.** a nursery with carried cuttings or sprigs, so nothing is uprooted (like the earlier E build). **c.** hybrid: a bee carries pollen between friends, and the nursery is where the seedling grows (answers "the bee should matter"). Constraint: E's six-step nursery chain was found too complicated (D314; KC needs about two steps), so b and c must be shorter. PM lean: c only if it stays at about two steps; check F batch 1 in play first. Relates to #132, D318.
139. ~~Free movement?~~ → answered as a lean, see D323. Original: **Free movement: arrows and mouse click take you anywhere, not just square centres? (KC idea, 2026-12-13, "maybe outside the slice"; not decided, not in this slice.)** Changes the interaction model: acting by proximity instead of at the destination cell (D319); relates to the pathing-with-obstacles worry and the keys lean (D310); walking is a gate on purpose (D309), so free movement must keep finite speed and reach. Options: **a.** keep grid cells (as built). **b.** free movement, grid kept for placement (plant spots still cells). **c.** free movement everywhere. PM lean: a for now; revisit with b if keys become the main input.
140. **Is this "Overcooked garden edition", and did we abandon plants as friends? (KC, 2026-12-13; core direction, KC's call, not decided; tied to #132, D311, D318.)** KC: "i'm still feeling like this is Overcooked garden edition. plants have lost nearly all their personality or reason for being there. the new book sounds like an unlock path, not a friends path. did we abandon that as it doesn't fit in this direction anymore?" **Honest record:** personality-as-mechanics (batch 3) and the evening scene (batch 4) were deferred behind breeding in D316, so plants are flavor-only today; the meeting book (B in F, D318) is a collection mechanic; the heart ("plants that feel like friends", CLAUDE.md) was never explicitly dropped but has not been a build goal since D314. **KC's lean, 2026-12-13: option D, a different game (D324).** Options: **a.** pull personality rules (batch 3) forward next, so each friend plays differently (PM lean: cheapest, keeps the juggling). **b.** make "friends first" the slice's goal (what makes a plant a friend over days: memory, preferences, a relationship that grows), juggling as support. **c.** accept a tycoon/Overcooked-like game and drop plants-as-friends as the core promise (KC's call; changes CLAUDE.md's stated heart). Not decided.
~~141. **How far does "parents react to the child" grow, and what shows lineage? (KC, 2026-12-14, from the discovery-test playtest.)** KC read the parents' lines each time to see what they said about the new one: "promising, potentially a complex system". Options: **a.** Desmond proposes an expanded parent-voice system next (PM lean). **b.** hold until the test is retested with the plants visible. Lineage: **a.** one "child of X and Y" line per card, walkable up the chain (PM lean). **b.** a full family-tree view. See D327.~~ → decided, see D328

~~142. Answered~~ → answered by D330: the company-garden slice (moods choose) is the next test; the mutation question waits on that play. Original: **What should a glowing (mutated) plant pass on, and how does a player learn how it happened? (KC, 2026-12-14, from the retest; not decided.)** KC: "how did that happen?" and "what happens when I breed a glowing one with something?"; nothing special seemed to. Options: **a.** Desmond writes goals, targets and non-goals first (PM recommended), then the mutation as a visible cause and an effect when bred on; **b.** small patch now: glow passes on sometimes, one line says why it appeared; **c.** leave it. See D329.

~~143. Answered~~ → answered by D330: Option A shelved, B maybe later; company-garden slice is the test. Original: **Why should a pick matter, so it is not Little Alchemy? (KC, 2026-12-14; core-loop adjacent; not decided.)** KC: fun puzzle, "deterministic and boring after one playthrough"; he clicked at random and didn't care what he picked. Options: **a.** goals first from Desmond, covering what a choice costs, risks or remembers (PM recommended); **b.** add more randomness: bad, random clicking is what he already did; **c.** treat as one more input to #132/#140 and design nothing yet. See D329, D324.

~~144. Answered~~ → decided, see D330: no retest of the old slice. Original: **Retest the same slice again? (PM, 2026-12-14.)** Options: **a.** No: treat the test as played; it feeds #132 (PM recommended); **b.** one more play after the parent-voice work (D328). See D329.

145. **What is the player trying to do in the company garden, and why come back tomorrow? (KC, 2026-12-14, from the play; core-loop adjacent, tied to #132/#140; not decided.)** KC could not make every plant happy, felt bad, and saw no motive beyond ending the day until all were happy. Options: **a.** Desmond writes goals, targets and non-goals first, then 2-3 motive options with mood as flavour, not a score (PM recommended); **b.** patch the slice now (drop fretting faces): cheap but treats the symptom, no motive; **c.** treat as one more input to #132/#140 and design nothing. See D331.
146. ~~Repo for the board-game work: stay here or a new repo?~~ -> **decided, see D336 (new repo `star-gardeners`).** Original: **Repo for the board-game work: stay here or a new repo? (KC, 2026-12-14, "maybe move to a new repo?"; not decided.)** Options: **a.** stay in this repo, add a prototype folder (e.g. `prototype/`), split later if it grows (Desmond and PM recommend: content, agents, design docs and the Vite/React stack all live here, and splitting later is cheap). **b.** new repo now, copy content (plants, voices) over (clean slate, but agents, docs and decision history have to be rebuilt or linked). Ties to D335 item 2.

