# Place words: lock lines and about lines (D139, D140)

Artist, 2026-12-10. **Status:** final words, ready to build (D139 and D140 hand the exact words to the artist; KC can
override any line). **Source:** [brief](../briefs/2026-12-10-playtest-consistency.md) §a and §c, D139, D140, D144.
Inventory taken from main at `1d2ddfc`; the developer is changing `src/` right now, so check line numbers by the string.

## The feel
Every place introduces itself the same way, in one calm sentence, before you can use it and after. A locked place
first says how to open it, then what it's for, so the player reads "not yet, and here's why it's worth it" and never
"what is this?". Nothing new to tap.

## The pattern (the rule for every place, now and later)
- **Open place:** panel title → **about line** → the place's own content.
- **Locked place:** panel title → **🔒 lock line** → **about line** → (Hive only: its build row, as D65).
- **Lock line** (`LockLine`, 🔒, screen readers hear "Locked:" first): the unlock condition only, one hop (#33), a
  link where there's somewhere to go. A full sentence with a full stop. Three openings, each with one meaning:
  - `Opens when …`: something that happens in play (a bloom, a build, a plant ready to move).
  - `Opens with …`: one Almanac level opens it (land, a chapter's thing).
  - `Needs …`: an Almanac level that needs other levels first (rows, inline: a phrase, no stop).
- **About line:** one sentence, muted, always visible, the same words locked and open. It says what the place is
  *for*, not how to use every part. No numbers or live state in it (those are status lines). Plants are they/them.
- **Rail status** for a locked place stays `Opens soon` (unchanged, `places.ts:45`, `:57`, `:65`).
- **A later place** (D29's Field, new categories) gets one lock line and one about line in this table before it's built.

## The word table

| Place | 🔒 Lock line (while locked) | About line (muted; under the lock line, then always) |
|---|---|---|
| **🪣 Well** | none (open from the start) | `All your 💧 Water comes from here, and a bigger Well holds more.` |
| **🐝 Hive** | `Opens when your first [🌻 sunflower] blooms.` (unchanged) | `Bees turn [flowers] into 🍯 Honey: when you harvest one, choose Hive.` (#107's line, kept by D139) |
| **📖 Almanac** | `Opens when your [🐝 Hive] is built.` (unchanged) | `Study here and your garden grows: more land, busier bees, new seeds.` |
| **🌳 Meadow** | `Opens when a plant you keep is ready to move.` | `Plants you keep live here and bring gifts while they're awake.` |
| **🌱 Seeds** (desktop place) / **🌼 Garden** (phone tab) | none (always open) | none: the seed card does this job (D139) |
| **Fenced land** (`More land` details) | `Opens with [🌱 Soil 2].` (adds the full stop) | `Each plot is cleared like the 🪨 rocky ones.` (unchanged) |
| **🔒 single plot** (tap callout) | title `Opens with 🌱 Soil 2` (callout title: no stop), sub `Study it in the Almanac`, `Almanac ›` (all unchanged) | none (a callout is one answer, not a panel) |
| **Almanac row / chapter** (inline) | `🔒 Needs [🌱 Soil 3] + [💧 Water 2]` (unchanged; the shelf's locked spine uses the same words) | none (the row's `Next:` goal is its about) |
| **🪴 Pots** | none: pots don't show until 🌿 Herbs 1, and that row carries the lock (`🔒 Needs 🌱 Soil 2`) | not a place, so no about line; the pot's head subline becomes `Helps the plots around it` (was `A home for an herb`) |
| **🪧 Held plot** (tutorial) | callout `Opens when your first 🎃 pumpkin comes in` (unchanged; the `After 🎃` tag goes, D144 item 2) | none (gone after the tutorial) |

`[ ]` = a link (existing `LinkedText` / `ResearchLink`, unchanged targets). Links underline the words only (§4).

### Why these words
- **Well:** the wallet popover already says what water is *for* (`For planting and watering.`). The about line says
  where it comes from and why you'd grow it, which is the one choice in the panel (`Make bigger`).
- **Hive:** D139 keeps #107's line. Shown while locked, its second half tells the player what to do the day it opens.
- **Almanac:** what studying gives you, in garden words, with no cost in it: the honey hint (D58, `Chapters cost 🍯
  Honey from the 🐝 Hive.`) stays a separate status line, so the cost isn't said twice. Water is left out to keep it
  to one short line (the list is examples, not a contents page).
- **Meadow:** the PM's working copy (`A home for the plants you keep.`) says where; this says why you'd want them
  there (gifts), which is the part a new player understands least. "While they're awake" plants the one rule the
  Meadow runs on. The lock line is the PM's working copy as written (D107's "ready to move").
- **Pots:** the head sub is the only line a pot has, so it does the about job. `A home for an herb` says what it is;
  `Helps the plots around it` says why you'd make one. The builder chip keeps `A home for an herb` (it names the job,
  beside `One more plot to plant`).

### Lengths (one line on desktop, at most two at 360px)
At `--text-sm` 700 a 360px panel holds about 44 characters a line. Longest about line: Well, 63; Meadow, 62;
Almanac, 68; Hive, 66. All fit in two lines. `Helps the plots around it` (25) fits the popover head's
one-line subline.

## Look
- **About line:** a `<p class="place-about muted">` (existing `.muted`: `--text-sm`, 700, `--color-text-muted`;
  contrast 6.2:1 on surface, 5.7:1 on bg, both ✓), `line-height: var(--leading-icon)` (it may hold an emoji), margin
  `0 0 var(--space-5)`. It wraps (prose, §4a "One line"). Not a link target and not focusable; screen readers read it
  in order, no extra label.
- **Under a lock line:** the lock line keeps its look (`.unlock-hint`, `--text-md` 700, `--color-text`), then the
  about line with `margin-top: calc(-1 * var(--space-2))` so the pair reads as one block. Order matters: condition
  first (D140).
- **No new colour or token** for the about line.

## Inventory: what the developer swaps (main at `1d2ddfc`)

| # | File:line | Today | Change |
|---|---|---|---|
| 1 | `src/ui/panels/places.ts:99` (`lockedPlaceHint`, Meadow) | `A home for plants you keep, once they're ready to move.` | `Opens when a plant you keep is ready to move.` |
| 2 | `src/ui/panels/places.ts:100` (Almanac) | `Opens when your [🐝 Hive] is built.` | unchanged |
| 3 | `src/ui/panels/places.ts:101` (Hive) | `Opens when your first [sunflower] blooms.` | unchanged |
| 4 | `src/ui/panels/LockedPlace.tsx:22` | lock line only | add the place's about line right after the `LockLine` (before the Hive's build row) |
| 5 | new: one map of about lines, e.g. beside `PLACE_NAMES` (`src/ui/panels/placeNames.ts:4`) | — | `well`, `bees`, `research`, `mothers` as in the table; `seeds` has none. Developer's call on the shape; the Hive's is `LinkedText` (its "flowers" link) |
| 6 | `src/ui/panels/WellTab.tsx:18` (top of the panel) | no about line | add the Well's about line above `WellSizeRow` |
| 7 | `src/ui/panels/BeesTab.tsx:27` and `src/ui/panels/labels.ts:137–138` (`hiveBuiltText`) | the #107 line under the slots | the same words move to the top of the panel as the about line, in every Hive state (available, building, built); the note under the slots goes |
| 8 | `src/ui/panels/HiveBuildRow.tsx:11` and `src/ui/panels/labels.ts:133–134` (`hiveNoteText`) | `Beehive` / `Bees turn [flowers] into 🍯 Honey · 10m` | `Beehive` / `10m`: the about line above already says it (say each fact once, §4a); the time stays, as the Well's row does |
| 9 | `src/ui/panels/ResearchTab.tsx:22` | the honey hint is the first line | about line first, then the honey hint (unchanged words, `labels.ts:129`) |
| 10 | `src/ui/mothers/MothersTab.tsx:17` and `src/ui/mothers/labels.ts:62–63` (`mothersNoteText`) | `Awake plants use 12 💧/hr in all. Tap one for their gift or to rest them.` | about line above the status box; the box's note becomes `Awake plants use 12 💧/hr in all.` (D139; the tap hint goes, the about line covers gifts) |
| 11 | `src/ui/garden/LockedLandDetails.tsx:23` | `Opens with [🌱 Soil 2]` | add the full stop: `Opens with [🌱 Soil 2].` |
| 12 | `src/ui/garden/LockedLandDetails.tsx:25` | `Each plot is cleared like the 🪨 rocky ones.` | unchanged; give it the `place-about` look (it's already `.muted`) |
| 13 | `src/ui/garden/potLabels.ts:25` (`HERB_POT.sub`) and its test (`potLabels.test.ts:32`) | `A home for an herb` | `Helps the plots around it` |
| 14 | `src/ui/header/builderLabels.ts:40` | `A home for an herb` | unchanged (the builder's job name) |
| 15 | `src/ui/panels/MissingLevels.tsx:9`, `src/ui/actions/nudges.ts:35`, `src/game/tutorial.ts:10` | lock phrases | unchanged (already the pattern) |
| 16 | `src/ui/garden/labels.ts:164` (`HELD_PLOT_TAG`) | `After 🎃` | goes with D144 item 2 (already in the batch; listed so it isn't missed) |
| 17 | `src/game/hive.ts:142` (`HIVE_LOCKED`), `src/game/research.ts:74` | rule messages | unchanged (error toasts; they already say the condition) |

## Tap counts
No change: the about line is text, nothing to tap or dismiss. Hidden to get there: nothing new; the Meadow's
`Tap one for their gift or to rest them` goes (the about line and the tappable spots say it).

## Accessibility
- The about line is plain text in reading order after the title (and after "Locked: …" on a locked place).
- Contrast: `--color-text-muted` 6.2:1 on surface ✓. No meaning in colour: the 🔒 and the word "Opens" carry the lock.
- Emoji in the lines are inside text that already says the word (R6), so no extra labels are needed.

## Theme variables
None new for these lines. For the same batch (D144), `src/theme.css` still needs, once the developer is done there:
- `--tag-pad-tight: 6px;` (the rocky tag on a narrow tile, D144 item 3)
- `--ghost-opacity: .55;` (an empty plot's ghost sprite, D144 item 2: it carries "plant here" alone now that `Plant`
  goes; today a raw `.45` at `style.css:334` and `:544`: an empty pot's ghost uses the same token, so the two stay alike)

## Decision
Words: the artist's, per D139 and D140 (2026-12-10); KC can override any line.
