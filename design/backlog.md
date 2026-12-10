# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

## Now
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
- #76 Research-opened seeds show in the tray when the research finishes (Herbs 1 researched showed no Herbs tab or pots below 40 🪙). Developer. [D43](open-questions.md) · [Bug](bugs.md)
- #79, #82–#87 Friend copy and teaching, one pass: Let it stay, petals, gift label, "Grows up in", personality, More info numbers. Game designer + UI designer, design only; build after KC picks. [#36](open-questions.md)

## Next session
- #42 Desktop fit, option B (seeds become a place; KC, 2026-12-11). UI designer checks what it breaks first. [Doc](ui/2026-12-11-desktop-fit.md)
- #44 Builder chip with an emoji builder, asleep when idle, bouncing while working (KC, 2026-12-11). UI designer specs, developer builds. [Doc](ui/2026-12-11-builder-visibility.md)
- #49 Early crops go obsolete in ~15 min: first-hour stage of the D27 crop-mix review, run first. Simulator, then game designer. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md) · [#32](open-questions.md)
- Crop-mix pacing review (D27): does every crop family stay a live choice, and is sunflower now the solved pick over lavender? Simulator, after play test 1. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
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
- Polish batch additions from KC batch 8: #70 harvest button and New line say Hive ([D44](open-questions.md)); #72 the water timer word gets a fixed width so the bar stops jumping (bug); #73 + #74 👷 marks every builder job: clear details row, Clear / Well / Hive buttons ([D46](open-questions.md)); #75 "Adds this plot to the bed"; #77 notes line "instead of selling it", and every New line uses the New pill; #78 New pill clears the button text; #81 the name field on its own row, sized for 24 characters (also the guide's text-field style). UI designer, developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- #71 A free builder chip opens a short list of what the builder can do (Well, Hive, a 🪨 plot), each a link; writing rule: don't name the gesture. UI designer, developer. [D45](open-questions.md)

## Stretch
- #60 Dig up a fruit plant: findable without adding a tap to the pick. KC found today's path, so low priority; UI designer only if the PM still thinks it's worth it. [D38](open-questions.md)
- Monetization pass, when KC says it's time. [Ideas](monetization-ideas.md)
- #44 The walking builder NPC: eventually, possibly (KC, 2026-12-11); needs a character and art. [Brief](briefs/2026-12-11-builder-visibility.md)
- #52 Revisit the "New" tags when the master gardener tutorial is designed (keep them until then).
- #80 Moderation for anything players name or make (friend names, garden name, pictures), once others can see it (neighbourhoods, shared links). PM scopes it then. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)

## Rejected
- #64 as written (virtually every mechanic word a link): a paragraph of underlines stops meaning "tap me", and words with nowhere to go would be dead links. Replaced by D40 (anything with a place behind it, first mention only). PM, KC can override.
- Patching Almanac v2 to drop Roomy hive and lavender before the D29 slice (#68): a rebuild of the same chapters on a guess. See D42. PM, KC can override.
- #55 as written (refuse to select a seed when water is short): water refills by itself, so the refusal would be for a reason that goes away, and it hides the seed's info. Replaced by D36 (select it, show what's short). PM, KC can override.
- #60's obvious fix (a ready fruit always opens its details): adds a tap to every pick for a rare action. See D38. PM, KC can override.
- #70's link on the harvest choice's New line (KC's suggestion): the button under it is the action; a link would send you away from the harvest to read about it. See D44. PM, KC can override.
- #71 alternatives: a free builder chip that can't be tapped (a dead control in the bar), or a full build menu screen (the jobs already live in their places). See D45. PM, KC can override.
- #72 monospace for the water timer: the digits are already tabular; the jump is the text's length changing. Fixed width instead. PM, KC can override.
