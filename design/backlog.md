# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git on 2026-12-10 (PM): every item below is open; everything built moved to **Done** with its commit.

## Now
Order per [D124](open-questions.md) (2026-12-10, after play test 2 ended, D123): **(1) the glossary batch** (in flight), then #181 → **(2) the phone tab bar** ([D120](open-questions.md)) → **(3) D29 slice 1**. Design lane in parallel: #64 (feeds D29, not slice 1). D70's order (Meadow tweaks → test 2) is done.
- **Play test 2: over** ([D123](open-questions.md); KC: "nothing major"; on the hatch: "this is fucking adorable already"). [Plan](plans/2026-12-09-bplus-playable-test.md)
- **KC batch 19** (#181–#185, test 2's follow-ups, [feedback log](ui/2026-12-09-kc-feedback-l3.md)).
  - Glossary batch: #182 `−1 🫜 seed`, `−1 🎃 seed`, `−1 🫚 seedling` ([D122](open-questions.md)).
  - Right after the glossary batch merges (artist's guide line, then developer): #181 the short packet and the job box drop their coin bar; warning colour only on what you're short of ([D121](open-questions.md)); after-screenshot to KC (D88).
  - Merge: #185 = #178, built in the developer's worktree (d10ce3f), not on main; KC checks it after the merge (D88).
  - Game designer, design lane: #183 + #184 the pairing leg's times and what a same-kind seedling is ([#64](open-questions.md)); an input to D29, built with the slice that places pairing.
  - Tester: retire the #163 overlap check; check a short packet and a short job box have no bar.
- **Phone tab bar** ([D120](open-questions.md), [proposal](ui/2026-12-10-phone-tabs.md)): developer, after the glossary batch and #181.
- **Tester: first full pass, now** ([D70](open-questions.md)). Main as of the tutorial (e0f0211 + easy wins as they land): first visit, tutorial, Hive, Almanac, Let it stay, Rooted, Meadow, line seeds, pots; D43 (#76). Bugs to [bugs.md](bugs.md); PM triages before test 2's build. Creates `e2e/`.
- **KC batch 18** (#172–#180, [feedback log](ui/2026-12-09-kc-feedback-l3.md)).
  - Easy win, developer, now: #178 a tap outside closes the dev panel ([D116](open-questions.md)).
  - Developer, right after test 2 merges: #175 Keep → Undo can't re-roll a personality ([D115](open-questions.md), bug) · #179 dev `Learn` row ([D117](open-questions.md)).
  - Glossary batch: #172 `Clear · −25 🪙` ([D112](open-questions.md)) · #173 gift chip odds as icons ([D113](open-questions.md)) · #174 state box stays for napping and pairing when #160 lands ([D114](open-questions.md)) · #177 `What should I build?` ([D118](open-questions.md)).
  - Artist: #176 the ripening 🎁 mark reads as ready at 0%; build after test 2 merges. #180 phone tab bar options and mock ([brief](briefs/2026-12-10-phone-tab-bar.md), [D119](open-questions.md), KC decides [#62](open-questions.md)).
  - For KC: [#63](open-questions.md) do line seeds always share their parent's personality?
- **KC batch 17** (#163–#171, [feedback log](ui/2026-12-09-kc-feedback-l3.md)). Nothing goes to the developer before test 2 merges: the visual items share test 2's packet and tile CSS, the copy joins the glossary batch.
  - Glossary batch (developer, after test 2's build): #166 `Move to the Meadow` ([D107](open-questions.md), amends D106) · #167–#170 copy ([D108](open-questions.md)) · #171 Honey's shortcut → `Hive ›` ([D109](open-questions.md)).
  - Artist, in the hatch spec's packet section: #163 the short packet's coin line over the 🪙 (third report, D88) · #165 the packet's 💛 ([#60](open-questions.md)). Build after test 2 merges.
  - Artist, after the hatch spec: #164 🪨 plots as soil with rocks ([D110](open-questions.md), [#61](open-questions.md); supersedes #95). Build after test 2 merges; after-screenshot to KC (D88).
  - ~~Tester: geometry check, the packet's coin line never overlaps the 🪙 (#163).~~ Retired: the line goes ([D121](open-questions.md)).
- **KC batch 16** (#153–#162, [feedback log](ui/2026-12-09-kc-feedback-l3.md)). Build after the copy sweep merges (shared files):
  - Easy wins, developer: #153 Meadow drops the middle-column stagger ([D100](open-questions.md)) · #154 toasts 6s, 9s with a hint ([D101](open-questions.md)) · #159 `Gift odds: 34% 🪙 · 33% 🍯 · 33% 📖` ([D102](open-questions.md)) · #161 + #162 💛 only once keeping opens, rose disc on the card's note ([D103](open-questions.md)).
  - Artist, then developer: #160 Awake / Resting halves carry their own sublines; the state box stays for Napping only.
  - Glossary decided ([D106](open-questions.md)): #158 with #155, #156, #157 and #160, one developer batch after test 2's build (with batch 17's copy). [Glossary](ui/2026-12-10-glossary.md)
- **KC batch 15** (#136–#152): built and merged, see Done. Still open from it: care rings (D97) wait on the simulator's revised run; speech in the garden (D96) is Next session.
- **Ready for the developer** (specced or approved, not built):
  - #88 Hover tip says what, the callout says why not. Artist adds the one line to the guide. [Bug](bugs.md)
  - Tutorial follow-ups 2–6 (Flowers tab fade-in, gift pop plays once, Hive glow threshold 0.6, gift seed keeps its mark after dig-up, callout double full stop). Small. [Spot-check](ui/2026-12-10-tutorial.md)
- **D29 slice 1, design only: scoped** ([D76](open-questions.md), [D77](open-questions.md); [proposal](proposals/2026-12-10-d29-slice-1.md)). Two verbs, result-first `🪻 Lavender · 4m` (no 🌾), opens at the first honey, costs the harvest and plot time; Bees L1 front-loaded. Left in design:
  - Simulator Run 1: Bees L1 felt (B1, B1 + B2, rounding per level, clover vs D33) plus whether Boxes' 5-flower hold binds. Behind anything test 2 needs; must land before slice 1's build. [D77](open-questions.md)
  - Artist: the seed head on the plot without 🌾, and the button's words. [#51](open-questions.md)
- ~~**Test 2 refresh**~~ done; test 2 built and played ([D123](open-questions.md)). (PM with the game designer): step 8 only (pairing and the hatch, [#48](open-questions.md) decided) against today's Meadow and pouch; waits on KC's answer to [#55](open-questions.md) (care in or out). [Plan](plans/2026-12-09-bplus-playable-test.md)

## Next session
- #186 Rooted plants stay put; the bee flies between the two to pollinate, the seed appears in the clearing without the parents (KC, 2026-12-10, [D126](open-questions.md)). Small to medium. Artist specs the bee's path and the clearing, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **Alpha launch** (KC, 2026-12-10): free static hosting, client-side only, two waves (friends and family, then LinkedIn). The tutorial is built and played; starts when KC answers #65–#68; then small (deploy, `?dev` flag, feedback link, alpha notice) plus analytics (medium). Next session, PM, KC can override ([D125](open-questions.md)). [Brief](briefs/2026-12-10-alpha-launch.md)
- #67 Researcher chip, option A (KC picked A, 3fc2f09; emoji placeholder distinct from 👷, identity open, leaning master gardener). Developer, after the tutorial (same top bar; the tutorial's gardener may set the emoji). [Doc](ui/2026-12-11-researcher-chip.md) · [#35](open-questions.md)
- #29 Hash URL per place (routing b), approved for after play test 1. Developer. [Plan](plans/2026-12-09-routing.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Crop-mix pacing review (D27), the later stages, with T4 (crop jobs; first test the Well L0 refill rate) and #44 (the step down after the pumpkin). Simulator, then game designer, **after KC plays the tutorial**. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- ~~**Test 2 build**~~ done, played and ended ([D123](open-questions.md)). (steps 7–8 or 8 alone, per #48), after the Meadow tweaks are built. Developer. [Plan](plans/2026-12-09-bplus-playable-test.md)
- #116 A flower sent to the Hive: a small arrival moment on the Hive's rail entry, no navigation. Artist, then developer. [D72](open-questions.md)
- D29 slice 1 build, after play test 2 (it bumps the save). Medium; PM re-scopes it from the designer's proposal first. [Brief](briefs/2026-12-10-d29-progression-slice.md) · [D75](open-questions.md)
- D29 slice 2 (Soil, Water, Herbs; Field building; categories), scoped after KC plays slice 1. Big. [D75](open-questions.md)
- D29 slice 2 design questions: the five-button ready popover ([#50](open-questions.md), designer's default B), Heirloom vs line seeds, lettuce's parent, Boxes' late prices beside #38's R ([#52](open-questions.md)).
- #63 Where each kind's new seeds come from (one ghost per kind, its card links to the source). Blocked on D42/D29's sources. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. [#39](open-questions.md)

- #180 Phone tab bar build (medium-large), after test 2 merges and the glossary batch, before D29 slice 1; only if KC picks it from the mock ([#62](open-questions.md)). [Brief](briefs/2026-12-10-phone-tab-bar.md) · [D119](open-questions.md)

## Stretch
- "Tell me when it's ready" (opt-in) during the tutorial pumpkin's 5 minutes. Needs web push. [Proposal](proposals/2026-12-09-first-session-choices.md)
- Lettuce back with a job of its own (a D29 seed-track Relative or later stage). [D61](open-questions.md)
- Speaking plants option B: they speak in the garden. KC has played A; whether it comes back (PM lean: next session, Meadow first) is [#57](open-questions.md). [D51](open-questions.md) · [UI](ui/2026-12-11-speaking-plants.md)
- The 17 nice-to-have voice lines. After KC hears the essential 13. [Script](proposals/2026-12-11-friends-words.md)
- Monetization pass, when KC says it's time. [Ideas](monetization-ideas.md)
- #44 The walking builder NPC: eventually, possibly (KC, 2026-12-11); needs a character and art. [Brief](briefs/2026-12-11-builder-visibility.md)
- #52 Revisit the "New" tags when the master gardener tutorial is designed (keep them until then).
- #80 Moderation for anything players name or make, once others can see it. PM scopes it then. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- "I've played before" setting that hides helper text (KC #108: "down the road, nothing now"). [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Background animals, emoji only, no mechanics (KC, 2026-12-10): one animal passes every 2–4 min; CSS overlay, clicks pass through, off with reduced motion. Artist specs, developer builds. [Idea #4](progression/endgame-ideas.md)

- A text-size setting (KC #150: "my parents … bad eyes"): after the inline-icon floor; not a substitute for it. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)

## Rejected
- #60 Dig up a fruit plant (was Stretch): solved by S1 (d0dd4bc). After every pick a fruit waits for its drink, and tapping it then opens its details with Dig up (`WaitingDetails`). PM, KC can override.
- #64 as written (virtually every mechanic word a link): a paragraph of underlines stops meaning "tap me", and words with nowhere to go would be dead links. Replaced by D40 (anything with a place behind it, first mention only). PM, KC can override.
- Replacing every Almanac chapter in D29 slice 1: it's D29's whole build, and Water lore → Slow spring would change the Meadow mothers' water. Bees corner only. See D75. PM, KC can override.
- A honey cost to go to seed (S2): the first honey would be pulled three ways on the busiest return. See D76. PM, KC can override.
- Gating Go to seed on the first Bees study: the plant track would wait on research (D29's mix-up in reverse). See D76. PM, KC can override.
- The seed track inside the Keep cycle (option D) for slice 1: lavender would arrive days later, not minutes. Recorded under #50 for slice 2. See D76. PM, KC can override.
- B3 (study Bees from the Hive's panel) in slice 1: a layout change; goes with #35's researcher chip instead. See D77. PM, KC can override.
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
- #116 opening the Hive when a flower goes there, or a Hive link in the toast (KC's two ideas): pulls you out of the bed mid-harvest / a second control in a short toast that holds Undo. The rail entry shows the arrival instead. See D72. PM, KC can override.
- #117 closing details on Undo: Undo already returns you to the screen you were on (the ready crop's choices, after Let it stay). No change. See D74. PM, KC can override.
- #113 "every 15m" on the fruit row (KC's suggestion): the regrow starts only after each drink, so it isn't true; a label that names the regrow instead. PM, KC can override.
- Reverting the fruit drink (S1) after KC's #127: the free-fill problem returns for all six fruits. Only the second tap goes (D83). PM, KC can override.
- A fruit that drinks on its own whenever the well has water (#127): spends water saved for a crop, unseen. See D83. PM, KC can override.
- #132 a wider desktop rail for `Send it flowers`: moves D47's layout for one string; shorter words instead. See D85. PM, KC can override.
- #134 a busy builder chip that can't be pressed: a dead control in the bar's most visible spot; it glows its job instead. See D86. PM, KC can override.
- #131 dropping every Seeds rail detail: on desktop the rail is the only place that says why a plot tap won't plant. Only the price goes. See D84. PM, KC can override.
- #130 a dev state editor or saved custom presets: a tool project, not what KC needs to feel test 2. See D87. PM, KC can override.

- Making every kind keepable before test 2 (#137): art and numbers for ~20 kinds ahead of D29 slice 2, which plans it. Show which kinds can stay instead. See D94. PM, KC can override.
- A disabled `Keep` on the ready popover of kinds that can't stay (#137): a dead button on every harvest. See D94. PM, KC can override.
- `80/160 · 5/7 ☀️` on the Well's rail (#147): still the Meadow's news on the Well's entry. See D90. PM, KC can override.
- Verbs on every rooted-plant state (#143): a plant's state isn't a command; only `Wake Bean now` stays a verb. See D89. PM, KC can override.
- Keeping the Meadow's middle-column stagger and making it read as intentional (#153): a look project for a feel the field already has. See D100. PM, KC can override.
- Toasts that stay until tapped (#154): they pile up as chores on a busy harvest. See D101. PM, KC can override.
- Showing the 💛 keep mark before keeping opens (#162): a promise for a verb a new player can't use yet. See D103. PM, KC can override.
- #95 green stripes on 🪨 plots (was Next session): KC moved on (#164); still reads as grass. Superseded by D110. PM, KC can override.
- `…allows a new plant here` (#168, KC's suggestion): rules-speak; each place gets words for its own job. See D108. PM, KC can override.
- Gray 🪨 plots (#164): gray reads as disabled, and a 🪨 plot is the most tappable thing early. See D110. PM, KC can override.
- `Transplant to the Meadow` (#166): a technical verb on the friendship moment. See D107. PM, KC can override.
- `Let me show you what I can build` (#177, KC's suggestion): +71px on the top bar's builder chip; `What should I build?` keeps the invitation. See D118. PM, KC can override.
- Words on the ripening gift chip (#173): with care hidden they repeat the personality note. See D113. PM, KC can override.
- One dev preset per research level (#179): 18 buttons that wipe the save; a `Learn` row instead. See D117. PM, KC can override.
- Removing Undo from Keep to stop the personality re-roll (#175): D31 keeps Undo; the roll moves to the plant instead. See D115. PM, KC can override.
- Building the phone tab bar before test 2 (#180): delays the hatch and collides with its merge. See D119. PM, KC can override.
- A better care number (#139): the care sim found none that isn't a solved pick; #55 asks what care is for instead. PM, KC can override.

## Done
Struck from the lists above on 2026-12-10, each checked against git.
- ~~KC batch 15: #143 / D89 (c0941e6), #144 / D93 (a567460), #147 / D90 (b115cb0), #149 / D91 (d62be20), #152 / D92 (87f0e41), care hidden D95 (93d3498), #141 (6c23e90), #138 + #146 (91a766e), #148 (649e704), #137 / D94 (61be21e), #136 / D99 plot ladder (4d4aece), #150 (6bca899), #145 / D98 rename in place (7262492)~~ · ~~full copy sweep~~ (b1bb992, c74d36c, 3fdd348, 5079df3; merging)
- ~~#56 Veggies label → kind tabs; spec batch #94, #101, #106 / #115, #99 / #114a~~ (2ac0dab) · ~~#38 mid-game coin runs, D80 prices~~ (ddf64a3, 7679210, ee4b39f)
- ~~KC batch 13 easy wins #118, #119, #122, #124~~ (af1b254) · ~~Meadow tweaks D78, D79, D82~~ (40b3ac0) · ~~Meadow look D81~~ (9f20a18)
- ~~KC batch 14: #131 / D84~~ (53229b9) · ~~#134 / D86~~ (f034d1d, glow fix 58921c8) · ~~#132 / D85~~ (ad05345) · ~~#130 / D87 dev presets~~ (8b3f0b2) · ~~#127 / D83~~ (bf6d799) · ~~#128~~ (0e23560) · ~~#133~~ (318b386) · ~~#135 / #54 case and punctuation~~ (2aca752)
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
- ~~The three-crop tutorial, D61–D66~~ (13620e7; artist spot-check, no must-fix, e0f0211) · ~~#111 Meadow lock line, D68 · #112 rail order, D67~~ (13620e7) · ~~#114b callout drops "Sell a harvest"~~ (a88efed) · ~~#113 `Regrow`~~ (ab62e7f) · ~~artist specs #94, #101, #106, #99~~ (0601a47; build in Now)
- ~~#68 / D42 D29 brief waits for test 1~~: test 1 ended (D69); the brief moved to Now
- ~~**Play test 1**~~ ended 2026-12-10 (KC: "worth continuing", D69)
