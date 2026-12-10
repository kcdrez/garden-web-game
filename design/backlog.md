# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

## Now
- **The three-crop tutorial** (KC, 2026-12-10; [D61](open-questions.md)–[D65](open-questions.md)). Small to medium. [Brief](briefs/2026-12-10-tutorial.md) · [Proposal](proposals/2026-12-09-first-session-choices.md)
  - 1. Artist: spec the gardener's moment, the gift landing, the bloom bee, the first-bloom tap, the Hive coming (lock line + price), held plots 3–4. Can start now.
  - 2. Developer, after the artist's spec and the work in progress: radish → carrot → pumpkin only; other starting seeds and plots 3–4 held until the first pumpkin; lettuce out; gift 🌻 + 1 💧; the Hive opens on the first bloom; peas 2 min · 3 💧 · 28 🪙 · seed 7; new save version. Then artist spot-check, PM sign-off, tester.
  - Simulator, quick, not blocking: T1 plots-first and `TUT_GREEDY=1` with plot 2 only ([D64](open-questions.md)).
  - Check 🫜 on KC's phone (decides tutorial crops A or B, [#42](open-questions.md)); not blocking.
- Play test 1 build: line seeds (step 6), the undo toast, toast placement B: built. Next: the test-1 fixes below, then a tester pass. [Plan](plans/2026-12-09-bplus-playable-test.md)
- ~~#41 Clear-plot build tile: the timer has no gap under the bar (grid rows bug). Developer.~~ Built 2026-12-11.
- ~~#43 Empty plot tag "Plant 🥕" → "Plant" (ghost shows the plant; add an aria-label with its name). Developer.~~ Built 2026-12-11.
- ~~#57 + #59 One tile anatomy for empty and ready plots: the ready tile's empty name row pushes its plant up and its coin pill below the plant pill. UI designer (one line in the guide), developer, with #43. [Bug](bugs.md)~~ Built 2026-12-11.
- ~~#61 The dimmed "next" seed shows only in its own kind's tab (a veggie on the Fruits tab read as a vanishing fruit). Developer. [D39](open-questions.md)~~ Built 2026-12-11.
- ~~#45 + #55 A seed you can't plant yet is still selectable; the card shows what's short. UI designer specs, developer builds. [D36](open-questions.md)~~ Built 2026-12-11.
- ~~#53 A new game starts with 1 🪙, not a radish seed. Developer (golden snapshot changes). [D35](open-questions.md)~~ Built 2026-12-11.
- ~~#54 The "needs water" callout vanishes before it can be read: longer `--dur-callout` (UI designer), wire `useCallout.ts` to it (developer).~~ Built 2026-12-11.
- ~~#42 Desktop fit, options only (no build). UI designer. [Brief](briefs/2026-12-11-desktop-fit.md) · [#30](open-questions.md)~~ Done: KC picked B.
- ~~#44 Builder visibility, mock only: the Slot chip as specced + a walking-builder skeleton. UI designer, game designer (who the walker is). [Brief](briefs/2026-12-11-builder-visibility.md) · [#31](open-questions.md)~~ Done: see Next session.
- ~~#76 Research-opened seeds show in the tray when the research finishes (Herbs 1 researched showed no Herbs tab or pots below 40 🪙). Developer. [D43](open-questions.md) · [Bug](bugs.md)~~ Built (edbd142); tester verifies.
- #79, #82–#87 Speaking plants, option A ([D50](open-questions.md), [D51](open-questions.md); [words](proposals/2026-12-11-friends-words.md), [UI](ui/2026-12-11-speaking-plants.md)). Small. In order:
  - 0. UI designer: A's spec into the style guide before any build (voice bubble §4, voice toast, gift-label flip ring, motion + reduced motion §6, `--radius-voice` and `--dur-voice-beat` in theme.css, icon table 💛 = keep and 🌳 meadow, the shorter keep subline and Grown row, the Meadow note). Developer starts when it's in.
  - 1. Developer: W1 strings (no "friend" on screen) + the Young / Grown / Rooted stage row. Copy only.
  - 2. Developer: P2 watering (💧 Water and the Care box after the first gift; 5 → 2 💧 only if the game designer agrees).
  - 3. Developer: the voice bubble (`VoiceLine`, two beats on naming) with the 13 essential lines plus the softer napping line.
  - 4. Developer: the voice toast for putting down roots. Then UI designer spot-checks, PM signs off, tester.
