# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git again on 2026-12-10 (PM, main 3ad5aba): the lists had fallen behind the build. The glossary batch, #181, the phone tab bar and all of batches 16–19's build lists are on main; they moved to **Done** with their commits. Everything below is open.

## Now
Order per [D124](open-questions.md): (1) the glossary batch → #181 → (2) the phone tab bar → (3) D29 slice 1. **(1) and (2) are built** (Done). **D29 slice 1 is now ready to build** (Run 1 and #51 landed; [build plan](plans/2026-12-10-d29-slice-1-build.md), PM, KC can override). The developer finishes the small item in hand, then builds the playtest batch (D145, KC), then starts slice 1. The tester's first full pass runs now.

**Developer-ready** (approved or specced, no open question), in this order:
0. **D29 slice 1** ([build plan](plans/2026-12-10-d29-slice-1-build.md); D75–D77, D130; medium, 6 commits, one save bump v23 → v24): going to seed (sunflower → 🪻 lavender 4 m, peas → 🍀 clover 2 m, opens at the first honey, seed puff A), 📦 Boxes (holds 5, +1 a level, coins and builder), 🐝 Bees as Busy wings / Rich comb with B2, two Bees rows in today's Almanac (no new layout). Takes priority over items 1–3 once the current one is done, **but the playtest batch below goes first** (D145, KC). Artist spot-checks after steps 4 and 5; tester after all six.
1. **Tutorial follow-ups 2–6** (small; [spot-check §Follow-up](ui/2026-12-10-tutorial.md)): the new Flowers tab fades in (`KindTabs.tsx`, `--dur-base`) · the gift packet's pop plays once, when the gift lands (`useBecameTrue`, the seed bar) · the Hive glow waits for 60% on screen (`useSeenOnce.ts`, `threshold: 0.6`; check it still applies on phones after D120's tabs) · a dug-up gift seed keeps its gift mark, no `↩ Return` (`giftSeeds` on dig-up, `src/game/`) · callout screen-reader text without a doubled stop (`Callout.tsx`; may be moot after the copy sweep 3fdd348: confirm first). None is in a commit message; the developer confirms each is still open before starting.
2. **#29 a hash URL per place** (routing b, KC-approved; small). One hash hook replaces `savePlace`; a place or tab switch pushes one history entry, popovers and seed picks don't. Phones and desktop share place ids (D120 addendum 4), so tabs need no special case. `App.tsx`, `storage.ts`, the tab bar. [Plan](plans/2026-12-09-routing.md)
3. **#67 researcher chip, option A** (KC picked A, 3fc2f09; small to medium): an emoji placeholder distinct from 👷 (identity open, leaning master gardener). Top bar (`src/ui/header/`). Artist spot-checks the phone bar after (the doc is older than D120). [Doc](ui/2026-12-11-researcher-chip.md) · [#35](open-questions.md)

**KC feedback, hybrids as later content (D157, PM call, KC can override):**
- The hybrid crop takes D129's numbers, 1 h · 💧 64 · sells 380 (db91734 used D34's superseded 2 min · 32 · 95). Developer, tiny: `content.ts` line and comment, tests that pin the old numbers. [D157](open-questions.md) · [sim](sim/2026-12-10-pairing-leg.md)

**Waiting on the artist first:**
- **#88** the pot corner's hover tip says what it is, the callout says why not (the tip hides while its callout shows). Artist adds the guide line; then developer, small (`potLabels.ts`, `PotSpot.tsx`, `MakePotCorner.tsx`, `nudges.ts`). [Bug](bugs.md)
- ~~**#51** the seed head~~: landed ([option A](ui/2026-12-10-seed-head.md), built in slice 1; KC can swap the look).

**Waiting on the simulator:**
- ~~**D29 slice 1, Run 1**~~: landed ([Run 1](sim/2026-12-10-d29-run1.md), D130). The per-level rerun with D130's steps is in progress; it doesn't block the build (data only).

**PM:**
- ~~**D29 slice 1: re-scope for the build**~~: done, [build plan](plans/2026-12-10-d29-slice-1-build.md). To log as one decision (PM, KC can override): rose and tulip park until slice 2 (a save with Bees 4 keeps them); the migration grandfathers every Bees level; the Almanac change is two knob rows only.

