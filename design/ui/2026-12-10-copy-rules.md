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

## Full sweep (2026-12-10, main at 7262492)

**Why again:** KC: *"i know artist did a pass on capitalization and consistency, was it fully implemented? im seeing some
missed."* The #135 audit was a hand-picked list of ~45 strings and the batch applied exactly that list; its `src/game/`
rows (place names, `!`) were never applied, and nothing added since was checked. This sweep is complete, not picked.

**How:** every string literal, template literal and JSX text in `src/` (tests excluded) parsed with the project's own
parser (rolldown's `parseAst`): 2,100 strings. Class names, keys, ids, CSS, selectors and type tags dropped; the 846
left read one by one in context. Then each Jump to preset (After tutorial, Hive + Almanac, Kept friend, First rooted,
Meadow (mixed)) loaded at 390×844 and 1440×900 on a scratch server, every tile, place, packet and header item tapped
(More info opened), and the screen's text plus every `aria-label` / `title` read. The screens found four the
extraction had hidden by context: the header's `coins` / `honey` / `notes` and `full`, the phone builder tag's `free`,
and the all-caps box heads (CSS). Plant and gardener lines (their own voice) and the dev panel are out of scope;
apostrophes (`'` vs `’`) are still the follow-up in Discussion, not a rule break.

**Batch 15** (disc marks, gift corner, 💛 packets, IconText, plot ladder, rename in place) merged at 7262492, so
nothing below is in flight. Its new strings all pass (`Plant once, pick again and again`, `💛 Can be kept when it's
ready`, `Save name`, `Rename your garden, My Garden`). Rows marked *batch 15 file* sit in a file that batch just changed.

### Count by rule
| Rule | Strings |
|---|---|
| Case: a line (or a screen-reader label) starts in lower case, or a capital after ` · ` | 8 |
| Kind mid-line is a common noun (`radish`, not `Radish`) | 6 (3 UI, 3 game) |
| Place is a proper name (`the Well`, `the Hive`) | 6 (1 UI, 5 game) |
| The UI never says `!` | 5 (game) |
| Full stop on a title or phrase | 2 |
| Sentence case: no all caps | 1 (CSS, every box head) |
| Other: grammar (`1 coins`) | 1 |
| **Broken under today's rules** | **29** |
| Toast stop: error toasts ending in `.` (allowed today by call 2; break the rule only if call 2 goes, below) | 84 (83 in `src/game/`, 1 in `useGame.ts`) |

Of the 29, 10 are the #135 audit's own `src/game/` rows that were never applied (5 place names, 5 `!`) and 1 its
`nudges.ts` row half-applied (`Your well holds`).

### Call 2 revisited: error toasts should lose their full stop (recommended)
KC is very likely seeing exactly this: the same dark toast slot says `🌙 Pip is resting`, then `Not enough coins.`,
then `💛 Meet Pip`. Call 2 argued an error is one sentence saying why, but most of them aren't sentences
(`Not enough coins.`, `No one there.`, `Already researched.`, `No such plot.`), so they break even our own "a stop only
on a sentence" rule. The error toast already looks different (`--color-error` background), so the stop isn't what
tells the player a rule said no. **Recommendation: no toast ever ends with a stop** (one rule for one surface). The
fix is mechanical: drop the final `.` in the 84 strings at the source (they only reach toasts; the one also used as a
title, `HELD_BY_TUTORIAL`, wants no stop either) and update the tests that quote them. Rather than trimming in `say()`,
edit the strings at the source, so each one reads as it shows. Size: small, one batch with the 29. §4a's error-toast row
changes once the PM or KC agrees; until then the 84 stand.

### The table
Fixes in `src/game/` assume call 2 goes; if it stays, keep their stops and apply only the other rule named.

| String | File:line | Rule broken | Fix | Note |
|---|---|---|---|---|
| `coins` / `honey` / `notes` (word under each count in the header, 760px+) | `src/ui/header/labels.ts:15` | Case: line starts lower case | `Coins` / `Honey` / `Notes` | |
| `coins 100` (screen reader, from the same words) | `src/ui/header/CurrencyItem.tsx:13` | Case (screen reader) | `100 coins` (`${amount} ${CURRENCY_WORD[c].toLowerCase()}`) | |
| `full` (water's word line when the Well is full) | `src/ui/header/labels.ts:35` | Case: line starts lower case | `Full` | |
| `free` (phone builder tag) | `src/ui/header/builderLabels.ts:24` | Case: line starts lower case | `Free` | |
| `water 76 of 160` (screen reader) | `src/ui/header/WaterItem.tsx:23` | Case (screen reader) | `Water: 76 of 160` | |
| `watered` / `not watered` (petal mark, screen reader) | `src/ui/garden/CornerMarks.tsx:14` | Case (screen reader) | `Watered` / `Not watered` | |
| `plot to clear later` (screen reader) | `src/ui/garden/LockedTile.tsx:43` | Case (screen reader) | `Plot to clear later` | |
| `🔒 Needs 🌱 Soil 2 · Next: 🪴 Your first herb pot … · 2h` (Almanac row) | `src/ui/panels/MissingLevels.tsx:9` | Case: after ` · ` stays lower case (here a capital `Next:` follows it) | Drop the trailing ` · ` and put the lock on its own line above: `🔒 Needs 🌱 Soil 2` / `Next: … · 2h` | batch 15 file |
| `Plant Radish` / `Plant Radish, 3 water` (empty plot, screen reader) | `src/ui/garden/labels.ts:22` | Kind mid-line is a common noun | `Plant radish` (`def.name.toLowerCase()`) | batch 15 file |
| `Go to Sunflower seed` (link, screen reader) | `src/ui/common/links.ts:26` | Kind mid-line | `Go to sunflower seeds` | |
| `Go to Flowers seeds` (link, screen reader) | `src/ui/common/links.ts:30` | Kind mid-line (and grammar) | `Go to flower seeds` (a singular per kind, or `Go to the Flowers tab`) | |
| `Your well holds 250: make it bigger at the Well` (nudge sub) | `src/ui/actions/nudges.ts:27` | Place name | `Your Well holds 250: make it bigger there` | |
| `Each crop needs some. +5 in 12m.` (water callout sub) | `src/ui/header/labels.ts:39` | Stop on a phrase (`+5 in 12m.` isn't a sentence) | `Each crop needs some. 5 more come in 12m.` (full: `Each crop needs some. The Well is full.`) | |
| `PIP'S GIFT`, `CARE`, `NEXT STEP` (every box head) | `src/style.css:685` (`.details-box h4 { text-transform: uppercase }`) | Sentence case everywhere (all caps is Title Case's louder cousin; not in the guide) | Remove `text-transform` and `letter-spacing`; keep 800 weight and muted colour: `Pip's gift` | batch 15 file |
| `Radish, 1 coins` (packet, screen reader) | `src/ui/garden/labels.ts:104` | Other: grammar | `Radish, 1 coin` (`plural(def.seedPrice, 'coin')`) | batch 15 file |
| `Too late to undo: the garden changed since.` (error toast) | `src/ui/useGame.ts:32` | Toast stop | `Too late to undo: the garden changed since` | |
| `The well is fully upgraded.` | `src/game/well.ts:107` | Place name; toast stop | `The Well is fully upgraded` |  |
| `Not enough coins.` | `src/game/well.ts:108` | Toast stop | `Not enough coins` |  |
| `That plant isn't waiting for a drink.` | `src/game/fruitDrink.ts:28` | Toast stop | `That plant isn't waiting for a drink` |  |
| `Not enough water (needs ${cost}).` | `src/game/fruitDrink.ts:31` | Toast stop | `Not enough water (needs ${cost})` |  |
| `This gift is still ripening.` | `src/game/gifts.ts:161` | Toast stop | `This gift is still ripening` |  |
| `Study ${researchName(POT.giftWith)} first.` | `src/game/potBuilds.ts:77` | Toast stop | `Study ${researchName(POT.giftWith)} first` |  |
| `No such corner.` | `src/game/potBuilds.ts:78` | Toast stop | `No such corner` |  |
| `There is already a pot there.` | `src/game/potBuilds.ts:79` | Toast stop | `There is already a pot there` |  |
| `A pot needs an open plot beside it.` | `src/game/potBuilds.ts:80` | Toast stop | `A pot needs an open plot beside it` |  |
| `Not enough coins.` | `src/game/potBuilds.ts:82` | Toast stop | `Not enough coins` |  |
| `Only herbs grow in pots.` | `src/game/pots.ts:47` | Toast stop | `Only herbs grow in pots` |  |
| `Place a pot there first.` | `src/game/pots.ts:48` | Toast stop | `Place a pot there first` |  |
| `That pot already has an herb.` | `src/game/pots.ts:49` | Toast stop | `That pot already has an herb` |  |
| `Not enough water (needs ${def.waterCost}).` | `src/game/pots.ts:51` | Toast stop | `Not enough water (needs ${def.waterCost})` |  |
| `Nothing ready to pick there.` | `src/game/pots.ts:72` | Toast stop | `Nothing ready to pick there` |  |
| `That pot is empty.` | `src/game/pots.ts:86` | Toast stop | `That pot is empty` |  |
| `No one there.` | `src/game/restSwitch.ts:15` | Toast stop | `No one there` |  |
| `${mother.name} is already resting.` | `src/game/restSwitch.ts:16` | Toast stop | `${mother.name} is already resting` |  |
| `No one there.` | `src/game/restSwitch.ts:49` | Toast stop | `No one there` |  |
| `${mother.name} is already awake.` | `src/game/restSwitch.ts:50` | Toast stop | `${mother.name} is already awake` |  |
| `Choose who rests instead.` | `src/game/restSwitch.ts:56` | Toast stop | `Choose who rests instead` |  |
| `Only someone awake can rest.` | `src/game/restSwitch.ts:59` | Toast stop | `Only someone awake can rest` |  |
| `No one there.` | `src/game/lineSeeds.ts:64` | Toast stop | `No one there` |  |
| `This gift is still ripening.` | `src/game/lineSeeds.ts:66` | Toast stop | `This gift is still ripening` |  |
| `${mother.name}'s pouch is full.` | `src/game/lineSeeds.ts:67` | Toast stop | `${mother.name}'s pouch is full` |  |
| `No one there.` | `src/game/lineSeeds.ts:86` | Toast stop | `No one there` |  |
| `No seeds of ${mother.name}'s left.` | `src/game/lineSeeds.ts:87` | Toast stop | `No seeds of ${mother.name}'s left` |  |
| `Coming in a later Almanac chapter.` | `src/game/seeds.ts:21` | Toast stop | `Coming in a later Almanac chapter` |  |
| `Study ${researchName(unlock as ResearchId)} first.` | `src/game/seeds.ts:21` | Toast stop | `Study ${researchName(unlock as ResearchId)} first` |  |
| `${def.name} needs ${def.waterCost} water; your well only holds ${capacity}.` | `src/game/seeds.ts:61` | Place name; toast stop | `${def.name} needs ${def.waterCost} water; your Well only holds ${capacity}` |  |
| `Not enough coins.` | `src/game/seeds.ts:63` | Toast stop | `Not enough coins` |  |
| `No ${def.name} seeds to return.` | `src/game/seeds.ts:74` | Kind mid-line; toast stop | `No ${def.name.toLowerCase()} seeds to return` |  |
| `That ${def.name.toLowerCase()} seed was a gift.` | `src/game/seeds.ts:75` | Toast stop | `That ${def.name.toLowerCase()} seed was a gift` |  |
| `Nothing ready to harvest there.` | `src/game/harvest.ts:33` | Toast stop | `Nothing ready to harvest there` |  |
| `They're staying here.` | `src/game/harvest.ts:34` | Toast stop | `They're staying here` |  |
| `Sell this one, so you can buy seeds!` | `src/game/harvest.ts:66` | No `!` | `Sell this one so you can buy seeds` |  |
| `No ${PLANTS[plantId].name} seeds.` | `src/game/plots.ts:51` | Kind mid-line; toast stop | `No ${PLANTS[plantId].name.toLowerCase()} seeds` |  |
| `Herbs grow in pots on the corners.` | `src/game/plots.ts:60` | Toast stop | `Herbs grow in pots on the corners` |  |
| `No such plot.` | `src/game/plots.ts:61` | Toast stop | `No such plot` |  |
| `That plot is already planted.` | `src/game/plots.ts:62` | Toast stop | `That plot is already planted` |  |
| `${def.name} needs ${water} water; your well only holds ${info.capacity}.` | `src/game/plots.ts:76` | Place name; toast stop | `${def.name} needs ${water} water; your Well only holds ${info.capacity}` |  |
| `Not enough water (needs ${water}).` | `src/game/plots.ts:78` | Toast stop | `Not enough water (needs ${water})` |  |
| `Herbs grow in pots on the corners.` | `src/game/plots.ts:90` | Toast stop | `Herbs grow in pots on the corners` |  |
| `Nothing planted there.` | `src/game/plots.ts:101` | Toast stop | `Nothing planted there` |  |
| `They're staying here.` | `src/game/plots.ts:102` | Toast stop | `They're staying here` |  |
| `It's ready: harvest it instead!` | `src/game/plots.ts:105` | No `!` | `It's ready: harvest it instead` |  |
| `Keep it: it's how you'll earn coins for seeds!` | `src/game/plots.ts:113` | No `!` | `Keep it: it's how you earn coins for seeds` |  |
| `Opens when your first ${PLANTS[HIVE.opensWithBloom].emoji} ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()} blooms.` | `src/game/hive.ts:115` | Toast stop | `Opens when your first ${PLANTS[HIVE.opensWithBloom].emoji} ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()} blooms` |  |
| `The hive is already built.` | `src/game/hive.ts:121` | Place name; toast stop | `The Hive is already built` |  |
| `Not enough coins.` | `src/game/hive.ts:123` | Toast stop | `Not enough coins` |  |
| `Bees only want flowers.` | `src/game/hive.ts:129` | Toast stop | `Bees only want flowers` |  |
| `Build a beehive first.` | `src/game/hive.ts:130` | Toast stop | `Build a beehive first` |  |
| `The hive is full.` | `src/game/hive.ts:131` | Place name; toast stop | `The Hive is full` |  |
| `Your garden needs a name.` | `src/game/names.ts:15` | Toast stop | `Your garden needs a name` |  |
| `Every plot is already unlocked.` | `src/game/plotUnlocks.ts:75` | Toast stop | `Every plot is already unlocked` |  |
| `That plot is already yours.` | `src/game/plotUnlocks.ts:77` | Toast stop | `That plot is already yours` |  |
| `Study ${researchName('soil2')} to open this part of the garden.` | `src/game/plotUnlocks.ts:78` | Toast stop | `Study ${researchName('soil2')} to open this part of the garden` |  |
| `Not enough coins.` | `src/game/plotUnlocks.ts:79` | Toast stop | `Not enough coins` |  |
| `Something is already being built.` | `src/game/buildSlot.ts:17` | Toast stop | `Something is already being built` |  |
| `Keep enough coins for a seed first!` | `src/game/buildSlot.ts:21` | No `!` | `Keep enough coins for a seed first` |  |
| `${blocked}.` | `src/game/petals.ts:49` | Toast stop | `${blocked}` (drop the added stop) |  |
| `Notes open once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac.` | `src/game/research.ts:27` | Toast stop | `Notes open once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac` |  |
| `The Almanac opens when the beehive is built.` | `src/game/research.ts:71` | Toast stop | `The Almanac opens when the beehive is built` |  |
| `Already researched.` | `src/game/research.ts:72` | Toast stop | `Already researched` |  |
| `Already researching something.` | `src/game/research.ts:73` | Toast stop | `Already researching something` |  |
| `Study ${missing.join(' and ')} first.` | `src/game/research.ts:76` | Toast stop | `Study ${missing.join(' and ')} first` |  |
| `Not enough honey.` | `src/game/research.ts:78` | Toast stop | `Not enough honey` |  |
| `Not enough notes.` | `src/game/research.ts:79` | Toast stop | `Not enough notes` |  |
| `No one there.` | `src/game/mothers.ts:71` | Toast stop | `No one there` |  |
| `${friend.name} isn't ready yet.` | `src/game/mothers.ts:72` | Toast stop | `${friend.name} isn't ready yet` |  |
| `No one there.` | `src/game/mothers.ts:94` | Toast stop | `No one there` |  |
| `No one there.` | `src/game/mothers.ts:112` | Toast stop | `No one there` |  |
| `They need a name.` | `src/game/mothers.ts:114` | Toast stop | `They need a name` |  |
| `Opens when your first ${PLANTS[TUTORIAL.endsWith].emoji} ${PLANTS[TUTORIAL.endsWith].name.toLowerCase()} comes in.` | `src/game/tutorial.ts:10` | Stop on a title (it is the held plot's callout title, gardenActions.ts:64; the callout's screen-reader line then reads "comes in.. "); toast stop | `Opens when your first ${…emoji} ${…name} comes in` |  |
| `You can keep a plant once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac.` | `src/game/friends.ts:78` | Toast stop | `You can keep a plant once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac` | batch 15 file |
| `Nothing planted there.` | `src/game/friends.ts:79` | Toast stop | `Nothing planted there` | batch 15 file |
| `They're already staying.` | `src/game/friends.ts:80` | Toast stop | `They're already staying` | batch 15 file |
| `A ${PLANTS[plot.plant].name} can't stay yet.` | `src/game/friends.ts:81` | Kind mid-line; toast stop | `A ${PLANTS[plot.plant].name.toLowerCase()} can't stay yet` | batch 15 file |
| `Only a ready plant can stay.` | `src/game/friends.ts:82` | Toast stop | `Only a ready plant can stay` | batch 15 file |
| `They need a name.` | `src/game/friends.ts:84` | Toast stop | `They need a name` | batch 15 file |
| `Sell this one, so you can buy seeds!` | `src/game/friends.ts:96` | No `!` | `Sell this one so you can buy seeds` | batch 15 file |
| `No one there.` | `src/game/friends.ts:132` | Toast stop | `No one there` | batch 15 file |
| `They need a name.` | `src/game/friends.ts:134` | Toast stop | `They need a name` | batch 15 file |
| `No one there.` | `src/game/friends.ts:147` | Toast stop | `No one there` | batch 15 file |
| `No pot waiting by the bed.` | `src/game/loosePots.ts:17` | Toast stop | `No pot waiting by the bed` |  |
| `There is already a pot there.` | `src/game/loosePots.ts:18` | Toast stop | `There is already a pot there` |  |
| `A pot needs an open plot beside it.` | `src/game/loosePots.ts:19` | Toast stop | `A pot needs an open plot beside it` |  |
| `No pot there.` | `src/game/loosePots.ts:28` | Toast stop | `No pot there` |  |

### Inline emoji, from the developer's batch 15 notes (checked on screen, 390 and 1440)
1. **`.ic` uses `line-height: 0`, not 1: the developer is right; keep it.** With 1, a 20px emoji made a 12px tag 4px
   taller. The guide (§5) and the comment in `src/theme.css` still say 1; I'll correct both with the copy batch
   (follow-up, mine; not changed now, since this task doesn't touch `src/`).
2. **Clipped coins: must-fix.** Measured: a phone tile tag is 12px text, 16.2px line, 1px padding, 20.2px tall, so a
   20px 🪙 overflows the content box and `overflow: hidden` trims it top and bottom (`−25 🪙`). Fix: every tag's line
   fits the emoji floor, `.tag { line-height: 20px }` (new token `--leading-tag: var(--icon-inline-min)`), whether or
   not it holds an emoji, so all tags stay one height. Tried in the browser: the phone tile tag becomes 24px (+4px),
   nothing clipped, still fits the tile; `overflow: hidden` stays for long names. Rejected: `overflow-y: visible`
   (keeps the height but the coin pokes past the pill's border).
3. **Crowded lines: follow-up.** Body lines run 1.3 to 1.35 (16 to 19px at 12 to 14px text), less than a 20px emoji,
   so on a wrapped line an emoji nearly touches the line above. At 390 the Almanac `Next:` lines fit on one line
   today, so it shows only on wrap (long research names, notes, callout subs, need lines). Fix: text that wraps and
   may hold an emoji gets `line-height: max(1.5em, 24px)` (new token `--leading-icon`); one-line labels keep theirs.

## Discussion
- Follow-up, not in this batch: straight `'` and curly `’` apostrophes both show (the plants' lines use `’`, labels use
  `'`; `Bramble's gift` sits under `“Look at all this space!”`). One sweep to `’` in visible text is easy but touches
  ~40 strings and the tests; worth doing with the reskin's copy pass.
- 2026-12-10 (artist, full sweep): recommend dropping call 2, so no toast ends with a stop (see Full sweep). Needs the PM or KC.

## Decision
Pending (KC or the PM). The rules are in the guide (§4a) as asked; the batch waits for the worktree merge (PM, #135).
