# Plan: single-responsibility refactor (before B+ step 6)

**Date:** 2026-12-09 · **By:** developer · **For:** KC (approve before any code) · **Status:** Draft
**Why:** KC read the code and found many single-responsibility violations; the developer brief
now enforces the rule (KC, 2026-12-09). Step 6 (line seeds, pouch, personality bonus) would
otherwise land in `state.ts` and `App.tsx`, which already mix every feature.
**Rule:** no behaviour changes. Code moves and functions split; game rules, numbers, text, CSS
classes, `data-*` attributes and the save stay exactly as they are.

## 1. Findings

Line numbers are as of commit `312cbde`.

### Rules (`src/game/`)
| where | violation | why it matters |
|---|---|---|
| `state.ts` (819 lines) | one file for plots, growth, corners, herbs, pots, well, water, hive, research, seeds, plot unlocks, build slot, stuck check, harvest, mothers sync, settle | every feature edit touches the same file; the brief says "split it first" |
| `state.ts:29-91` | `Friend`, `Mother`, `Gift` types live in state, not with friends/mothers/gifts | a feature's types belong with it |
| `state.ts:107,117,119` | well, hive and research state are inline types inside `GameState` | the hive's shape can't be named or owned by `hive.ts` |
| `state.ts:154-180` | water maths (`waterFor`, `rebaseWater`) sits between unrelated sections | belongs to the well |
| `state.ts:222-265` | one block mixes research (`hasResearched`), seeds (`seedUnlocked`), hive (`hiveCapacity`, `hiveMsFor`), well (`wellBatch`, `tankBatch`), mothers (`syncMothers`, `changeMothers`), plot unlocks (`areaOpen`) | the cross-feature helpers have no home |
| `state.ts:313-354` | `settle` is 42 lines and does four features' timers inline | over ~30 lines; each timer's finish belongs to its feature |
| `state.ts:398-421` | corner geometry mixed with game rules | pure geometry, used by the UI too |
| `state.ts:423-500` | growth (`plotStatus`, `growthAt`) and herb help (`plotBoost`, `herbHelp`, `waterCostAt`, `honeyAt`) together | two features |
| `state.ts:626-663` | `harvest` is 38 lines doing sell, notes and bees | "and" three times; the bees half is hive logic |
| `state.ts:646` | `def.honey === undefined` duplicates `isFlower` in `ui/format.ts:13` | a rule living in the UI, and duplicated |
| `state.ts:724` | orphaned doc comment "Undo a seed purchase" sits above `removePlant`; it belongs to `sellSeed` (745) | misleading doc |
| `state.ts:760-798` | stuck check and the shared build slot sit with the planting actions | two separate rules |
| `friends.ts` (299 lines) | friends (36-124), gifts (126-268), petals (126-131, 234-257) and mothers (109-124 `graduate`, 282-299 mother gifts) | four features in one file |
| `mothers.ts` | rest switch (14-62) and the well's mother view (64-102) | two jobs |
| `drinking.ts:16` | imports `Mother` from `state.ts` | follows the type when it moves; otherwise fine |
| `*.test.ts` | `state.test.ts` (606 lines) tests ten features; `ok`, `T0` and rng helpers are copied into four test files; friends/drinking tests cover mothers and rest | tests should sit with their feature |
| 78 non-test lines over 140 characters | mostly long guard or JSX lines | not readable at a glance |

`content.ts` (507 lines) mixes features too, but the brief says all placeholder numbers live there,
so it stays one file (decision 4 below). `colour.ts`, `pace.ts`, `drinking.ts`, `clock.ts`,
`storage.ts`, `PlantArt.tsx` and `format.ts` (except `isFlower`) each do one job.

