# Brief: playtest consistency (lock lines, wallet popovers, helper text, tab title)

**Date:** 2026-12-10 · **For:** KC (four calls), then artist (words, look) and developer
**Status:** Approved by KC (2026-12-10: #74 by KC, D139; #72, #73, #75 accepted on KC's reply, D140–D142, KC can override) → In design (artist: about lines, lock and title words)
**Links:** [playtest 2026-12-10, phase 1](../playtest-2026-12-10.md) · [backlog](../backlog.md) · related decisions D23,
D58, D68, D107, D109 and the one-hop rule (#33, [proposal](../proposals/2026-12-11-lock-lines-seed-sources-researcher.md))

**Summary.**
1. Lock lines: every lock line says how to open (`Opens when …`); a place may add one muted "what it's for" line under it. Only the Meadow breaks the rule today.
2. Wallet popovers: the Honey and Notes links weren't removed, they're hidden while the Hive and Almanac are locked (a carry-over nobody decided). One rule: every popover always has one link; Coins gets `Seeds ›`.
3. Helper text: pushback on a "What's this?" toggle per tab. Instead, one always-visible "about" line per place, the same words the locked place shows. A switch to hide them all stays in Stretch ("I've played before").
4. Tab title: yes, small: `Hive · Sunny Patch` (place, then garden name). No ready counts in the title.

## Intent
KC (playtest, phase 1): "Looking for consistency" across lock lines, wallet popovers and helper text; "Browser tab
title updates? … Worth it?"

## Who and why now
Every new player in their first hour, and KC in play tests. These are the first screens anyone reads. When one line
breaks a pattern, the player starts to wonder whether the difference means something. Cheap to fix now, before D29
adds more places and gates.

## What success feels like
"Every locked thing tells me how to open it, the same way. Every number at the top shows me where to get more. Every
place says in one line what it's for. I never stop to wonder why two things that look alike behave differently."

## Constraints and out of scope
- Copy and small UI only. No new mechanics, no new places, no tutorial changes.
- One rule per item, written so later places (D29's Field, categories) fit it without new exceptions.
- Out: the disabled-state, pill, one-line and underline audits (artist, [consistency audit](../ui/2026-12-10-consistency-audit.md)),
  the Almanac layout (artist), pacing (designer and simulator).
- Exact words are the artist's (glossary, R-rules). Wording below is working copy.

---

## a. Lock lines

**Today** (all are `LockLine`, `src/ui/common/LockLine.tsx:5`: 🔒, screen readers hear "Locked:"):

| Where | Line | Pattern |
|---|---|---|
| Hive, locked (`src/ui/panels/places.ts:101`) | `Opens when your first [sunflower] blooms.` | condition |
| Almanac, locked (`places.ts:100`) | `Opens when your [🐝 Hive] is built.` | condition |
| Meadow, locked (`places.ts:99`) | `A home for plants you keep, once they're ready to move.` | info, with the condition tucked in at the end |
| Fenced land details (`src/ui/garden/LockedLandDetails.tsx:23`, `:25`) | `Opens with [🌱 Soil 2]` + muted `Each plot is cleared like the 🪨 rocky ones.` | condition + info line |
| Almanac row (`src/ui/panels/MissingLevels.tsx:9`) | `Needs [🌱 Soil 3] + [💧 Water 2]` | condition |
| Locked-land tap callout (`src/ui/actions/nudges.ts:35`) | `Opens with 🌱 Soil 2` / `Study it in the Almanac` | condition |
| Rail status, all three locked places (`places.ts:45`, `:57`, `:65`) | `Opens soon` | the same everywhere (fine) |

History: D23 (KC): a locked tab "says how to unlock it". #33 (one hop): each gate states only its own condition and
links the next step. D68 put the Meadow line in everyday words. D107 changed its end to "ready to move". Neither looked
at it next to the other lock lines. So KC is right: the Meadow line is the only one that leads with what the place is.
The fenced land already shows the pattern KC suggests: condition, then an optional info line.

**Options**
- **A. Condition only, everywhere.** Meadow: `Opens when a plant you keep is ready to move.` Drop the "home" part.
  Pros: the shortest, one pattern. Cons: loses the only line that says what the Meadow is *for*, and the Meadow is the
  place a new player understands least. Size: one string.
- **B. Condition first, then an optional "about" line (recommended).** Line 1 is always the 🔒 condition (`Opens when …`
  / `Opens with …` / `Needs …`, one hop, a link where there's a place to go). Line 2, muted and optional, says in one
  sentence what the place or thing is for. It's the same sentence the place shows once it's open (item c), so it's
  written once. Meadow: `🔒 Opens when a plant you keep is ready to move.` + `A home for the plants you keep.` Hive:
  its condition + `Bees turn flowers into 🍯 Honey.` (today that line shows only after the tutorial, with the build row
  at `src/ui/panels/LockedPlace.tsx:11–15`). Almanac: its condition + one line on what studying gives you. Fenced land
  already fits. Pros: one pattern that keeps the useful info, and it pairs with item c so nothing is written twice.
  Cons: three more strings for the artist; the rule must say "one line, never two". Size: small.
- **C. Bold: a locked place is a preview.** A faded picture of the place, the condition and the about line, like a
  shop window. Pros: anticipation, which is the reason D56 shows the Meadow from minute one. Cons: art for each
  place, and it competes with the garden for attention early on. Size: medium (art). Better saved for the real art pass.

**Recommendation: B.** It's KC's own suggestion ("unlock text like the others, and info text for the others too") as
one rule. The rail stays `Opens soon`.

## b. Wallet popovers

**Today** (`src/ui/header/labels.ts:18–35`, `src/ui/header/ResourceBar.tsx:22–27`, `src/ui/header/WaterItem.tsx:20`):

| Popover | Words | Link |
|---|---|---|
| 💧 Water | `For planting and watering. 5 more come in 14m.` | `Well ›`, always |
| 🪙 Coins | `For seeds, plots and upgrades.` | none (D109: "Coins none") |
| 🍯 Honey | `Bees make it from flowers. Spend it in the Almanac.` | `Hive ›`, **only once the Hive is open** |
| 📖 Notes | `You get them from harvests. Spend them in the Almanac.` | `Almanac ›`, **only once the Almanac is open** |

**Intentional? No.** The links weren't removed. KC played phase 1 with the Hive and Almanac still locked, so the
links were hidden. The "only when open" check dates from #51 (before 5615768 it was `almanacOpen(s) ? … : undefined`).
The glossary batch (5615768, D109) carried it over to the new targets. D109's triage note says "the shortcut shows
whenever the Hive is on the rail", which is always (D56/D67), so the build and the note disagree. Nobody decided
to hide them. The Well is never locked, so Water always shows its link.

**Options**
- **A. One link each, always shown, to where you get more (recommended).** Water → `Well ›`, Honey → `Hive ›`, Notes
  → `Almanac ›` (D109 unchanged), **Coins → `Seeds ›`** (planting is how coins are made, and seeds are what they're
  spent on most; on phones `Seeds ›` lands on the Garden tab, which is where the seeds are). Show the link while the
  place is locked too: a locked Hive answers "how do I get Honey?" with its own lock line, one hop (#33), so a link to
  a locked place is a breadcrumb, not a dead end. Rocky plots are left out: they're on the bed, which is always on
  screen, and they aren't a place on the rail. Pros: one rule, no exceptions, works for every future currency.
  Cons: amends D109's "Coins none". Size: small (drop the open check, add one entry).
- **B. Links only to open places.** Keep today's check, give Coins `Seeds ›`, and write the rule down. Pros: never
  sends a player to a 🔒. Cons: the link comes and goes, which is exactly what KC noticed; early on, when players
  most need the hint, Water is the only popover with a link. Size: tiny.
- **C. No links on any wallet popover.** Remove Water's too, and the popover only explains. Pros: the calmest, and
  consistent by subtraction. Cons: undoes #51 and D109, which KC asked for; "how do I get more?" is the question a
  player asks by tapping a count. Size: tiny.

**Recommendation: A.** On Coins, `Seeds ›` rather than KC's "and/or rocky plots": D109 rejected two links in a
one-line tip, and the rocky plots are already in view.

## c. Helper text and a "What's this?" toggle

**Today:** the places don't agree.

| Place | Helper text | When |
|---|---|---|
| Hive, before build (`src/ui/panels/HiveBuildRow.tsx:11`) | `Bees turn [flowers] into 🍯 Honey · 10m` | while it can be built |
| Hive, built (`src/ui/panels/BeesTab.tsx:27`, text `src/ui/panels/labels.ts:137`) | `Bees turn [flowers] into 🍯 Honey: when you harvest one, choose Hive.` | always (#107, the line KC likes) |
| Almanac (`src/ui/panels/ResearchTab.tsx:22`, `labels.ts:126`) | `Chapters cost 🍯 Honey from the [Hive].` | only while you can't afford any level (D58) |
| Meadow (`src/ui/mothers/MothersTab.tsx:17`, text `src/ui/mothers/labels.ts:62`) | `Awake plants use N 💧/hr in all. Tap one for their gift or to rest them.` | always; part status, part instruction |
| Well (`src/ui/panels/WellTab.tsx`) | none | — |
| Seeds | none (the seed card explains each seed) | — |

There is already one disclosure: `More info ▸` (`src/ui/common/MoreInfo.tsx`), the numbers layer. "I've played
before", a setting that hides helper text, is in Stretch (KC #108: "down the road").

**Pushback on the toggle.** KC's instinct (every place explains itself, the same way) is right. A toggle per tab is
the wrong tool, for three reasons:
1. Players who need the text are the least likely to open a toggle. New players read what's in front of them. If it
   starts closed, the Hive loses the line KC likes. If it starts open, the toggle is only there to hide text, which is
   the Stretch "I've played before" setting, done one tab at a time.
2. It adds a second disclosure next to `More info ▸`, so a player has to learn which of the two holds what.
3. KC's own rule (D23): "Show state visually instead of with helper text." One short line doesn't need hiding, and a
   paragraph that does is a sign that the screen should explain itself better.

**Options**
- **A. One "about" line per place, always shown (recommended).** Each place has exactly one muted sentence in the same
  spot (under the title, or last, which is for the artist), saying what the place is for. It's the same sentence as
  the locked place's line 2 (item a), so a player meets it before the place opens and it stays after. Hive: keep
  #107's line. Well: e.g. `Water for planting and for your Meadow. Make it bigger to hold more.` Almanac: what
  studying gives you (D58's honey hint stays as a separate status line). Meadow: split today's line: the about line is
  what the Meadow is, and `Awake plants use N 💧/hr` stays as status. Seeds: none, because the seed card does that job.
  Pros: one pattern, nothing to tap, no new control. Cons: a line of text on each panel (one line, never two: R-rules).
  Size: small (four strings, one shared component).
- **B. KC's "What's this?" toggle on every place.** A small `What's this?` link by the panel title opens 1–3 lines.
  Open until you've used the place once, then closed (and remembered). Pros: room for more than one line, and veterans
  get a quiet screen. Cons: the three points above, plus a per-place "seen" flag in the save. Size: small to medium.
- **C. Bold: tap the place's title to explain it.** No text on the panel. Tapping `🐝 Hive` opens the same popover as
  the wallet (tap a thing, it tells you what it is). Pros: reuses a pattern players already know from the wallet, and
  panels stay clean. Cons: a heading that's tappable is hard to discover, so new players miss it. Best as an addition
  to A, not instead of it. Size: small.

**Recommendation: A now.** C can come later if the panels feel wordy in play. A global "I've played before" switch
stays in Stretch, and it would hide every about line at once.

## d. Browser tab title

**Today:** always `Garden` (`index.html:6`). Nothing sets `document.title`. The garden has a name the player gives it
(`gardenName`, `src/game/state.ts:23`, shown by `src/ui/header/GardenName.tsx`), and since #29 each place has its own
hash and history entry (`src/ui/panels/usePlaceHash.ts:12`). So the back button's long-press list today shows
`Garden` five times.

**Options**
- **A. Leave it.** Pros: nothing to build. Cons: the back history is unreadable, and the player's own garden name is
  missing from the one place the browser shows.
- **B. `Place · Garden name` (recommended).** `Hive · Sunny Patch`, and on phones `Garden · Sunny Patch` for the Garden
  tab. The place goes first because tabs cut off from the right, and the place is the part that changes. Pros: a
  readable back history, your garden's name in the tab (a little ownership, on brand with friends and naming), and it
  sits next to `usePlaceHash`. Cons: almost none. Size: tiny (one effect).
  `[PLACEHOLDER: exact format and separator, artist]`
- **C. Bold: B plus a ready signal.** `(2) Hive · Sunny Patch` or `✓` when something is ready while the tab is in the
  background. Pros: a real-time game lives in a background tab, so this is a free "come back" nudge. Cons: it's a pull
  mechanic, which brushes the cozy, no-pressure promise. It belongs with web push and "Tell me when it's ready", which
  are in Stretch.

**Recommendation: B. Worth it, because it's tiny.** Next session, not Now: KC doesn't need to feel it in the next play
test. C goes to Stretch with web push.

---

## Decisions for KC

| # | Item | Recommendation | Alternatives | KC's call |
|---|---|---|---|---|
| #72 | a. Lock lines | **B**: `🔒 Opens when …` first, then one optional muted "about" line. Meadow: `Opens when a plant you keep is ready to move.` + `A home for the plants you keep.` | A condition only · C preview card | **B**, accepted on KC's reply, KC can override (D140) |
| #73 | b. Wallet popovers | **A**: one link each, always shown (locked places too). Coins → `Seeds ›`. Amends D109's "Coins none" | B links only to open places · C no links | **A**, Coins → `Seeds ›`, accepted on KC's reply, KC can override (D141) |
| #74 | c. Helper text | **A**: one always-visible "about" line per place, shared with a. **No per-tab toggle** (pushback above); "I've played before" stays Stretch | B "What's this?" toggle · C tap the title | **A**. KC: "im willing to concede the toggle for a better approach" (D139) |
| #75 | d. Tab title | **B**: `Hive · Sunny Patch`, Next session; ready counts (C) to Stretch with web push | A leave it · C with ready count | **B**, Next session, accepted on KC's reply, KC can override (D142) |

After KC's calls: the artist writes the about lines and the exact lock and title words (glossary R-rules). The developer
builds a–c as one small batch after D29 slice 1, and d in Next session. The artist spot-checks; the tester covers it in
the next full pass.