- #89 Herb pots, M3 lite (KC, 2026-12-09; [D52](open-questions.md)). Medium. After speaking plants. UI designer specs the loose-pot spot by the bed and the pick up / set down controls first; developer builds: the builder makes pots, pick up / set down replaces Move and Remove (no refunds), the ladder counts owned pots, the free first pot arrives with Herbs 1 already built, prices 150 → 300 → 500 → 800 → 1,200 🪙 (cap placeholder, [#39](open-questions.md)), times 5 → 15 → 30 min. [Proposal](proposals/2026-12-11-pot-time.md) · [Sim](sim/2026-12-11-pot-ladder.md)
- #38 Coins meaningful past two weeks (KC, 2026-12-09; [D53](open-questions.md)). In progress: game designer proposes price changes to existing sinks, simulator tests them; no new mechanic unless numbers fail. [#38](open-questions.md)
- #32 Strawberry fix S1 (a drink per berry) + hive 95 🪙 (KC delegated, 2026-12-09; [D54](open-questions.md)). In progress: simulator checking; developer builds if the sim supports it, otherwise back to KC. [Proposal](proposals/2026-12-11-first-hour-crops.md)
- ~~#32 First-hour option A numbers: onion 14 💧, lettuce sells 7, carrot sells 20.~~ Built (52134b9). [D55](open-questions.md)
- ~~#36 Is watering worth its water? Simulator.~~ Done: 5 → 2 💧, pending the game designer's agreement ([D50](open-questions.md)).
- ~~#49 Early crops go obsolete in ~15 min: the first-hour stage of the D27 crop-mix review, run now (KC, 2026-12-11). Simulator, then game designer if numbers can't fix it.~~ Option A built (D55); the strawberry part continues as #32 above (D54). [Brief](briefs/2026-12-10-crop-mix-pacing-review.md) · [#32](open-questions.md)
- #42 Desktop fit, option B with the softening list (KC, 2026-12-11; D47). Big. UI designer writes it into style guide §7 and theme.css; developer builds after the #36 words. Desktop only; phone must not change. [Doc](ui/2026-12-11-desktop-fit.md) · [D47](open-questions.md)

- KC batch 11 easy wins (KC, 2026-12-09: "merge in the easy wins right away"). Developer, artist spot-checks. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
  - #96 Meadow in the rail from the start, locked; "meadow" in Next step links to it. [D56](open-questions.md)
  - #98 The coin line on a short seed packet clears the price.
  - #102 Harvest buttons `Sell` / `Hive` / `Notes`, no leading icon. [D59](open-questions.md)
  - #104 Link hover colour stays behind the text, not the 44px hit area.
  - #107 A built Hive says "Bees turn [flowers] into 🍯 …" under its slots.
  - #108 Almanac: a chapter you can't afford says why on its button; one line links the Hive. [D58](open-questions.md)
  - #109 Almanac level line `Next: 🪻 Lavender and 🍀 clover · 5m` (copy only; Almanac v2 is a placeholder, D42).
  - #110 Locked Almanac rows lose their 50% opacity.