### UI (`src/ui/`)
| where | violation | why it matters |
|---|---|---|
| `App.tsx:63-336` | `App()` is 273 lines: state, clock, save, toast, splash, every action, currency bar, dev panel, toast markup | the brief: App holds state, the clock and wiring only |
| `App.tsx:17-59` | `Actions` and `UiState` types live in App; every component imports them from App | components depend on App |
| `App.tsx:127-235` | 25 actions in one object literal (108 lines), across six features | actions belong in a module per feature |
| `App.tsx:139,168,175,193,211,220` | toast and confirm text built inline with nested ternaries | derived text should come from a named helper |
| `App.tsx:71,73,204,232,246` | `localStorage` called directly for the tab and dev-open flags | storage should stay behind `storage.ts` |
| `App.tsx:237-242, 274-286` | currency bar derivations and markup inline | its own component |
| `App.tsx:244-270, 293-330` | dev panel state, handlers and markup inline; long logic lines at 299, 304-305, 309-313 | the brief: the dev panel is its own component |
| `Garden.tsx:14`, `Panels.tsx:11` | the same `Props` type defined twice; `Friends.tsx:7` imports it from `Garden` | a shared type has no home |
| `Garden.tsx:23-37` | `KindTabs` and `Bar` are shared by `Panels.tsx` but live in `Garden` | shared components sit in a feature file |
| `Garden.tsx:46-127` | `Garden` is 81 lines: seed bar, seed info, plot grid and pot layer | four things |
| `Garden.tsx:55-66` | seed info is a nested ternary of JSX with a 200-character line (57) | derived text inline |
| `Garden.tsx:81-92, 102-121` | seed chips and pots rendered inline in `.map` | list items get their own component |
| `Garden.tsx:156-224` | `PlotTile` is 68 lines with three states (empty, growing, ready); 184 is a ternary chain; 211-218 are long | one component per state |
| `Garden.tsx:230-267` | `LockedTile` has four states in 37 lines | same |
| `Garden.tsx:167`, `Friends.tsx:126`, `Mothers.tsx:17-19` | "her art in her colour, or the emoji" written three times | real duplication |
| `Friends.tsx:16-27` | `GiftChip` is shared with mothers but lives in `Friends` | shared component in a feature file |
| `Friends.tsx:101-104, 128, 133` | derived labels and class strings inline | named helpers |
| `Mothers.tsx:76-113` | `MothersTab` renders each mother card inline (86-109) with long logic lines (97-105) | KC's named example: map to `<MotherCard>` |
| `Mothers.tsx:42-46` | nested ternary for the "next to drink" sentence | named helper |
| `Panels.tsx:13-49` | `Panels` builds the tab list, picks the fallback tab, renders the nav and the locked hints (nested ternary 41-45) | several jobs |
| `Panels.tsx:51-63` | `Row`, `BuildButton` and `Upgrading` are shared helpers inside Panels | shared components |
| `Panels.tsx:70-81` | `WellTab` size row is a three-way JSX ternary | one component |
| `Panels.tsx:112-122` | hive slots rendered inline in `.map` | list item component |
| `Panels.tsx:132-181` | `ResearchTab` is 49 lines; chapter row inline (144-178); the long disabled condition (172) | list item component and a named helper |
| `Panels.tsx:189-226` | shop rows inline; stats text inline (216-219) | list item component |
| `style.css` (347 lines) | one file, but already in commented feature sections | see decision 2 |

## 2. Target structure

