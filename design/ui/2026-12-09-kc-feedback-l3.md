# KC feedback on the L3 core build (2026-12-09)

KC's words, verbatim, after playing the L3 core build on desktop (before reaching the mothers).
More feedback is coming. Owners and status are tracked in the table below.

> - big empty space in the middle. thats the mother garden right? lots of wasted space, need to rethink that.
> - plant (emojii) is very tiny, can barely see it. honestly i feel like the whole thing is zoomed out. font sizes small, icons small, buttons small
> - progress bar on water outside of pill
> - i dont think we should have the locked items in the list for the seeds. not sure best way to show this but its a giant list and overwhelming at first. should add them incrementally as you unlock them or something.
> - redesign ui for the currency. ogame doesnt have a pill so we they dont need a static width.
> - start of the game theres like 8 veggies that are unlocked but you cant afford most of them yet. need to rethink the on the rails from a ui ux perspective so users arent overwhelmed. similar to previous comment
> - garden sticky so when scrolling the shop list its not out of sight
> - i still dont love the long list "🫜 Radish · You have 1 · 1 🪙 each · 1 💧 · 10s · sells for 4 🪙". i want to think of a way thats more of a "show dont tell".
> - green bg and theming coming later?
> - ogame has literal pages for different things. allows for bookmarking and better navigation. can we/should we do that? our game is not as complex but might still be better ux
> - is the shop even providing much? theres already the quick plant button. should reconsider if this is actually usable or if theres a better solution
> - need a better name/title than just "My Garden". fine placeholder
> - worth having a disabled button on the popover when harvesting for things like "notes are locked". i have mixed feelings because i want to showcase upcoming features as you play but i dont want to overwhelm the users with a million buttons either. feels weird right now cuz its a two-click to harvest. i get why, but feels uneeded to a user initially. maybe when theres only one choice we just do it and then explain later "hey now you can do two things" or something
> - maybe a disabled/error state when trying to place a plant that you cant afford? we have the toast but that can be missed. hover state okay but not for mobile. ideas?
> - similarly when clicking a plot to open but you cant afford, theres zero feedback except cursor. bad for mobile. theres not even a click error on that one. same with unlocking via research prior to unlocks

## Triage (main session)
| # | point | owner | kind |
|---|---|---|---|
| 1 | mother garden wastes the middle | UI designer | layout |
| 2 | everything looks zoomed out (sizes) | UI designer | scale |
| 3 | water progress bar outside the pill | developer | bug |
| 4 | locked seeds in the list; overwhelming | game designer + UI designer | progressive disclosure |
| 5 | currency bar: no fixed-width pills | UI designer | layout |
| 6 | 8 veggies unlocked but unaffordable at start | game designer + UI designer | early game rails |
| 7 | garden sticky while scrolling the panel | developer (layout per UI designer) | layout |
| 8 | seed info line: show, don't tell | UI designer | layout |
| 9 | green background and theming | UI designer | in the L3 "after test 1" list; KC may pull it forward |
| 10 | real pages (URLs, bookmarks) like OGame | PM + developer | navigation |
| 11 | is the shop worth having? | game designer + PM | feature |
| 12 | a better title than "My Garden" | game designer (names last) | placeholder, later |
| 13 | harvest: one choice = just do it; teach the rest later | game designer + UI designer | progressive disclosure |
| 14 | can't-afford seed: clear state, not only a toast | UI designer | feedback states |
| 15 | locked/unaffordable plot tap: no feedback | UI designer, then developer | feedback states |

## Batch 2 (2026-12-09, KC still playing; round 2 mockups: "looks much better. no changes yet")
> - nice to have: things locked are clickable. for example "Herbs 1" is a requirement so thats a link that takes user to the almanac. nice to have: the clicked one glows or highlights briefly
> - unsure about gendered plants. yes we're calling it mother but "keep her...". maybe rethink the whole mother thing as a label. ideally everything is neutral with they/them
> - "study free" seems unclear to me. need better label i think
> - need better pop ups than the browser alert. yuck.
> - where do names after letting it stay come from? i thought user would make it
> - "coins and ho..." do we even need that on the plot? maybe just icon and click opens it up and you can see the text there
> - "grows up in 12m 25s" i think should not be burried in the more info. agree/disagree?
> - the name for the plant in pink outline feels weird. its like an awkward ellipse. was that pill shape intentional or a bug?
> - numbers on gifts seem huge and/or can be achieved far too quickly if done right. im skipping time but it seems like once you get a gift you can just unlock everything and there doesnt seem a reason to make any flowers for honey for example. it seems like the path is: make a pumpkin, let it stay, wait it out, get a gift for like 1200/2500 honey or notes, never plant a flower again or convert to notes ever agian. seems like that can be done in the first 12+ hours after waiting for the pumpkin gift.

