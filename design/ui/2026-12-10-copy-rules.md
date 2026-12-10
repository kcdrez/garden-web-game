# Case and punctuation rules, and the audit (#135 / #54)

## The question
KC (batch 14, #9): *"Artist define capitalization and punctuation and similar rules and run an audit. Buttons sentence
case or camel case? Helper text sentence or all lowercase? Use periods or none at all? Etc."*

## KC's and the PM's direction
- KC asked for rules plus an audit. ("Camel case" here means Title Case, `Clear Plot`.)
- PM leans (not decisions): sentence case everywhere, never Title Case or all lower case; proper names keep their
  capital (Well, Hive, Almanac, Meadow, a plant's name); no full stop on labels and phrases (buttons, titles, chips,
  rows, tags, toasts, need lines); a full stop only on a full sentence (helper text, callouts, lock lines, a plant's
  words); the toast's lower-case hint after ` · ` either justified or dropped.

## The feel
Today the same popover can show `Builder free` / `See what to build` next to `stays here · gets a name` and
`Studying Soil 1.` as a toast. Each one is fine alone; together they read as written by different people. The
fix is one voice: calm labels with no stops, full sentences where we explain, and the player's places named like places.

## Options
No mockups: this is copy, not layout. Two small options; the rules in the guide are A.

### A · PM's leans, plus two calls (recommended) · size: small (one developer batch of string edits)
- Sentence case everywhere; **every line starts with a capital** (also sublines, chips and the Meadow's state words),
  unless it starts with a number or a sign.
- No full stop on labels, sublines, chips, rows, `Label: value` rows and toasts; a full stop on sentences in boxes,
  notes, callout subs, lock lines and More info.
- **Call 1, the toast hint (kept, justified):** ` · ` joins parts of one line like a soft comma, so the part after it
  stays lower case. That's already the rule for rows (`Costs 80 🪙 · 30m`, `Picked · waiting for a drink`); the toast
  hint is the same thing, not a new sentence.
- **Call 2, error toasts keep their full stop.** A gain or status toast is a phrase (`🌙 Pip is resting`); an error
  toast says why a rule said no, in one sentence (`The Hive is full.`), like a lock line. It also leaves ~85 rule
  messages in `src/game/` as they are, so the batch stays small.
- Places are proper names mid-sentence too (`the Well is short`); the UI never says `!`.

Pros: matches the PM's leans; every rule is checkable by eye; the batch is ~45 strings. Cons: lower-case sublines that
the guide and KC have seen for a while (`stays here · gets a name`, the Meadow's `awake`) become capitalised.

### B · Lower-case sublines (the guide's current habit) · size: small
Same as A, but sublines under buttons and the Meadow's state words stay lower case, as a "continues the label" style.
Pros: fewer changes; the subline reads as a continuation of the button. Cons: it's the "helper text all lower case?"
case KC asked about; it needs a judgment call per line (is it a subline or a status?), and the same line ends up
capitalised in one place and not in another (`Room for one more plant` as a head, `room for one more plant` as a row).

## Recommendation
**A.** One rule a developer can apply without asking: a line starts with a capital, and only sentences get a stop.
The rules are in the guide now (§4a "Case and punctuation"), as asked by the coordinator; they stand until KC or the PM
says otherwise.

## Audit (main at 9f20a18; visible text first, then a few screen-reader strings)
Found by parsing every string literal and JSX text in `src/ui/` and `src/game/` (652 strings), then reading each in
context. Not listed: plant speech and the gardener's lines (their own voice), dev tools, and strings that already fit.

### Case: a line that starts in lower case
| File:line | Today | Fix |
|---|---|---|
| `src/ui/garden/labels.ts:82` | `stays here · gets a name · brings gifts` | `Stays here · gets a name · brings gifts` |
| `src/ui/garden/labels.ts:91` | `the seed comes back, not the water` | `The seed comes back, not the water` |
| `src/ui/garden/labels.ts:92` | `frees the plot · nothing comes back` | `Frees the plot · nothing comes back` |
| `src/ui/garden/labels.ts:147` | `after 🎃` (held plot tag) | `After 🎃` |
| `src/ui/garden/potLabels.ts:38` | `digs up the basil first` / `waits by the bed` | `Digs up the basil first` / `Waits by the bed` |
| `src/ui/garden/potLabels.ts:59` | `frees the pot · nothing comes back` | `Frees the pot · nothing comes back` |
| `src/ui/mothers/MotherBody.tsx:35` | `someone else rests instead` | `Someone else rests instead` |
| `src/ui/mothers/labels.ts:26` | `gift ripe` | `Gift ripe` |
| `src/ui/mothers/stateWords.ts:12` | `spotWord`: `awake` / `napping` / `resting` under a Meadow spot | `Awake` / `Napping` / `Resting` (drop `toLowerCase`; the spot's `aria-label` may keep lower case). Supersedes the lower case in my Meadow spec |
| `src/ui/gifts/labels.ts:14` | `paused while they nap` / `rest` | `Paused while they nap` / `rest` |
| `src/ui/gifts/labels.ts:15` | `ripe in 2h` | `Ripe in 2h` |
| `src/ui/friends/labels.ts:29` | `to the meadow · 5 of 8 awake` / `to the meadow` (Put down roots subline) | `To the Meadow · 5 of 8 awake` / `To the Meadow` |
| `src/ui/header/builderLabels.ts:40` | `bees make 🍯` / `room for one more plant` / `a home for an herb` | `Bees make 🍯` / `Room for one more plant` / `A home for an herb` (now the same as the build details' heads) |
| `src/ui/panels/seedsStatus.ts:28–30` | `well too small` / `need 3 🪙` / `need a 🪴 pot` (Seeds rail line 2) | `Well too small` / `Need 3 🪙` / `Need a 🪴 pot` (D84's list keeps these details, capitalised) |
| `src/ui/panels/ChapterRow.tsx:33` | `studying…` | `Studying` (no ellipsis) |
| `src/ui/panels/MissingLevels.tsx:8` | `🔒 needs 🌱 Soil 2 · …` | `🔒 Needs 🌱 Soil 2 · …` |

### Proper names: your places
| File:line | Today | Fix |
|---|---|---|
| `src/ui/panels/placeNames.ts:10` | title `The meadow` | `The Meadow` |
| `src/ui/actions/messages.ts:39` | `Pip put down roots in the meadow` | `… in the Meadow` |
| `src/ui/mothers/labels.ts:42` | `Everyone awake in the meadow: …` | `Everyone awake in the Meadow: …` |
| `src/ui/friends/labels.ts:23` | `🌿 Grown · to the meadow in` | `🌿 Grown · to the Meadow in` |
| `src/ui/mothers/labels.ts:20` | `Awake: 1 💧/hr from your well.` | `… from your Well.` |
| `src/ui/garden/needLines.ts:10` | `· the well is filling` | `· the Well is filling` |
| `src/ui/actions/nudges.ts:23` | `The well needs 3 more 💧` | `The Well needs 3 more 💧` |
| `src/ui/header/labels.ts:39` | `The well is full.` | `The Well is full.` |
| `src/ui/header/useWellSplash.ts:18` | `💧 +5: the well filled up` | `💧 +5: the Well filled up` |
| `src/ui/actions/panelActions.ts:40` | `Making the well bigger.` | `Making the Well bigger` (also no stop, below) |
| `src/ui/header/builderLabels.ts:14` | `Building the hive` | `Building the Hive` |
| `src/game/content.ts:366` | `🏠 +1 room in the hive` | `🏠 +1 room in the Hive` |
| `src/game/hive.ts:121`, `:131` | `The hive is already built.` / `The hive is full.` | `The Hive is …` |
| `src/game/well.ts:107` | `The well is fully upgraded.` | `The Well is fully upgraded.` |
| `src/game/plots.ts:76`, `src/game/seeds.ts:61` | `…; your well only holds 250.` | `…; your Well only holds 250.` |
| `src/ui/panels/seedsStatus.ts:28` (screen reader) | `; your well is too small.` | `; your Well is too small.` |

### Full stops and exclamation marks
| File:line | Today | Fix |
|---|---|---|
| `src/ui/actions/panelActions.ts:37–40` (toasts) | `Returned a Radish seed.` · `Studying 🌱 Soil 1.` · `Building a beehive.` · `Making the well bigger.` | no stops; `Returned a radish seed` (kind mid-line is lower case: `.name.toLowerCase()`) |
| `src/ui/actions/gardenActions.ts:77` (toast) | `Building a new plot.` | `Building a new plot` |
| `src/ui/actions/motherActions.ts:24` (toast) | `🌙 Pip is resting.` | `🌙 Pip is resting` |
| `src/ui/actions/messages.ts:56` (toast) | `💧 Pip is watered.` | `💧 Pip is watered` |
| `src/ui/actions/messages.ts:60` (toast) | `☀️ Pip is awake; 🌙 Moss rests.` / `☀️ Pip is awake.` | `☀️ Pip is awake · 🌙 Moss rests` / `☀️ Pip is awake` |
| `src/ui/App.tsx:68` (toast) | `Fresh garden!` | `Fresh garden` |
| `src/ui/garden/labels.ts:58` (`Label: value` row) | `Next pick: 🪙 47 in 15m.` | `Next pick: 🪙 47 in 15m` |
| `src/ui/header/WhatToBuild.tsx:20` (empty state, a phrase) | `Nothing to build right now.` | `Nothing to build right now` |
| `src/game/buildSlot.ts:21` (error) | `Keep enough coins for a seed first!` | `Keep enough coins for a seed first.` |
| `src/game/friends.ts:93`, `src/game/harvest.ts:64` (error) | `Sell this one, so you can buy seeds!` | `Sell this one so you can buy seeds.` |
| `src/game/plots.ts:105` (error) | `It's ready: harvest it instead!` | `It's ready: harvest it instead.` |
| `src/game/plots.ts:113` (error) | `Keep it: it's how you'll earn coins for seeds!` | `Keep it: it's how you earn coins for seeds.` |

### Other
| File:line | Today | Fix |
|---|---|---|
| `src/game/gifts.ts:115` | `Coins & honey` | `Coins and honey` |
| `src/game/restSwitch.ts:59` (error) | `Only someone who's drinking can rest.` | `Only someone awake can rest.` (D78: the player never sees "drinking" for awake) |

**Not changed, on purpose:** the default garden name `My Garden` (a name; the player renames it); ledger chips after
`Plant` / `Get` (`in 5m`, `then every 5m`: they continue the label on the same row); error toasts' full stops (call 2);
`Lv` in the Almanac rows; research names (`🏠 Roomy hive`).

**Guide rows written before this rule** with a lower-case first word (`stays here · gets a name`, `waits by the bed`,
`room for one more plant`, the Meadow's `awake`) are superseded by §4a; I'll sweep them when the batch lands.

## Discussion
- Follow-up, not in this batch: straight `'` and curly `’` apostrophes both show (the plants' lines use `’`, labels use
  `'`; `Bramble's gift` sits under `“Look at all this space!”`). One sweep to `’` in visible text is easy but touches
  ~40 strings and the tests; worth doing with the reskin's copy pass.

## Decision
Pending (KC or the PM). The rules are in the guide (§4a) as asked; the batch waits for the worktree merge (PM, #135).
