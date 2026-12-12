# Backlog

Kept by the PM. One line per item, with a link. Buckets: **Now** (this session, what KC needs to feel next), **Next session**, **Stretch**, **Rejected** (with the reason), and **Done** (built items struck from the lists, with their commits). Started 2026-12-10; earlier work is tracked in the "Pick up here" section of [open-questions.md](open-questions.md). KC feedback numbers (#40 on) point to [the KC feedback log](ui/2026-12-09-kc-feedback-l3.md).

Audited against git again on 2026-12-10 (PM, main d88284f): the lists had fallen behind the build a second time. D29 slice 1, the tutorial follow-ups, #29, #67, #186, the phase-1 batch, bugs #187–#190 and D157 are on main; they moved to **Done** with their commits. Everything above Done is open. (The first audit, at 3ad5aba, moved the glossary batch, #181, the phone tab bar and batches 16–19.)

## Now
**Updated 2026-12-12, KC away, team runs on its own (PM, KC can override; Paige prioritised ~10, KC: "prioritize the next 10 or so items and delegate out"). Built: bee batch 2 e37010d, zones part 1 eb1ac00, pests Nursery-only 6c9e29e, D267 copy 02fca93, bite-gap sim c470a33, dock + speech bubble d7619bf (D285; Arthur's option A of [the proposal](ui/proposals/2026-12-12-dock-and-bubble.md)). Order, with owner / size / KC-free? / touches:**
1. **Arthur: spot-check the built batch** (bubble + dock, zones, bee pop-over, pest/dew copy; also: does the bubble keep its last line ~5 s after deselect?). S, KC-free (what the player sees changed; own dev port). Touches `design/ui/` notes only, reads `src/`. Run first or in parallel; its must-fixes go to Devin in item 5.
2. **Devin: button-state leftovers** ([D272](open-questions.md) item 2: enabled / disabled with a reason / hidden across jar, can, dish). S, KC-free. Touches the nectar/dew UI in `src/ui/` (jar, can, dish) and its CSS. Typecheck only.
3. **Desire: bee voices** (names are placeholders; a line or two each for bee 1 and bee 2 on lift-off, pollinate and return; they/them; [#118](open-questions.md), D269 B with dialogue). S, KC-free (KC's D269 answers; recommendation only). Touches a new file in `design/proposals/`. Parallel with 1, 2.
4. **Desire: the bee's second task, options** (forage; 1C foraging and the bee's treat D271 B; one task per batch, D270). M, proposal only: the **build waits** on KC's glance that the bee flies (80de51d). Touches a new file in `design/proposals/`. Parallel.
5. **Devin: rename sweep** (D276: remaining player-facing "Meadow" to "Nursery"/"Garden"; code names stay) plus Arthur's must-fixes from item 1. S, KC-free (small-task path). Touches many `src/ui/` strings (~35 files), so **run alone, after 2**.
6. **Devin: bee voice lines built** (item 3's recommended lines, into the bee pop-over and lift-off). S, KC-free as a PM call once Desire recommends (D288 precedent). Depends on 3, run after 5. Touches `src/game/content/` (bee lines) and the bee pop-over.
7. **Desire: gardener overlay rules** (flavour vs tutorial; what blocks; "dismiss" always available unless truly required; [D277, D278](open-questions.md)). S, proposal only: **no art or build** (KC, D278). Touches a new file in `design/proposals/`. Parallel.
8. **Desire: the lens** (what the ladybug's read and the tool do; [#111](open-questions.md), D271). L to build, so only a short options note now (M). Proposal only: no build until KC picks. Touches a new file in `design/proposals/`; Arthur's look comes after KC picks.
9. **Paige: playbook refresh** ([game-playbook](ui/game-playbook.md): zones, bubble, bees, unlock gating) at the end of the batch, with the handoff. S. Touches `design/ui/game-playbook.md`, `design/pick-up-here.md`, this file. Last.
- **Held for KC (proposals and notes only, no builds):** [#120, #121](open-questions.md) (do waiting friends count for unlocks; auto-move), zones part 2 (locked / "Take a seed" places, per-spot ladder; only if KC's play asks, [D283](open-questions.md)), the gardener overlay build, the lens build, the bee's second task build.
- **Parallel groups:** A = items 1, 2, 3, 4, 7, 8 (no file overlap: design/ui, `src/ui` nectar files, separate proposal files). B = 5 then 6 (both `src/ui`, one Devin run each, in order). Quinn stays on call (no on-call condition met); Simon has no open question (the bite-gap sim is done; his next run comes when KC's play raises one).
- **Loose end:** tests are stale (auto-bloom / bloomDue tests, `rowView.test.ts`, `golden.test.ts`); Devin edited a test file and the main session reverted it per the no-tests rule (KC, 2026-12-11). Fixed when tests come back, before the alpha.
- **Punted (D279):** first friend's pace and hiding its choices (back if friends 2-3 still feel rushed).
- **Punted:** elder "looks like child" line and repeated "Carries spots" (looks content is placeholder).
- **Bite gap (Simon, c470a33):** keep D282 and the 3 vs 2 gap; fallback lean 5 / Open-handed 3 if early days feel thin; no jars for elders.
- **Later:** neighbors-only gifts (D271 D), late game. Held: D240, batch C, #102, #103, #106. Tools (#111) are the lens and can.
- **Left out of the slice (Next session, back if KC's play asks):** the wish, the butterfly, the ladybug's read, C
  (watchers), other pest kinds, a second helper.
- **Standing rule (KC, D215):** UI/layout polish waits for the UI/UX pass unless an action is blocked.

**Carries over into #92 (D178):** the Meadow, pairing, personalities and sayings, colour and "takes after", the bee,
the fast-then-slower ladder and offset tracks (#91), the water rule, names, bounces.

**Paused by #92 (D178):** each comes back only if #92's design reuses it.
- #91's build and the rest of its pass (the core loop as crops → coins → honey); Simon's water-rhythm run.
- Story B (D176) and B-1: "friends are the source" carries into #92, the acts don't.
- The Hive and the honey economy (H1 cash-out, Bees knobs), the Almanac / book and D29 slice 2, herbs, #82 (the Well).
- Manny's second pass (D172's waiting bugs stay in [bugs.md](bugs.md)) and the play build rebuild (port 4173 retired).
- Design lane: #87 (hybrid rules), #55 (what care is for: now inside #92), D29 slice 2's questions (#50, #52).
- Bug #88 (the pot corner's hover tip): herbs.

**Waiting on KC:**
- **Whether breeding looks is the core hook** ([#92](open-questions.md)): after real days of play, not a demo. (Round
  2's picks are decided, D186; the 15 m hold is fine for now, D187 item 3.)
- **Review at the next playtest:** D182–D193, and D174–D181 (D174 changes D18's start water, D175 item 8 amends D16), with D170–D173.
- **Alpha** [#65–#68](open-questions.md) (then #69–#71): parked by KC ("ignore alpha launch action steps rn").
- Grown stage, colour and endless garden (history notes in [open-questions.md](open-questions.md)); the D88 looks on
  main (#174, #181, #185).

## Next session
- **Gardener overlay build** (D277, medium): flavour and tutorial kinds, replaces the layout row. Placement A, bottom-centre ([D278](open-questions.md)); no art or dev yet. Needs Desire's rules first.
- **Bees as friends with personalities and dialogue** (KC idea, 2026-12-11, [#118](open-questions.md)): Desire is exploring; touches 1C and the bee flights. KC's first answers are D269 (B with dialogue for the slice, C long-term, they/them, ~5 tasks per bee); the spec model is D270 (strength/weakness per task now, learned knacks as the goal); it sits in Now item 5.
- **2B the dappled patch** (KC: possible eventual, [D268](open-questions.md)): needs a placement rule; fits at 4+ friends.
- **B's left-outs** (D263, [slice brief](briefs/2026-12-11-first-session-slice.md)): the wish (in only if thirst
  doesn't fill the bud), the Meadow butterfly, the ladybug's read of hidden copies, the other pests (grubs, weeds,
  shade crowding, frost), stage art. Punted until KC plays the slice: his play decides which earn a place. C
  (watchers, D257) follows after that.
- **"Want to plant it now?" on taking a seedling, instead of jumping to the garden** (KC K10, 2026-12-11; [quick check](playtests/2026-12-11-first-friend-quick-check.md)). KC: future QOL. Comes back after D211 reshapes the garden.
- **The gardener dialogue system** (KC K3): built right after KC confirms batch C's goals ([#97](open-questions.md)); wait, not stretch.
- **Simon: soon, not yet** (KC, 2026-12-11, [D192](open-questions.md)). Likely question: the pace of one-at-a-time
  raising against the pairing ladder. Comes in when KC says.
- **Actions with your friends outside breeding** (KC wants them; full design delayed, [D193](open-questions.md),
  [#95](open-questions.md)). Desire, after the first-friend slice.
- **The first-friend slice** moved to Now (2026-12-11: KC played the Looks slice; R2.5 and H1 picked, D186).
- **Final tutorial: too many choices at the start** (KC, 2026-12-11: "overwhelmed with too many choices at the start.
  Fine for demo, note for final tutorial."). Punted (PM call, KC can override): the first-friend slice reshapes the
  start. Comes back when the final tutorial is designed. [D187](open-questions.md) item 2
- **Blossoms (C2)** only if a trigger fires in play: a flood of seedlings in active play, or a flat return after a day.
  [D186](open-questions.md) item 2
- **The lineage line's full form and a family tree** (D180). The bare line is in the Looks slice if cheap; the
  family book and final wording ("Pip's g-g-grandchild") are Desire's and Arthur's. Comes back after KC plays it.
- **The leaves dial** (Arthur: medium, ~12 shared tufts; D182). After KC has felt colour and patterns. Artist, then
  developer.

**Note (PM, 2026-12-10, D178):** items below about herbs, the Hive, honey, the Almanac, D29 slice 2 or the Well's water are paused by [#92](open-questions.md); they come back only if #92's design keeps that system.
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
  hour 1), so the lever is #82's batch size, now inside #91 (D177). *(2026-12-10: KC chose story B, D176; this is an
  input to #91's water loop.)* Comes back if KC calls it dull in a later session.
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
- D29 slice 2 (Soil, Water, Herbs; Field building; categories), scoped after KC has played slice 1 on purpose (Now, Waiting on KC). *(PM 2026-12-10: its design pass now starts from C, #88, and KC's real-time play, D166. Correction 2026-12-10: KC chose story B (D176), and it waits on #91, the core loop.)* Big, and needs a design pass first (the questions below). Builds into the Almanac shelf (D158). [D75](open-questions.md)
- The other hand-made hybrids move up the ladder like radish × pumpkin did in D129 (more cost, more reward, one clear weakness, sim solved-pick check). Punted (D157): only radish × pumpkin is built, and D29 slice 2 / the pairing leg's placement sets where hybrids sit. Comes back when a second hybrid is scoped. Game designer, then simulator. [First hybrids](proposals/2026-12-09-first-hybrids.md)
- D29 slice 2 design questions: the five-button ready popover ([#50](open-questions.md), designer's default B), Heirloom vs line seeds, lettuce's parent, Boxes' late prices beside #38's R ([#52](open-questions.md)).
- Relative pairings as botanical families where possible, and whether the step is framed as bees cross-pollinating or seeds traded with a neighbour (KC, 2026-12-10; [#86](open-questions.md), [D159](open-questions.md) part 2). Punted to D29 slice 2's design pass: re-pairing moves the unlock order, which slice 2 sets. Game designer; input from the simulator's [seeding choice](sim/2026-12-10-seeding-choice.md) run (in progress). [Tech tree §3](progression/tech-tree.md)
- #63 Where each kind's new seeds come from: the seed-track part moved to Now (phase-3 batch item 7, [D163](open-questions.md)). Left here: research-locked ghosts (marigold, tulip, rose…) and announcing a kind with no seeds yet (fruit, herbs). Punted because D29 slice 2 moves where research sources sit (D42); comes back with slice 2's design. Game designer, then artist. [#34](open-questions.md)
- #39 Pot price cap: one sim run with #38's prices. **Parked while herbs are hidden** (D167). [#39](open-questions.md)

## Stretch
- **Tutorial overlays that highlight the action item and move between targets** (KC, [D278](open-questions.md)): later, with the gardener overlay.
- **C: friends raise friends** (a grown friend watches each sprout): the next layer after B (KC, [D257](open-questions.md)); comes back once B's slice is played. [proposal](proposals/2026-12-11-first-session-and-care.md)
- **Tools that make things faster, paid with game currency** (KC, [D262](open-questions.md)): after the first session; needs a successor currency first (#111; none exists, D211, D217). Not a monetization item.
- **Future: a cascade that means something mechanically** (KC, D265, #116): first as story with no slowdown; KC wants later iterations where a parent's untended pest changes the child's start. Not designed. Origin, [D259](open-questions.md): a parent's infection means the child needs extra care early; a pest at pollination nudges the child's colour ("each pest nudges it somewhere"). KC's concern: a colour nudge becomes a min-max lever, which is unwanted. Comes back with the long game.
- **#205** the bees' flight pauses when a Meadow menu opens (KC P3, low): with the UI/UX pass (D215).
- **Full UI/UX pass, phone and desktop** (KC, [D215](open-questions.md)): "when mechanics feel solid and stable". Holds Arthur's polish list (spot-check 2026-12-11: corn readability, card padding, desktop captions), #202 and the #196 sweep's layout parts, the Meadow's size (K9) and the pollinate-mode UI. **Wording lesson (KC, 2026-12-11, #207):** the pod outcome line under a partner's name reads as describing the partner, not the seed ("Plain, looks like Old Rowan" on Old Rowan's card); make it read as a result, e.g. "→ a plain red seed, like Rowan".
- **Meadow / garden visual redesign** (KC K9, 2026-12-11): the Meadow is where the fun is but is drawn smaller than the garden; "once design has become more stable". Pollinate-mode UI (K13) waits for it.
- **Brainstorm, not a decision: G3, "a colour that remembers"** (KC, 2026-12-11: "I like G3 as later. Players can
  nudge the percents through various items or actions. Table it for now."; [D206](open-questions.md)). A visible
  keepsake of a grandparent's colour; two friends keeping the same one can throw back to it, pure; items or actions
  nudge the chance. Risks to raise: chance must stay visible and earned, never bought; no player maths. Comes back if
  families need more surprise, or with #94. [Round 4 §3](proposals/2026-12-11-first-friend-slice.md)
- **Brainstorm, not a decision: needs / happiness bars per plant** (KC, 2026-12-11: "Maybe later we build a social bar
  or happiness for the plants. A slimmed down version of The Sims for each plant having a few needs/bars. Table that
  for now just brainstorming"). Tabled by KC. A candidate for the "larger game" after breeding ([#95](open-questions.md),
  D197); Chat's stored pairs ([D195](open-questions.md)) could feed a social bar. Risks to raise when it comes back:
  the no-punishment promise (bars that drop while you're away) and per-plant upkeep. Comes back when KC asks or #95
  is designed.
- **Brainstorm, not a decision: inbreeding vigour** (main session to KC, 2026-12-11, after he allowed parent pairing,
  [D196](open-questions.md)): long inbreeding weakens outcrossers like squash and corn; a possible later mechanic
  (e.g. a reason to bring in new blood). Must stay gentle (no punishment). Desire, when breeding depth is designed
  ([#94](open-questions.md)).
- **The full art pass, with sprites** (KC, 2026-12-11, [D184](open-questions.md)): colours and patterns are
  placeholders until then; a11y misses and looks on light bodies are accepted for now. Picks up Arthur's parked
  [pale-pattern options](ui/2026-12-11-pale-pattern-options.md) and his direction bug (3:1 picks by body, not the short way).
- **Faces and animations on plants** (KC: "plants v zombies art sequence with our own take. Mostly just how they have
  faces and animations"; direction only, nothing to do yet). Expressive faces and idle motion, our own look; borrow the
  idea, not PvZ's characters or style. Shared layers, not per-friend sprites (D182). Arthur, with the sprite pass. [D184](open-questions.md) item 4
- **Folk forms** (unique-sprite named friends like the pup gourd; KC, [D182](open-questions.md) item 3: generative
  first, unique sprites later, not rejected). Comes back as a rare layer once the generative dials are felt.
- **The shape dial** (Arthur: expensive, multiplies every later art job; after faces exist) and **L2 chimeras** (a
  part rig; big). [Proposal](proposals/2026-12-10-plant-friends.md) R2.2
- **Showing off bred friends to neighbours** (KC, 2026-12-10: textures "could give a reason to visit/show off to
  neighbors"). Neighbours stay Stretch until KC says otherwise. [D181](open-questions.md) item 6.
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
- **L1's "take after a parent, matching parents step" for colour**: KC likes the paint-mix blend, and mixing paint is a
  rule players already know; the step rule goes to patterns. See [D182](open-questions.md) item 4. PM, KC can override.
- **Nursery spots bought with coins, or 3–4 spots from the start** (the starters can't fill them; coins reopen the
  currency question). See [D183](open-questions.md). PM, KC can override.
- ~~**Building breeding depth into the Meadow POC now**~~ (D181; superseded 2026-12-10 by KC's D182: the Looks slice
  builds it).
- **B item 4/6, the repeated harvest choice** (paused by D169 for #88): story B removes the notes route it fixed. Comes back if B's design leaves a repeated harvest choice. See [D177](open-questions.md) item 4. PM, KC can override.
- **#82 and the upgrade homes as their own pass** (D175 item 3): folded into #91 (the Well is the water loop's depth) and B's pass (the Bees knobs). See [D177](open-questions.md) item 2. PM, KC can override.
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
Built items live in git (`git log --oneline`). Older Done entries and superseded Now notes are in
[archive/backlog-history.md](archive/backlog-history.md).
