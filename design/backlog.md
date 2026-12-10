# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git on 2026-12-10 (PM): every item below is open; everything built moved to **Done** with its commit.

## Now
- **The three-crop tutorial** (KC, 2026-12-10; [D61](open-questions.md)–[D66](open-questions.md)). Small to medium. [Brief](briefs/2026-12-10-tutorial.md) · [Spec](ui/2026-12-10-tutorial.md) · [Proposal](proposals/2026-12-09-first-session-choices.md)
  - Developer: building on its own branch (radish → carrot → pumpkin, gift 🌻 + 1 💧, Hive on the first bloom, peas, plots 3–4 held, new save version). Then artist spot-check, PM sign-off.
  - The gardener's gift line is a PM placeholder ([#43](open-questions.md)); KC judges it in play.
- **KC batch 12 easy wins** (#111, #112, #114b). Developer, on the tutorial branch or right after it merges (same file, `places.ts`). [Feedback log](ui/2026-12-09-kc-feedback-l3.md) · [D67](open-questions.md) · [D68](open-questions.md)
- **Artist specs in progress** (then developer):
  - #94 Clear and Make-a-pot details say each fact once. [#40](open-questions.md)
  - #101 / #90 / #91 Pots answer with a details popover, not the strip under the garden. [D48](open-questions.md)
  - #106 / #115 "What I can build" rows that wrap keep even padding (D60's longer words; plot row at 390 and 1440 with Soil 2). 
  - #99 / #114a One look for a coin-short seed (dashed + coin line for the "next" teaser too). No longer waits on #63 (PM, 2026-12-10). [#41](open-questions.md)
  - #113 Fruit "Again" row label; PM lean `Regrow`. Quick, one word if the artist agrees. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **Never built, ready for the developer** (approved and specced, slipped through; after the tutorial merges):
  - #56 A plain `🥕 Veggies` label from the start that becomes the kind tabs, plus the phone wrap fix (`.kind` padding 10px, `.kinds` radius 16px). KC settled option A (13c64e0). [Spec](ui/2026-12-11-polish-batch.md)
  - #88 A hover tip says what a thing is; the callout says why the tap failed; the tip hides while its callout shows. Today the dimmed pot corner's tip and callout both say "No open plot beside it" (`NO_PLOT_SPOT`, `potLabels.ts`). Artist adds the one line to the guide. [Bug](bugs.md)
- #38 Coins meaningful past two weeks ([D53](open-questions.md)). Simulator's R1–R4 runs are uncommitted on main; finish and commit, then it goes to KC: price alone doesn't make the builder bind, only longer mid-game build times do. [Sim](sim/2026-12-09-midgame-coins.md) · [#38](open-questions.md)
- **Tester: first full pass,** once the tutorial and the items above are in. The tester has never run (no `e2e/` yet); D43 (#76) and the bug list's built items wait on it. One pass, not per item.

## Next session
- #67 Researcher chip, option A (KC picked A, 3fc2f09; emoji placeholder distinct from 👷, identity open, leaning master gardener). Developer, after the tutorial (same top bar; the tutorial's gardener may set the emoji). [Doc](ui/2026-12-11-researcher-chip.md) · [#35](open-questions.md)
- #29 Hash URL per place (routing b), approved for after play test 1. Developer. [Plan](plans/2026-12-09-routing.md)
- #95 🪨 plots: stripes like the mocks, without looking like the research-locked fenced land. Artist. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Crop-mix pacing review (D27), the later stages, with T4 (crop jobs; first test the Well L0 refill rate) and #44 (the step down after the pumpkin). Simulator, then game designer, **after KC plays the tutorial**. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- #68 / D42 Write the D29 slice brief (Almanac v2 is a placeholder). PM, then game designer, after KC plays the tutorial. Unblocks #63. [D42](open-questions.md)
- #63 Where each kind's new seeds come from (one ghost per kind, its card links to the source). Blocked on D42/D29's sources. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. [#39](open-questions.md)

## Stretch
- "Tell me when it's ready" (opt-in) during the tutorial pumpkin's 5 minutes. Needs web push. [Proposal](proposals/2026-12-09-first-session-choices.md)
- Lettuce back with a job of its own (a D29 seed-track Relative or later stage). [D61](open-questions.md)
- Speaking plants option B: they speak in the garden. Back when KC has played A. [D51](open-questions.md) · [UI](ui/2026-12-11-speaking-plants.md)
- The 17 nice-to-have voice lines. After KC hears the essential 13. [Script](proposals/2026-12-11-friends-words.md)
- Monetization pass, when KC says it's time. [Ideas](monetization-ideas.md)
- #44 The walking builder NPC: eventually, possibly (KC, 2026-12-11); needs a character and art. [Brief](briefs/2026-12-11-builder-visibility.md)
- #52 Revisit the "New" tags when the master gardener tutorial is designed (keep them until then).
- #80 Moderation for anything players name or make, once others can see it. PM scopes it then. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- "I've played before" setting that hides helper text (KC #108: "down the road, nothing now"). [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Background animals, emoji only, no mechanics (KC, 2026-12-10): one animal passes every 2–4 min; CSS overlay, clicks pass through, off with reduced motion. Artist specs, developer builds. [Idea #4](progression/endgame-ideas.md)
- Desktop: the Hive rail status "Send it flowers" wraps to two lines in the 200px rail (artist, seen in passing). Leave for the rail's next pass.

## Rejected
- #60 Dig up a fruit plant (was Stretch): solved by S1 (d0dd4bc). After every pick a fruit waits for its drink, and tapping it then opens its details with Dig up (`WaitingDetails`). PM, KC can override.
- #64 as written (virtually every mechanic word a link): a paragraph of underlines stops meaning "tap me", and words with nowhere to go would be dead links. Replaced by D40 (anything with a place behind it, first mention only). PM, KC can override.
- Patching Almanac v2 to drop Roomy hive and lavender before the D29 slice (#68): a rebuild of the same chapters on a guess. See D42. PM, KC can override.
- #55 as written (refuse to select a seed when water is short): water refills by itself, so the refusal would be for a reason that goes away, and it hides the seed's info. Replaced by D36 (select it, show what's short). PM, KC can override.
- #60's obvious fix (a ready fruit always opens its details): adds a tap to every pick for a rare action. See D38. PM, KC can override.
- #70's link on the harvest choice's New line (KC's suggestion): the button under it is the action; a link would send you away from the harvest to read about it. See D44. PM, KC can override.
- #71 alternatives: a free builder chip that can't be tapped (a dead control in the bar), or a full build menu screen (the jobs already live in their places). See D45. PM, KC can override.
- #72 monospace for the water timer: the digits are already tabular; the jump is the text's length changing. Fixed width instead. PM, KC can override.
- #91 planting a guessed herb on the first tap of an empty pot: it would spend 40 🪙 and 10 💧 on a seed the player never chose. See D48. PM, KC can override.
- #92 keeping the pot's price on the herb seed card under a clearer word: planting never charges for a pot. A need line instead. See D49. PM, KC can override.
- #93 listing every coin source on the need line: turns a one-line hint into a lookup table. Superseded by D57 (no source at all). PM, KC can override.
- #108 hiding the Almanac's chapter buttons when you can't afford them: hides each chapter's price, which is the choice. See D58. PM, KC can override.
- #103 first-person rows in "What to build": four sentences where a scannable list was. See D60. PM, KC can override.
- #96 revealing the Meadow only at the first graduation: the Next step link would have nowhere to go the first time. See D56. PM, KC can override.
- #113 "every 15m" on the fruit row (KC's suggestion): the regrow starts only after each drink, so it isn't true; a label that names the regrow instead. PM, KC can override.

## Done
Struck from the lists above on 2026-12-10, each checked against git.
- ~~#41 clear-plot tile timer gap~~ (fc230a5) · ~~#43, #57, #59 one tile anatomy~~ (2a7ffc9) · ~~#45 + #55 short seeds stay selectable, D36~~ (aae60fa) · ~~#53 start with 1 🪙, D35~~ (5bbd5d7) · ~~#54 callout durations~~ (22da881) · ~~#61 next seed only in its own tab, D39~~ (9d3fdfd)
- ~~#40 selected packet halo~~ (807c066) · ~~#44 builder chip, asleep / working~~ (48281ed) · ~~#46 clearing opens details, D37~~ (6e3b9a5) · ~~#47 popover pointer~~ (5715350, 8628c80) · ~~#48 plot hover~~ (c29427c) · ~~#58 random colours clear of the soil~~ (d1c2f09)
- ~~#50, #62, #64 one lock line per place, D40 links~~ (b17784a) · ~~#51 place links, Well/Almanac shortcuts~~ (9aec1be) · ~~#66 locked land opens details, D41~~ (7da9461) · ~~#69 clear tag by tile width~~ (b282642)
- ~~#70, #77, #78 Hive label, New pills, D44~~ (4662e6b) · ~~#71 What to build, D45~~ (2971323) · ~~#72 water word fixed width~~ (49fc8cc) · ~~#73, #74, #75 👷 on builder jobs, D46~~ (e458877) · ~~#81 name field~~ (3424b9d, a0050e4)
- ~~#76 research-opened seeds show at once, D43~~ (edbd142; tester still verifies)
- ~~#42 desktop fit B, D47~~ (72f174f, 78e85a2, c7b5191, 7a64c7c) · ~~#42 🫜 phone check~~ (moot: D66 kept radish)
- ~~#79, #82–#87 speaking plants A, D50~~ (ea564bb, 1878f7c, 30a181b, 7de0eeb; spot-check fixes 6dcc2d1, incl. #83 gift labels) · ~~#36 watering 5 → 2 💧~~ (22c693c)
- ~~#89 herb pots M3 lite, D52~~ (2b12cc9, 463bc0b, 6f984b3) · ~~#92 no pot price on the herb card, D49~~ (463bc0b)
- ~~#32 strawberry S1 and hive 90 🪙, D54~~ (d0dd4bc, d834a25) · ~~#32 first-hour option A, D55~~ (52134b9) · ~~#49 first-hour stage~~ (D55)
- ~~#96 Meadow on the rail from the start, D56~~ (4aded09) · ~~#98, #104, #110~~ (d14bdd9) · ~~#102 harvest buttons, D59~~ (857df19) · ~~#107, #108, #109, D58~~ (2ee9285) · ~~requirement link hit area (artist spot-check)~~ (c24266f)
- ~~#97 Seeds rail detail line~~ (986a835) · ~~#100 no "sell a harvest", D57~~ (63359eb; one leftover is #114b) · ~~#103 What I can build, D60~~ (d75e957)
- ~~Tutorial: artist spec~~ (a284415) · ~~simulator check of D64~~ (1159b5c)