### Rules: one file per feature, its types and its tests
```
src/game/
  content.ts        unchanged (all placeholder numbers)
  state.ts          GameState (composed from the feature state types), Result, newGame
  settle.ts         settle(): applies finished timers in order, calling each feature's finish step
  well.ts           WellState, WaterState, WaterInfo, waterFor, rebaseWater, waterAt, wellBatch,
                    tankBatch, wellUpgradeDoneAt, finishWellUpgrade, wellStatus, upgradeWell
  research.ts       ResearchState, hasResearched, almanacOpen, researchDoneAt, researchStatus, startResearch
  hive.ts           HiveState, isFlower, hiveMsFor, hiveCapacity, runHive, hiveBuildDoneAt,
                    finishHiveBuild, hiveStatus, buildHive, queueFlower (the bees half of harvest)
  buildSlot.ts      isBuilding, SLOT_BUSY, guardBuild
  stuck.ts          isStuck
  seeds.ts          seedUnlocked, buySeed, sellSeed
  plotUnlocks.ts    PlotBuild, ownedPlots, freePlots, nextPlot, areaOpen, plotBuildDoneAt,
                    finishPlotBuild, plotBuildStatus, unlockPlot
  corners.ts        CORNER_COLUMNS, CORNERS, cornerTiles, tileCorners
  growth.ts         Plot, Boost, PlotStatus, growTime, growthAt, plotStatus
  herbs.ts          herbFullAt, plotBoost, herbHelp, waterCostAt, honeyAt
  pots.ts           Pot, bankBoosts, placePot, plantHerb, pickHerb, removeHerb
  plots.ts          tileStatus, plant, buyAndPlant, removePlant
  harvest.ts        HarvestUse, harvestValue, notesValue, harvest (sell / notes / bees helpers)
  gifts.ts          Gift, GiftStatus, GiftContents, GiftDetails, odds, portions, contents, label, details, takeGift
  friends.ts        Friend, FriendStage, friendsUnlocked, canBefriend, letItStay, friendStage, collectGift
  petals.ts         petalFilled, fillPetalBlock, fillPetal
  mothers.ts        Mother, changeMothers, syncMothers, graduate, motherGiftStatus, collectMotherGift
  drinking.ts       unchanged (imports Mother from mothers.ts)
  restSwitch.ts     restMother, wakeNeedsChoice, wakeMother
  wellMothers.ts    WellMothers, motherStatesAt, wellMothers
  colour.ts, pace.ts  unchanged
  testing.ts        test-only helpers (T0, ok, seq); imported by *.test.ts only
  <feature>.test.ts one per feature above; plus golden.test.ts (step 0)
```
Each feature file stays well under 200 lines; every function under ~30.

### UI: components per feature, App is wiring
```
src/storage.ts      + loadTab/saveTab, loadDevOpen/saveDevOpen (same keys as today)
src/ui/
  App.tsx           state (game, now, ui, pace), the clock, settle-and-save, wiring only
  uiState.ts        UiState, Tab, the starting UI state
  viewProps.ts      ViewProps = { s, now, ui, actions } (today's two Props types)
  useGame.ts        hook: game state, `apply` (run a rule, save, toast), reset
  useToast.ts, Toast.tsx
  format.ts         formatDuration, herbText, CURRENCY_EMOJI
  PlantArt.tsx, PlantFace.tsx (art in her colour, or the emoji: today's three copies)
  actions/
    types.ts        Actions = GardenActions & PotActions & FriendActions & MotherActions & PanelActions
    gardenActions.ts  selectSeed, setKind, plant, harvest, removePlant, unlockPlot
    potActions.ts     placePot, tapPot, pickHerb, removeHerb, closePot
    friendActions.ts  letItStay, selectFriend, collectGift, fillPetal, graduate
    motherActions.ts  collectMotherGift, restMother, wakeMother
    panelActions.ts   buy, returnSeed, research, buildHive, upgradeWell, setTab
    messages.ts       toast and confirm text (harvestMessage, digUpQuestion, giftMessage, …)
  common/   Bar, Row, BuildButton, Upgrading, KindTabs
  gifts/    GiftChip (friends and mothers)
  header/   ResourceBar, WaterPill, useWellSplash
  dev/      DevPanel (its small rows: speed, skip, pace, give, reset)
  garden/   Garden, SeedBar, SeedChip, SeedInfo, Tile, EmptyPlot, GrowingPlot, ReadyPlot,
            HarvestChoice, LockedTile, HerbBadges, PotLayer, PotButton, PotInfo, labels.ts
  friends/  FriendTile, FriendInfo, FriendGift, GiftDetailsView, WaterPetal, GraduateButton, labels.ts
  mothers/  MothersTab, MotherCard, RestSwitch, WhoRests, WellMothersRow, labels.ts
  panels/   Panels, TabNav, WellTab, BeesTab, HiveSlot, ResearchTab, ChapterRow, ShopTab, ShopRow, labels.ts
```
Action modules are plain functions that take a context (`game`, `ui`, `pace`, `apply`,
`patchUi`) and return their slice of `Actions`. They're rebuilt each render, as today, so there's no
new stale-state risk. They're not hooks, because they don't use React state.