| # | point | owner | kind |
|---|---|---|---|
| 16 | locked requirements are links (e.g. "Herbs 1" → Almanac), target glows briefly | UI designer | nice to have |
| 17 | gender-neutral plants (they/them); rethink "mother" as a label | game designer (names) + all UI text | language |
| 18 | "Study free" label unclear | UI designer + game designer (names) | label |
| 19 | browser confirm boxes → real popups | developer (decided: Undo toast + Radix, #28) | timing |
| 20 | friend names: player names them? | game designer + PM | flow |
| 21 | gift label on the tile: icon only, text in the popover | UI designer | layout |
| 22 | "grows up in …" out of More info | UI designer | layout (main session: agree) |
| 23 | pink name pill looks like an awkward ellipse: intended? | UI designer | look |
| 24 | gifts far too big; one pumpkin gift skips the flower/notes loop | game designer + simulator (#27) | balance, urgent |

> furthermore you can get a mother plant and get honey and notes without an almanac unlocked. might be the same issue i stated before or another issue.

| 25 | gifts pay 🍯/📖 before the hive is built / the Almanac is open (gift rolls ignore unlocks) | game designer (Round 15, with #24) | gating |

## Batch 3 (2026-12-09, after run B)
> - not sure if adding as notes should come so soon. you dont need notes until herbs, and you need honey too so you shouldnt be able to add notes until you at least have something to spend it on. specific timing needs analysis
> - rename should probably just be a pencil at the top of the popover instead of a dedicated section. similarly, can a rename occur in the meadow? if so needs the pencil there as well
> - meadow gift button is overlapping the bottom of the tile
> - meadow pop over gift section has the gift duplicated. on the button and above the button. both needed?
> - the name pill in the garden is still weirdly shapped. just make it an actual ellipsis. is there a reason its not?
> - how do i get the wake button to appear?
> - there still seems to be a path that you can take by putting things into the meadow and getting honey gifts without ever learning or using flowers. need some design work on this still i think but at least the numbers arent as crazy
> - the hint when clicking a link has bad inner padding
> - hint appears when navigating to another tab then back. intentional? feels weird
> - heart in the meadow title feels off center vertically
> - in the garden, the type filters jumps around when you have more than a few veggies
> - i got into a state where i had 4 in meadow but  now when i plant another one it doesnt have the pop over just goes straight into coins. bug or intentional?
> -should disallow herb pots from being placed when all nearby sections are locked

| # | point | owner | kind |
|---|---|---|---|
| 26 | Harvest to 📖 notes opens too early (nothing to spend notes on before herbs/honey); timing needs analysis | game designer + simulator | gating |
| 27 | rename: a ✏️ pencil at the top of the popover, not a section; also in the Meadow | developer | UI |
| 28 | Meadow gift button overlaps the bottom of the tile | developer | bug |
| 29 | Meadow popover shows the gift twice (above and on the button) | developer | UI: keep one |
| 30 | name pill in the garden still oddly shaped: make it a true rounded pill | developer | UI |
| 31 | how does Wake appear? | main session | answered |
| 32 | Meadow honey gifts still let a player skip flowers entirely | game designer | design |
| 33 | link hint: bad inner padding | developer | UI |
| 34 | hint reappears after switching tabs and back | developer | bug |
| 35 | Meadow title heart off-centre vertically | developer | UI |
| 36 | kind filter tabs jump around with more veggies | developer | bug |
| 37 | with 4 in the Meadow, a new ready plant skips the popover and sells straight away | developer | investigate |
| 38 | herb pots can be placed where every nearby plot is locked | developer | rule |

> wake button/flow seems good.

Decided (KC, 2026-12-09): keep the Wake button on napping Meadow friends (wake one; "Who rests instead?" picks who rests).

## Batch 4 (2026-12-09, end of session; recorded only, not started)

> when gifts are available on the meadow, and the well is selected, the small gifts pip is
> overlapping with the well. it also feels like the gifts are part of the well. so some ui design
> needs to happen here.

| # | Item | Owner | Kind |
|---|---|---|---|
| 39 | Meadow gift pip on the place rail overlaps the Well button when the Well is selected, and reads as if the gifts belong to the Well | ui-designer | UI design |

## Batch 5 (2026-12-11, B+ test 1 build with toast placement B, commit d2b98eb)

KC: "give pushback if disagreement. i dont want a yes man." Verbatim:

> - when a seed is selected, the green highlight is outside of the tile. intentional?
> - when clearing a plot, the timer 5s needs a tiny bit top margin
> - i dont love the layout on destoptop with the garden above and the info below. main issue is that you need to scroll on a laptop or other vertically smaller devices. i find my self scrolling down to see the hint then back up. id like to see some other ideas to solve this
> - when planting, it seems redundant to have the plant (item) when the whole plot's icon changes to item.
> - the building has one queue but this doesnt seem obvious in the ui. maybe eventually solved by literally having an npc guy sitting in the nav bar area and then goes to the thing youre building then back up to the top? can we do a simple mock/skeleton of soemthing like that?
> - when you cant afford a plant, i think it should still be selectable to see the info
> - when clearing a plot and you cant afford it theres a pop over. when you can, it just starts. feels like a disconnect
> - the pop over arrows have tiny little "tags" not sure what to call or how to describe it. very nit.
> - i feel like the hover/not hover state on a plot should be inversed. just me?
> - early game you unlock like 5 things really fast. there seems like almost no reason to do lettuce or carrot. i just did like 3 raddish then jumped to peas util i get to pumpkin then i just do like 3 pumpkins to get a surplus of coins which basically makes everything below it obsolete after like 15 minutes
> - "🔒 Opens when your 🐝 beehive is built: every chapter costs honey." i dont think the second part is needed. thoughts?
> - would be nice if the "beehive" there was a link that took you to the beehive page like others do. should do an audit accross the text to see if theres other items to do that with
> - is the "new" stuff needed? its probably worth keeping since we have it but i feel like thatll become obsolete when we have the master gardener tutorial guy
> - i think we can start with one coin, not a raddish seed. its only a tiny shift but feels weird to see the return 1 coin on a new game
> - the error when planting something without water goes away too fast i cant read it all
> - seed should error when selecting it without enough water just like when you dont have enough coin
> - i think the filter for veggies/flowers/etc should exist even when a start game only has veggies. feels abrubt to see it appear when it wasnt before. tutorial may help with this though.

PM triage (buckets live in [backlog.md](../backlog.md); decisions D35–D37 and questions #30–#32 in
[open-questions.md](../open-questions.md)):

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 40 | Selected seed's green highlight sits outside the packet | Intentional: style guide "Seed packet, selected" = ink outline + lift + a primary-soft halo (guide 3px, build 4px: drift). Partly agree it's a problem: #D9EBC8 on the #FFF8EC dock is too faint to read as selection, so it looks like a stray edge. Outline + fill + lift already carry "selected" | polish | ui-designer | Next session |
| 41 | Clear-plot build tile: "5s" needs top margin | Agree, real bug: `.plot.locked` sets 2 grid rows but the building tile has 3 children (icon, bar, time), so the time falls into an implicit row with no gap | bug | developer | Now |
| 42 | Desktop: garden above, info below needs scrolling on laptops | Agree: scrolling down to read the seed card and back up to tap is pure friction, every planting. Needs options, see #30 | design question | ui-designer | Now (options only) |
| 43 | Empty plot shows the ghost plant and "Plant 🥕": redundant | Agree: tag becomes "Plant" (chives case "Plant · 3 💧"); the button needs an aria-label with the plant's name since the ghost is aria-hidden | polish | developer | Now |
| 44 | One builder, but the UI doesn't show it; NPC builder idea; mock asked | Agree on the problem. Fact: the style guide already specs a top-bar "Slot chip" (🔨 Builder free / "26m left") that was never built; today only build buttons say "🔨 Busy". Pushback: the NPC is charming but costly (it walks across two layouts, to places that may be off screen) and is a new character before the master gardener (D5) exists. Mock now, build later; see #31 | design question | ui-designer (mock), game-designer (who the walker is) | Now (mock only); slot chip Next session; NPC Stretch |
| 45 | Can't-afford seed should still be selectable to see its info | Agree. Tapping a seed is how you learn about it; refusing the tap hides the info you need to save up. See D36 | polish (flow) | ui-designer (card state), developer | Now |
| 46 | Clear plot: short = popover, affordable = starts at once | Agree, and one step further: an affordable tap spends coins and takes the only builder with no Undo (builds can't be cancelled, D16), which breaks our own confirmation rule. Always open the details. See D37 | polish (flow) | developer | Next session |
| 47 | Popover pointer has tiny "tags" | Likely the pointer: a rotated square with two ink borders whose ends poke past the popover's outline, and its paper colour doesn't match a tinted header. Nit, agree | polish | developer (UI designer eyeballs) | Next session |
| 48 | Plot hover/rest feel inverted | Intentional per guide ("edge lightens" on hover: soil-dark #4A2E19 → wood #A8713F). Partly agree with KC: the guide also says "hover only adds", and lightening a dark edge lowers contrast, so hover reads as fading. On empty plots the hover background is hidden under the stripes, so only the edge changes | polish | ui-designer | Next session |
| 49 | Early economy: lettuce/carrot skipped; pumpkins make lower crops obsolete in ~15 min | Real finding, partly by design. Coins per 💧: radish 4, lettuce 6, carrot 6, peas 9, pumpkin ~12; coins per minute per plot are flat (18–24). Once coins stop binding, water binds and the newest crop wins: the D18 guard ("best crop depends on how you play") fails in the first hour. Lettuce is dominated outright. Pushback: tiers outgrowing each other is normal; the question is whether a lower crop keeps a role. Numbers first (KISS), see #32 | balance | simulator, then game-designer | Next session (first in line) |
| 50 | Almanac lock: drop ": every chapter costs honey" | Agree, with one condition: the "why" must show once the Almanac opens (chapter prices in 🍯). Otherwise the hive gate looks arbitrary | polish (copy) | developer | Next session (with #51) |
| 51 | "beehive" in that line should be a link; audit all text for more | Agree, and it's a rule gap, not a wish: the guide says requirements are links (KC #16). UI designer audits every place/level name in copy; developer links them | polish | ui-designer (audit), developer | Next session |
| 52 | Are the "New" tags needed? | Keep (KC's lean too). Pushback on retiring them later: even with a master gardener, a guide shouldn't speak up for every new seed or button; a quiet tag is the right size for small news. Revisit when the guide is designed | design question | ui-designer (later) | Stretch (revisit) |
| 53 | Start with 1 coin, not a radish seed | Fine, small, supersedes #12's "you start with one" (see D35). Mild pushback for later: D6 has the master gardener hand you a seed, which is warmer; when the guide exists, a gifted seed may come back. Note: changes the golden snapshot and stuck tests | balance (tiny) | developer | Now |
| 54 | Water error disappears too fast to read | Agree: the water callout is two lines with a ticking time and lives 3s (`--dur-callout`; `useCallout.ts` hardcodes 3000). Also a WCAG 2.2.1 timing concern | bug | ui-designer (token), developer | Now |
| 55 | Selecting a seed without enough water should error like coins | Disagree with the literal ask, agree with the intent. Water refills by itself, so blocking the pick is wrong, and with #45 coins won't block it either. Instead the seed card shows what's short ("need 2 more 💧 · next +5 in 1m") on select; the plot tap still nudges. Merged into D36 | polish (flow) | ui-designer, developer | Now (with #45) |
| 56 | Kind filter should exist from the start | Partly disagree: one tab with nothing to switch to is a dead control (and rails 1B chose to grow the tray). Middle path for the UI designer: a plain "🥕 Veggies" label from the start (no outline, not a button) that becomes tabs, with a "New" on 🌸 Flowers, when the second kind arrives | polish | ui-designer | Next session |

## Batch 6 (2026-12-11, same test 1 build)

KC, verbatim:

> - plant ready for harvest doesnt feel vertically centered
> - sometimes a veggie color will match the plot bg color. okay? the outline exists so its not invisible but just a flag if we care
> - the pill for collecting coin on a veggie and the pill for planting it should be in the same location. the coin collection is too low
> - no way to dig up a strawberry
> - bug: whatever the second fruit is disappears when i get over the 268 coins

PM triage (buckets in [backlog.md](../backlog.md), bugs in [bugs.md](../bugs.md), D38–D39 in
[open-questions.md](../open-questions.md)):

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 57 | Ready plant doesn't feel vertically centred | Agree, and it's the same cause as #59. A ready tile keeps the growing tile's three rows (`1fr 22px 32px`, `style.css:183`) but leaves the name row empty (`ReadyPlot.tsx:31`), so a blank 22px (18px on phone) sits between the plant and its tag: the plant rides high, the tag low | bug (layout) | ui-designer (one tile anatomy), developer | Now (with #43) |
| 58 | A veggie's colour can match the plot's soil | Yes, we care, and it isn't rare luck: soil `#7A4E2E` is about hue 25°, saturation 62, brightness 48, which sits inside pumpkin's own range (hue 8–48, sat 60–85, brightness 45–75, `content.ts:424`). Line seeds can drift down to brightness 25, darker than soil. Pushback on "the outline covers it": the outline keeps it legible, but a plant's colour is what makes it *yours* (B+); a friend that blends into the dirt loses that. Numbers first, no new art: keep every plant colour a set distance from the soil colours (UI designer names the minimum; game designer moves the placeholder ranges and line bounds). Already on the UI designer's list ("colour contrast for pumpkins"). Before test 2's hybrids widen the colours | polish (art/numbers) | ui-designer (contrast rule), game-designer (ranges) | Next session |
| 59 | Coin pill on a ready veggie sits lower than the plant pill on an empty plot | Agree, same root as #57: the empty plot uses two rows (`1fr auto`, `style.css:204`), the ready plot three with an empty middle. One anatomy for both: plant, then the pill in the same slot. Scope note: growing tiles keep name + bar + time; "same place" is for empty and ready, where the pill is the tap's promise | bug (layout) | ui-designer, developer | Now (with #43) |
| 60 | No way to dig up a strawberry | Partly agree: a path exists, but not where KC looked. Dig up is in a fruit's details while it grows or regrows (`GrowingDetails.tsx:30`) and in a ready fruit's details (`ReadyDetails.tsx:47`), but a ready strawberry has only one place to go (sell), so one tap picks it and the details never open (`ReadyPlot.tsx:19-23`, `oneTapUse` in `harvestChoices.ts:36`). Today: pick it, then tap it again while it regrows. Pushback on the obvious fix (always ask on a ready fruit): that adds a tap to every pick, forever, for a rare action. See D38 | bug (flow) | ui-designer (how it's found), developer | Next session |
| 61 | The second fruit vanishes past 268 🪙 | Not a fruit: it's the dimmed **potato** "next" packet. Potato's seed costs 268 (`content.ts:165`, 1070 / 4). The one "next" seed is picked across all kinds (`seedReveal.ts:30-33`) and drawn in whichever tab is open (`SeedBar.tsx:20,30`), so on the Fruits tab it sits beside 🍓 and reads as a fruit. At 268 the potato is revealed into Veggies and, with no Almanac seeds unlocked, there is no next seed at all, so the packet just goes. Checked with the rules: next = potato at 100 and 267 🪙, null at 268 (it is the next seed from 68 🪙, when strawberry appears). See D39 | bug | developer | Now |

Side note from #61: with no Almanac levels, the "next seed" goal runs out at 268 🪙 everywhere.
That's fine by rails 1B (later seeds come from the Almanac), but the empty slot may feel like a
loss; watch for it in play.

## Batch 7 (2026-12-11, build at main 48281ed: builder chip #44, D37, #47)

KC, verbatim:

> - almanac says opens on pumpkin harvest, then on pumpkin harvest it has a new "opens when..." text. should be the same from the start. ui designer and designer coordinate i think to find best solution
> - seeds pop up when you get enough coins. i think players will see that quickly. but for flowers and fruit its not obvious how to get new ones. need to figure out how to best communicate between all 4 types and how to unlock them (consistent "ghost" option with click and helper text? or click and it takes you to the dedicated location like othe rlinks? other options?)
> - can the beehive "turns {flowers}..." be a link that takes user to the flower selection. i honestly think virtually ever game mechanic related text should do this
> - " every chapter costs honey." not sure if that text is needed? its unclear what it means. either remove it or improve it
> - soil 2 unlock more plots should be the same helper popover. it looks like the toast and feels inconsistent
> - i think we should do a similar thing with the researcher section like we did with the builder. the helper text in the almanac feels weirdly placed rn
> - i thought research wasnt going to give the roomy hives and lavender upgrades directly? is that just cuz we havent finalized the research stuff or am i hallucinating that conversation?

Also logged (PM review, not KC's): at a 1280px desktop window the "Clear · 10 🪙" plot tags truncate to "Clear…".

PM triage (buckets in [backlog.md](../backlog.md), bugs in [bugs.md](../bugs.md), D40–D42 and
questions #33–#35 in [open-questions.md](../open-questions.md)). "Polish batch" =
[2026-12-11-polish-batch.md](2026-12-11-polish-batch.md).

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 62 | Almanac lock line changes after the pumpkin | Agree, and it's a bug, not taste: before the hive unlocks, the Almanac shows the **Hive's** condition ("Unlocks after your first 🎃 Pumpkin harvest", `lockedPlaceHint` in `panels/places.ts` returns the hive's hint for both places), then switches to its own ("Opens when your beehive is built"). The goalpost moves after you reach it. PM lean: every place states **only its own gate, from minute one**, and the chain lives in the link: Almanac always says `🔒 Opens when your [🐝 Hive] is built.`; the Hive says its pumpkin line. Same line the polish batch already specs for #50/#51, just shown from the start. See #33 | bug (copy) | game designer + UI designer (#33), developer | Next session (polish batch, with #50/#51) |
| 63 | Flowers and fruit: not obvious how to get new ones; one way to show unlocks across all 4 kinds | Agree on the problem. Fact: only coin-gated seeds ever show a "next" ghost (`nextSeed` skips anything research-locked), and a kind with nothing seen has no tab at all, so lavender/clover (🐝 Bees 1), blueberries and up (🌱 Soil 3–5) and herbs are invisible until they arrive. PM lean on KC's two options: **both, in that order**: a ghost packet you can tap, which opens its seed card (as every seed does, D36) saying where it comes from as a **link** (`🔒 from [🐝 Bees 1]`) that takes you there with the glow. Pushback: keep it to **one ghost per kind**, or we rebuild the overwhelming locked list KC asked us to remove (#4). Second pushback: D29 changes where new plants come from (a parent's Relative step, not research), so the pattern must name a source generically, not hard-code "Almanac". See #34 | design question | game designer (which ghosts, which source), then UI designer (look, tap) | Next session |
| 64 | Hive's "Bees turn flowers into 🍯": "flowers" a link to the flower seeds; "virtually every mechanic text" should link | Agree on this one and on widening the rule; **pushback on "virtually every"**. The polish batch's rule links only place and level names. Widen it to *anything you can go and get or use*: flowers → the 🌸 Flowers seeds, 🍯 → Hive, 📖 → Almanac, 💧 → Well. Keep its limits (on-screen text only, never inside buttons, toasts or tiles) and add one: **the first mention in a block only**. A paragraph of underlines stops meaning "tap me" and reads like a wiki. See D40 | polish (rule + audit) | UI designer (extends the #51 audit in the polish batch), developer | Next session (polish batch) |
| 65 | ": every chapter costs honey" unclear | Same as #50; still in the build because the polish batch isn't built yet. Already decided there: **removed**; the chapter buttons show their 🍯 price once the Almanac is open, which is the "why". Nothing new to do | polish (copy) | (polish batch #50) | Next session (duplicate of #50) |
| 66 | Locked land (🌱 Soil 2) answers with a toast-like callout, not the popover | Agree. Since D37 a 🪨 plot opens its details popover; the locked meadow next to it still fires a callout (`researchCallout`), which looks like the Undo toast. Rule: **tapping anything on the bed opens its details popover; callouts are only for a tap that failed** (can't afford, well short). The meadow's details: what it opens (plots 7–12), `🔒 needs [🌱 Soil 2]` as a link. See D41 | polish (consistency) | UI designer (details content, in the polish batch), developer | Next session (polish batch) |
| 67 | A researcher like the builder; the Almanac's helper text feels oddly placed | Agree with the pattern (one slot, one character, shown in the bar, like the builder chip). Two pushbacks: (1) the style guide already says the phone bar has **no room** for a second chip, so phone placement is the real design job, not the chip; (2) who studies is a character question, and the cheapest good answer may be the master gardener (D5; research.md's "lessons from the master gardener" name option), not a second new character. The "Studying …" row at the top of the Almanac moves into the chip; the chapter row keeps "studying…". This chip survives D29 (the research slot stays). See #35 | design question | UI designer (chip, phone placement), game designer (who) | Next session |
| 68 | Wasn't research meant to stop giving Roomy hive and lavender directly? | **You're not hallucinating.** D29 (KC, 2026-12-09) moved Roomy hive to a Hive building knob (Boxes, +1 flower a level, coins + builder) and lavender to sunflower's Relative step on the seed track; research only opens categories. The build still runs Almanac v2 (D26, 2026-12-08) because the D29 slice was approved "after a UI pass" and then B+ plant friends took the slot. Known, but not marked as a placeholder anywhere in the build or backlog. See D42 | answered + record gap | PM (records), game designer (D29 brief later) | Next session (brief after play test 1) |
| 69 | (PM review) 1280px desktop: "Clear · 10 🪙" truncates to "Clear…" | Same problem as the polish batch's F2 (phone tag wider than its tile). F2's fix (`−10 🪙`, aria-label keeps the words) is set by breakpoint (<760px); it should switch on the **tile's width**, not the window's, because desktop tiles shrink too | bug | UI designer (extend F2), developer | Next session (polish batch) |

## Batch 8 (2026-12-11, main 6a479b4 / build 48281ed: builder chip, D37 clear details, toast B, plant friends test 1)

KC, verbatim:

> - "New: flowers can go to the bees for 🍯 honey." feels inconsistent. while true, mechanically speaking we send it to the beehive (can be a link). same with the button, maybe should say beehive not bees
> - not sure the builder "tap to see what to build" will work. theres a lot of things they can do. right now it just takes me to the well but can also remove rocks, sometimes beehive, etc. unless it opens a list of everything it can do, not sure if we want that clickable. also side note "tap" isnt always true. maybe thats acceptable in todays world now even on computers?
> - the text for the well refill sometimes makes the nav bar jump a bit horizontally when the text is really long (lke going from 5s to 1s). maybe just needs monospace font? need ui designer to consider that
> - clear this plot popover, can have the builder icon instead of "🔨 Builder takes".
> - clear plot popover, green button needs to make it more obvious that itll use the builder, maybe with their icon
> - "One more plot for the bed" maybe change to "Adds this plot to the bed" or something. rn its awkward phraseing
> - maybe its cuz i cheated or something but i cant unlock herbs? i got the herbs 1 researched but i dont see the herbs filter at all in the seeds section
> - "New: any harvest can go into the Almanac as 📖 notes." add "instead of coins" or something. also maybe the "New" text can be the same pill as on the buttons. true for anyting with the new tag like that
> - new pill slightly covering the text. still readable but a nit
> - not sure if the "let it stay, becomes a friend" makes sense. yes thats the theme but i think better wording for becomes a friend. also not sure if let it stay works either. again mechanically correct but feels off
> - names: eventually needs moderation if visible to all users (garden too). i named mine pussy bitch lol
> - names, textbox is horizontally tiny, only fits like 9 chars. acceptable or need fixing? probably char limit on these too
> - "💧 drink petal" capitalize
> - "🎁 a bit of everything" capitalize. "🎁 a bit of everything, extra ..." cut off.
> - "Grows up in" similar to others, not sure this is clear what this means. tutorial may fix it but should consider it now if its the right phrasing
> - id like the personality to be highlighted better somehow. the first time you get one youre like "oh its generous, what does that even mean both mechanically and thematically"
> - "Gift size: 7 portions + 0.5 💧 = 7.5" what does this even mean? (not an answer to me, to the user)
> - petals are not clear what they do, why you need them, or anything. its just a "heres a buttonn to click who knows what it does"

PM triage (buckets in [backlog.md](../backlog.md), bugs in [bugs.md](../bugs.md), D43–D46 and
question #36 in [open-questions.md](../open-questions.md)). "Polish batch" =
[2026-12-11-polish-batch.md](2026-12-11-polish-batch.md). "Friends copy" = question #36 (one pass for
#79 and #82–#87, game designer + UI designer).

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 70 | "flowers can go to the bees"; button says Bees, not beehive; line could be a link | **Agree on the word, hold the line on the link.** The place is called **Hive** everywhere else (rail, panel, polish batch lock line), so the harvest button becomes `🐝 Hive` (today `🍯 Bees`, `TakeButtons.tsx:11`) and the line says Hive (`garden/labels.ts:49`). The link: the polish batch's audit already ruled **no link** on these lines (they sit in the harvest choice, and the button right under them *is* the action; a link there sends you away from the harvest to read about the thing the button does). See D44 | polish (copy) | UI designer (copy, with #77), developer | Next session (polish batch) |
| 71 | Builder chip's "Tap to see what to build": free builder just opens the Well, but it could clear rocks, build the hive; and "tap" isn't always true | **Agree; KC's "list" option, kept tiny.** Fact: a free chip opens the Hive if it can be built, else the Well (`builderTarget`, `common/builder.ts:34-40`); rocks are never offered. A busy chip opening its job is right and stays. Free: the chip opens a small details popover (D41's pattern) listing what the builder can do now, each a D40 link: `🪣 Well → level 3 · −60 🪙`, `🐝 Hive`, `🪨 a plot · from −10 🪙`. At most three lines, because there are only three kinds of job. On "tap": don't name the gesture in copy (`See what to build`); where a sentence needs a verb, "tap" is fine (touch-first and widely understood on desktop too), so no "tap/click" switching. Three strings name it today (`builderLabels.ts:20`, `PotInfo.tsx:16`, `mothers/labels.ts:44`). See D45 | polish (flow + copy rule) | UI designer (popover, writing rule in §4a), developer | Next session |
| 72 | Well refill time in the bar makes the bar jump sideways | Agree it's a bug; **monospace won't fix it.** The digits are already tabular (`.res-word`, `style.css:58`); the jump comes from the text changing length ("+5 in 1m 5s" → "+5 in 5s"), which reflows everything after it, the builder chip included. UI designer: a fixed width for the water word (e.g. `min-width` in `ch` for the longest form) or a fixed-shape format. Desktop only: the word is hidden on phone (`style.css:84`) | bug (layout) | UI designer, developer | Next session (polish batch) |
| 73 | Clear details: builder icon instead of "🔨 Builder takes" | Agree. Since the builder chip, 👷 *is* the builder and 🔨 means "hammering" (the busy badge); the polish batch already drops 🔨 from the clear tag (#69). Row becomes `👷 Builder · 2m` or similar (`ClearPlotDetails.tsx:24`). See D46 | polish (copy) | UI designer, developer | Next session (polish batch) |
| 74 | Clear button should show it uses the builder (their icon) | Agree, and wider: every button that books the builder shows 👷 the same way: Clear plot, the Well's upgrade, the Hive's build (`BuildButton.tsx`, which says "🔨 Busy"). One pattern, so "this takes the builder" is learned once. See D46 | polish (consistency) | UI designer, developer | Next session (polish batch) |
| 75 | "One more plot for the bed" is awkward | Agree. KC's "Adds this plot to the bed" is the default; UI designer may tighten (`ClearPlotDetails.tsx:21`) | polish (copy) | UI designer | Next session (polish batch) |
| 76 | Herbs 1 researched, no Herbs tab | **Not the cheat; a real bug, and our own D39 caused it.** Basil (the only Herbs 1 seed) costs 40 🪙. A research-opened seed still waits for coins to be revealed (rails 1B: unlocked **and** you can afford it, `inReach` in `game/seedReveal.ts:10-15`). Under 40 🪙, basil becomes the one "next" seed (`nextSeed`, `seedReveal.ts:30-33`), but D39 draws it only in its own kind's tab (`nextSeedIn`, `seedReveal.ts:36-39`), and the Herbs tab only exists once an herb is seen (`seenKinds`, `SeedBar.tsx:18-19`). So it's drawn nowhere. The pot corners also hide unless the Herbs tab is open (`PotLayer.tsx:22`), so the research looks like it did nothing. Checked with the rules (Soil 2 + Herbs 1 done): 39 🪙 → kinds veggie, flower, next = basil (invisible); 40 🪙 → the Herbs tab appears. The dev panel has no research cheat (speed, skip, give, pace, reset only), so no step was skipped. Same trap for 🌽 corn (Soil 1, 95 🪙), 🪷 water lily (Water 2, 50 🪙) and the Soil 3+ fruit. Fix: a seed opened by research is revealed when the research finishes, as a short packet if you can't afford it yet (D36). See D43 | bug | developer | **Now** |
| 77 | Notes line: add "instead of coins"; "New:" text should be the same pill as on the buttons, everywhere | Agree on both, with a wording nudge: "instead of coins" is wrong for a flower, which could go to the Hive too; "instead of selling it" holds for every harvest (`garden/labels.ts:50`). The New-line prefix becomes the `NewMark` pill (`common/NewMark.tsx`) on all three lines (bees, notes, stay); UI designer decides whether the button keeps its own pill too (two pills for one piece of news may be one too many) | polish (copy + consistency) | UI designer, developer | Next session (polish batch) |
| 78 | New pill slightly covers the button text | Agree, nit: `.new-mark` sits at `top: -11px` over the button's edge (`style.css:522`), so on a short button it reaches the label. UI designer moves it or gives the button top room | polish | UI designer, developer | Next session (polish batch) |
| 79 | "Let it stay · becomes a friend: a name and gifts" feels off | Agree something's off; it's the button for the game's heart, so it goes to the friends copy pass (#36), not a quick swap. Pushback on one part: the *verb* should still say the plant is staying instead of being harvested (that's the choice being made; `LetItStayButton.tsx:8`). The subline is the weak half: "becomes a friend" restates the label. Note KC's own rule, names last: pick wording that is clear for test 1, not the final name | copy (heart) | game designer + UI designer (#36) | Now (design only) |
| 80 | Names will need moderation once others can see them (garden name too) | Agree; parked until names are visible to anyone but you (neighbourhoods, shared garden links). Then it covers every player-made thing others see: friend names, the garden name, pictures (already flagged in the B+ write-up). Nothing to do while it's a local, single-player save | future requirement | PM (when neighbourhoods are scoped) | Stretch |
| 81 | Name box fits ~9 characters; needs a limit? | The limit exists: 24 characters (`NAMES.maxLength`, `content.ts:365`; `NameField.tsx:27`). The box is narrow because it shares a row with the button inside the details head (`.name-field input { flex: 1; min-width: 0 }`, `style.css:39-43`). Fix the width (the field on its own row, sized for 24 characters), not the limit. Also closes the UI leftover "text-field style" (not in the guide yet) | polish | UI designer, developer | Next session (polish batch) |
| 82 | "💧 drink petal" should be capitalised | Agree, and the name itself is part of the problem in #87 ("drink" petal = ? `PETALS.water.name`, `content.ts:479`). Folded into #36 so we don't capitalise a word we may replace | copy | #36 | Now (design only) |
| 83 | "🎁 a bit of everything" lowercase; "…extra …" cuts off | Agree, real bug on both. The label is built lowercase (`gifts.ts:113-114`) and the long form ("a bit of everything, extra coins and honey") is wider than the chip. Folded into #36: the fix is a shorter label, not a smaller font | bug (copy) | #36, then developer | Now (design only) |
| 84 | "Grows up in" unclear | Agree. It's the friend's stage timer (`friends/labels.ts:27`: Friend → Grown → ready to put down roots), and on a plant "grows" already means the crop timer. KC is right that the tutorial may carry it, but **pushback**: the label has to stand on its own (a returning player, a skipped tutorial, a second friend weeks later); the master gardener teaches it once, the label reminds you forever. #36 | copy | #36 | Now (design only) |
| 85 | Personality needs to be highlighted; "generous" means what? | Agree. Today it's a word in the subline ("Generous radish · Friend") and its effect sits behind More info ("Generous: bigger harvest", `friends/labels.ts:19-22`). And that perk line is already flagged as wrong: Generous's bonus is a sell price (`content.ts:457`), so "bigger harvest" misleads (open call in "Pick up here"). #36: a first-meeting moment (when the friend is named) that says what it means in play, and in words that fit the character | copy + teaching | #36 | Now (design only) |
| 86 | "Gift size: 7 portions + 0.5 💧 = 7.5" means nothing to a player | Agree. "Portions" is an internal unit leaking out (`GiftDetailsView.tsx:16`). Pushback on removing the numbers layer entirely: More info is the B+ design's deliberate "numbers for those who want them" layer (no decision needs it). It must still be readable: no undefined units. #36 | copy | #36 | Now (design only) |
| 87 | Petals: what they do, why you'd want one, unclear | Agree, and it's the biggest of the group: an unexplained button on a friend is the opposite of "plants that feel like friends". Today: a "Petals" box with "💧 drink petal · Fill · 5 💧" and "Fill it: their next gift leans to 🍯 and grows a little" (`PetalBox.tsx`, `friends/labels.ts:36-39`). #36 must say what a petal is *for the friend* (thematic) and what it does (a bigger gift, more honey), and the game designer may propose the bold option of **hiding petals until a later step** if one line can't explain them | design question (teaching) | #36 | Now (design only) |

Grouping: #79 and #82–#87 are one problem, not seven: a new friend's words don't teach what a friend
is, does, or wants. They go to the game designer and UI designer as one question (#36), with the
master gardener tutorial (D5/D6, not designed yet) named as a possible carrier for first-time
teaching only.

## Batch 9 (2026-12-11, main 2b38663: herb pots, after D43 made herbs reachable)

KC, verbatim:

> - herbs. "no open plot beside it" hover text redundant with click text and they go on top of eachother
> - should herb pots take time? feels weird it doesnt when nearly everything else costing money does
> - "Empty pot · choose an herb seed, then tap the pot to plant it." text shows up and pushes seeds section down. might become obsolete after ui redesign for seeds. but i feel like this should be a pop over for consistency like other garden items?
> - clicking herb pot should auto select the herb section, right?
> - herbs: "Plant −40 🪙 −10 💧 pot 🪴 −50 🪙" the "pot" part is confusing to me

PM triage (buckets in [backlog.md](../backlog.md), bugs in [bugs.md](../bugs.md), D47–D49 and
question #37 in [open-questions.md](../open-questions.md)). "Polish batch" =
[2026-12-11-polish-batch.md](2026-12-11-polish-batch.md). #90 and #91 are one change (D48): pots
answer taps the way the rest of the bed does.

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 88 | Pot corner: the "No open plot beside it" hover text repeats the tap's callout and they stack | Agree, real bug, desktop only (phone has no hover). Fact: a dimmed ＋ corner carries `data-tip` = "No open plot beside it" (`potSpotTip`, `garden/labels.ts:36`; `PotLayer.tsx:37`), and the tap answers with a callout whose title is the same words (`potNeedsPlotCallout`, `actions/nudges.ts:33`). The pot corners are the only `data-tip` users in the build. Rule: **the hover tip says what the thing is; the callout says why the tap didn't work** (D41's "callouts are for failed taps"), and the tip hides while its own callout is showing. So the corner's tip is always "Place a pot · −50 🪙", lit or dimmed; the callout keeps the reason. The same overlap happens on a coin-short corner ("Place a pot" tip over the coins callout) | bug (layout + copy) | UI designer (tip vs callout rule, one line in the guide), developer | Next session (polish batch) |
| 89 | Should placing a herb pot take time? | **A fork, for KC; PM leans yes, as a builder job.** Fact: a pot is 50 🪙, instant, no builder (`placePot`, `game/pots.ts:35-45`), and Undo can take it back. Pushback on the premise: not everything that costs coins takes time; seeds don't. The line the game actually draws is **built things take the 👷 builder** (clear a plot, the Well, the Hive), **bought things don't** (seeds). So the real question is whether a pot is built or bought. PM lean: built, a short builder job, because it's the one thing you put on the bed that skips the builder, and it makes the pot a choice against the Well or a 🪨 plot (choices over passive effects). Costs to weigh: herbs are already weak early (#26) and this adds a wait before a 1 h herb; builder jobs can't be undone (D16), so placing a pot would open details first like a 🪨 plot (D37, +1 tap) and lose its Undo; D45's builder list grows to four lines. See #37 | design question | game designer (2–3 options), then KC | Next session (not test 1: pots stay instant until KC picks) |
| 90 | The empty-pot strip under the bed pushes the seeds down; should be a popover like other garden items | Agree. D41 already says it ("tapping anything on the bed opens its details popover"), but the polish batch's audit listed only callouts and missed pots: every pot state (empty, growing, full) answers with a text strip under the garden (`PotInfo.tsx`, rendered by `Garden.tsx:31`), which moves the tray. **Not made obsolete by #42 B:** B moves the seeds on desktop only, and the strip stays under the bed on every screen (B's softening item 5 only rewrote its copy). A growing or full pot opens a details popover (name, state, Pick / 📖 / Dig up), as a plot does; the empty pot is handled by #91. See D48 | polish (consistency) | UI designer (pot details in the polish batch), developer | Next session (polish batch) |
| 91 | Tapping a herb pot should select the Herbs section | Agree for an **empty** pot, with one pushback: that tap only picks, it doesn't plant. Fact: an empty pot plants the picked seed only if it's an herb (`tapPot`, `actions/potActions.ts:16-21`); with a veggie picked, it shows the strip and nothing else. New: an empty pot with no herb picked opens the Herbs tab and picks an herb (the last one you planted, else the first shown); the next tap on the pot plants it, the same as an empty plot. Planting on the first tap would spend 40 🪙 and 10 💧 on a seed the player never chose. A growing or full pot doesn't switch the tray (you came to pick, not plant). On desktop under #42 B, the pick shows in the Seeds rail entry (B's softening item 1), so no panel switch is needed. See D48 | polish (flow) | UI designer (what the empty pot shows on that first tap), developer | Next session (polish batch) |
| 92 | Herb seed card: "Plant −40 🪙 −10 💧 pot 🪴 −50 🪙", the "pot" part is confusing | Agree, and it's a bug, not only wording: **planting never charges for a pot.** The card adds the pot's price to every herb (`seedRecipe`, `garden/recipe.ts:102,106`; `SeedRecipe.tsx:20`), but the pot is bought separately on a ＋ corner (`placePot`), and with an empty pot already placed the card still says −50 🪙. Rule: the Plant row lists only what planting spends; with no empty pot, a need line in D36's style says what's missing and where to get it (e.g. "Needs an empty 🪴 pot · place one on a ＋ corner, −50 🪙"); with an empty pot, nothing. The screen reader sentence follows | bug (copy) | UI designer (need line words), developer | Next session (polish batch) |

## Batch 10 (2026-12-11, main 7f11aa4)

KC, verbatim:

> - herbs: "Need 12 more 🪙 · sell a harvest" harvest isnt the only way to get coins (althought the most obvious and common for early game)

PM triage (bucket in [backlog.md](../backlog.md)).

| # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|
| 93 | Seed card need line "Need 12 more 🪙 · sell a harvest": a harvest isn't the only way to get coins | Agree, a copy tweak. Fact: it's D36's coins need line, one fixed string for every case (`needLine` / `needWords`, `garden/needLines.ts`). Coins also come from a kept plant's gifts (most carry some 🪙), and returning a bought seed refunds its price (`seeds.ts`). **Pushback on listing them all:** the need line's job (D36) is one short line at 390px that says what to do next, and a list of sources turns it into a lookup table. And a seed refund shouldn't be advertised: it undoes a purchase rather than earning, and suggesting it on a seed card nudges you to un-buy seeds to buy other seeds. Rule for the UI designer: **one line at 390, at most two sources, named as things in the garden, no refunds**; e.g. `Need 12 more 🪙 · from harvests and gifts` (wording is the UI designer's). The screen-reader sentence follows. Not chosen for now: a line that picks the source from your state ("collect Pip's gift"): more logic for a hint that can guess wrong; revisit with the master gardener | copy | UI designer (words), developer | Next session (polish batch) |

## Batch 11 (2026-12-09, main d834a25: speaking plants A, fruit drink S1)

KC, verbatim ("go ahead and merge in the easy wins right away is fine"):

> 1. clear this plot pop up feels redundant messaging. cost listed twice, builder icon twice, "clear plot" twice in header and button. i feel like that can be streamlined?
> 2. in some mocks the boulder green bg had vertical stripes i think? that looked nice
> 3. "<plant name> can move to the Meadow. They keep giving gifts there while they drink, and this plot frees up." meadow should be a link. similarly i think meadow should always be present with a lock like beehive and almanac do
> 4. seeds shop "Corn; needs {coin}" wraps funny (not exclusive to corn, just an example)
> 5. Progress bar on seed needs more padding vertically
> 6. With 77 coins, corn and potato are present. corn is illuminated and has progress bar. Potato is dulled and no bar. Why?
> 7. "· sell a harvest" don't think we need that text anywhere
> 8. Clicking empty herb pot should show the pop over not the helper notification below the garden
> 9. Sell, honey, and notes buttons have unneeded redundant icon imo
> 10. What to build pop over can be in the first person from the builders perspective I think. "What I can build" "I can do one thing at a time" examples. Similarly "one more to plant" is confusing language
> 11. Link hover green feels too large vertically
> 12. Clicking links orange highlight feels like it needs padding or something in some cases
> 13. What to build padding gets weird when soil 2 is unlocked for the plots
> 14. Hive should have a helper text "give it flowers" or something as a link to the flower section
> 15. Almanac still has disabled buttons when you have no honey. I thought I called that out. Maybe similar to above, have a text with a link to the hive? Is this too much links? I'm just trying to make it easy for users to go to what they need without having to find it in the ui. Maybe later a setting for "I've played before" to remove some helper text? Down the road option to consider, nothing now for that
> 16. The layout in the almanac for levels is confusing "Lv 0 → 1: 🪻 Lavender and 🍀 clover · 5m"
> 17. I don't think herbs needs to be washed out text. The button is disabled and there's a "needs soil 2". That's enough imo

PM triage (buckets in [backlog.md](../backlog.md); D56–D60 and questions #40–#41 in
[open-questions.md](../open-questions.md)). Checked on the build (own dev server, 390×844 and 1440×900,
seeded save). **Pot branch** = the developer's pot-screens branch (D52), not merged yet; items marked
"after the pot merge" touch the same files (`ClearPlotDetails`, "What to build", `needLines.ts`,
`seedsStatus.ts`, `PotInfo`) and are built on top of it, not beside it.

| # | KC # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|
| 94 | 1 | Clear details say everything twice | Agree. Measured at 390: title "Clear this plot" and button "Clear plot"; "Costs 60 🪙" box and the button's "−60 🪙"; "👷 Builder 45s" row and the button's 👷. Three boxes for one decision. PM lean for the artist: **the head names the thing, the button is the only place for the verb and the price**; the cost box shows only when you're short (it earns its place then: the coin line toward the goal); the time joins the button's subline or the head. That bends D46's "time beside the button", so it's an artist call with the PM able to amend D46. Applies to the pot branch's "Make a pot here" details too (a copy of this one, sharing `BuilderTimeBox`), so one spec for both. See #40 | polish (layout + copy) | artist, then developer | Now, after the pot merge |
| 95 | 2 | Boulder plot: the striped green from the mocks | Agree it's worth a look. Fact: the striped mock is option B's `.plot.locked` (vertical stripes); in the build the 🪨 tile is flat `--color-grass-dark` while the fenced **More land** already wears vertical stripes (`.meadow`, `style.css:308`). The artist's question: stripes on 🪨 tiles without blurring "clear this now" (🪨) and "needs research first" (fenced land), e.g. a different stripe | polish (look) | artist | Next session |
| 96 | 3 | "meadow" in Next step should link; the Meadow always shown, locked, like Hive and Almanac | Agree on both; they're one change. Today the Meadow joins the rail at the first graduation (R2 M1), so a link before then would have nowhere to go. Showing it locked from the start also tells a new player, early, that a plant you keep can stay for good: it serves the heart. Lock line (its own gate only, #62): `🔒 Opens when a plant you keep puts down roots.` The fenced land's "meadow" is only a CSS class (on screen it's "More land"), so no clash. See D56 | polish (flow) | developer | Now (easy win) |
| 97 | 4 | Seeds rail entry "🌽 Corn · need 18 🪙" wraps funny | Agree, and it's not a wrap: by spec the detail always sits on line 2 (`.pick-detail`), so line 2 starts with "· ", which reads like a broken line. Drop the leading "· " from every detail (the line break is the separator). Desktop only | bug (copy) | developer | Now, after the pot merge (`seedsStatus.ts`) |
| 98 | 5 | Coin line on a short seed packet needs room | Agree, real bug: at 390 the line (`.save-line`, 4px, `bottom: 7px`) sits 4px **inside** the price's line box, touching the digits. Exact fix in the build list | bug (layout) | developer, artist spot-checks | Now (easy win) |
| 99 | 6 | 77 🪙: corn lit with a bar, potato dulled with none. Why? | **Not a bug in the rules; a real problem in how it reads.** Corn is research-opened (🌱 Soil 1), and D43 shows a research-opened seed at once, as a *short* packet: selectable, dashed, with the coin line (77 / 95). Potato (268, no research) hasn't been reached yet, so it's the one *next* seed (rails 1B, D39): a greyed teaser you can't pick, no bar. Two coin-short seeds, two looks, and the player can't know why. PM lean: one "saving toward" look for both (dashed + coin line); the teaser keeps only its greyed sprite as "not met yet", and opens its seed card when tapped, which #63 / #34 already proposes for ghosts. Folded into #34 so it's one design, not two. See #41 | design question (look) | artist (with #34's game designer) | Next session (with #63) |
| 100 | 7 | "· sell a harvest": not needed anywhere | **Agree, and it overrides the PM's #93 call** ("from harvests and gifts", polish batch Part 5, not yet built). The need line's job (D36) is to say what's short; every player learns where coins come from in the first minute. Drop the tail everywhere: seed card need line and its sentence, and the clear (and make-a-pot) cost box's "· sell a few harvests". See D57 | copy | developer | Now, after the pot merge (`needLines.ts`, `ClearCostBox`) |
| 101 | 8 | Empty herb pot: popover, not the strip under the garden | Already decided: **D48** (#90/#91), still unbuilt, and the pot branch keeps the strip (it adds Pick up to it). Raised from Next session to **Now**: it's the same component the pot branch just touched, and KC hit it twice. Artist specs the pot details (D48 has no spec yet), developer builds right after the pot merge | polish (consistency) | artist, then developer | Now, after the pot merge |
| 102 | 9 | Sell / Hive / Notes buttons: the icon repeats | Agree: `🪙 Sell` over `+20 🪙`, `📖 Notes` over `+3 📖`; the gain already carries the icon. Labels become `Sell`, `Hive`, `Notes`; the gain line keeps its unit. 👷 on builder buttons and 💛 on Keep stay: there the icon adds meaning (uses the builder; keep). See D59 | polish (copy) | developer; artist updates the guide row | Now (easy win) |
| 103 | 10 | "What to build" in the builder's first person; "one more to plant" confusing | Agree on the head, **pushback on the rows**. Head: `What I can build` / `I do one job at a time` (the 👷 face makes it read as speech, like the plants' details). Rows stay plain lines, not sentences: they're a list you scan, and "I can clear a plot for 60 🪙 in 45s" × 4 is a paragraph. "one more to plant" → `room for one more plant`; the pot branch's `one more for herbs` → `a home for an herb`. See D60 | copy | developer | Now, after the pot merge |
| 104 | 11 | Link hover green is too tall | Agree, a side effect of the 44px hit-area trick (#51): `button.go-link` pads 10px above and below, and the hover colour fills the padding. Clip the hover colour to the text; hit area unchanged. Exact CSS in the build list | bug (look) | developer, artist spot-checks | Now (easy win) |
| 105 | 12 | The orange glow where a link lands needs padding "in some cases" | Agree. Only the Almanac's chapter row pads its glow (`.row.glow`); the generic `[data-glow]` (place titles, seed packets, kind tabs) hugs its target. The artist names one padding rule for every glow target and checks each | polish (look) | artist, then developer | Next session |
| 106 | 13 | "What to build" padding gets weird with Soil 2 | Agree, but it's not Soil 2: any row whose right side is long ("Need 3 more 🪙") wraps on phone and desktop alike (the popover is 360px on both), and the wrapped cost sits on the box's bottom edge with uneven row heights. Reproduced with and without Soil 2. The pot branch adds a fourth row, so it gets worse. Artist specs the wrapped row with #103's words | bug (layout) | artist, then developer | Now, after the pot merge |
| 107 | 14 | Hive: a "give it flowers" line linking to the flowers | Agree. A built Hive shows only its slots, no words (the rail says "Send it flowers"). Add one line under the slots with the same `flowers` link the unbuilt Hive already has (D40, `linkIfThere`). Exact words in the build list | polish (copy) | developer | Now (easy win) |
| 108 | 15 | Almanac: disabled chapter buttons with no honey; a line linking to the Hive? Too many links? | **Yes to the line, pushback on removing the buttons.** Each button shows its chapter's price, and the Almanac's choice is which chapter to raise: hide the buttons and the prices go with them. What's wrong today is that they're disabled without saying why, which breaks our own rule (R2 #15, D46: a disabled button says why). So: the button keeps its price and gains the reason (`Need 12 more 🍯`, as the builder buttons do), and one line at the top links the Hive. **Too many links?** Not with D40's limits (plain text only, first mention, only where there's a place to go): one link per panel here. "I've played before": Stretch, as KC said. See D58 | polish (copy + consistency) | developer | Now (easy win) |
| 109 | 16 | Almanac level line "Lv 0 → 1: 🪻 Lavender and 🍀 clover · 5m" confusing | Agree. The "→ 1:" is the confusing part. Copy fix only: `Next: 🪻 Lavender and 🍀 clover · 5m`. **No layout work**: Almanac v2 is a placeholder the D29 slice replaces (D42), so we don't polish its layout | copy | developer | Now (easy win) |
| 110 | 17 | Herbs chapter shouldn't be washed out | Agree. `.row.locked` sets `opacity: .5` on the whole row, which also drops the `needs 🌱 Soil 2` link and muted text below readable contrast. The disabled button and the lock words carry it. Remove the opacity | bug (look, accessibility) | developer | Now (easy win) |

Pattern worth naming: #94, #102 and #108 are one habit, a fact said twice (title and button, icon and
gain, a disabled button with no words). The rule the artist adds to §4a: **say each fact once, on the
control that acts on it; a disabled control says why.**

### Artist spot-check of the batch 11 easy wins (2026-12-09, main 2ee9285)

Own dev server, 390×844 and 1440×900, seeded saves (fresh; 77 🪙 with corn/potato short, a ready
sunflower, Pip ready to put down roots, Hive built; Almanac with 3 🍯 and Herbs locked).

**Good as built:** locked Meadow on the rail (phone 2×2 from the first minute; desktop 5 entries), its
lock line, Next step's `🌳 Meadow` link (opens the Meadow and scrolls to it on phone); the packet coin line
clears the price (~2px under the price box, 5px off the bottom); `Sell` / `Hive` / `Notes` with the gain
underneath; place-link hover hugs the words (Next step, Hive line, Almanac honey line); the Hive line; the
honey line; `Next: …` level lines; the Herbs row unfaded.

**Developer's spacing, approved:** `.hive-note` and `.almanac-hint` margins of `--space-4` (8px) and
`button.study` as an inline-flex column. Written into the style guide (§4 "Almanac chapter row",
"Hive, built"). One wording fix: the `.save-line` comment says "the packet grows below it"; it doesn't
(the packet stays 76px and its contents rise 5px). Change the comment to
`/* The coin line clears the price (#98): 10px bottom padding lifts the sprite and price. */`. No visual change.

**Fix (new item for the PM to number; bug, look; the #104 complaint is still there in one place):** a requirement link inside an
Almanac row (`🔒 needs 🌱 Soil 2`, `ResearchLink`, class `req-link` only) picks up `.row button
{ min-height: var(--control-h) }`, so it is a 48px inline block: the Herbs row's text lines spread
(Lv 0 → lock line → wrap ~30px apart instead of ~19px) and its hover green fills a 48px-tall box. Exact change
in `src/style.css`:
```css
.row button:not(.req-link) { min-height: var(--control-h); }
```
and give `ResearchLink` the hit-area class: `className="req-link go-link"`. Its 44px hit area then comes from
the go-link padding like every other text link. Check: the Herbs row reads as three even lines and the
Soil 2 hover hugs the words.

Not batch 11, seen in passing: on desktop the Hive rail status "Send it flowers" wraps to two lines in the
200px rail (the other entries are one line). Leave for the rail's next pass.

**Added after the pot merge (main d75e957): #97, #100 / D57, #103 / D60.** All three are right as built,
at 390 and 1440, with nothing to fix:
- **#97:** the desktop Seeds rail reads `🌽 Corn` over `need 83 🪙`, and line 2 has no leading dot.
- **#100 / D57:** the seed card's need line is `Need 83 more 🪙`, and the water line keeps its `· next +5 in …`,
  which is right because D57 is coins only. The clear cost box reads `28 more 🪙`.
- **#103 / D60:** the head reads `What I can build` / `I do one job at a time`, and the rows read `room for one more
  plant` and `a home for an herb`. The plot row still wraps its `Need 28 more 🪙` onto a second line at 390.
  That's #106, the wrapped-row spec still owed by the artist, not a new bug.

The style guide is updated: the Seeds rail row, the need-line table, the clear-plot details and the What to build head.

## Batch 12 (KC, 2026-12-10, end of session; triaged by the PM below as #111–#115)

KC: "Record these but no actions." For the PM to triage next session. Notes in *italics* are the main
session's pointers, not decisions.

1. **Meadow lock line.** "🔒 Locked: Opens when a plant you keep puts down roots." "This won't make any
   sense to a new player." *From D56 (#96). A new player knows neither "keep" nor "puts down roots" yet.*
2. **Rail order.** "I think the order of the shop, hive, meadow should be in the order you unlock/use
   them. Mostly meadow should be last. Agree?" *Today's order (`placeList` in `src/ui/panels/places.ts`):
   Seeds (desktop), Well, Meadow, Hive, Almanac. In unlock order it would be Seeds, Well, Hive, Almanac,
   Meadow. Main session agrees with KC: since D56 puts the locked Meadow on the rail from minute one,
   sitting second makes the farthest-off place look like the next one. Needs the PM/artist to confirm
   the phone 2×2 grid still reads well.*
3. **Fruit "Again" row.** "Again −5 💧 → 🪙 47 in 15m" "maybe should say 'every 15m' or something? Still
   feels off to me." *From the S1 fruit-drink seed card (artist approved "Again"; style guide §4 Fruit
   drink). Note the regrow only starts after each drink, so "every 15m" isn't strictly true either.*
4. **Coin-short seeds.** "When a seed is locked due to not enough coins, it's faded. No progress bar.
   Feels inconsistent." *Same as #99 / question #41 (one look for coin-short seeds, with #34), still owed
   by the artist.* "Also, the helper pop over says sell a harvest, which is not strictly true as there
   are other sources." *A D57 leftover: `coinsShortCallout` in `src/ui/actions/nudges.ts` still defaults
   its sub to "Sell a harvest to earn them". Likely an easy win.*
5. **What I can build padding.** "Padding on what the builder can make gets wonky when there's extra text
   like 'room for one more plant'." *Same as #106 (the wrapped-row spec still owed by the artist); now
   worse with D60's longer row words.*

PM triage (2026-12-10; buckets in [backlog.md](../backlog.md), D67–D68 in
[open-questions.md](../open-questions.md)). Checked in the code on main 3699317. #111 and #112 touch
`src/ui/panels/places.ts`, which the tutorial branch also edits (the Hive's lock line), so they go on
that branch or right after it merges.

| # | KC # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|
| 111 | 1 | Meadow lock line means nothing to a new player | Agree. "Keep" and "puts down roots" are words a player meets hours later (Let it stay opens with the first Soil or Water level, D32). The line should say what the place is in everyday words, and still name its own gate (#62). New line: `A home for plants you keep, once they've grown roots.` It promises the heart (a plant can stay) and maps onto the Rooted stage word the player sees later. See D68 | copy | developer | Now (easy win) |
| 112 | 2 | Rail in unlock order, Meadow last | Agree. Since D56 the locked Meadow sits second from minute one, which reads as "next" when it's the farthest off. Unlock order is Well, Hive (first bloom), Almanac (Hive built), Meadow (first plant rooted, which needs Let it stay, which needs an Almanac level), so it's strict. Phone 2×2 reads Well, Hive / Almanac, Meadow, top-left to bottom-right; desktop Seeds first as now. Last is also a slot that never moves when it opens, D56's reason for a fixed slot. See D67 | flow | developer; artist updates the guide's rail row | Now (easy win) |
| 113 | 3 | Fruit "Again −5 💧 → 🪙 47 in 15m" still feels off; "every 15m"? | Agree it's off, **pushback on "every"**: the regrow starts only after each drink, so "every 15m" promises something the plant doesn't do. The label is the problem: "Again" doesn't say what repeats. PM lean: label `Regrow`, the row unchanged (`Regrow −5 💧 → 🪙 47 in 15m`); the sentence for screen readers already says "after each pick". The code marks the label a placeholder for the artist | copy | artist (label and width at 390), then developer | Now (quick) |
| 114 | 4 | Coin-short seed faded with no bar; the callout says "sell a harvest" | (a) Same as #99 / question #41, which the artist is speccing now. PM call: the look **no longer waits on #34 / #63** (ghosts for research-locked seeds wait on D29; one look for "save for this" doesn't). (b) Agree, a D57 leftover: tapping the faded teaser calls `explainNextSeed` → `coinsShortCallout`, whose default sub is "Sell a harvest to earn them". Drop the sub | (a) look (b) copy | (a) artist, then developer (b) developer | (a) Now (b) Now (easy win) |
| 115 | 5 | What I can build padding wonky with "room for one more plant" | Same as #106 (artist speccing now), worse with D60's longer words. The spec must cover the plot row at 390 and 1440, with and without Soil 2, and the pot row | bug (layout) | artist, then developer | Now |

## Batch 13 (KC, 2026-12-10, on main e0f0211 with the tutorial; triaged by the PM below as #116–#126)

KC, verbatim:

> 1. Adding flower to hive opens the hive tab as a QOL maybe. Alternative the new text with a link to the hive
> 2. Undo opens the plants pop over, if there was a choice or always?
> 3. Research still has cursor: cancel or whatever. Is that just being missed or just de prioritized?
> 4. Once notes are unlocked, the GET: x or y in the seeds selection should show that like flowers do
> 5. Meadow needs a visual lift. They went from being cute in the garden to just a bunch of tiles
> 6. Rest moon icon hard to see on the beige or white bg
> 7. Toggle drink/rest has the helper text show up. Helpful, but the gift section jumps so it feels like it changes. Should visually stay put so its clear that its changing when you toggle it
> 8. I don't love "drinking". Any better ideas?
> 9. Rename plant maybe cancel button?
> 10. Is care actually a choice? Giving extra water to a plant seems like "yea duh I'll do that it's basically nothing". Does it scale or grow?
> 11. Taking seeds to the pouch can feel bad if it's nearly full. Take all 192 coins or only one seed. I wonder if taking seeds is all of them but if it's going to fill the pouch then the remainder can be the rest of the gift? Or is that just part of the choice. Seems feel bad

Same message: play test 1 ended ("I think in general meadow is good. Needs some tweaking but worth continuing
and ending test 1."), recorded as D69. Items 5–11 are the "tweaking": all Meadow and friends.

PM triage (2026-12-10; checked in the code on main e0f0211; buckets in [backlog.md](../backlog.md), D69–D74 and
questions #45–#49 in [open-questions.md](../open-questions.md)).

| # | KC # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|
| 116 | 1 | A flower sent to the Hive opens the Hive, or the toast links it | **Pushback on both.** Auto-open pulls you out of the bed mid-harvest, and with three flowers ready you'd bounce Hive, bed, Hive. A link in the toast is a second control in a 4-second toast that already holds Undo and, on phone, sits under the plot (placement B). What KC is missing is *seeing the flower arrive*. Today the toast says `🌻 → 🐝` and the Hive's rail entry quietly turns to `Honey in 4m`. Ask the artist for a small arrival moment on the Hive's rail entry (the same glow the tutorial gives a place that opens, or a 🌻 flying to it), which is visible on both layouts and needs no tap. See D72 | look (motion) | artist, then developer | Next session |
| 117 | 2 | Undo opens the plant's popover: when there was a choice, or always? | **What happens (`useGame.ts` `undoTo`, the `apply` callers in `src/ui/actions/`):** Undo only puts the game state back. It never opens anything. Checked in the browser: sell a radish in one tap, then Undo: nothing opens (390 and 1440). The one case is **💛 Let it stay**: keeping a plant opens their details to name them (`friendActions.ts:20` selects the plot). If you Undo from there, the details stay open and now show the ready crop with its choices again (Sell / Hive / Let it stay). So it isn't "if there was a choice": you were already in that popover when you pressed Let it stay. Harvest, Dig up, Graduate and pot pick-up all close the details, so Undo opens nothing after them. **Pushback, no change:** Undo should return you to the screen you were on, and that screen was the choice. You can pick Sell right there without tapping the plot again. See D74 | flow | — | Rejected (no change) |
| 118 | 3 | Research buttons still show the "not allowed" cursor: missed or deprioritised? | **Missed. It wasn't deprioritised.** It's one global rule from slice 1 (`src/style.css:187`, `button:disabled { cursor: not-allowed; … }`, commit 4868941), so every disabled button has it: Almanac study buttons, Build, Water, line seeds. KC named it on 2026-12-09 (L3 #15, "zero feedback except cursor … same with unlocking via research"). We read that as "no feedback on phone" and fixed the feedback (callouts, D41; reasons on buttons, D58), but nobody looked at the cursor itself. It was never logged, so the PM should have caught it. Now that every disabled button says why on its face, the 🚫 cursor is just a scold. Fix: default cursor. See D71 | bug (look) | developer; artist adds one line to the guide's §4 disabled column | Now (easy win) |
| 119 | 4 | Once notes are open, the seed card's Get row should show notes, as flowers show honey | Agree. Notes open with the first Soil or Water level (`notesOpen`, `src/game/research.ts:26`) and every harvest can then go to notes, but `getPart` (`src/ui/garden/recipe.ts:90`) adds only a flower's 🍯. Exact change in the build list. Check at 390: the widest card is a flower line seed (`🪙 21 · Generous` `🍯 2` `📖 3`) | copy | developer; artist spot-checks the widest row | Now (easy win) |
| 120 | 5 | The Meadow needs a visual lift: "cute in the garden", "just a bunch of tiles" in the Meadow | Agree. This hits the heart (plants that feel like friends): a kept plant looks most alive on the bed and least alive where they live for good. Test 2's pairing and hatch happen in the Meadow, so this has to be in place before test 2, or the hatch lands on a spreadsheet. **Artist:** how do rooted plants keep the look they had in the bed (their sprite at size, colour, face, name) in the Meadow, so it reads as a place and not a list? It must still fit 5–10 and stay plain enough to rebuild at the reskin. A mock, then the PM scopes it. See #49 | look | artist (mock first) | Now (design), built before test 2 |
| 121 | 6 | The 🌙 rest icon is hard to see on beige or white | Agree. The emoji's pale yellow crescent sits on `--color-rest-soft` and the cream surface. **Artist:** a backing that gives it contrast (as the friend face's rose circle does) or a different mark, and the same for 😴 napping. Fold into #120's pass | look (accessibility) | artist | Now (with #120) |
| 122 | 7 | Toggling Drink / Rest shows helper text, and the gift box jumps | Agree. `MotherBody.tsx` draws the state line only while napping or resting (`STATE_NOTE` has no drinking entry), so the gift box drops a line or two when you switch to Rest. The line should always be there and only its words should change. See D73. Exact change in the build list; the word "drinking" may change with #123, but the line's place doesn't | bug (layout) | developer | Now (easy win) |
| 123 | 8 | "Drinking": better words? | Agree it's off: it describes a cost, not a friend. It's on screen in the switch, the cups line (`💧 5 of 8 drinking`), the Well's More info and the kind line, so it's a word with a mechanic behind it, not a label. **Game designer:** 2–3 word sets for the three states together (today drinking / napping / resting). PM note for the designer: napping is the well running short and resting is the player's choice, so the set has to keep those two apart. Names last, so test words are fine. See #45 | copy (names) | game designer | Now (design, with #125 and #126) |
| 124 | 9 | Rename: a Cancel button? | Agree. Today only Esc cancels (`NameField.tsx`), and phones have no Esc. ✕ closes the whole popover. Add `Cancel` beside `Save`. Exact change in the build list | flow | developer; artist spot-checks the row at 390 | Now (easy win) |
| 125 | 10 | Is care a choice? "Yea duh"; does it scale or grow? | **KC is right, and the sim already says so.** It doesn't scale: a flat `2 💧` for +½ portion and a tilt to honey, once per gift (P2, D50). After the 5 → 2 💧 cut, watering breaks even or better for casual, regular and active players ([sim](../sim/2026-12-11-watering-worth.md): +1 / +22 / +23 💧-eq over two weeks), so it's a solved pick, which KC's rules ban. **Game designer:** make it a real choice or take it out: e.g. the tilt alone with no size bonus (the choice becomes "do I want honey?"), a cost that competes with planting, or hiding care until it can carry a trade-off. The simulator checks the numbers only if the pick needs them. See #46 | mechanic | game designer, maybe simulator | Now (design, with #123 and #126) |
| 126 | 11 | Taking seeds into a nearly full pouch: 1 seed for a 192 🪙 gift feels bad | Agree it feels bad. The button is honest (`seedsFromTap` caps the take at what fits, `lineSeeds.ts:20`, and the button says how many), but it's a trap: one tap gives up a whole gift for one seed. That leans against "no punishment". **Game designer:** KC's idea (fill the pouch and turn the rest into part of the gift), plus at least one simpler option. PM lean: never offer a short take, so the seeds button appears only when all 3 fit (otherwise `Pouch nearly full` with the plant-first hint). It has no fractions and nothing to compute. KC's option shows a smaller gift you'd have to judge. See #47 | mechanic | game designer | Now (design, with #123 and #125) |

**Build list (developer, Now; one commit, or one per item):**
- **#118 / D71:** `src/style.css:187`: `cursor: not-allowed` → `cursor: default` in `button:disabled`. Nothing else
  changes (dashed edge, colours, the reason on the button). Check: hovering a disabled Almanac study button and
  `👷 Clear plot · Need N more` shows the arrow.
- **#119:** `getPart` in `src/ui/garden/recipe.ts` takes `notes: boolean`, which `seedRecipe` passes as
  `notesOpen(s)` (from `src/game/research.ts`). When it's true, push `{ kind: 'get', icon: '📖', text: `${notesValue(def.id)}` }`
  after the honey sticker (`notesValue` from `src/game/harvest.ts`). Screen-reader words: `4 coins, 2 honey or 3 notes`
  (or `4 coins or 3 notes` without honey; the last one joins with "or", the rest with commas). The flower honey rule is
  unchanged. Rule test: Soil 1 researched → the radish card's Get has 📖; a fresh game → it doesn't.
- **#122 / D73:** `STATE_NOTE` in `src/ui/mothers/labels.ts` gains `drinking: { before: 'Drinking: N 💧/hr from your
  well. Their gift keeps growing.' }` (N = the build's upkeep each, as `upkeepEachText`; a function if it must take
  `w`). `MotherBody.tsx` always renders `StateNote` (drop the `pausedBy &&`), with the `💧` emoji from `STATE_EMOJI`.
  The note gets `min-height` for two lines at `--leading` so switching Drink ↔ Rest never moves the gift box (napping's
  longer note may push it, which is fine: napping isn't a toggle). `GiftBox`'s `pausedBy` stays as it is.
- **#124:** `NameField` gets an optional `cancel?: string`. When it's set, a secondary `<button type="button"
  data-action="cancel-name" onClick={onCancel}>Cancel</button>` goes after Save. `RenameField` (`DetailsHead.tsx`)
  and the garden name (`GardenName.tsx`) pass `cancel="Cancel"`. The first naming beat (`NameFriendStep`) doesn't
  (it has its own flow; D50's two beats). Artist spot-checks that input + Save + Cancel fit one row at 390, or
  that Cancel wraps under Save cleanly.

Pattern worth naming: #117, #122 and #116 are all about **seeing a change happen in place**. Undo puts you back where
you were. A switch changes words in a line that doesn't move. A flower's arrival shows on the Hive's entry, and
nothing navigates for you.

## Batch 14 (KC, 2026-12-10, laptop, on main a89a852; triaged by the PM below as #127–#135)

KC, verbatim:

> 1. Watering berries requires an action now? why? That doesn't seem great for long berries. You can't just harvest and walk away.
> 2. Clear plot pop over builder icon larger basically full height of the button
> 3. Builder what can I build > plot still not visually centered. I brought this up many times now. Why missed?
> 4. Need dev tools to skip ahead so I don't have to go through the tutorial every time I want to test a rooted, meadow, or other stages of the game
> 5. I don't think the seeds category button needs the cost listed
> 6. Any way we can get the hive "send it flowers" on one line? Either wider width or shorter text.
> 7. Seed progress bar just on the bottom part like the water and others so it doesn't push the icon upwards
> 8. When builder is building, it's still a button with a click state but does nothing so it's kinda odd. Nit
> 9. Artist define capitalization and punctuation and similar rules and run an audit. Buttons sentence case or camel case? Helper text sentence or all lowercase? Use periods or none at all? Etc.

PM triage (2026-12-10; checked in the code and in the browser on main b6a4263, whose `src/` is a89a852's plus new Meadow tokens in `theme.css` only;
my own Vite on another port, Chromium and WebKit, 390×844, 1280×800 and 1440×900). Buckets in
[backlog.md](../backlog.md), D83–D88 and questions #53–#54 in [open-questions.md](../open-questions.md).
**Overlap with the developer's worktree** (D78 / D79 / D82): it edits `src/ui/panels/places.ts` (the Well's rail
line), so #132 lands after that merge. #130's Meadow preset needs D78's states and D79's pouch, so it also waits for
the merge. Nothing else here touches the worktree's files or the artist's Meadow B spec.

| # | KC # | Point | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|
| 127 | 1 | Fruit needs a second tap (the drink) after every pick; with long fruit you can't pick and walk away | **Why it's there:** D54 (KC delegated the strawberry fix to the designer and the sim, 2026-12-09). Before it, a berry pick cost no water, so once your water ran out every spare plot filled with strawberries for free and out-earned the crops 2–4×. The sim tried numbers (slower regrow, pricier seed, cheaper picks) and none fixed it. So S1 made each berry cost a drink, like a crop costs water. That's sound, and **I'd keep it**: removing it brings the free-fill problem back for all six fruits. **The second tap is the part that's wrong, and it was never a decision.** The designer's proposal says "One tap could do both if there's water; that's a PM/UX call", and nobody made the call (my miss). The sim's bots pour the drink every time the well has it, so the separate tap isn't a choice, only a chore. KC is right that with a cherry (2h regrow), apple (4h) or lemon (8h), "pick and walk away" leaves the plant idle for hours. **PM call:** keep the drink and remove the tap: the pick pours it when the well has enough; when it doesn't, the plant waits as today. Designer confirms and gives the alternatives below; artist words how a one-tap pick shows its `−5 💧`. See D83 | mechanic (friction) | game designer (confirm), artist (words), then developer | Now (design, quick) |
| 128 | 2 | 👷 on the Clear plot button: much bigger, about the button's full height | Agree. Today it's a text-size emoji in front of `Clear plot`, above the cost line, so it reads as decoration and not as "the builder does this" (KC's #73 point, D46). The same `BuildButton` serves the Well, the Hive and pots, so the change applies to all four and stays consistent. **Artist:** one line in the guide's "Build button (👷)" row: 👷 at about the button's inner height, to the left of both lines. Then the developer | look | artist (one-line spec), then developer | Now (quick) |
| 129 | 3 | What I can build › plot still not visually centred; "Why missed?" | **Straight answer below the table.** Short version: it was reported twice as "padding" (#106, #115), queued behind two branches, then built in 2ac0dab, which you played. I measured that build and the plot row is centred to half a pixel, so the thing you see is probably not the thing we fixed, and nobody asked you. **No fix built blind a third time:** a question for KC (#53), and the fix is closed only with a measured screenshot you have seen (D88) | bug (layout) | PM → KC, then artist + developer | Now (KC first) |
| 130 | 4 | Dev tools to skip ahead past the tutorial to a rooted plant, the Meadow, other stages | Agree, and it's overdue: every Meadow tweak (D78, D79, D81, D82) and test 2 needs these states, and today the only way is to play there. **Scope (thin):** a `Jump to` row in the open dev panel with five presets: `After tutorial`, `Hive + Almanac`, `Kept friend`, `First rooted`, `Meadow (mixed)`. Each replaces the save after a confirm, like Reset. Not a state editor. Exact list in the build list. See D87 | tooling | developer | Now, right after the D78/D79/D82 merge |
| 131 | 5 | The Seeds rail entry doesn't need the cost | Agree, **in part**. The line's job (D47) is "what a plot tap plants". The price is on the card beside it and in the coin count, so it's noise. **Pushback:** keep the details that say a plot tap *won't* plant (`need 3 🪙`, `well too small`, `need a 🪴 pot`) and `3 left` (free seeds from a gift or a line). Those are reasons and counts, not costs. Only the plain `−1 🪙` goes, and the entry shows `🫜 Radish` on one line. See D84 | copy | developer; artist strikes the `−2 🪙` example from the guide row | Now (easy win) |
| 132 | 6 | Hive `Send it flowers` on one line: wider or shorter? | **Shorter.** The rail's width is D47's desktop fit, and widening it moves the whole desktop layout for one string. Measured at 14px: `Send it flowers` is 98.6px in a 96px line (1280 and 1440), and `Send flowers` is 85.9px, which fits with 10px to spare. Same instruction, same voice. Moved out of Stretch. See D85 | copy | developer | Now (easy win, after the worktree merge: same file) |
| 133 | 7 | The coin-short seed packet's bar pushes the sprite up; put it on the bottom edge like the water bar | Agree, and measured: a short packet's sprite sits 5px higher than its neighbours' (3.2px from the top vs 8.2px), because #98's fix lifted the sprite and price to clear the bar. KC's way moves the bar instead: a thin bar on the packet's bottom edge, inside the dashed border (as the water chip's bar is), with the sprite and price where every packet has them. **Artist:** one line in the guide's packet row (bar height, inset from the dashed edge, colours unchanged). Then the developer | look | artist (one-line spec), then developer | Now (quick) |
| 134 | 8 | A busy builder chip looks pressable but does nothing | Agree, and reproduced: at 1440, with the builder clearing a plot, a tap scrolls to that plot, which is already in view, so nothing visibly happens. On phone (Well growing) it scrolls to the Well panel, which you can see. **Pushback on making it not a button:** D45 says a busy tap opens its job, and the chip should still go somewhere. The fix is that it always shows you where: the tap glows its job's target once (the plot tile, the pot, or the place's title), the same glow a link landing gives (#51), even when it's already on screen. See D86 | bug (feedback) | developer; artist spot-checks | Now (easy win) |
| 135 | 9 | Artist: capitalisation and punctuation rules, then an audit | Agree. §4a has the cost and word rules but none for case or full stops, and it shows: the guide itself has `Need 3 more 🪙` (no stop), the Meadow lock line with a stop, and toast hints in lower case. (KC's "camel case" here means Title Case, `Clear Plot`.) **Artist:** a short table in §4a, then an audit of every player-facing string (a list of file:line → fix), which becomes one developer batch. PM leans for the artist to weigh (not decisions): sentence case everywhere, never Title Case or all lower case; proper names keep their capital (Well, Hive, Almanac, Meadow, a plant's name); no full stop on anything that's a label or a phrase (buttons, titles, chips, rows, tags, toasts, need lines); a full stop only where there's a full sentence (helper text, callouts, lock lines, a plant's words); and the toast's lower-case hint after ` · ` either justified or dropped. See #54 | copy (rules + audit) | artist, then developer | Now (rules and audit, after Meadow B's spec); the fixes after the worktree merges |

### #129: why it was missed (straight answer for KC)

You raised it **twice before**, and this is the third time:
1. **#106 (batch 11, 2026-12-09):** "What to build padding gets weird when soil 2 is unlocked for the plots." Triaged
   as a real bug (the cost wrapped to a second line, so rows were uneven), owner artist then developer, "Now, after the
   pot merge".
2. **#115 (batch 12, 2026-12-10):** "Padding on what the builder can make gets wonky when there's extra text like
   'room for one more plant'." Triaged as "same as #106, artist speccing now". Nothing had been built yet.
3. **Spec and build:** the artist's spec (0601a47, §3): every row is two lines with the cost centred on the right.
   Built in 2ac0dab, artist spot-check in a89a852: "every row is two lines, 66–67px tall, with the cost centred".
   That's the build you played for this batch.

**Why it didn't land:**
- **Between #106 and #115, it simply hadn't been built.** It waited behind the pot branch and then the tutorial.
  When you raised it again, I logged it as "same as #106" and didn't tell you it was still queued. From your side
  that reads as "ignored". That's on me.
- **When it did ship, we fixed what we could measure, not what you see.** The check measured boxes (row heights,
  padding) and passed. Nobody showed you the after-screenshot or asked whether it was what you meant, and your word
  changed from "padding" to "not visually centred", which is a sign it's something else.
- **I measured it again today, on the ink and not the boxes.** In the plot row, the text sits 15.5px below the
  hairline and 15px above the bottom edge, and the cost is centred to the pixel, in Chromium and WebKit, at 390,
  1280 and 1440, with and without Soil 2, rich and coin-short. So I can't see what you're seeing yet, and I won't
  have anyone build a third fix on a guess.

**What I need (question #53):** which part looks off? My three candidates: (a) the cost on the right sits between
the two lines and not level with `🪨 A plot`; (b) the 🪨 next to `A plot`; (c) on desktop, the popover hangs to the
right of the builder chip and isn't centred under it. Or a screenshot with a circle. **Then** the artist specs it, the
developer builds it, and it's closed only when a measured screenshot of that exact thing has gone back to you (D88).

**Build list (developer, Now; one commit, or one per item):**
- **#131 / D84:** `src/ui/panels/seedsStatus.ts` `seedDetail`: the last fallback (a seed you can pay for and don't
  hold) returns no detail, and its sentence drops the price (`Picked: radish.`). The entry renders line 2 only when
  there's a detail. The other details are unchanged: `well too small`, `need N 🪙`, `need a 🪴 pot`, `N left`, and a
  line's `N left`. Update `seedsStatus.test.ts`. Check at 1440: radish picked with coins → `🫜 Radish` alone; pumpkin
  short → `🎃 Pumpkin` / `need 3 🪙`.
- **#132 / D85:** `src/ui/panels/places.ts:45`: `'Send it flowers'` → `'Send flowers'`. **After the worktree merges**
  (same file). Check at 1280 and 1440: one line.
- **#134 / D86:** `src/ui/actions/builderActions.ts` `openBuilderTarget`: after bringing the target into view, glow it
  once with the glow a link landing uses (`common/reveal`: the plot tile, the pot, or the place's title via the
  #51 path), on every tap, even if it's already on screen. Check at 1440: builder clearing a plot, tap the chip, the
  plot glows; Well growing with the Well panel open, the Well title glows. Phone: same, after the scroll.
- **#130 / D87 (after the worktree merges):** a `Jump to` row in `DevPanel` (open state only), its presets in a
  dev-only module under `src/ui/dev/`. Each replaces the save after a confirm (as Reset does) and sets the clock
  to 1×:
  - `After tutorial`: first pumpkin in, the gift given, plots 3–4 open, about 100 🪙 and half a well.
  - `Hive + Almanac`: Hive built with a flower brewing, the Almanac open, Soil 1 done (notes open, Let it stay
    showing), some honey and notes.
  - `Kept friend`: one named friend on the bed, a stage short of rooting, plus a ready crop.
  - `First rooted`: one rooted plant, the Meadow just opened, a gift on the way.
  - `Meadow (mixed)`: five rooted plants in D78's three states, one gift ripe, one pouch at 4 of 5 (D79), and a
    well big enough to run them.
  Build them with the real rules where they exist (harvest, Let it stay, the stage rules) so they stay valid when
  rules change. Don't import `src/game/testing.ts` into the app; if builders need sharing, raise the refactor. One
  test: each preset passes `migrateSave` and `settle` and has what its name says. Out of scope: a state editor,
  saving your own presets, sliders.
- **#127 / D83, #128, #133:** once the designer and artist lines are in (not before).

### Artist lines for #128, #133, #135 (2026-12-10)
- **#128 (build button 👷):** the 👷 sits left of both lines in a new `--icon-build` slot (34px, 30px glyph, every
  size), `--space-4` gap, label over subline left-aligned beside it, the pair centred (grid `auto auto`, 👷 spans both
  rows; in `BuildButton` the 👷 moves out of the label span to be the button's first child). Mocked in the build:
  Make bigger 176×49 and Clear plot 328×52 fit with no overflow. Guide §4 "Build button" row; token in `src/theme.css`.
- **#133 (short packet's coin line):** the 4px line sits on the packet's bottom edge inside the dashed border
  (`bottom: 2px`, 8px in from each side), and the packet drops #98's 10px bottom padding, so the sprite and price sit
  where every packet has them. Mocked: sprite 8.2px from the top (was 3.2), price box ends at 67.8px, line 68–72px.
  Colours unchanged. Guide §4 "Packet, short" row.
- **#135 (case and punctuation):** rules in guide §4a "Case and punctuation"; proposal and the file:line audit in
  [2026-12-10-copy-rules.md](2026-12-10-copy-rules.md) (~45 strings, one developer batch after the worktree merge).

### Artist spot-check of batch 14 (2026-12-10, main 2aca752, 390×844 and 1440×900, all five Jump to presets)
Passes:
- **#128:** the 👷 sits in the 34×34 `--icon-build` slot left of both lines (Make bigger 156×49 at 390, no overflow).
- **#133:** the short packet (Potato 268) measures as specced: sprite 8px from the top, price ends at 68px, the
  coin line 68–72px on the bottom edge, inside the dash. Same at both sizes.
- **#131 / D84:** the Seeds rail reads `🫜 Radish` alone; screen reader "Picked: Radish."
- **#132 / D85:** `Send flowers` sits on one line (96px line at 1440, 99px at 390), every preset.
- **#135:** applied as listed; the places read the Well, the Hive, the Meadow, and labels and toasts carry no stops
  (`Jumped to Meadow (mixed)`).
- **Gift chip:** `🎁 Coins and honey` is 153px wide with no clipping (131/131 text), beside `Ripe in 59s` in the
  details at 390 and 1440. `Honey and coins` is the same length.

**Must fix**
- **#134 glow on a plot or pot:** the developer is right, and it isn't acceptable. The generic `glow` animates
  `background` to `transparent`, so a busy plot goes from green to pale yellow, then fades to the *bed's brown*
  (the tile looks hollowed out), then snaps back to green. On a pot it would fade the clay circle away. The glow
  should point at the tile and leave its fill alone. Fix in `src/style.css`, next to the generic rule (it uses
  existing tokens only; no theme change):
  ```css
  /* A tile that glows (D86, #51) keeps its own fill: a ring that fades, the same accent as `.touched`. */
  .plot[data-glow], .pot[data-glow] { animation: glow-ring var(--dur-pulse) ease-out; }
  @keyframes glow-ring {
    0%, 60% { outline: 3px solid var(--color-accent); outline-offset: 2px; }
    100% { outline: 3px solid transparent; outline-offset: 2px; }
  }
  @media (prefers-reduced-motion: reduce) {
    @keyframes glow-ring { 0%, 99% { outline: 3px solid var(--color-accent); outline-offset: 2px; } 100% { outline: none; } }
  }
  ```
  `outline` follows the pot's round corners and doesn't fight the tiles' own `box-shadow` (the ready ring, the lift).
  `.pot-spot[data-glow]` keeps its halo. Guide §6 "Motion" gets the tile row (below).

**Follow-ups (not blocking)**
- The Well's rail line `80/160 · 5 of 7 awake` wraps to two lines (`awake` alone on line 2) at both sizes, and its
  entry grows 72 → 73px. It reads fine, but a lone word is untidy; next layout pass: drop to `80/160 · 5/7 ☀️` or
  let the rail say only the water when the Meadow entry already says who's awake.
- Three screen-reader strings missed in my #135 audit still say "well" in lower case: `needLines.ts:47`
  (`the well is filling`), `:48` (`your well holds`) and `garden/labels.ts:102` (`well too small`). Each → `Well`.
- Check a long ripening time beside the longest gift label at 390 (`🎁 Coins and honey` + `Ripe in 23h 59m`):
  by width it fits (~270 of ~290px), not seen in a preset.

## Batch 15 (KC, 2026-12-10, on main 58921c8: Meadow lively, D78/D79/D82, batch 14, the dev presets; triaged by the PM below as #136–#152)

KC, verbatim:

> 1. Clear plot timings feel weird. 10s, 20s, 45s, then boom 10m 30m. Check with designer and sim for all unlock levels
> 2. It's not communicated well or at all on what plants can grow roots and what can't. Either needs to be everything or needs a way to show this somehow
> 3. In garden, the name pill and gift pill overlap
> 4. care: 6 water still feels negligible especially after a couple of well upgrades. I still feel like it should scale or something. Still feels like an obvious choice to always do with minimal consequences
> 5. care: 'Until their gift ripens: bigger, more 🍯.' This is unclear. Sounds like guaranteed honey but just changes the ratio for the next drop and then goes back to normal
> 6. I think the sun icon needs the same treatment as the moon, hard to see. This is causing minor jumping anyways when toggling back and forth
> 7. Care feels weird that it disappears when you go to the meadow. I get it from a design, but as a user it's odd. The whole care thing feels like a miss to me tbh. I like the idea but maybe we need to revisit it or something
> 8. Wake/rest feels inconsistent with the test awake/resting. I think should be consistent, probably the latter. Similar to 'paused while they rest' should be consistent I think
> 9. 'Gift size: 7 portions' this still seems to have no meaning to a user.
> 10. Edit plant name ui feels clunky. Just me?
> 11. Gift icon now overhangs the plot tile
> 12. I don't think the well needs the x of y awake on the category button. Artist thinks it should be there?
> 13. Might need better explanation text for what regrow on berries mean. Could go a few places, ill let artist decide if needed and if so where
> 14. I don't think we need 'plant name's seeds 4 left'. The x left is what can be omitted imo
> 15. Some of the plant icons are very tiny, like the one above but not exclusively. Can we make them larger at all? I don't think my parents will be able to see it with bad eyes lol
> 16. I thought we were doing the plant text on the garden itself? Was that too hard and punted or something or do I mis remember?
> 17. Plot selection highlight overlaps the Ready pip on another plot. Problem or acceptable? Maybe just a zindex fix?

PM triage (2026-12-10; checked in the code and in the browser on 58921c8, my own Vite on another port, Chromium,
390×844 and 1440×900, the `Kept friend` and `Meadow (mixed)` presets). Buckets in [backlog.md](../backlog.md),
D89–D94 and questions #55–#58 in [open-questions.md](../open-questions.md). **"Before?"** answers D88: was it
reported before, and was it built.

| # | KC # | Point | Before? (D88) | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|---|
| 136 | 1 | Clear-plot times jump 45s → 10m → 30m; check every level | New. (The first step is 5s, not 10s; `PLOT_UNLOCKS` in `content.ts`.) | **Agree, and it's worse than the times.** The ladder is 5s · 20s · 45s · **10m · 30m** · 1h · 2h · 4h · 8h · 12h · 16h, and the price *drops* from 60 🪙 (45s) to **40 🪙** (10m), so the 5th plot is cheaper and 13× slower than the 4th. Steps 1–3 were set for the first session (D18/D19) and steps 4–5 for the hour after it; nobody has looked at the seam since the tutorial moved plots 3–4 behind the pumpkin (D64), which means the 20s and 45s plots now open *after* the first 5 minutes, when 20s is too short to notice. The pots (5m · 15m · 30m, D52) and the Well (2m · 10m · 30m · 1h) were matched to this ladder, so the fix has to look at all three. **Designer:** one smooth ladder for all 11 plots (time and price), with how it sits beside the Well, pots and Hive (10m), and what each step is *for* (which session it belongs to). **Simulator:** the plots-first and the 5-minute / hourly / daily profiles on the current ladder and the designer's, days 0–7 | balance (pacing) | game designer, then simulator | Now (design lane; not blocking test 2) |
| 137 | 2 | Nobody can tell which plants can put down roots | New | **Agree, and here's why it's like that:** only radish and pumpkin can be kept (`FRIENDS.kinds`). That was test 1's scope on purpose (B+ plan): each kind that stays needs stage times, a colour range and tinted art, and test 2's pairing is radish × pumpkin. It was never meant to be secret; the game simply never says it (a ready carrot just has no 💛 Keep button). **"Everything" is already the plan** for D29 slice 2 (#50: every plant can both seed and be kept), which is after test 2. **Until then, show it:** the artist picks the one mark (PM lean: a small 💛 on the seed packets of kinds that can stay, show-don't-tell, nothing on the ready popover since KC dislikes dead buttons there). See D94 | teaching (show it) | artist (one mark), then developer | Now (before test 2: the player needs both kinds kept) |
| 138 | 3 | On the bed, the name pill and the gift pill overlap | New on the tile (the gift labels were #83) | **Agree, measured.** A kept plant with a ripe gift stacks sprite, name pill and the `🍯 ×16` gift pill in a ~80px phone tile; the gift pill covers the bottom half of `Pip`. On desktop they just touch. Same root as #146: the kept-plant tile's bottom edge is out of room. One artist fix for both | bug (layout) | artist (kept-plant tile anatomy), then developer | Now |
| 139 | 4 | Care: 6 💧 still negligible, should scale, always the obvious pick | **Yes: #125.** Built as F1 (D82, 6 💧 / +1½, 40b3ac0) | **KC is right, and the sim said so before we built it:** F1 "doesn't scale (+45 / +28 / −5 by day 30), but test 2 ends before that matters" ([care sim](../sim/2026-12-10-care.md)). It passed for two weeks on paper; in play, after two Well upgrades, it's free again. Numbers can't fix it (the sim tried C1/C2, nothing passed). **Reopens #46**, bundled with #140, #142 and #144 into one designer question: see #55 | mechanic (reopened) | game designer; KC decides | Now (design); see #55 |
| 140 | 5 | `Until their gift ripens: bigger, more 🍯.` reads as guaranteed honey | New (D50's line) | **Agree.** It promises honey; the rule only raises honey's odds for this one gift. If care survives #55 in any form, the line must say odds and "this gift" (e.g. `This gift: a bit bigger, honey more likely`). Not fixed alone: the words follow the mechanic | copy | game designer with #55, artist words | With #55 |
| 141 | 6 | The ☀️ needs the 🌙's treatment; the switch jumps when toggling | Related: **#121** (the 🌙 and 😴 on dark discs, M1, built 9f20a18). The ☀️ was left bare | **Agree, both halves.** The moon sits on a `--mark-inline` dusk disc, the sun doesn't, so the two halves of `☀️ Wake \| 🌙 Rest` are built differently and the switch shifts a few px when the ✓ moves. **Artist:** one line: ☀️ on a day disc the same size (its colour), both halves identical in box; then the developer. Check the jump is gone by measuring both states | look (accessibility) | artist (one line), then developer | Now (quick) |
| 142 | 7 | Care disappears in the Meadow; "the whole care thing feels like a miss" | New (by design: care was only ever for plants on a plot; rooted plants have none, meadow tweaks §2) | **Agree it's odd from the player's side.** The relationship verb stops exactly when the plant becomes most "yours" (named, rooted, in its own place). Part of #55: whatever care becomes has to work in the bed **and** the Meadow, or have a reason that's visible in play for stopping | mechanic (reopened) | game designer | With #55 |
| 143 | 8 | `Wake \| Rest` vs `Awake / Resting`; `Paused while they rest` | New (Set A's switch was verbs, D78) | **Agree, take the latter.** The switch sets a state, so it should name the state, like everywhere else: `☀️ Awake \| 🌙 Resting` (the ✓ shows which). The gift's paused note says the state too: `Paused · Napping` / `Paused · Resting`. The toast follows (`🌙 Bean is resting`). **Keep** the one real action as a verb: `☀️ Wake Bean now` (a button that does something, not a switch). See D89 | copy | developer | Now (easy win) |
| 144 | 9 | `Gift size: 7 portions` still means nothing | **Yes: #86 (batch 6).** Designed in the [friends words proposal](../proposals/2026-12-11-friends-words.md) ("More info: readable numbers": sizes in 🪙/🍯/📖, never portions). **Never built** (`GiftDetailsView.tsx:16` still prints portions). My miss: it went into #36's design pass and the build took the voice and the labels, not More info | **No ambiguity in what's wrong** (an internal unit on screen). Build the size line from the spec now, without its watering sub-line (that waits on #55): `Gift size: 192 🪙, or 16 🍯, or 16 📖` from `giftWater`. Per D88 the after-screenshot goes to KC. See D93 | copy (second report) | developer | Now (easy win) |
| 145 | 10 | Editing a plant's name feels clunky | Rename was raised three times, **each built**: #27 pencil (208700a), #81 field on its own row (3424b9d), #124 Cancel (af1b254) | **Not just you.** Each fix added a piece and nobody looked at the sum: on a phone, tapping ✏️ adds a full-width field **under the name, which still shows**, then a row of Save + Cancel, pushing the whole popover down ~150px; on desktop the ✏️'s focus ring sits on the name's last letter. Per D88 I'm not having anyone build a fourth fix on a guess. **Question for KC (#58):** which part grates: (a) the name shown twice, (b) everything jumping down, (c) two big buttons for a one-word edit, or something else? PM lean for the artist after that: edit in place (the title becomes the field at the same size, small ✓ / ✕), nothing moves | flow (repeat area) | KC first, then artist, then developer | Now (KC first) |
| 146 | 11 | The gift icon overhangs the plot tile | New | **Agree, seen:** the ripening 🎁 chip on a kept plant sits on the tile's bottom border, half outside it (phone), and touches the name pill (desktop). Same fix as #138. (If you meant the `✓ Gift` pip on top: that overhangs the top edge on purpose, exactly like `✓ Ready`, one tile anatomy, #43.) | bug (layout) | artist with #138 | Now |
| 147 | 12 | The Well's rail entry doesn't need `5 of 7 awake`; "artist thinks it should be there?" | New. **Straight answer: no, the artist didn't ask for it.** It came from the designer's Set A table (rail / cups: `5 of 8 awake`), which KC picked as D78. The artist's batch 14 spot-check actually flagged that it wraps (`awake` alone on line 2) and offered to trim it | **Agree, drop it.** The Meadow's rail entry already says how many are awake, and the Well's panel keeps the cups line (`☀️ 5 of 7 awake` with the cups), where the water cost is explained. The Well's rail line goes back to the water alone (`80/160`, or `Getting bigger` while building). See D90 | copy | developer | Now (easy win) |
| 148 | 13 | Better words for what Regrow means on berries; artist decides if and where | Related: **#113**, the label `Again` → `Regrow` (built ab62e7f) | **Agree it's still thin.** `Regrow` names the thing but not the deal (plant once, pick again and again, a drink per pick, D83). **Artist:** decide whether and where; PM lean: one short line on the fruit's seed card (the only place you decide to buy it), e.g. `Plant once, pick again every 15m`, not a tooltip and not on the tile | copy (teaching) | artist | Now (with the artist's batch) |
| 149 | 14 | Drop `4 left` from `Pip's 🎃 · 4 left` | **Yes, discussed in #131:** I kept `N left` in D84 (dropped only the price). Built that way (53229b9) | **KC's call, and I won't fight it.** My reason to keep it was "a count, not a cost", but the packet beside it already shows `4 left`, and the rail's job is "what a tap plants". My reading of where: the **Seeds rail entry's second line** (desktop), for both a line's seeds and gift seeds you hold. The details that say a tap *won't* plant stay (`Need 3 🪙`, `Well too small`, `Need a 🪴 pot`). Screen-reader words keep the count. After-screenshot to KC (D88). See D91 | copy | developer | Now (easy win) |
| 150 | 15 | Some icons are very tiny (KC's parents won't see them) | **Yes: batch 1 #2** ("everything looks zoomed out"), answered by the round 2 scale tokens (`--icon-plot`, `--icon-ui`, `--icon-res`, `--icon-packet`), built | **Agree, and it's a real accessibility gap, not taste.** The scale pass gave every *main* icon a token, but emoji **inside text** have none and render at the text's size (13–16px): the 🍯 in the `×16` gift pill, the 🪙 in `−30` and `Clear · 30`, the 🪙 🍯 📖 in `gifts mostly 🪙 and 🍯`, the 💧 on a kept tile's corner. The dark 🪙 emoji is the worst at that size. **Artist:** an inline-icon floor (a token, e.g. never below ~20px on phone, larger than the text it sits in) and an audit list (file → fix), one developer batch. A text-size setting is a good idea for later (Stretch), not a substitute | look (accessibility) | artist (rule + audit), then developer | Now |
| 151 | 16 | "I thought we were doing the plant text on the garden itself?" | **Yes: D51** (PM, 2026-12-11) | **Straight answer below the table.** | flow (heart) | PM → KC (#57) | KC first |
| 152 | 17 | A selected tile's highlight covers the Ready pip of the tile next to it | New | **A problem, small, and yes it's a z-index fix.** The selected ring is drawn outside the tile and the neighbour's pip overhangs into the same gap, and the selected tile is raised over it. A pip is the bed's most important signal ("this one is ready"), so nothing on the bed should cover it. Pips sit above any tile's ring (still under popovers and their pointer). See D92 | bug (layering) | developer | Now (easy win) |

### #151: speaking in the garden (straight answer for KC)

You remember right that it was on the table, and that you loved it. It wasn't punted because it was too hard to build.
- **What happened:** the artist mocked two versions: **A**, a plant speaks in their details (a bubble at the top, plus a
  toast when they move to the Meadow), and **B**, they also speak **on the garden** (bubbles over the bed). You chose A
  as the base, said you loved B, and left it to me: "a stretch goal if too much" (D50, 2026-12-11).
- **My call (D51, PM, KC can override):** B to Stretch, A ships alone. Reasons: on a 4-column phone bed a bubble covers
  the tile next to it, often the one you came to harvest; it needs a fade timer and a one-speaker queue (two plants
  grown overnight would talk over each other); and several plants greeting you on every load starts to feel like they
  want something, against the voice rules' no-nagging line. A is a part of B, so building A first lost nothing.
- **What I wrote down as the way back:** "Revisit when KC has played A: if voices go unheard because they live behind
  a tap, B comes back, starting with one greeting per visit." You've now played A, and your question is that signal.
- **What changed since:** the Meadow is now an open field (D81), with room around each plant and no harvest tiles to
  cover. That removes my main objection there.
- **PM lean (question #57):** bring B back next session as a thin slice: **in the Meadow first**, one plant greets you
  per visit, one bubble at a time, it fades on its own. The bed waits until we see how that feels, because the covering
  problem is still real on a phone bed. Your call: yes, no, or straight to the bed.

### #55 (reopens #46): care, for the designer and KC

KC now says "the whole care thing feels like a miss … maybe we need to revisit it." Four items are one problem:
#139 (a flat cost is free once the Well grows; the sim predicted it), #140 (the words promise honey; the rule tilts
odds), #142 (care stops at the Meadow, where the plant is most yours) and #144 (the gift's size has no unit a player
knows, so "bigger" can't be felt). **Whether test 2 still ships care is KC's call** (it reverses D82, and care is a
heart verb). PM answer to "should test 2 ship care at all": **not as it is.** Test 2 exists for pairing and the
hatch (#48); a verb KC already calls a miss only adds noise to that read. PM lean: **hide care for test 2** (a flag,
small; the gift goes back to its base size, which the sim already checked against a plot), and let test 2 also tell
us what a kept plant feels like with no verb. **The cost, said plainly:** "no care at all" (P3) was rejected with
D50/D51 because young plants would have nothing to do for days. At test 2's ÷720 pace those days are minutes, so the
cost is small *in the test*; it is not a vote to drop care from the game. The designer's pass runs now, in parallel, and lands after test 2 unless
it comes back small. Detail in #55.

### Build list (developer, Now; one commit, or one per item)
- **#143 / D89:** `src/ui/mothers/RestSwitch.tsx`: the halves read `☀️ Awake` and `🌙 Resting` (still with the ✓ on the
  chosen one); the screen-reader labels follow. `src/ui/gifts/labels.ts:14`: `Paused while they nap` / `… rest` →
  `Paused · Napping` / `Paused · Resting`. The swap toast (`src/ui/actions/messages.ts:60`) `· 🌙 Bean rests` → `· 🌙 Bean is resting`.
  `Wake Bean now` (the napping button) stays a verb. Update the label tests. Check at 390 that both halves fit one line.
- **#144 / D93:** `src/ui/friends/GiftDetailsView.tsx`: the size line reads `Gift size: 192 🪙, or 16 🍯, or 16 📖`
  (the amounts this gift would give, from `giftWater` and the gift's per-currency rates, as `takeGift` pays them; a
  helper in `gifts.ts` with a test). No portions anywhere on screen. The odds line and the watering sub-line are
  untouched for now (#55). Before/after screenshot at 390 goes to KC (D88).
- **#147 / D90:** `src/ui/panels/places.ts:32`: the Well's rail line drops ` · N of M awake`. The Meadow's entry
  (`:62`) and the Well panel's cups line are unchanged. Check at 1280 and 1440: one line.
- **#149 / D91:** `src/ui/panels/seedsStatus.ts`: `linePick` and the shop seed's `N left` return no detail (line 2 shows
  only `Need N 🪙`, `Well too small`, `Need a 🪴 pot`); the screen-reader sentence keeps the count. Update
  `seedsStatus.test.ts`. Before/after screenshot at 1440 with a line packet picked goes to KC (D88).
- **#152 / D92:** `src/style.css`: a tile's pip (`✓ Ready`, `✓ Gift`) stacks above any neighbouring tile's selected ring
  and lift; popovers and their pointer stay above pips. Check at 390 and 1440: select the tile above and beside a
  ready one; the pip shows whole.
- **After the artist's lines:** #141 (sun disc), #138 + #146 (kept-plant tile), #137 (the keepable mark), #150 (inline
  icon floor and audit), #148 (if the artist adds a line). **After KC:** #145 (rename), #151 (speech), #55 (care).

## Batch 16 (KC, 2026-12-10, on main 7262492: batch 15 merged; triaged by the PM below as #153–#162)

KC, verbatim:

> 1. Meadow: I used the jump to meadow mixed and the meadow plants are not all lining up correctly. I can't tell why exactly but the middle column has extra padding or something
> 2. Helper toast too fast. Like when getting a meadow gift
> 3. 'All 5 cups are taken. Pick one to rest so Fern can wake. Your pick sticks.' Cups? First time we talk about cups
> 4. '😴Napping: the 🪣 Well is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.' Short well? Feels awkward wording. I don't think we used short to describe the well anywhere. Should find consistent naming
> 5. Hive: 'Give Flowers' better than send? I don't love give either but it just doesn't feel right. I'm not sending them a letter. I'm not giving them a gift. idk
> 6. All proper nouns need to be analyzed when it means something in the game. Not flagging any of these as must fix, flagging as needs decision or consideration on rule
>    - Keep this radish
>    - "Any harvest can go into the Almanac as 📖 notes, instead of selling it." Capitalize notes.
>    - Wallet in nav bar coins, honey, notes
>    - Water nav bar text: Each crop needs some. +5 in 1m 54s. (Do we use crop anywhere else?)
>    - <plant name>'s radish
>    - <plant name>'s seed
>    - Plot?
>    - "Room for one more plant" plant capitalized?
>    - "Each plot is cleared like the 🪨 ones." Add "…rocky ones". Nearly every where else we have both icon and the name of the thing. Should probably do an audit on that specifically too and make a consistent decision one or the other
>    - Send flowers.
>    - Bees turn flowers into…
>    - Meadow button, title is "The Meadow". None others have "The…"
>    - "Generous radish"
>    - "🔒Locked: Opens when your first 🌻 sunflower blooms." Sunflower?
>    - "They keep giving gifts there while they're awake, and this plot frees up." Gifts? Awake?
>    - "ACORN'S GIFT 🎁 Coins and honey" Honey?
>    - Cancel, <name> keeps resting. Resting?
> 7. 'Gift odds 🪙/🍯/📖: Generous 34/33/33 → 34/33/33 %' the percent is on a new line and is funny looking
> 8. Meadow plant: awake/resting buttons also have the helper text? Seems weird to have the icon twice, can just be 'awake button: does this' 'resting button: does that'
> 9. '💛 Can be kept when it's ready' should probably have the red around it for consistency
> 10. Maybe only show the yellow heart when it gets unlocked? Its weird to see 'what does kept mean' to a new user until they get to that option

PM triage (2026-12-10; checked in the code and in the browser on main with the copy sweep, my own Vite on another port,
Chromium, 390×844 and 1440×900, the `Meadow (mixed)` preset). Buckets in [backlog.md](../backlog.md), D100–D103 and
question #59 in [open-questions.md](../open-questions.md). **"Before?"** answers D88. **Copy sweep** marks overlap with
the full copy sweep (b1bb992…5079df3, from the [copy rules](2026-12-10-copy-rules.md) "Full sweep"): build nothing from
this batch on those files until the sweep is merged and checked.

| # | KC # | Point | Before? (D88) | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|---|
| 153 | 1 | Meadow (mixed): the middle column doesn't line up, "extra padding or something" | New. **Not a bug: it's on purpose**, and that's the problem | **Plainly: the artist set the middle column lower on purpose** (`--meadow-stagger`, 14px phone / 18px desktop, from C's lively feel, D81) so the rows wouldn't read as a table. It's done as extra top padding on the middle spot's button, so when that plant is selected its highlight box is 18px taller with empty space on top: exactly "extra padding". On a 3-column grid, one column 14–18px low reads as a layout mistake, not as liveliness; the field's life already comes from the fence, sky, flowers and plant colours. **Drop it** (D100): every spot starts at the same line, every highlight is the same height. The other way (make it read as intentional: a different small offset on every spot, highlight hugging the plant) is a look project for a feel the field already has; the artist can bring it back next session if the field feels like a table without it | look (layout) | developer (token and one CSS rule); artist updates the guide row | Now (easy win) |
| 154 | 2 | A helper toast (e.g. a Meadow gift) goes too fast | **Related: #54** (batch 5, "the error … goes away too fast"). That fix covered callouts (6s / 9s) and error toasts (8s); **ordinary toasts were left at 4s** (`--dur-toast`) | **Agree, and it's the same complaint one level over.** A Meadow take is `+1 🎃 Pip's seed + 11 🍯 · tap an empty plot to plant`: a result plus an instruction, in 4s, on a phone where hover doesn't pause it. Rule (D101): an ordinary toast stays 6s; one that carries a hint after ` · ` stays 9s, like a callout with a subline. Hover/focus still pause; the next toast still replaces it. Not "stays until tapped": on a busy harvest the toasts would stack up as chores. Per D88, closes when the Meadow take toast is timed on screen (visible at 8s, gone by 10s) | timing | developer (the artist adds `--dur-toast-long` to the guide §6 row on spot-check) | Now (easy win) |
| 155 | 3 | "Cups? First time we talk about cups" | New | **Agree.** "Cup" is in five strings (who rests instead, the napping note, three "next to wake" lines) but **the picture is water drops** (the `5 of 7 awake` line draws 💧 marks), and nothing ever says what a cup is. It's an internal metaphor that leaked. Goes to the glossary (#59) as vocabulary. PM lean for the artist: drop the metaphor and say the real thing, "the Well has water for 5 awake": `The Well has water for 5 awake. Pick one to rest so Fern can wake. Your pick sticks.` | copy (vocabulary) | artist, glossary #59 | Now (with #59) |
| 156 | 4 | "Short well" is awkward and new | New | **Agree.** "Short" is our internal word for "not enough" (`shortNudge`, need lines); the player never hears it about the Well elsewhere. Same root as #155, same fix. PM lean: `Napping: the 🪣 Well has water for 5 awake, so the newest arrivals nap. They wake on their own when there's room. Nothing is lost.` | copy (vocabulary) | artist, glossary #59 | Now (with #59) |
| 157 | 5 | Hive's `Send flowers`: not send, not give | **Yes: #132 → D85 (`Send it flowers` → `Send flowers`, built ad05345).** D85 only shortened the words to fit the rail; nobody questioned the verb. Second report, D88 applies | **KC's instinct is right, and the reason is the verb itself, not which verb.** Every other rail line names a state (`80/160`, `Pick a chapter`, `1 gift ready`, `Honey in 3m`); this one is a command for something you can't do from there (a flower reaches the Hive from its own harvest, `Hive` button). Give / send / bring all have the same flaw. PM lean for the glossary: the state, `Waiting for flowers` (the bees wait; the other state is `Honey in 3m`). After-screenshot of the rail to KC (D88) | copy (vocabulary) | artist, glossary #59 | Now (with #59) |
| 158 | 6 | Proper nouns and the game's vocabulary: a rule, not fixes | Related: **#135 / #54** (case and punctuation rules, built 2aca752) and the **full copy sweep** (landing now). Those set *how* to write a word; nobody decided *which* words are names | **Agree it needs a rule, and here's my pushback on the start of it.** The clean line I'd hand the artist: **one of a kind in your garden is a name** (the Well, the Hive, the Almanac, the Meadow, your garden's and your plants' names); **things you have many of are ordinary words** (plot, pot, radish, sunflower, seed, gift, coins, honey, notes) and only get a capital at the start of a line. So I'd **not** capitalise `notes` (KC's first example): it would force `Coins` and `Honey` mid-sentence too, and every line that mentions money starts shouting. Same rule answers `Keep this radish`, `Pip's radish`, `Pip's seed`, `Plot`, `Room for one more plant`, `sunflower`, `Bees turn flowers…`, `Coins and honey`. States and stages (Awake, Napping, Resting; Friend, Grown, Rooted) need the artist's call: they're shown like labels (capitalised, with their emoji) but used mid-sentence as words (`keeps resting`, `while they're awake`); PM lean: ordinary words mid-sentence. `The Meadow` title (the only place with "The"): PM lean, `Meadow` like the rest. **Vocabulary:** cups / seats (#155), short / dry (#156), crop / plant / harvest (`Each crop needs some`: "crop" appears in a few lines, "plant" in most), gift, kept / keep / stay, send (#157). **Icon + name:** PM lean, not "always both" (a `−25 🪙` tag would double), but one rule by surface: **in a sentence, both** (`the 🪨 rocky ones`, `📖 notes`); **on counts, tags and chips, the icon alone** (`−25 🪙`, `🍯 ×16`). Artist proposes the rule as a glossary in the style guide with an audit (file → fix), KC decides (#59), then one developer batch applies it | copy (rule) | artist proposes, KC decides, then developer | Now (proposal); the batch after the sweep merges. **Copy sweep:** the wallet words (`Coins` / `Honey` / `Notes`), the water line (`Each crop needs some. 5 more come in 12m.`) and the all-caps box heads (`Acorn's gift`) were just changed by the sweep; the glossary starts from the swept text |
| 159 | 7 | `Gift odds 🪙/🍯/📖: Generous 34/33/33 → 34/33/33 %`: the % wraps alone | New | **Agree, and there's a second fault in it:** the arrow shows the same numbers on both sides. The `→` was for watering's odds shift; care is hidden for test 2 (D95), so it now shows a change that isn't one. Rule (D102): `Gift odds: 34% 🪙 · 33% 🍯 · 33% 📖`, one pair never split across lines, no base → final while nothing shifts the odds. The personality is already in the kind line (`Generous radish`). When care rings (D97) come back, their spec says how a ring shows on this line | copy (layout) | developer | Now (easy win) |
| 160 | 8 | The Awake / Resting switch, then a box that repeats the icon and word | Related: **D73** (KC #122: a rooted plant's state line always shows) and **D89** (the switch names the state) | **Agree it doubles up**, and KC's shape is better than ours: each half of the switch says what it does, the way the harvest buttons carry a subline (`Collect` / `+16 🍯`). PM lean for the artist: `☀️ Awake` / `1 💧/hr · gift grows` and `🌙 Resting` / `No water · gift waits`, and the state box goes for those two. **Napping keeps its line**: it has no half on the switch (it happens to you), so it's the one state that needs explaining. D73's promise (you can always see what a state means) still holds, now on the switch. Check at 390 that both halves fit with sublines | look (layout) | artist (one spec), then developer | Now |
| 161 | 9 | The `💛 Can be kept when it's ready` note's heart should have the rose disc too | New (follow-up to #137, built 61be21e) | **Agree.** The packet's 💛 sits on a rose disc (`.keep-mark`), the note's 💛 is bare, so they read as two different marks. The note's 💛 sits on the same inline disc as the ☀️ and 🌙 in lines (`--mark-inline`), in the packet mark's rose (`--color-friend`). Existing tokens only (D103) | look | developer; artist spot-checks | Now (easy win) |
| 162 | 10 | Only show the 💛 once keeping is open | New (follow-up to #137 / D94) | **Agree.** Before Soil 1 or Water 1, a new player meets a mark and a promise ("can be kept") for a verb they can't use and haven't heard of; that's telling before showing. The 💛 marks, the note and the screen-reader words appear once keeping is open (`friendsUnlocked`, the same check the Keep action uses). D94's point (show which kinds can stay) still holds from the moment it matters (D103) | teaching | developer | Now (easy win) |

### Build list (developer, Now; after the copy sweep is merged; one commit, or one per item)
- **#153 / D100:** `src/style.css:807`: remove the `button.meadow-spot:nth-child(3n+2)` padding rule; `src/theme.css`: remove
  `--meadow-stagger` (both sizes). Check at 390 and 1440 on `Meadow (mixed)`: every spot's top on one line per row; a
  selected middle spot's highlight is the same height as its neighbours'.
- **#154 / D101:** `src/theme.css`: `--dur-toast: 6s`; new `--dur-toast-long: 9s` beside it. `src/ui/messageTimes.ts`:
  `toastToken` gives an ok toast with a hint (text containing ` · `) `--dur-toast-long`; errors stay `--dur-toast-error`;
  the gardener's toast keeps no timer. Unit test for the three cases. Time the Meadow take toast on screen (visible at 8s).
- **#159 / D102:** `src/ui/friends/GiftDetailsView.tsx`: the odds line reads `Gift odds: 34% 🪙 · 33% 🍯 · 33% 📖` from
  `d.percent`; each `34% 🪙` in a no-wrap span; no base → final and no petal shifts while care is off. Check at 390.
- **#161, #162 / D103:** `src/ui/garden/SeedChip.tsx`, `recipe.ts`, `labels.ts:104`: show `KeepMark`, `KEEP_NOTE` and the
  screen-reader `can be kept` only when `canBeKept(id) && friendsUnlocked(game)`. The note's 💛 on an inline rose disc
  (`--mark-inline` size, `--color-friend`, like the ☀️ / 🌙 inline discs). Check on `After tutorial` (no 💛 anywhere) and
  `Kept friend` (💛 on radish and pumpkin, disc in the note).
- **After the artist:** #160 (switch sublines). **After KC decides #59:** #155, #156, #157, #158 in one batch.

## Batch 17 (KC, 2026-12-10, on main 8020639: glossary decided (D106), test 2 in build; triaged by the PM below as #163–#171)

KC, verbatim:

> 1. Progress bar on seed packet overlapping coin icon
> 2. Plots with rocks maybe are gray bg color instead of green? Or better yet, just covered in rocks in a fun way
> 3. Yellow heart icon feels off. maybe just cuz its emoji but it feels off center in the circle and it feels like its covering too much of the seed packet. Not sure smaller is the right solution though
> 4. Puts down roots might be unclear. Sounds like it's staying put and getting stronger. Maybe just 'moves to meadow' or something
> 5. '6 more plots for the bed' awkward. Maybe '…plots for the garden' or something
> 6. 'Room for one more plant' awkward. Maybe '…allows a new plant here' or something. Same on the builder popover
> 7. 'I do one job at a time' awkward. 'I can build one thing at a time' or something
> 8. 'Put a harvest in the Almanac instead of selling it. For research.' Awkward phrasing and awkward line break
> 9. Should honey pop over in the wallet be to the hive not almanac? I get why cuz you spend it there, but hive is where you get it?

PM triage (2026-12-10; checked in the code on main 8020639 and in the browser, my own Vite on another port, Chromium,
390×844 and 1440×900, presets `After tutorial` and `Kept friend`). Decisions D107–D110, questions #60–#61 in
[open-questions.md](../open-questions.md); buckets in [backlog.md](../backlog.md). **Test 2** marks an item that touches
what test 2 is changing: the artist's hatch spec adds a seedling packet (`.packet.seedling`, the parents' faces in the
price slot, `--packet-parent`) and two-tone hybrids on bed tiles, packets and the Meadow
(`design/ui/mockups/hatch-spec.css` §6–7). **Glossary batch** = the D106 developer batch, after test 2's build.

| # | KC # | Point | Before? (D88) | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|---|
| 163 | 1 | The coin-short packet's bar overlaps the 🪙 | **Yes, third time: #98 (bar touched the digits), #133 (bar moved to the bottom edge, built and spot-checked 2aca752).** D88 applies | **Plainly: #133 was built as specced, then #150 broke it, and nobody re-measured.** #133 put the 4px line at 68–72px, under the price's *line box* (ends 68). #150 (6bca899) then raised the inline icon floor, so the price's 🪙 is a 27px box running **47.8–74.8px** of the 76px packet: the line now sits across its lower 7px. Measured the same at 390 and 1440. #150's spot-check didn't reopen the short packet. Fix belongs with the artist, not a CSS nudge: the line, the coin and the seedling packet's new parent faces share the same bottom of the packet. Spec it in the hatch spec's packet section, **measured against the coin's glyph box**, keeping KC's #133 ask (bar on the bottom edge, sprite and price where every packet has them). PM lean: the line *is* the bottom edge (it replaces the dashed bottom border's middle) rather than sitting above it. After-screenshot to KC (D88). **Tester:** add a geometry check that `.save-line` and `.price .ic` don't overlap, so a fourth report can't happen silently | look (bug) | artist (in the hatch spec), then developer | Now. **Test 2** (packet) |
| 164 | 2 | 🪨 plots: gray, or better, covered in rocks | **Yes: #95** (batch 11, KC wanted the mocks' green stripes; Next session, never specced). KC has now moved on from stripes, so #95 is superseded, not built late | **Agree with "covered in rocks"; push back on gray.** In every UI gray says disabled or locked, and a 🪨 plot is the opposite: the cheapest, most tappable thing on an early bed (`−25 🪙`). The real fault is the green: a 🪨 tile reads as grass, the same family as the fenced More land beside it, which *is* locked. Direction (D110): a 🪨 plot is **the bed's soil with rocks on it** (the big 🪨 plus scattered pebbles), so it reads as "part of my bed, clear me"; the fenced land stays green and striped. Artist proposes one or two looks at 390 and 1440 on `After tutorial`; KC sees the before/after (D88) | look | artist, then developer | Now (design, after the hatch spec); build after test 2 merges. **Test 2** (bed tile CSS, two-tone hybrids) |
| 165 | 3 | The 💛 on a packet: off centre in its disc, covers too much of the packet; not smaller | New (follow-up to #137, 61be21e, and #161's inline disc) | **Agree on both faults, and agree smaller isn't it.** Off centre: the 💛 emoji glyph doesn't sit centred in a 26px disc (emoji side bearing), and no size fixes that. Covering: it overhangs the top-left over the sprite (the radish's leaves, the pumpkin's stem). PM lean for the artist: take it off the sprite (the packet's edge, as a small rose tab or seal, or the price row's free side) and draw the heart (CSS or SVG) so it centres. One mark everywhere: the packet, the seed card's inline disc (D103), and a keepable hybrid's seedling packet (D105). The artist shows two looks; KC picks (#60) | look | artist (in the hatch spec), then developer | Now. **Test 2** (packet) |
| 166 | 4 | "Puts down roots" sounds like staying put; maybe "moves to meadow" | **Reopens one D106 row** (KC took "put down roots everywhere" this morning) | **KC is right, and the reason is when the words are read.** The button is read *before* the move; "put down roots" describes what happens *after* (the plant settles). Read cold, it says "stay here and get stronger", the opposite of leaving the plot. KC's "move" says the act. Keep the warmth where it already is: their voice line (`So much room. Thank you for all of it.`, `Roots, go!`) and the stage label once they're there, `Rooted`, which is exactly KC's reading and true at that point. D107: the act is **Move to the Meadow**, the state is **Rooted**. Rejected: `Transplant` (the right gardener's word, but a technical verb on the friendship moment); keeping D106's phrase. Strings below | copy (vocabulary) | developer | Glossary batch (amends D106 R5) |
| 167 | 5 | `6 more plots for the bed` | New | **Agree.** The player never sees "bed" as a name; the bed's title is `My Garden`. `6 more plots for your garden` | copy | developer | Glossary batch |
| 168 | 6 | `Room for one more plant`, here and in What I can build | Related: #158 asked whether "plant" is capitalised (D106: no). New on the wording | **Agree it's awkward; push back on "allows"** (rules-speak). Two places, two jobs: the 🪨 details head says what clearing gives, `Clear it to plant here`; the builder's row says what the job is, `One more plot to plant` (beside `A home for an herb`) | copy | developer | Glossary batch |
| 169 | 7 | `I do one job at a time` | New | **Agree, KC's words as they are:** `I can build one thing at a time` | copy | developer | Glossary batch |
| 170 | 8 | Notes' callout: awkward words, awkward break | Related: #158 (D106 capitals) | **Agree.** `For research.` is a fragment, and it lands alone on the second line at 390 (screenshot). Same shape as Honey's (`Bees make it from flowers. Spend it in the Almanac.`): `You get them from harvests. Spend them in the Almanac.` Two short sentences, true before and after the Notes choice opens | copy | developer | Glossary batch |
| 171 | 9 | Honey's callout shortcut: Hive, not Almanac? | New (follows #51's shortcuts) | **Agree.** Rule (D109): a currency's shortcut goes to **the place that makes it** (Water → Well, as today; Honey → Hive); if no place makes it, the place that uses it (Notes → Almanac, unchanged); Coins none. The Honey line already names the Almanac as where you spend it. The shortcut shows whenever the Hive is on the rail | behaviour | developer | Glossary batch (same file and function as #170); could go alone now, it touches no test 2 file |

### Build list (developer; the glossary batch after test 2's build, with D106's audit)
- **#166 / D107** (and grep the merged tree for `put down roots`, test 2's pairing views included):
  - `src/ui/friends/GraduateButton.tsx:6`: `🌳 Put down roots` → `🌳 Move to the Meadow`
  - `src/ui/friends/labels.ts:28` (`graduateSubline`): `To the Meadow · 5 of 7 awake` → `5 of 7 awake there`; with no
    Meadow yet, `To the Meadow` → `This plot frees up`
  - `src/ui/actions/messages.ts:39`: `${name} put down roots in the Meadow` → `${name} moved to the Meadow` (the toast
    `🌳 Pip moved to the Meadow` and the screen-reader sentence)
  - `src/ui/panels/places.ts:86`: `A home for plants you keep, once they're ready to move.` (replaces D106's `… once they
    put down roots.`)
  - `src/ui/mothers/labels.ts:53–55` (D106's new lines): `No water for more awake: the next to move to the Meadow naps.`
    / `Water for 1 more awake: the next to move to the Meadow is awake.` / `Water for 2 more awake: the next 2 to move
    to the Meadow are awake.`
  - Unchanged: `Rooted` (stage label), the voice lines, internal names (`roots`, `graduate`). Check the button at 390:
    one line.
- **#167:** `src/ui/garden/labels.ts:130`: `` `${n} more plot${…} for your garden` `` (and the comment at `:128`).
- **#168:** `src/ui/garden/labels.ts:147` `ROCKY_PLOT.sub`: `Clear it to plant here`; `src/ui/header/builderLabels.ts:40`
  `WHAT.plot`: `One more plot to plant`.
- **#169:** `src/ui/header/WhatToBuild.tsx:16` `sub`: `I can build one thing at a time`.
- **#170:** `src/ui/header/labels.ts:20` `CURRENCY_HELP.notes`: `You get them from harvests. Spend them in the Almanac.`
  Check at 390: no sentence ends alone on a line.
- **#171 / D109:** `src/ui/header/labels.ts` + `ResourceBar.tsx`: replace `SPENT_IN_ALMANAC` with one shortcut per
  currency: Honey → `Hive ›` (`goTo` the Hive place, shown when the Hive is on the rail), Notes → `Almanac ›` (as today,
  once it's open), Coins none. Unit test for the three.
- **After the artist (Now, in the hatch spec's packet section):** #163, #165. **After the artist (after the hatch spec):**
  #164. All three wait for test 2's merge (same packet and tile CSS). #163 and #164 close with an after-screenshot KC has
  seen (D88).

## Batch 18 (KC, 2026-12-10, on main 265156c: test 2 (Pollinate, D111) in a worktree, glossary batch queued after it; triaged by the PM below as #172–#180)

KC, verbatim:

> 1. Clear 25 coins on the pill should maybe say -25 coins? With the minus
> 2. Gifts pills, was this covered already? '🎁 Coins and honey' maybe should just be icons?
> 3. 'Awake: 1 💧/hr from your Well. Their gift keeps growing.' Is from your well needed? There's only one water source. A bit confusing because the well is the thing that holds the water but water is the resource. Maybe I'm over thinking it
> 4. Are personality traits always identical or random? I get generous every time. ii thought it was randomly generated? If random is intended, the undo button creates an issue to game it
> 5. Gift icon on a rooted plant makes it seem like a gift is ready to get before it has a progress on it. So the first minute or so feels weird
> 6. 'See what to build' -> something more inviting like 'Let me show you what I can do/build' or something
> 7. Off click closes dev menu
> 8. Dev jump to unlock herbs, or maybe for each research or something. Not sure best way to do it but it'd be nice to just button click to jump ahead fast
> 9. For mobile, I'm not sure if the scrolling nature is the right solution. Many mobile apps have a toolbar on the bottom to switch between. I think id prefer that over the up and down scrolling. Would that work for us?

PM triage (2026-12-10; checked in the code on main 265156c and in test 2's worktree (1c0f10f), and in the browser on my own
Vite (port 5197), Chromium, 390×844 and 1440×900, presets `Kept friend` and `Meadow (mixed)`). Decisions D112–D119,
questions #62–#63 in [open-questions.md](../open-questions.md); buckets in [backlog.md](../backlog.md). **Test 2** = a
file test 2's branch changes (it merges first). **Glossary batch** = the D106 developer batch after test 2's merge.

| # | KC # | Point | Before? (D88) | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|---|
| 172 | 1 | The clear tag says `Clear · 25 🪙`; should it be minus? | New. (#69 gave the tag two forms by tile width; the narrow one is already `−25 🪙`) | **Agree: it breaks our own rule.** Style guide §4a puts the minus first on every price (`−60 🪙 · 2m` on the build button, `−25 🪙` on the narrow tag). Only the wide form left it out, so on a phone you see `−25 🪙` and on desktop `Clear · 25 🪙` for the same tile. D112: `Clear · −25 🪙`. I'm keeping the verb where it fits: on a wide tile it says what the tag is for | copy | developer | Glossary batch (`garden/labels.ts` is test 2's and the glossary's: same file as #167, #168) |
| 173 | 2 | Gift chip `🎁 Coins and honey`: covered? icons? | **Partly covered:** #21 made the *tile's* gift icon only (done); D106 R1 makes the words `Coins and Honey`; R6 says a short label without a number uses the word, not the icon. So the glossary *would have* kept the words. KC's idea is new | **Agree with KC, as an R6 exception.** With care hidden (D95), the chip never changes, and it's the third place the same fact shows: the note under the name says `gifts mostly Coins and Honey`, More info gives the odds, and the chip says it again. As icons it becomes a glance mark (like the ripe chip's `🍯 ×4`), not a third sentence. D113: Eager `🎁 🪙 🍯`, Generous `🎁 🪙 🍯 📖`, top odds first (the same cut as today's words: one icon at ≥60%, two when the third is ≤15%). Screen readers keep the words. Rejected: the words (they repeat the note); no label at all (the chip would only say 🎁 next to `Ripe in 4h 48m`) | copy + look | developer; artist spot-checks the chip | Glossary batch (`game/gifts.ts`, `gifts/labels.ts`: R1 and test 2 touch both) |
| 174 | 3 | `Awake: 1 💧/hr from your Well. Their gift keeps growing.`: is "from your Well" needed? | **Already decided, not yet built:** this is the state box that #160 / D106 (option A) removes. The switch's Awake half says `1 💧/hr · gift grows` instead, and "keeps" is out of the vocabulary (R5). KC's second look at the same box, so D88: KC gets the after-screenshot | **KC isn't overthinking it. The line goes.** The 💧 says it's water, and the Well is the only source. One thing the glossary batch must not break: **test 2 uses this same box** for the pairing line (`Awake · pairing with Moss · 40s`, worktree `mothers/labels.ts`, D73's place). D114: when #160 lands, the state box shows for **napping and pairing**, not for awake or resting | copy | developer | Glossary batch (D114 note) |
| 175 | 4 | Personality: always Generous? Undo lets you game it | New | **Straight answer: it's random, but there are two things wrong with how it plays.** (1) **The roll is a real 50/50** (`friends.ts:89`, `Math.random`, no seed; presets use `Math.random` too). (2) **A plant grown from a rooted plant's line seed always takes that parent's personality** (`friends.ts:90`, plan step 6, by design), and the seed card says so in small print (`🪙 21 · Generous`). So once one Generous plant reaches the Meadow and you plant from their pouch, every keep from that pouch is Generous. With two personalities and no fresh keeps, that looks like "Generous every time". Not a bug in the roll, but the family rule is invisible at the moment it matters. (3) **Undo does let you re-roll, and that is a bug:** Keep → see `Eager` → Undo → Keep again rolls again (fresh plants only). The **seedling** (test 2) is rolled when pollinating starts and stays hidden until it opens (1m at test pace, the toast is gone by then), so Undo on Pollinate re-rolls blind and can't be gamed. D115: a plant's personality and first gift come from the plant, not the tap (an rng seeded from the plot's `plantedAt` and tile), so Keep → Undo → Keep gives the same answer. Whether a family should always share one personality is KC's call (#63) | bug + design | developer (fix); game designer (#63, if KC wants a change) | **Now, right after test 2 merges** (`friends.ts` is test 2's) |
| 176 | 5 | The 🎁 on a kept plant's tile looks ready before it has any progress | New (follow-up to #138 A) | **Agree.** The mark is a full-colour 🎁 on a disc, and at 0% its ring is plain grey, so for the first minute it's a present with nothing to say it isn't ready. The ready signal is the `✓ Gift` pip (D92), so the mark has to read as "on its way". PM lean for the artist: the 🎁 is muted while it ripens (like the unfilled petal mark's grayscale) and the rose ring carries the progress. Full colour belongs to the ripe pip. The Meadow spot's dashed `🎁 1h 10m` chip already reads as waiting; check it anyway | look | artist (one line in the guide), then developer | Now (artist), build after test 2 merges (`style.css`) |
| 177 | 6 | `See what to build` → something more inviting, like `Let me show you what I can build` | New | **Agree on first person, push back on the length.** It's the free builder chip's subline (desktop only; on phones the chip says `Free`). Measured at 1440: today 189px wide, `Let me show you what I can build` **260px** (+71 in the top bar, more at 760), `What should I build?` 210px. D118: `What should I build?` The builder asks, it invites a tap, and it matches the popover's `What I can build` / `I can build one thing at a time` | copy | developer | Glossary batch (`builderLabels.ts`, with #168) |
| 178 | 7 | A tap outside closes the dev menu | New | **Agree.** D116: while open, a tap outside the panel closes it (and saves it closed); the tap still does what it was aimed at; Escape closes too. A tap inside the Reset / Jump confirm (its own dialog, outside the panel in the page) must not count as outside | tooling | developer | **Now (easy win)** |
| 179 | 8 | A dev button to jump ahead: herbs open, or each research | Related: **#130 / D87** (presets). KC's ask is the one D87 left out: a level, not a whole garden | **Agree; a row, not more presets.** One preset per research level would be 18 buttons that all wipe the save. D117: a `Learn` row in the dev panel, one button per chapter (`🐝` `🌱` `💧` `🌿`), each learns that chapter's next level now, free, along with any level it needs (`herbs1` needs `soil2`). It keeps the garden (no wipe, no confirm) and ignores the Hive gate, so `🌿` works from any save. With `Hive + Almanac` it's two taps to herbs. Rejected: presets per level (wipe the save, 18 buttons); a "finish what's studying" button (`Skip +1h` already does it) | tooling | developer | Now, right after test 2 merges (`App.tsx`, `dev/` are test 2's) |
| 180 | 9 | Phones: a bottom tab bar instead of scrolling | Related: **D47** (desktop fit B kept phones on the dock-under-the-bed layout); this would change D47 for phones | **Yes, I think it works, and it's a real layout project, not a tweak.** Measured: the phone page is 1,509px on an 844px screen, and every place sits below the bed and the seeds. Tabs (Garden, Well, Hive, Almanac, Meadow) put each one tap away. Costs: the bed is out of sight in a place, or has to shrink to stay; the rail's status lines become badges; five tabs is the cap for later places; it touches the shell, every panel's phone layout, links and toasts. **Before or after test 2: after.** Test 2 is about the pollinating and the hatch, so it should play on the layout KC knows, and a shell change now would collide with test 2's merge and the glossary batch. The artist designs it now in parallel: [brief](../briefs/2026-12-10-phone-tab-bar.md). KC sees the mock (#62), and the build goes after the glossary batch and before D29 slice 1 (D119) | layout | artist (options + mock), then KC, then developer | Now (design); build Next session |

### Build list
**Easy win (developer, Now; touches no test 2 or glossary file):**
- **#178 / D116:** `src/ui/dev/DevPanel.tsx`: while `open`, a `pointerdown` listener on `document` closes the panel
  (`saveDevOpen(false)`) when the target is outside `.dev` and outside any open dialog (`[role="alertdialog"]`, the
  Radix portal); `Escape` closes too; the listener is removed when closed. Don't stop the event (the outside tap still
  acts). Unit or e2e check: tap the bed with the panel open → closed and the plot opened; open Jump to's confirm and
  press Cancel → panel still open.

**Right after test 2 merges (developer, small):**
- **#175 / D115:** `src/game/friends.ts` `letItStay`: draw the personality and the first gift from an rng seeded by the
  plot (`plantedAt` and tile), not the tap's `rng` (`colour.ts` has the `Rng` type; add a small seeded generator in
  `game/`, pure). Name suggestion can keep the tap's rng (the player types it). Unit test: keep → undo (the before state)
  → keep gives the same personality and the same first gift; two different plants can differ. Line and seedling crops
  unchanged (they inherit).
- **#179 / D117:** `src/ui/dev/DevPanel.tsx` `LearnRow` + a pure `devLearn(s, chapter)` beside the dev actions: adds the
  chapter's next level and its `also` levels to `research.done` (no cost, no time, no Hive check); a chapter at its
  last level shows its button disabled. Wired like Give (no confirm, no wipe). Check: `Hive + Almanac` → `🌿` → the gift
  pot and basil appear.

**Glossary batch (with D106 and batch 17):**
- **#172 / D112:** `src/ui/garden/labels.ts:144` `clearTagText`: `long: \`Clear · −${cost} 🪙\`` (the minus is U+2212, as in `short`);
  update the comment at `:141`. Check the wide tag still fits on one line at 1440 and at the narrowest width that shows
  the long form; if the extra character tips it, move the container-query threshold, not the words.
- **#173 / D113:** the ripening gift chip's label becomes icons. In `src/game/gifts.ts`, next to `giftLabel` (which
  stays, with R1's capitals, for screen readers): `giftIcons(percent)`, using the same cut (A ≥ 60 → one icon;
  C ≤ 15 → two; else three, high to low, ties 🪙 🍯 📖). `GiftChip` shows `🎁 🪙 🍯`; its `aria-label` keeps the words.
  Applies wherever the chip shows the odds label (friend and rooted-plant details); the Meadow spot's time chip is
  unchanged. Artist spot-checks spacing at 390.
- **#174 / D114:** when #160 removes the Awake / Resting state box, `StateNote` renders for **napping and pairing**
  (test 2's `rootedStateNote`). After-screenshot of a rooted plant's switch to KC (D88).
- **#177 / D118:** `src/ui/header/builderLabels.ts:24`: `sub: 'What should I build?'`, `label: 'Builder free. What should I
  build?'`. Check at 760 and 1440: the chip stays one line and the bar doesn't wrap.

**Artist:** #176 (the ripening 🎁 mark), then the developer after test 2 merges. #180 options and a mock per the
[brief](../briefs/2026-12-10-phone-tab-bar.md).

## Batch 19 (KC, 2026-12-10, playing test 2 on main 9279efb; triaged by the PM below as #181–#185)

KC's first read of test 2: "this is fucking adorable already. good work" (recorded as feeling 5a's first read in the
[plan](../plans/2026-12-09-bplus-playable-test.md)). Then KC ended the test: "we can call test 2 complete at this point.
nothing major" (D123). These five are test 2's follow-ups.

KC, verbatim:

> 1. Seed packets progress bar, I'm concerned it'll be interpreted as a timer bar like basically all the others. Not sure if its really needed tbh unless someone disagrees
> 2. '−1🫜your seed' feels awkward wording. Reads as 'minus one radish my seed?'
> 3. I feel like hybrids should take longer to grow? It's a later game feature so the same pumpkin + pumpkin hybrid should be more than just a pumpkin? Same with growing/maturing. I feel like time table should be longer on everything for this leg of the system
> 4. The 1 minute pollinate feels negligible. I feel like it should be a wait and come back action
> 5. Dev toolbar still not closing on off click or esc

PM triage (2026-12-10; checked in the code on main 9279efb and in the developer's worktree, 9225fe1). Decisions
D121–D124, question #64 in [open-questions.md](../open-questions.md); buckets in [backlog.md](../backlog.md).

| # | KC # | Point | Before? (D88) | PM read | Kind | Owner | Bucket |
|---|---|---|---|---|---|---|---|
| 181 | 1 | The short packet's coin bar will read as a timer; is it needed? | **Fourth time we've touched this bar:** #98, #133, #163 (each a position fix). This is the first time KC asks whether it should exist | **No, we don't need it. Agree with KC: drop it.** Every other bar and ring in the game is time passing (crops, gifts, builds, research, pairing, the Well's fill). This one fills when you *harvest*, not as time passes, so it looks like a timer and isn't one. It's also cost three fixes. What still says "short of Coins" without it: (1) the **dashed edge**, (2) the **price in warning colour** (`95 🪙` in amber next to the Coins pill: a simple comparison, no maths), (3) the seed card's **`Need 3 more 🪙`** line once you tap it, (4) the screen-reader label (`need 3 more coins`). What we lose: "how close am I" at a glance. The `Need N more 🪙` line says it exactly, one tap away. **One catch:** today "Well too small" uses the same dashed look *without* the bar, so the bar was the only thing telling the two apart. D121: the **warning colour goes only on what you're short of**. Coin-short: dashed and amber price. Well too small: dashed, price in its normal colour (the card's need line says which). **The build details' job box drops its coin line too** (it sits under `Costs 80 🪙 · 30m`, so it reads even more like a timer; the button under it already says `Need 52 more 🪙`). Rule: **a bar means time.** #163's geometry fix and the tester's overlap check retire | look | artist (one line in the guide), then developer | Now, right after the glossary batch merges (`garden/labels.ts`, `SeedChip.tsx`). After-screenshot to KC: a coin-short and a well-too-small packet side by side, and a short job box (D88) |
| 182 | 2 | `−1 🫜 your seed` reads as "minus one radish, my seed?" | New | **Agree. "your" is the problem: the icon already reads as the noun, so the word after it has to finish the noun, not start a new phrase.** The same fault is in the line and seedling stickers: `−1 🎃 Pip's seed` ("minus one pumpkin Pip's seed") and `−1 🌱 Pip and Moss's seedling`. Whose it is is already in the card's title (`Pip's pumpkin`, `Pip and Moss's hybrid`) and the personality tag (`Generous, like Pip`, #63). D122: one pattern, number · kind icon · noun: **`−1 🫜 seed`**, **`−1 🎃 seed`** (a line seed), **`−1 🫚 seedling`** (a seedling uses its kind's icon, not 🌱). Read aloud: "minus one radish seed", "minus one hybrid seedling". Screen-reader words unchanged (`uses 1 of your radish seeds`, `uses 1 of Pip's seeds`). Rejected: `−1 🫜` alone (R6 allows it, but it reads "minus one radish", the crop, the thing KC tripped on); keeping `Pip's` on the sticker (it says the title again) | copy | developer | Glossary batch (`garden/recipe.ts`) |
| 183 | 3 | Hybrids should take longer to grow; a pumpkin × pumpkin should be more than a pumpkin; growing and maturing longer too | New (the numbers are the plan's `[PLACEHOLDER]`s, Step 8 §7) | **Agree on the direction, and the code proves part of it.** Today: the radish × pumpkin hybrid *crop* grows in **1 real minute** (crops aren't paced), so it's faster than a pumpkin (5m); its keep stages are a radish's (56 h → 7 d design, ~5 → 14 min at test pace), the shortest there are; a same-kind seedling is a plain pumpkin crop with its own colour and personality, on a pumpkin's 5m. So the rarest thing you can grow is the quickest, and pumpkin × pumpkin gives you a pumpkin. That undersells a later-game feature. **For the game designer** (#64): longer times for the whole pairing leg, and what "more than just a pumpkin" is. Framing below | design | game designer, then KC | Design now, as an input to D29 (D124); built with the D29 slice that opens pairing, not slice 1 |
| 184 | 4 | 1 minute of pollinating feels negligible; it should be wait-and-come-back | New. The plan's feeling **5b** ("is the pairing's wait anticipation or a chore?") was the question; this is KC's first answer to it: neither, it's nothing | **Agree it doesn't read as come-back. Two readings, and I think both are true** (#64): (a) **the design time is too short for this stage.** 12 h (one gift) makes pollinating the same length as an ordinary gift, so it isn't an event. (b) **the test pace squashes it.** ÷720 turns 12 h into 1 min; even 3 design days would be 6 min, which is still "wait here", not "come back". The pace is its own dev control (`Pairing` row: 1× / 60× / 720×). Test 2 is over (D123), so this matters for the next play that has pairing in it. An optional check for KC: set Pairing to **60×** (12 min) for one pollination. If that feels like come-back, it's mostly (b); if it still feels like a gift-length chore, it's (a). Either way the designer proposes the design times (#64), and the PM sets the test pace so pollinating lands as "go do something else" inside a play session | design + test pace | game designer (design times); PM (test pace); KC (which reading) | Design now, with #183 (D124) |
| 185 | 5 | Dev panel still doesn't close on an outside tap or Escape | **Second report** (#178). **Plainly: it's built but not on main.** The fix is commit d10ce3f in the developer's worktree (outside tap and Escape close it and save it closed; taps inside the Reset / Jump confirm don't count). KC's dev server runs main 9279efb, which doesn't have it yet | Nothing new to decide. It arrives when the developer's batch merges. D88: #178 closes only when KC has seen it work on main. The tester's e2e check from #178 (tap the bed with the panel open → closed and the plot opened; Escape closes; Cancel in a confirm keeps it open) runs on the merged build | bug (not merged) | developer (merge); tester (check) | Now (with the batch in flight) |

### #183 and #184 for the game designer (one pass, #64)
- **The question:** what are the right design times for the pairing leg (pollinating, the hybrid crop, a hatched
  plant's stages), and what does a same-kind seedling (pumpkin × pumpkin) give you that a shop pumpkin doesn't?
- **KC's frame:** pairing is a later-game feature, so it should be slower and feel like more than the plants it comes
  from. Pollinating should be "wait and come back".
- **Facts today (all `[PLACEHOLDER]`):** pollinating 12 h design (= one gift) → 1 min at ÷720; the hybrid crop 1 min
  **real** (not paced), a pumpkin's value, 2× its water; a hatched plant's keep stages are a radish's (56 h → 7 d); a
  same-kind seedling is its kind's crop with its own colour and personality, nothing else.
- **Separate the two readings:** (a) design times too short for this stage; (b) the test pace (÷720) too fast to feel
  like leaving. Say which numbers you'd change for each, and what test pace you'd want for the next play.
- **"More than just a pumpkin":** 2–4 options, one bold, sideways not better where you can (KC: no solved best picks;
  no player maths). Starting points, not a list to pick from: a named variety with its own longer grow and bigger
  harvest; it carries something of both parents beyond colour; it's always keepable and grows up differently; the
  bold one is yours.
- **Out of scope:** level-2 hybrids, new kinds beyond test 2's, the Well's numbers. When pairing opens in progression
  is D29's question (D124): this pass sets the pairing leg's times and what a same-kind seedling is, and D29 places
  the leg. It doesn't block slice 1.
- **Check against:** D104 (the hatch in the clearing), D105 (a hatched plant can be kept, its kind's stages), the
  no-punishment promise (a long wait must never feel like losing something; the gift pause stays the only cost).

### Build list
**Glossary batch (developer, in flight):**
- **#182 / D122:** `src/ui/garden/recipe.ts` `seedPart`: `text: 'seed'`; `lineSeedPart`: a line seed
  `own(def.emoji, 'seed')`, a seedling `own(def.emoji, 'seedling')` (the kind's icon, not 🌱). Spoken words unchanged.
  Update the comments at `:21`, `:59`, `:68` and `recipe.test.ts`.

**Right after the glossary batch merges (developer, small; artist's guide line first):**
- **#181 / D121:** `src/ui/garden/SeedChip.tsx`: no `.save-line`; `src/ui/garden/labels.ts`: retire `savedShare`;
  `packetClass` marks a coin-short packet (e.g. `short coins`) so only that one's price is warning; `src/style.css`: retire
  `.save-line`, scope `.packet.short .price` to coin-short. `src/ui/common/JobBox.tsx`: no `Bar` (keep the dashed warning
  box and its words). Update the SeedChip / JobBox comments. Check at 390 and 1440 on `After tutorial`: a coin-short
  packet (amber price), a well-too-small packet (normal price), selected + short. After-screenshot to KC (D88).
- **Tester:** retire the #163 overlap check; add: a short packet and a short job box have no bar.

**Merge:** #185 = #178 (d10ce3f) lands with the developer's batch; KC checks it on main (D88).

## Batch 20 (KC, 2026-12-10, on main 4bcfe61; decided by KC in conversation as D126)

- **#186 Rooted plants get up and walk to the clearing to pollinate.** KC: "plants growing roots into the meadow and
  then pollinating they get up and move. Is this messaging weird or just part of what the charm is". Main session:
  mostly charm (they already have faces, names and voices, and they move to the Meadow), but `Rooted` promises
  staying put (KC's own point in D107), so the walk contradicts the stage word. Options: (1) keep the walk, rename the
  stage (Settled, Home); (2) the bee travels between the two plants' spots and the plants stay, the seed appears in
  the clearing; (3) both, the plants lean or wave from their spots while the bee carries pollen. **KC picked (2)** →
  D126. Artist specs, then developer.