**Tester:**
- **First full pass, now** ([D70](open-questions.md)): main at 3ad5aba (tutorial, test 2's pairing and hatch, the glossary batch, #181, the phone tab bar, spot-checked 14e904e). Creates `e2e/`; includes D120's tab steps, #178's checks (outside tap, Escape, Cancel in a confirm keeps it open), and that a short packet and a short job box have no bar (#163's overlap check is retired). Verifies the built bugs in [bugs.md](bugs.md). Bugs to bugs.md; PM triages.

**Waiting on KC:**
- D88 looks on main (not decisions): #174 the Awake / Resting switch with no state box; #181 a coin-short and a well-too-small packet side by side and a short job box; #185 the dev panel closing (97f4e3a).
- ~~**[#64](open-questions.md)** the pairing leg~~: decided, D129 (and D134). Was: designer recommends pollinating 12 h, hybrid crop 1 h, a kept hybrid 14 d → 28 d, same-kind seedling S3 "Grow up here". [Proposal](proposals/2026-12-10-pairing-leg.md). Feeds D29, not slice 1.
- **Alpha** [#65–#68](open-questions.md) (then #69–#71): see Next session.
- The Well's first upgrade ([#82](open-questions.md)): parked by KC ("hold for now"), waits on D138's sim runs.

**KC play test 2026-12-10, phase 1** ([KC's notes](playtest-2026-12-10.md); triage D137). **Built now, before D29 slice 1** ([D145](open-questions.md), KC direction, overrides D137's "after slice 1": KC wants to test the result). Everything below is decided.

*Build now, in this order (before D29 slice 1):*
1. **Artist, can start now:** the about line per place (Hive keeps #107's; Well, Almanac, Meadow new; Seeds none) and the lock-line words (line 1 the 🔒 condition, line 2 the about line) ([D139](open-questions.md), [D140](open-questions.md), [brief](briefs/2026-12-10-playtest-consistency.md)); the five audit rules into the style guide and `theme.css` (`--tag-pad-tight`) ([D144](open-questions.md)).
2. **Developer, one batch (small overall), starting with what needs no new words:**
   - (a) wallet popovers: one link each, always shown, Coins → `Seeds ›`, drop the hide-while-locked check (D141, amends D109; tiny);
   - (b) the Seeds rail entry is one line, the pick: `Need N 🪙` and `Well too small` go, `Need a 🪴 pot` only if a tap already says it; the screen-reader sentence keeps the reason (D143, D144 item 4);
   - (c) blocked taps: every one shakes softly and says why, ~12 buttons and one shared helper (D144 item 1);
   - (d) tile pills hold numbers only; drop `Plant`, `🌱 Soil 2`, `After 🎃` (D144 item 2);
   - (e) the rocky tag is `−25 🪙` at every width; the container query goes (D144 item 3);
   - (f) never wrap: one-line rule and fixes W1–W8 (D144 item 4);
   - (g) underline the words only on icon links (D144 item 5);
   - (h) once the artist's words land: lock lines and about lines on every place, one shared component (D139, D140).
   Artist spot-checks; the tester covers it in the next full pass. [Audit](ui/2026-12-10-consistency-audit.md)
3. **Then D29 slice 1** (item 0 above).

*After D29 slice 1:*
- **The Almanac shelf** (D144 item 6, the same layout as D132's research tree, so one design): one chapter open at a time, A's row rules inside. Medium. Waits because slice 1 changes the Almanac's rows. [Audit §6](ui/2026-12-10-consistency-audit.md)

**KC play test 2026-12-10, phase 2** ([KC's notes](playtest-2026-12-10.md) "Phase 2"; triage PM 2026-12-10, KC can override). Everything below is in design or waits on KC, except the two bugs. Build order once decided (PM, KC can override): one phase-2 batch right after the phase-1 batch's spot-check fixes, all copy and small UI, so it goes before anything new.

*Developer, next batch (D144 never-wrap follow-ups and two spot-check bugs, no decision needed):*
- #187 the locked land's subline wraps → `Adds 6 more plots`, one line. [Bug](bugs.md)
- #188 the Meadow head `Eager radish · 🌳 Rooted · ☀️ Awake` wraps → one line, the kind takes the ellipsis. [Bug](bugs.md)
- #189 desktop: the sticky garden slides under the two-line top bar (fixed in the working tree with a measured bar height; a stopgap until D151 item 4). [Bug](bugs.md)
- #190 herb pots and ＋ corners are 38px, under the 44px tap target (fixed in the working tree, a 44px hit circle). [Bug](bugs.md)

*Phase-2 build list, decided (KC, 2026-12-10, [D147](open-questions.md)–[D151](open-questions.md)).* Artist finalises the words and the guide rules first ([visual](ui/2026-12-10-phase2-visual.md), [friends and herbs](proposals/2026-12-10-phase2-friends-herbs.md)); then the developer, one batch, small to medium overall (the pot mode and the desktop panel scroll are the biggest):
- Personalities: the perk line on friends and rooted plants, Eager's note reworded (D147 item 1).
- One rest state: napping merges into resting, the Well's reason as a subline, 😴 goes; the word waits on [#84](open-questions.md) but is one string, so the build doesn't (D148).
- Pollinate shown blocked when not awake; sleeping partners blocked, last, in one box with the question (D147 item 3, D151 item 5; also `Who rests instead?`).
- Move to the Meadow: the note says the gift comes along; `No room to wake · they'll rest` only when there's no seat (D147 item 5); 🌳 in the leading-icon slot (D151 item 3).
- The clearing is named `Nursery`: its pill, the hatch toast, the seedling card (D149).
- Herb pots: the 🪴 placing mode, no dim corners, tile preview instead of the yellow outline, no hover tips on pots, a green ring on a growing pot, the herb's help in one line (D147 item 6, D151 item 6); `Make herb pot` (D147 item 8).
- Herbs: Pick → `Snip` with Undo; Dig up says D16's rule before and after (D150). The snip's value waits on the [sim](sim/2026-12-10-herb-snip.md) ([#85](open-questions.md)); the rename and Undo don't.
- The keep heart: the drawn rose heart everywhere, and on the ready tile while keeping is new (D151 item 1).
- `🐝 Pollinate` a plain sticker (D151 item 2).
- Desktop ≥1200px: only the place panel scrolls (D151 item 4; replaces #189's stopgap there).
- Progress bars: a slow glint and smooth fill on running timers, none with reduced motion (D151 item 7).

*PM ([brief](briefs/2026-12-10-playtest-phase2.md)), for KC:*
- (a) The researcher chip jumps, the builder chip opens a list: keep it, and say the rule (recommend A). KC asked for the reasoning (2026-12-10): added to the brief's (a); still open.
- (b) Tapping away from a name field cancels (recommend A, amends D98).
- (c) Moving a plant to the Meadow takes you there (recommend A).
- (d) Copy rules: a capital after every ` · ` (about 20 strings); alternatives are "or"; "or" lists drop the commas, as on the seed card; four `water` → `Water` (D106 R1). Artist writes the rules into §4a; developer sweeps.
- (e) Copy: the Notes line, `Full-grown in:` (and every split countdown row gets a colon). The Dig up line, the herb pot's note and herb Undo are decided by D150 (the herb build list above).

*Pacing (design lane):*
- **Spread target decided: option C** ([D138](open-questions.md), KC). Simulator now: C's checks on today's build, then number levers only (Soil 2 below the first bee levels, then the 🍯 / 📖 mix of the later kind gates), per-visit progress as a report. Report to KC, incl. the D19 B bend. [Proposal](proposals/2026-12-10-player-spread.md)
- **Well's first upgrade: parked by KC** ("hold for now", [#82](open-questions.md)). Designer recommends C′; it waits on D138's lever runs, then gets its own sim run. [Intended path §4](proposals/2026-12-10-intended-path.md)
- ~~Intended path per player type~~: written ([proposal](proposals/2026-12-10-intended-path.md)); its tables are D138's kinds calendar (placeholders).

**KC play test 2026-12-10, phase 3** ([KC's notes](playtest-2026-12-10.md) "Phase 3"; [brief](briefs/2026-12-10-playtest-phase3.md); PM call, KC can override, [D155](open-questions.md)). No bugs. **One small batch, after D29 slice 1:**
1. Taking a seedling goes to Seeds with its packet picked and glowing; the toast stays (D154(c)'s rule). Developer, tiny.
2. A seedling says what its personality does: `Generous: sells for 15% more 🪙` under the packet's Get row (the ` · Generous` tag goes) and on the seedling card in place of the gift note. Game designer confirms, artist words, developer small.
3. The Well's Meadow rows rewritten in one pass (`All plants`, not `Everyone`; no share math), after the phase-2 Resting merge lands; artist shows KC a before/after. Artist, then developer, tiny.
4. The dev panel shows each timer's design time (`Pairing · 12 h`) so ÷720 isn't read as the design. Developer, tiny.
Punted (Next session): the seedling discard button and the "More info explains Eager / Rooted / Awake" idea.

**Design lane (not blocking the build):**
- Game designer: [#55](open-questions.md) what care is for (care hidden since D95; the revised care-rings sim b855b9d failed the no-solved-pick test, so D97 waits on this, not on another sim run).

## Next session
- Seedling discard button (playtest phase 3; punted, D155): nothing is lost by waiting, and #186 / D29 slice 2 reshape the Nursery and what seedlings are for. Comes back with #186's design, or if an unwanted seedling ever blocks play. Game designer. [Brief](briefs/2026-12-10-playtest-phase3.md)
- Words explained in More info (Eager / Rooted / Awake; playtest phase 3; punted, D155): the kind shows in full (dd83c3e), Eager's perk line ships in the phase-2 batch (D147 item 1), Awake / Resting is on the switch. Comes back if KC still stalls on a word after playing the phase-2 build. [Brief](briefs/2026-12-10-playtest-phase3.md)
- Browser tab title `Place · Garden name` (playtest 2026-12-10; approved, [D142](open-questions.md), KC can override; [brief §d](briefs/2026-12-10-playtest-consistency.md)). Artist sets the exact format, then developer, tiny, next to `usePlaceHash`.
- ~~Step 7, Grown influence~~: dropped (D136). "Raised by Pip" family badges are liked; colour drift waits on the colour analysis.
- #186 Rooted plants stay put; the bee flies between the two to pollinate, the seed appears in the clearing without the parents (KC, 2026-12-10, [D126](open-questions.md)). Small to medium. Artist specs the bee's path and the clearing, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- **Alpha launch** (KC, 2026-12-10): free static hosting, client-side only, two waves (friends and family, then LinkedIn). The tutorial is built and played; starts when KC answers #65–#68; then small (deploy, `?dev` flag, feedback link, alpha notice) plus analytics (medium). Next session, PM, KC can override ([D125](open-questions.md)). [Brief](briefs/2026-12-10-alpha-launch.md)
- #105 Where a link lands, its glow has the same padding on every target. Artist, then developer. [Feedback log](ui/2026-12-09-kc-feedback-l3.md)
- Crop-mix pacing review (D27), the later stages, with T4 (crop jobs; first test the Well L0 refill rate) and #44 (the step down after the pumpkin). Simulator, then game designer, **after KC plays the tutorial**. [Brief](briefs/2026-12-10-crop-mix-pacing-review.md)
- #116 A flower sent to the Hive: a small arrival moment on the Hive's rail entry, no navigation. Artist, then developer. [D72](open-questions.md)
- D29 slice 2 (Soil, Water, Herbs; Field building; categories), scoped after KC plays slice 1. Big. [D75](open-questions.md)
- The other hand-made hybrids move up the ladder like radish × pumpkin did in D129 (more cost, more reward, one clear weakness, sim solved-pick check). Punted (D157): only radish × pumpkin is built, and D29 slice 2 / the pairing leg's placement sets where hybrids sit. Comes back when a second hybrid is scoped. Game designer, then simulator. [First hybrids](proposals/2026-12-09-first-hybrids.md)
- D29 slice 2 design questions: the five-button ready popover ([#50](open-questions.md), designer's default B), Heirloom vs line seeds, lettuce's parent, Boxes' late prices beside #38's R ([#52](open-questions.md)).
- #63 Where each kind's new seeds come from (one ghost per kind, its card links to the source). Blocked on D42/D29's sources. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. [#39](open-questions.md)

## Stretch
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