- KC batch 11, right after the pot branch merges (same files). [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
  - #97 Seeds rail entry: the detail line drops its leading "· ". Developer.
  - #100 Need lines and cost boxes drop "· sell a harvest" / "· sell a few harvests" (supersedes #93). Developer. [D57](open-questions.md)
  - #103 "What to build" head in the builder's voice; plot row `room for one more plant`, pot row `a home for an herb`. Developer. [D60](open-questions.md)
  - #94 Clear and Make-a-pot details say each fact once. Artist specs, developer builds. [#40](open-questions.md)
  - #101 / #90 / #91 Pots answer with a details popover, not the strip (D48; raised from Next session). Artist specs, developer builds. [D48](open-questions.md)
  - #106 "What to build" rows that wrap keep even padding (with #103's words and the pot row). Artist, developer.

## Next session
- #44 Builder chip with an emoji builder, asleep when idle, bouncing while working (KC, 2026-12-11). UI designer specs, developer builds. [Doc](ui/2026-12-11-builder-visibility.md)
- Crop-mix pacing review (D27), the later stages (the first hour, #49, is in Now): does every crop family stay a live choice, and is sunflower now the solved pick over lavender? Simulator, after play test 1. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- T4: crops as jobs after the tutorial (here now / back soon / time away). First test: Well L0 refill ×1.25 / ×1.5 / ×2. Simulator, with the crop-mix stage, after KC has played the tutorial. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md) · [Proposal](proposals/2026-12-09-first-session-choices.md)
- #29 Hash URL per place (routing b). Developer. [Plan](plans/2026-12-09-routing.md)
- #46 Clearing a plot always opens its details first. Developer. [D37](open-questions.md)
- #50 + #51 Almanac lock line drops ": every chapter costs honey"; "beehive" becomes a link; UI designer audits all copy for place/level names that should link. UI designer, developer.
- Polish batch additions from KC batch 7 (build with #50/#51): #62 the Almanac states only its own gate from the start (`🔒 Opens when your [🐝 Hive] is built.`, [#33](open-questions.md)); #64 links for anything you can go and get, first mention only, starting with the Hive's "flowers" ([D40](open-questions.md)); #66 the locked meadow opens a details popover, not a callout ([D41](open-questions.md)); #69 the short clear tag (`−10 🪙`) switches on tile width, so 1280px desktop stops showing "Clear…" (extends F2). #65 is #50 again (already removed there). UI designer, developer. [Polish batch](ui/2026-12-11-polish-batch.md)
- #63 Where each kind's new seeds come from: one tappable ghost per kind, its card links to the source. Game designer, then UI designer; build waits on D42's sources. [#34](open-questions.md)
- #67 Researcher chip like the builder chip; "Studying …" leaves the Almanac's top. UI designer (phone placement), game designer (who). [#35](open-questions.md)
- #68 / D42 Write the D29 slice brief once play test 1 ends (Almanac v2 is a placeholder; Roomy hive → Hive knob, lavender → seed track). PM, game designer reconciles the seed track with B+. [D42](open-questions.md)
- #40 Selected seed packet's halo reads as a stray edge (and is 4px vs the guide's 3px). UI designer.
- #48 Plot hover lightens the edge, which reads as fading: rethink hover vs rest. UI designer.
- #47 Popover pointer: little ink stubs where it meets the popover's outline. Developer, UI designer eyeballs.
- #56 A plain "🥕 Veggies" label from the start that becomes kind tabs when a second kind arrives. UI designer.
- #58 Random plant colours keep clear of the soil (pumpkin's range contains the soil colour); colours a player breeds for on purpose stay reachable (KC, 2026-12-11). UI designer (minimum contrast), game designer (ranges). Before test 2's hybrids. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Polish batch additions from KC batch 8: #70 harvest button and New line say Hive ([D44](open-questions.md), KC confirmed); #72 the water timer word gets a fixed width so the bar stops jumping (bug); #73 + #74 👷 marks every builder job: clear details row, Clear / Well / Hive buttons ([D46](open-questions.md)); #75 "Then you can plant here" (the UI designer's wording, KC 2026-12-11); #77 notes line "instead of selling it", and every New line uses the New pill; #78 New pill clears the button text; #81 the name field on its own row, sized for 24 characters (also the guide's text-field style). UI designer, developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- #71 A free builder chip opens a short list of what the builder can do (Well, Hive, a 🪨 plot), each a link; writing rule: don't name the gesture (KC confirmed). UI designer, developer. [D45](open-questions.md)
- Polish batch additions from KC batch 9 (herb pots): #88 a hover tip says what a thing is, the callout says why the tap failed, and the tip hides while its callout shows (the pot corner's tip stacked on its callout; bug); #90 + #91 (moved to Now as #101) pots answer like the bed: growing/full pots open a details popover, an empty pot with no herb picked picks one and opens the Herbs tab, the strip under the garden goes ([D48](open-questions.md)); #92 the herb seed card drops "pot −50 🪙" (planting never charges it) for a need line when there's no empty pot ([D49](open-questions.md); bug). UI designer, developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- ~~#93 The coins need line names only harvests: one line at 390, at most two sources (e.g. harvests and gifts), never seed refunds. UI designer (words), developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)~~ Superseded by #100 / D57 (KC: no source at all).
- #95 🪨 plots: stripes like the mocks, without looking like the research-locked fenced land. Artist. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- #99 One look for a coin-short seed (research-opened "short" vs the "next" teaser); decide with #63. Artist, game designer. [#41](open-questions.md)

## Stretch
- "Tell me when it's ready" (opt-in) during the tutorial pumpkin's 5 minutes, the designer's idea. Needs web push. [Proposal](proposals/2026-12-09-first-session-choices.md)
- Lettuce back with a job of its own (a D29 seed-track Relative or later stage). [D61](open-questions.md)
- Speaking plants option B: they speak in the garden (bubble over the tile, fade timer, one-speaker queue). KC loves it; back when KC has played A and voices go unheard behind a tap, starting with one greeting per visit. [D51](open-questions.md) · [UI](ui/2026-12-11-speaking-plants.md)
- The 17 nice-to-have voice lines (gift almost ripe, seed promise, rotation lines, later personalities). After KC hears the essential 13. [Script](proposals/2026-12-11-friends-words.md)
- #60 Dig up a fruit plant: findable without adding a tap to the pick. KC found today's path, so low priority; UI designer only if the PM still thinks it's worth it. [D38](open-questions.md)
- Monetization pass, when KC says it's time. [Ideas](monetization-ideas.md)
- #44 The walking builder NPC: eventually, possibly (KC, 2026-12-11); needs a character and art. [Brief](briefs/2026-12-11-builder-visibility.md)
- #52 Revisit the "New" tags when the master gardener tutorial is designed (keep them until then).
- #80 Moderation for anything players name or make (friend names, garden name, pictures), once others can see it (neighbourhoods, shared links). PM scopes it then. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- "I've played before" setting that hides helper text and teaching lines (KC #108, 2026-12-09: "down the road, nothing now"). Revisit with the master gardener tutorial. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Background animals, emoji only, no mechanics (KC, 2026-12-10): every few minutes (about 2–4 min) one animal passes the garden, e.g. 🐎 trotting across the grass, 🦋 or 🐝 drifting by; 🐇 🐦 🐌. Just for fun. Small: one overlay on the scene that clicks pass through, CSS only, off with reduced motion; no rules or save changes. Artist specs which animals, paths and timing; developer builds. Pond fish and desert snakes wait for those zones; full art is late stage. [Idea #4](progression/endgame-ideas.md)

## Rejected
- #64 as written (virtually every mechanic word a link): a paragraph of underlines stops meaning "tap me", and words with nowhere to go would be dead links. Replaced by D40 (anything with a place behind it, first mention only). PM, KC can override.
- Patching Almanac v2 to drop Roomy hive and lavender before the D29 slice (#68): a rebuild of the same chapters on a guess. See D42. PM, KC can override.
- #55 as written (refuse to select a seed when water is short): water refills by itself, so the refusal would be for a reason that goes away, and it hides the seed's info. Replaced by D36 (select it, show what's short). PM, KC can override.
- #60's obvious fix (a ready fruit always opens its details): adds a tap to every pick for a rare action. See D38. PM, KC can override.
- #70's link on the harvest choice's New line (KC's suggestion): the button under it is the action; a link would send you away from the harvest to read about it. See D44. PM, KC can override.
- #71 alternatives: a free builder chip that can't be tapped (a dead control in the bar), or a full build menu screen (the jobs already live in their places). See D45. PM, KC can override.
- #72 monospace for the water timer: the digits are already tabular; the jump is the text's length changing. Fixed width instead. PM, KC can override.
- #91 planting a guessed herb on the first tap of an empty pot: it would spend 40 🪙 and 10 💧 on a seed the player never chose. The first tap picks an herb; the next plants it. See D48. PM, KC can override.
- #92 keeping the pot's price on the herb seed card under a clearer word: planting never charges for a pot, so any price there misleads. A need line instead. See D49. PM, KC can override.
- #93 listing every coin source on the need line (and naming seed refunds): turns a one-line hint into a lookup table, and a refund undoes a purchase rather than earning. A state-aware source ("collect Pip's gift") waits for the master gardener. PM, KC can override.
- #108 hiding the Almanac's chapter buttons when you can't afford them: hides each chapter's price, which is the choice. They say why instead. See D58. PM, KC can override.
- #103 first-person rows in "What to build": four sentences where a scannable list was; the builder speaks in the head only. See D60. PM, KC can override.
- #96 revealing the Meadow only at the first graduation (today's R2 M1): the Next step link would have nowhere to go the first time. See D56. PM, KC can override.