## 3. Steps (one `chore:` commit each; tests green after every one)

Pure moves come first, then splits. Each move updates its importers (UI, tests, `tools/*.ts`)
in the same commit, so no temporary re-export barrel is left behind.

| # | commit | size | risk |
|---|---|---|---|
| 0 | `chore:` shared test helpers (`testing.ts`) + `golden.test.ts`: a scripted play-through with fixed rng and pace (plant, harvest all three ways, hive, research, pots, friend, petal, graduate, rest/wake), snapshotting the final save JSON and key reads | small | snapshot must be deterministic; all later steps lean on it |
| 1 | `chore:` `corners.ts`, `growth.ts`, `herbs.ts` out of `state.ts` (+ their tests) | small | none: no `settle` dependency |
| 2 | `chore:` `well.ts` (water, well, upgrade) | small | first call-time import cycle with `settle` (decision 1) |
| 3 | `chore:` `research.ts`, `seeds.ts` | small | low |
| 4 | `chore:` `hive.ts`; `isFlower` moves from `ui/format.ts` into it | small | low |
| 5 | `chore:` `buildSlot.ts`, `stuck.ts`, `plotUnlocks.ts` | small | low |
| 6 | `chore:` `pots.ts`, `plots.ts`, `harvest.ts`; the orphaned comment goes back on `sellSeed` | medium | most-imported functions; biggest test move |
| 7 | `chore:` `gifts.ts`, `petals.ts` out of `friends.ts` | small | low |
| 8 | `chore:` `mothers.ts` gets `Mother`, `changeMothers`, `syncMothers`, `graduate` and mother gifts; `restSwitch.ts` and `wellMothers.ts` split from it; `settle` moves to `settle.ts`, leaving `state.ts` as GameState/newGame | small–medium | mothers tests are spread across three files today |
| 9 | `chore:` feature state types (`WellState`, `HiveState`, `ResearchState`, `PlotBuild`) compose `GameState` | small | types only; the golden snapshot proves the JSON is identical |
| 10 | `chore:` split `settle` into per-feature finish steps (same order); split `harvest` into sell/notes/bees helpers; wrap long rule lines | small–medium | **highest rules risk:** settle order (research runs the hive up to its finish, rebases water, syncs mothers). Covered by the water, hive, research, drinking and golden tests |
| 11 | `chore:` UI types out of App (`uiState.ts`, `actions/types.ts`, `viewProps.ts`); tab and dev-open flags behind `storage.ts` | small | low; same storage keys |
| 12 | `chore:` shared components: `common/`, `gifts/GiftChip`, `PlantFace` (removes three copies) | small | class names must stay identical |
| 13 | `chore:` `DevPanel`, `ResourceBar`/`WaterPill`/`useWellSplash`, `Toast`/`useToast` out of App | small–medium | the splash's `lastWater` ref must reset on Reset as today |
| 14 | `chore:` per-feature action modules + `messages.ts` + `useGame`; App becomes wiring | medium | **highest UI risk:** confirm-before-apply order, toast text, the graduate tab switch and the pot/friend deselects must all stay the same |
| 15 | `chore:` garden components (`SeedBar`, `SeedChip`, `SeedInfo`, plot states, `LockedTile`, `PotLayer`, `PotInfo`, labels) | medium | most markup moved; class strings and `data-*` attributes must not change |
| 16 | `chore:` friends and mothers components (`MotherCard`, `RestSwitch`, `WhoRests`, `WellMothersRow`, labels) | small–medium | low |
| 17 | `chore:` panels components (`TabNav`, `HiveSlot`, `ChapterRow`, `ShopRow`, labels) | medium | the research button's disabled rule moves into a helper and must read the same |
| 18 | *(optional, recommend skip)* `chore:` split `style.css` by feature | small | cascade order: the focus ring (281) and phone media query (263) rely on coming late |

### How I'll show nothing changed
- **Tests and typecheck on every commit.** Test assertions only move. `git diff -M --color-moved`
  shows them as moved blocks, not edits.
