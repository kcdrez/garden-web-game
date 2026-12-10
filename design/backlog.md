# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git again on 2026-12-10 (PM, main d88284f): the lists had fallen behind the build a second time. D29 slice 1, the tutorial follow-ups, #29, #67, #186, the phase-1 batch, bugs #187–#190 and D157 are on main; they moved to **Done** with their commits. Everything above Done is open. (The first audit, at 3ad5aba, moved the glossary batch, #181, the phone tab bar and batches 16–19.)

## Now
**Checked 2026-12-10 (PM, main 825dc53):** nothing built since 2cee15d (docs and D174 only); D175 adds j below.
**Corrected 2026-12-10 (PM, main 2cee15d).** Steps a–g of the play build batch are built (23a3845, 743cd89) and moved
to **Done**. #89 and the Hive wait are decided as [D174](open-questions.md) (team pick under KC's delegation; KC
reviews at the next playtest). KC now reviews at the end or when a build is ready to test; the PM makes the team's
calls in between.

**Build order (PM calls, KC can override):**
1. **In build now (Devin):**
   - h. **The sunflower goes to the Hive once its build has started** ([D174](open-questions.md) item 3): the bloom
     leaves the plot and waits in the Hive's first slot, shown on the build; honey starts when the Hive is done.
     Before the build starts, nothing changes. [Proposal](proposals/2026-12-10-dry-well.md)
   - i. **Option E** ([D174](open-questions.md) items 1–2): the gardener's tutorial gift water 1 → 16 💧, start water
     24 → 30 💧 (changes D18; flagged for KC's review). Numbers in `content.ts`.
   - h also drops the 🍯 icon from the flower's harvest button: it says where the flower goes, not a payout
     ([D175](open-questions.md) item 5; Arthur picks the label).
2. **Arthur's spot-check fixes** for b–g (his check is running), plus a look at h's Hive slot, and words for j.
3. **j. Second-batch fixes** ([D175](open-questions.md); PM call, KC can override), Devin after Arthur's words:
   - j1. **Let it stay's lock line**: the ready popover says it opens with Soil 1 or Water 1, and those rows name it
     (KC couldn't find the Meadow). Item 2.
   - j2. **Corn's unlock shows what corn is** (time, water, coins), and the knob's `🌻 Sunflower in the Hive: 1m → 48s`
     says what it means. Item 4.
   - j3. **Undo on planting** (seed, coins and water back until anything else changes; amends D16 for that window).
     Item 8.
4. **Manny's second pass** (D172): the batch's changed flows, h and i's first session, the bugs waiting on him
   ([bugs.md](bugs.md) "Built, waiting on the tester's second pass": #187, #188, #189, #41, #54, #47, #57/#59, #61, #69,
   #72, #76 with a non-herb case, #78, #83), plus h, i and j, rooting and the Meadow. Not in it: pairing (#88 / slice 2), the Well
   upgrades (#82 reopens them), herb-only #190 and #92. Then the PM triages.
5. **Rebuild the play build for KC** on a fresh save (E changes the first session), and KC plays. The main session
   gives the play build its own browser tab title (KC's note, D175 item 9).

**Design lane, goals first ([D175](open-questions.md) item 1, [brief](briefs/2026-12-10-goals-and-ramp.md), #90):**
Desire writes the targets (wait ladder per player type, how often a new goal appears, gardener vs discovery); Simon
measures today's ladder and E's. Then #88 goes to KC with the rebuild as one decision, with an objective list as an
option inside it.

**In parallel, not blocking (Simon):** D174's confirm run: E 16 / start 30 **with** the sunflower pick, D171 check 1,
and why the pick took the stay-and-tap player's dry-and-idle visits from 8–9 of 16 to 0 (unexplained; nobody relies
on it until checked).

**Paused until KC decides #88:**
- **B item 4/6, the repeated harvest choice.** Story option B (notes only from gifts) removes the notes route, most of
  what this would fix. Comes back as is if KC picks story A, C or neither. [D169](open-questions.md) item 2

**Waiting on the artist first:**
- **Bug #88** (bugs.md numbering, not open question #88) the pot corner's hover tip vs its callout: moot while herbs are hidden (D167). Comes back with herbs. [Bug](bugs.md)

**Waiting on KC:**
- **Review at the next playtest:** [D174](open-questions.md) (option E and the sunflower to the Hive; start water 24 → 30
  changes KC's D18), [D175](open-questions.md) (Undo on planting amends D16), with D170–D173.
- **Real-time play** on the play build (D166, option D): notes on every "what's this?" and every chore. PM triages
  them (now vs punt) as they come. Phase 4 is triaged ([D170](open-questions.md), second batch [D175](open-questions.md)).
- **[#88](open-questions.md) with [#90](open-questions.md), one decision, with the rebuild** (KC's "no new goals"
  note is the evidence). The story proposal is in ([proposal](proposals/2026-12-10-story-progression.md), recommends
  story B, act 1 as the next playtest). Core direction; reopens D26, D32, D76, D160, D29's seeding and the built
  seeding code, and Grown's job (story B's trick vs the Grown stage proposal's G2).
- D88 looks on main (not decisions): #174 the Awake / Resting switch with no state box; #181 a coin-short and a
  well-too-small packet side by side and a short job box; #185 the dev panel closing (97f4e3a).
- **Alpha** [#65–#68](open-questions.md) (then #69–#71): parked by KC ("ignore alpha launch action steps rn"). See Next session.
- Grown stage, colour and endless garden (in the history notes of [open-questions.md](open-questions.md)).

**Design lane (not blocking the build):**
- ~~Game designer: #88 option C proposal~~: in ([proposal](proposals/2026-12-10-story-progression.md), c234798); waits on KC.
- Game designer: [#87](open-questions.md) whether a hybrid's rules ever follow a kind, when pumpkin × sunflower is scoped.
- Game designer: [#55](open-questions.md) what care is for (care hidden since D95; D97 waits on this).
- Game designer: D29 slice 2's open questions (#50 the five-button popover, which B item 4 should fit; Heirloom vs
  line seeds; lettuce's parent; #52 Boxes' late prices). These now go through C's pass (#88). See Next session.
- ~~Spread target, option C (D138), the 🍯 / 📖 mix lever~~: folded into the calendar rerun (8149894).

## Next session
- **[#82](open-questions.md) the Well's ladder and the batch size (no longer parked; D174's open follow-up).** E leaves
  later day-1 visits fitting a long crop only ~70% of the time (T9), and T2 fails in every option: a 5 💧 batch
  against the onion's 14 (KC's peas, same cause). Desire proposes (C′, dry-well option B with a D171 fix, or the batch
  size), Simon scores T2 / T9 and D171. After KC plays E, so the play read comes first. PM, KC can override.
- **Upgrade homes: water batches as a Well upgrade, an early faster Well, the Bees knobs as a Hive upgrade** (KC,
  playtest phase 4 second batch; punted, [D175](open-questions.md) item 3). Fits D21 but moves the Well's ladder and
  the Almanac chapters, both open: batches go into #82's pass, the Bees knobs into #88's. Comes back with #82, after
  KC plays E. Game designer, simulator.
- **Plot location means nothing** (KC; no change, [D175](open-questions.md) item 7). Nothing uses adjacency while
  herbs are hidden. Comes back with herbs or any neighbour effect; then the plot picker nudges. Game designer, artist.
- **The chapter mark in error toasts** (spec places 9–15: `research.ts`, `seeds.ts`, `plotUnlocks.ts`, `boxes.ts`,
  `friends.ts`, `potBuilds.ts`; PM call, KC can override, [D173](open-questions.md) item 3). Punted: rule strings
  for brief, mostly hard-to-reach toasts, and #88 / #89 may reword them. Comes back after the play build, or sooner if
  KC hits one. Developer chooses structured errors or a UI mapping. [Spec](ui/2026-12-10-phase4-visual.md) §2
- **[#196](bugs.md) accessibility labels sweep** (currency labels contain the visible text, `1 Coin`, no emoji in
  labels, tabs / friends / ready plots named; PM call, KC can override, 2026-12-10). Punted: no screen-reader players
  before alpha, and D170 item 6 and #88 move the labels it touches. Comes back before alpha wave 1. Developer, artist
  for words.
- **Bug-verification of the herb-only fixes [#190, #92](bugs.md)** (parked 2026-12-10): comes back with herbs (D167).
- **"Just doing peas for a while" after the Hive** (playtest phase 4; punted, [D170](open-questions.md) item 3). KC:
  "unsure if good or bad". Simon's #89 runs: peas are simply the best crop for one 5 💧 batch (no crop over 60% of
  hour 1), so the lever is #82's batch size (above). Story B (#88) may lengthen this stretch, so it's an input to KC's
  #88 call. Comes back if KC calls it dull in a later session.
- **Simon's 📖 cost lever for Soil 4 / Water 4** (the 📖 pile for kinds-first players; punted, [D171](open-questions.md)).
  Story B makes notes come only from gifts, which reshapes the pile. Comes back if KC passes on story B. Simulator.
- **A casual player's full hive before Boxes** (cheapest order: full from day 2, Boxes ~day 12; accepted cost of
  [D171](open-questions.md)). KC's "bee boxes seem pointless early" (D175 item 6) was on the pre-gate build; the
  rebuild has D171's gate. Comes back if KC or a sim finds the full hive reads as waste, not a goal. Game designer,
  simulator (the research order is the real lever).
- **The 5-tab desktop fit** (Veggies, Flowers, Fruits, Herbs, Hybrids on the desktop seed panel; PM call, D167, KC can
  override). Moot while herbs are hidden: at most four tabs show. Comes back when herbs return or any fifth tab
  appears. Artist, then developer.
- **F7, the "Soil 2: going to seed" preset sends a flower to the Hive first** (dev only; phase-3 spot-check). Punted:
  KC is playing the build with no dev tools, and B changes what that preset shows. Comes back the next time someone needs
  to check going to seed's New line from a preset. Developer, tiny.
- **The hybrid-seedling card gap** (the developer's note on the Hybrids tab, eedc46d). Punted: in real time the
  first hybrid seedling lands around day 22 (D129), past KC's test, and C or slice 2 reshapes what seedlings are for
  (as D155 punted the discard button). Comes back with slice 2's seedling design, or sooner if the card shows
  something *wrong* (then it's a bug and joins the next fix batch). Developer.
- **KC's dev-tools-busy nit.** Moot for the playtest: the play build (8705373) has no dev tools. Comes back if KC
  raises it again while testing on the dev server. Developer.
- Seedling discard button (playtest phase 3; punted, D155): nothing is lost by waiting, and D29 slice 2 reshapes what seedlings are for. Comes back with slice 2's design, or if an unwanted seedling ever blocks play. (Was "with #186's design"; #186 is built, 8532bdb, PM 2026-12-10.) Game designer. [Brief](briefs/2026-12-10-playtest-phase3.md)
- Words explained in More info (Eager / Rooted / Awake; playtest phase 3; punted, D155): the kind shows in full (dd83c3e), Eager's perk line ships in the phase-2 batch (D147 item 1), Awake / Resting is on the switch. Comes back if KC still stalls on a word after playing the phase-2 build. [Brief](briefs/2026-12-10-playtest-phase3.md)
- A "keep resting" pin for a plant resting for the Well (phase-2 build note; punted, [D161](open-questions.md) item 1): they wake on their own when there's room, and the swap covers choosing someone else. Comes back if KC wants to pick who gets the next free seat; then tiny (the rules' `resting` flag exists). Developer.
- Browser tab title `Place · Garden name` (a plain play-build title is being set now by the main session, D175 item 9; playtest 2026-12-10; approved, [D142](open-questions.md), KC can override; [brief §d](briefs/2026-12-10-playtest-consistency.md)). Artist sets the exact format, then developer, tiny, next to `usePlaceHash`.
- ~~Step 7, Grown influence~~: dropped (D136). "Raised by Pip" family badges are liked; colour drift waits on the colour analysis.
- **Alpha launch** (KC, 2026-12-10): free static hosting, client-side only, two waves (friends and family, then LinkedIn). The tutorial is built and played; starts when KC answers #65–#68; then small (deploy, `?dev` flag, feedback link, alpha notice) plus analytics (medium). Next session, PM, KC can override ([D125](open-questions.md)). [Brief](briefs/2026-12-10-alpha-launch.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Crop-mix pacing review (D27), the later stages, with T4 (crop jobs; first test the Well L0 refill rate) and #44 (the step down after the pumpkin). Simulator, then game designer, **after KC plays the tutorial**. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- #116 A flower sent to the Hive: a small arrival moment on the Hive's rail entry, no navigation. Artist, then developer. [D72](open-questions.md)
- D29 slice 2 (Soil, Water, Herbs; Field building; categories), scoped after KC has played slice 1 on purpose (Now, Waiting on KC). *(PM 2026-12-10: its design pass now starts from C, #88, and KC's real-time play, D166.)* Big, and needs a design pass first (the questions below). Builds into the Almanac shelf (D158). [D75](open-questions.md)
- The other hand-made hybrids move up the ladder like radish × pumpkin did in D129 (more cost, more reward, one clear weakness, sim solved-pick check). Punted (D157): only radish × pumpkin is built, and D29 slice 2 / the pairing leg's placement sets where hybrids sit. Comes back when a second hybrid is scoped. Game designer, then simulator. [First hybrids](proposals/2026-12-09-first-hybrids.md)
- D29 slice 2 design questions: the five-button ready popover ([#50](open-questions.md), designer's default B), Heirloom vs line seeds, lettuce's parent, Boxes' late prices beside #38's R ([#52](open-questions.md)).
- Relative pairings as botanical families where possible, and whether the step is framed as bees cross-pollinating or seeds traded with a neighbour (KC, 2026-12-10; [#86](open-questions.md), [D159](open-questions.md) part 2). Punted to D29 slice 2's design pass: re-pairing moves the unlock order, which slice 2 sets. Game designer; input from the simulator's [seeding choice](sim/2026-12-10-seeding-choice.md) run (in progress). [Tech tree §3](progression/tech-tree.md)
- #63 Where each kind's new seeds come from: the seed-track part moved to Now (phase-3 batch item 7, [D163](open-questions.md)). Left here: research-locked ghosts (marigold, tulip, rose…) and announcing a kind with no seeds yet (fruit, herbs). Punted because D29 slice 2 moves where research sources sit (D42); comes back with slice 2's design. Game designer, then artist. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. **Parked while herbs are hidden** (D167). [#39](open-questions.md)

## Stretch
- **Bird animation for going to seed** (KC, [D162](open-questions.md): "eventually id like a bird animation like the bee polinating. can wait on it though"). Birds visit the seed head and leave the new seed, like the bee's route (#186). Artist, then developer.
- **A `researcher` agent (KC, 2026-12-10: "add it to the todo list, don't build it").** One agent, two jobs, folding in the alpha brief's `player-insights` idea ([#71](open-questions.md)):
  - **Outside: prior art.** On request, or as an optional step before the game designer proposes a new system. Searches the web (the game designer has no web tools, so its "Resembles / Different" notes are from memory) and writes a short note in `design/research/`: who already does this and how, what players say about it, what to borrow or avoid, and whether we're too close to an existing game. First candidates: the research tree, terrain zones (endgame idea #1).
  - **Inside: players.** Starts with the alpha: owns the analytics event list, reads the data, triages written feedback into the backlog for the PM, compares real pacing with the simulator's. Before the alpha, maybe a short survey or interview script for the friends-and-family wave.
  - Rules: reports facts with sources, never designs or decides; not a required step in every flow. Could trial the outside job once with a general agent before writing the agent file.
- A ready count in the browser tab title (`(2) Hive · …`): a pull signal, so it goes with web push, not before. [Brief §d](briefs/2026-12-10-playtest-consistency.md)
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

- **`chore:` code cleanup of obsolete words** (KC request, [D152](open-questions.md); low priority). Nothing on screen changes. **Saves must not break:** the save's `mothers` field (`GameState.mothers`, `src/game/state.ts:56`) and the `garden.tab` localStorage value `'mothers'` (`Place`, `src/ui/uiState.ts:8`; `storage.ts`) need a save migration or must keep their stored names behind renamed code; the herb's `picks` field likewise. Found in `src/` (2026-12-10):
  - **mother** (~100 files): the place id `'mothers'`; types `Mother`, `MotherState`, `WellMothers`; files `game/mothers.ts`, `game/wellMothers.ts`, `ui/mothers/` (`MothersTab`, `MotherDetails`, `MotherBody`, `MotherFace`, `MotherSpot`, `WellMothersRow`), `ui/actions/motherActions.ts`; functions such as `restMother`, `wakeMother`, `collectMotherGift`, `motherStates`, `withMothers`, `motherGifts`, `motherVoice`, `MOTHERS`; "mother garden" in comments.
  - **she / her** in comments (~150 lines in ~47 files, e.g. `PlantFace.tsx`, `recipe.ts`, `seedsStatus.ts`, `mothers.ts`; `style.css` "Her details"; a `her` props variable in `FriendDetails.tsx`) → they/them.
  - **napping** (~120, computed, not saved): `napping`, `Napping`, `nappingNote`, 😴, once D148 is built (the build itself may retire most).
  - **Pick for herbs** (after D150): `pickHerb`, `herbToPick`/`pickedHerb` where they mean snipping (not seed picks), the `picks` count, `Nothing ready to pick there`.
  - **graduate** (`graduate`, `graduatedAt`, `graduateSubline`): the old word for Move to the Meadow; `graduatedAt` is saved.
  - Leave alone: `hatch` (still the moment's name in specs) and `clearing` (the code name for the Nursery is fine).
- A text-size setting (KC #150: "my parents … bad eyes"): after the inline-icon floor; not a substitute for it. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)

## Rejected
- Gift odds on a seedling's popup or packet (playtest phase 3, D155): a seedling gives no gifts until it's kept, and then its More info shows them. Revisit if keeping seedlings becomes common (D29 slice 2).
- A slower dev default for pairing (playtest phase 3, D155): pairing and gifts share one design length (12 h), so both stay ÷720; the dev panel offers ÷60.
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
- A "What's this?" toggle on every place (playtest 2026-12-10, KC's first idea): new players don't open toggles, it's a second disclosure beside `More info ▸`, and D23 asks for state shown. KC conceded it for the about line. See D139.
- Links on wallet popovers only to open places (#73 B): the links come and go, which is what KC noticed. See D141. PM, KC can override.
- A better care number (#139): the care sim found none that isn't a solved pick; #55 asks what care is for instead. PM, KC can override.
- Renaming the Meadow to the Nursery (playtest phase 2, KC's idea): backwards for grown, rooted friends, and it reopens four word decisions; the clearing is the Nursery instead. See D149 (KC).
- Two rest words (`Dormant` / `Resting`, or `Napping` / `Tucked in`): two states for one effect. See D148 (KC).
- Wake and pollinate in one tap: stacks two choices; a later shortcut if the blocked button feels slow. See D147 (KC).
- The seed always comes back on Dig up: reopens D16 and the fruit economy. See D150 (KC).
- Moving stripes on progress bars: stripes already mean "going to seed". See D151 (KC).

## Done
Struck from the lists above on 2026-12-10, each checked against git. Newest first.
- ~~#89 dry well: proposal (5375ccf, 659036f), goals confirmed (0afbd2d), sims (52761f3, 2cee15d)~~; decided D174
- ~~**Play build batch b–g:** researcher badge, #199 rail emoji, water glint, signs take the next coin seed and one green (#198, #61), chapter mark (screen places), D171's Bees and Boxes gates~~ (743cd89)
- ~~**Play build batch a:** Manny's #193 focus back to the plot, #195 focus rings, #197 Clear plot blocked look, #194 no lift on a locked book~~ (23a3845)
- ~~Arthur's phase-4 visual spec (D170 items 4–9)~~ (66ff886); decided D173
- ~~The play build shows how long the save has been going (playtest notes)~~ (1f080e5)
- ~~D172 triage of the first pass; bugs #198, #199 logged~~ (3002881)
- ~~**Tester: first full pass** (D70, D169 item 3f): `npm run e2e`, 19 flows plus axe~~ (ddd3700); bugs #193–#197 triaged, #62 and #191 verified Fixed
- ~~KC's phase-4 playtest notes recorded~~ (6900cde); triaged D170
- ~~**D138 calendar rerun after B part 1, plus the Bees / Boxes gate checks**~~ (8149894); decided D171
- ~~Artist spot-check: the Almanac shelf and B's screens~~ (e3085ad) · ~~its must-fixes S1–S3 (3-line result, lock link tap area, ring-only glow) and touch-safe link hover~~ (0eeb0c8)
- ~~Bees knob and Boxes timing proposal (B item 5)~~ (faa2e7b); decided D171
- ~~**Phase-3 spot-check fixes F1–F6** (sign on look, sign margin, hidden emoji, link label, glyph token, toast at plot)~~ (4ae9f7d). F7 in Next session.
- ~~D168, D169, bug #192~~ (8f3b01e) · ~~agents named~~ (2a59174)
- ~~**B, part 1: herbs behind a flag, going to seed gives lavender only, the Bees / Boxes gate hook** (D166, D167)~~ (c5e89da). Edge cases: D168. Tester in the first pass.
- ~~#88 story-led progression proposal~~ (c234798); waits on KC
- ~~`npm run play`: a build with no dev tools on port 4173, for KC's real-time play~~ (8705373)
- ~~PM review of mechanic density~~ (da39244); decided D166, D167
- ~~Phase-3 artist spot-check and its fix list F1–F7~~ (3ea953a); fixes in Now item 2 (F7 Next session)
- ~~**D165 the Hybrids seed tab**~~ (eedc46d; name and icon are placeholders). Tester in the first pass.
- ~~**The Almanac shelf** (D132, D144 item 6)~~ (dd820e8). Artist spot-check in Now item 3; tester in the first pass.
- ~~A seed tab's More sign goes once you have every seed of that kind (hybrids and parked plants don't count)~~ (dec0200)
- ~~**Playtest phase 3 batch** (D155's four items, D159, D160, D162, D164 one sign per seed tab with the faded next flower, the Nursery sign, #191 seed heads in the stuck guard)~~ (ebc5f1e; words c82970b). Artist spot-check not on record (Now, item 1); tester in the first pass.
- ~~Phase-2 artist spot-check and its fixes~~ (ded2dfc)
- ~~**Playtest phase 2 batch** (D147–D151, D153, D154): one Resting state, Pollinate blocked unless awake with one partner box, the Nursery, moving to the Meadow, herb pot placing and Snip with Undo, perk lines and the rose keep heart, desktop panel scroll, bar glint, the D154 calls~~ (dc5244e). Notes in [D161](open-questions.md). Spot-check fixes in ded2dfc; tester in the first pass.
- ~~D157 the hybrid crop at D129's numbers, 1 h · 💧 64 · sells 380~~ (d88284f; the superseded db91734 came first) · ~~D156 real time by default~~ (2a55cc2)
- ~~Bugs #187–#190 and the garden name at 360px~~ (a813d70) · ~~#188 one-line Meadow head, herb subline, Dig up line~~ (dd83c3e). Tester verifies in the first pass.
- ~~Playtest phase 1 batch: D139–D141, D143, D144 items 1–5, D146 (Soil 2 at 5 🍯 + 4 📖), artist spot-check fixes~~ (5e0d019; artist words 2984fe1)
- ~~**D29 slice 1** (D75–D77, D130, D131): v24 save and the Bees knobs (3360813), the Almanac's two Bees rows (0215292), going to seed rules and UI with #51's seed puff (9fb02da, 354c25c), 📦 Boxes (ced522e), copy sweep and dev tools (7e026e7); artist spot-check (a236da9) and its must-fixes (6c7aab7)~~. **No tester pass yet**: in the first full pass (Now, item 3).
- ~~#186 / D126 the bee flies between rooted parents; the clearing is a nursery~~ (8532bdb; spec a9c3c51)
- ~~#67 the researcher chip, option A~~ (a00976e; spot-check 71ae2de, fixes 5f4c48d)
- ~~#29 a hash URL per place~~ (dfa7dc4)
- ~~Tutorial follow-ups 2–6~~ (3239c63)
- ~~D130 reruns~~ (5b27818, c9896ee) · ~~D29 slice 1 build plan, D131~~ (06ecbb2)
- ~~Playtest 2026-12-10: `Adds 6 more plots to your garden`~~ (3b0fc7a). [Playtest](playtest-2026-12-10.md)
- ~~D127 `🌳 Rooted` on the rooted subline~~ (3ad5aba) · ~~D126 / #186 decided~~ (7356908; build in Next session)
- ~~Phone tab bar, D120 (#180, #62)~~: options (de933e2), spec (0b81c44), build (0b41d43, c338b2e, 11d1aeb), artist spot-check fix (14e904e), developer's calls (2c60ca9). Tester's tab steps in the first pass.
- ~~KC batch 19: #181 / D121 the coin bar goes, #182 / D122 `−1 🫜 seed`~~ (c81b1df) · ~~#185 = #178~~ (97f4e3a) · ~~#183 + #184 designer's pass~~ (41ac9ad; KC decides #64)
- ~~Glossary batch: D106–D109, D112–D114, D118 (#155–#158, #160 A, #166–#171, #172, #173, #174, #177)~~ (5615768)
- ~~KC batch 18: #175 / D115 re-roll fix~~ (3e988e6) · ~~#176 muted ripening 🎁~~ (62a1dca) · ~~#178 / D116 dev panel outside tap, #179 / D117 Learn row~~ (97f4e3a) · ~~#63 (a) a line plant shows whose personality it shares~~ (aa7251f)
- ~~KC batch 17 looks: #163 coin bar on the packet edge~~ (8b4eda3; then retired by D121) · ~~#164 / D110 rocky plots~~ (4a56f88, round 2 9191fc7) · ~~#165 / #60 keep mark Q2~~ (cab4928, 0f6f575)
- ~~KC batch 16: #153 / D100~~ (4835752) · ~~#154 / D101~~ (9c49fcb) · ~~#159 / D102~~ (61f6e5d) · ~~#161 + #162 / D103~~ (852482d)
- ~~Test 2 build: pairing and the hatch, D104, D105, D111~~ (df7786a, 4d73913, 07db597, d51360b; presets 29713b6); played and ended, D123
- ~~KC batch 15: #143 / D89 (c0941e6), #144 / D93 (a567460), #147 / D90 (b115cb0), #149 / D91 (d62be20), #152 / D92 (87f0e41), care hidden D95 (93d3498), #141 (6c23e90), #138 + #146 (91a766e), #148 (649e704), #137 / D94 (61be21e), #136 / D99 plot ladder (4d4aece), #150 (6bca899), #145 / D98 rename in place (7262492)~~ · ~~full copy sweep~~ (b1bb992, c74d36c, 3fdd348, 5079df3)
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