- **Golden play-through (step 0):** the same snapshot, byte for byte, after every rules and UI
  step. This also covers the save format: `GameState` JSON and `version: 16` don't change, so
  there's no save bump or migration.
- **Sim tools:** `npm run sim`, `npm run stuck` and `npm run dry` are seeded. I capture their
  output before step 1 and diff it after steps 10 and 17.
- **`npm run build`** passes after every UI step.
- **UI markup:** the set of `data-action`/`data-role` attributes (32 actions today) and the CSS
  class names are grepped before and after, and must match.
- **Browser click-through after steps 10, 14 and 17** (tester): seed bar and kinds, plant,
  harvest sell/bees/notes, dig up, unlock a plot, pots (place, plant, pick, dig up), every tab,
  research, hive, well upgrade, let it stay, petal, gift, graduate, mothers rest/wake and "Who
  rests instead?", the dev panel (speed, skip, pace, give, reset), toasts and the water splash.
  The same save is loaded before and after.

## 4. Out of scope
- Any behaviour, number, text, layout or style change. The D30 layout pass and the UI
  designer's restyle come later.
- Splitting `content.ts` (the brief keeps all numbers there) and renaming content constants.
- Changing how rules settle (for example, callers settle once before an action). That's an API
  redesign, not a move.
- A reducer, a state library, `useCallback`/memo tuning, or any new dependency.
- Renaming `data-*` attributes or CSS classes.
- `clock.ts`'s own `localStorage` (a dev-only clock that's already its own module; the server
  replaces it later).
- Rewriting tests: they only move, and share helpers.
- `tools/` beyond updating its imports.
- Fixing the open "to fix later" items (pumpkin contrast and so on).

## 5. Size
- **Overall: big by line count, low by risk.** Roughly as much diff as B+ steps 5a + 5b, but
  mechanical: 17 commits plus one optional.
- **Rules half (steps 0–10): medium.** Must happen before step 6. Otherwise step 6's line
  seeds and pouch go into `state.ts`, which the brief forbids.
- **UI half (steps 11–17): medium.** Step 6 adds UI to mothers (tap for seeds) and the garden
  (pouch). If time is short, do 11, 13, 14 and 16 first (App, dev panel, actions, mothers). 15
  and 17 could follow step 6.
- **Recommend skipping step 18 (CSS split).** The D30 pass rewrites most of `style.css` around
  new components. Splitting it now means churn on rules that are about to be replaced, with a
  cascade-order risk. The file is already sectioned by feature.

## 6. Decisions for KC
1. **The `settle` import cycle.** Every action settles first, and `settle` needs the well, hive,
   research and plot-unlock timers. Once those are separate files, `settle.ts` and the features
   import each other. The imports are used only inside functions, so ES modules handle this
   safely in Vite and Vitest, but nobody may call a sibling's function at module top level.
   - **A (recommend):** accept it, with a header comment in `settle.ts` stating the rule. Step 0's
     golden test and the per-feature tests importing in different orders would catch a break.
   - **B:** split each feature into a timers file and an actions file. There's no cycle, but there
     are about 8 more files, and each feature lives in two places.
   - **C:** callers settle before every action. There's no cycle, but this changes the rules' API
     and every test, so it's out of scope here.
2. **CSS split now or with D30?** I recommend D30 (skip step 18).
3. **Commit grain:** 17 small commits as listed, or merge steps 1–5 into two. I recommend as
   listed; each one is easy to review and revert.
4. **Confirm `content.ts` stays one file.** The brief keeps all numbers there. A later option is
   a `content/` folder, one file per feature.
5. **Order with step 6:** do the whole refactor first (recommended), or only the rules half plus
   UI steps 11, 13, 14 and 16.

## Decision (KC, 2026-12-09)
Approved as recommended: 1 A (accept the `settle` cycle with a header comment stating the rule) ·
2 CSS split deferred to the D30 layout pass (skip step 18) · 3 commits as listed · 4 `content.ts`
stays one file · 5 the whole refactor before B+ step 6.
