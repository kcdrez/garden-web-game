# Phase 2 visual items (KC playtest, 2026-12-10)

**Question:** KC's phase-2 playtest notes ([playtest-2026-12-10.md](../playtest-2026-12-10.md), "Phase 2") that are about
how things look and move: the keep heart, the Pollinate button's colour, the Move button's icon, the Meadow's scrolling,
the partner list, herb pots, and progress-bar motion.
**KC's direction (verbatim, abridged):** "Keep this <plant> heart color is inconsistent with the other one in the seeds
packet … Same on the what's their name prompt and button … Maybe add that heart to a plant plot" · "Pollinate button
outline is pink like gifts" · "Move to the meadow button emoji full height of button" · "just the container should
scroll not the whole page, right? And/or garden needs sticky" · "'Pollinate Teacup with:' does this need its own visual
container?" · herb pots "visually busy … tooltips fight … yellow lines … progress circle" · "Add animation to progress
bars … Like bootstrap".
**Inputs:** the game designer's [phase-2 proposal](../proposals/2026-12-10-phase2-friends-herbs.md), items 3 (pollinate
while asleep) and 6 (herb pots); the [UI libraries plan](../plans/2026-12-09-ui-libraries.md).
**Status:** proposals only. No edits to `src/` or the style guide (another artist session is spot-checking phase 1).
**Mockups:** [phase2-visual.html](mockups/phase2-visual.html) (all items on the real tokens; render with
[phase2-render.cjs](mockups/phase2-render.cjs)). Phone first; item 4 is desktop-only.

## Summary
1. **Two shared patterns fix four notes.** One drawn rose heart for keeping (and on the ready tile while keeping is
   new), and one leading-icon slot for every two-line button.
2. **Rose means "keeping, and what a kept plant is."** Pollinate becomes a plain sticker with 🐝. The partner list gets
   one box, with sleeping partners shown blocked. On desktop only the place panel scrolls.
3. **Herb pots follow the designer's placing mode.** Outside the mode the bed shows only real pots; a growing pot gets
   a green ring. Progress bars get a slow glint, not stripes, because stripes already mean "going to seed".

## Decisions for KC
| # | Item | Options | Recommended | Size |
|---|---|---|---|---|
| 1a | Keep heart colour | A drawn rose heart everywhere · B 💛 everywhere | **A** | small |
| 1b | Heart on the plant | C on the ready tile while keeping is new · D always on keepable ready tiles · none | **C** | small |
| 2 | Pollinate colour | A plain sticker · B bee gold · C gifts leave rose | **A** | small |
| 3 | Move button icon | A leading slot (builder pattern) · B big icon left-aligned | **A** | small |
| 4 | Long Meadow (desktop) | A only the panel scrolls · B fix sticky + sticky rail | **A** | small–medium |
| 5 | Partner list | A one box holds question + faces · B plain legend, no box | **A** | small |
| 6a | Herb pots on the bed | A calm bed + 🪴 placing mode (designer B) · fallback B: Herbs tab only, no dim ＋ | **A** (B if KC rejects the mode) | small–medium |
| 6b | Growing pot timer | green progress ring · none | **ring** | small |
| 7 | Progress-bar motion | A slow glint + smooth fill · B moving stripes · C breathing tip | **A** | small |

---

## 1. The keep heart
![keep heart](mockups/phase2-1-keep-heart-phone.png)

**What the player sees today.** Two hearts for one idea. The packet and the seed card show the **drawn rose heart**
(`src/ui/garden/KeepMark.tsx:8`, `src/style.css:644`). Everything else uses the **yellow 💛 emoji**:
- the Keep button (`src/ui/garden/LetItStayButton.tsx:11`)
- the name step's title and button (`src/ui/garden/NameFriendStep.tsx:16–17`)
- the toast `💛 Meet Pip` (`src/ui/actions/messages.ts:32`)

The style guide records the split on purpose (§5 icon table rows "Keep" and "Can be kept"). In play it reads as two
different things.

**A (rec.): the drawn rose heart everywhere.** It replaces 💛 on the Keep button, the name-step title, the name-step
button and the toast.
- On a rose button (Keep, the name step's Keep), the heart sits on a **cream disc**. This is the `--mark-inline`
  pattern: a 30px `--color-surface` disc with a hairline edge. Rose on rose would vanish.
- On cream or rose-soft, the heart stands alone.
- On the dark toast, it sits on the same disc.
- Contrast: cream disc on rose 5.7:1; rose heart on cream 5.7:1; on rose-soft 4.8:1 (needs 3:1 for UI shapes).
- The ink edge keeps it readable under every colour-blindness type, and the words always say "keep".

**B: 💛 everywhere.** The packet goes back to the emoji. Rejected as the recommendation because the drawn heart replaced
the emoji on purpose (#165: the emoji couldn't be centred, and yellow on the yellow packet read weakly).

**On the plant (KC's "visual link").** Today the ready tile carries ✓ Ready (top-right), the bob and the tag.
- **C (rec.):** while keeping is new, a ready tile of a keepable kind shows the heart disc (24px, heart 14px) in its
  **top-left** corner. That is where a kept plant's 💧 petal goes later; a ready crop has nothing there. Keeping is
  "new" from when it opens (D103) until you keep your first plant, the same span as the `New` keep line in the
  popover. The tile's label adds ", can be kept". After that the mark retires; the packet heart and the Keep button carry on.
- **D:** the same mark, always. The link is clear, but a bed of ready radishes would wear 12 hearts next to 12 ✓ Ready pills.
- In the popover, A already puts the heart on the Keep button and the name step. No extra heart in the popover head.

**Taps:** unchanged. Keep = 3 (plot, Keep, Keep).

**Style-guide rule to add:** "The keep heart is one drawn rose heart with an ink edge, never 💛. On a rose or dark
surface it sits on a cream `--mark-inline` disc. While keeping is new, a ready keepable tile shows it top-left
(`--mark-corner` size, heart 14px)." Update the §5 icon table: the Keep row becomes the drawn heart, and the "Can be
kept" row merges into it.

---

## 2. Pollinate: what rose means
![pollinate](mockups/phase2-2-pollinate-phone.png)

**Today.** `button.sub.pollinate` has a rose edge and a rose shadow (`src/style.css:1151`). Rose is also:
- the gift ring (`src/style.css:453`) and the gift line (`:293`)
- the pollen chip (`:874`)
- the Keep and Move buttons, the name pill and the voice bubble

Directly under "Fern's gift", the rose Pollinate reads as part of the gift.

**A (rec.): a plain sticker.** Pollinate gets an ink edge and the standard lift like every secondary action. 🐝 goes in
the leading slot (item 3).
- Rose then has one meaning: **keeping a plant, and what a kept plant is**: the name pill, the gift ring and line, and
  the Keep and Move buttons.
- The pollen chip stays rose. It sits in the gift's slot and says the gift is skipped.
- Blocked state (designer item 3, D144): disabled-bg with a dashed edge, a grey 🐝, and the subline `Wake Fern first`.

**B: bee gold** (accent-soft fill, accent-text edge; the go-to-seed family). It has a story: "the bees make new
plants". But gold already means ✓ Ready and a ripe gift, so this swaps one confusion for another.

**C: gifts leave rose.** The ring and line turn gold, and rose stays on every kept-plant action, including Pollinate.
This is a bigger re-spec of the tile marks (#138, #176). Size: medium.

**Style-guide rule to add (§1 Friends):** "`--color-friend` (rose) marks keeping and a kept plant's own things: its name,
its gift, Keep, Move to the Meadow. Actions that *use* a kept plant (Pollinate, Take seeds, Rest) are plain stickers;
their icon carries the meaning."

---

## 3. "Move to the Meadow": icon at full height
![move button](mockups/phase2-3-move-button-phone.png)

**Today, three patterns for "icon + label + subline":**
- builders put 👷 in a 34px slot spanning both lines (`.build-who`, `src/style.css:265`, #128)
- Keep uses `icon-row`, with a text-sized icon left-aligned (`src/style.css:277`)
- Move puts 🌳 inline in the label line (`src/ui/friends/GraduateButton.tsx:6`)

**A (rec.): one leading slot for every two-line button with an icon.** Use the builder's slot: `--icon-build` 34px,
glyph 30px, `grid-row: span 2`, gap `--space-4`, with the icon and words centred as a pair. It applies to 👷 builds,
♥ Keep (on its disc), 🌳 Move, 🐝 Pollinate and 🪴 Pick up pot. `icon-row` retires.

**B: a big icon, left-aligned** (Keep's layout, but with a bigger icon). It works, but it is the second of two patterns,
and on a 400px panel the words drift left.

**Rule to add (§4 Buttons):** "A button with a subline and an icon puts the icon in the leading slot (`--icon-build`,
spanning both lines); the icon + words pair is centred. One-line buttons keep the icon inline at `--icon-inline`."

---

## 4. A long Meadow (desktop)
![meadow scroll](mockups/phase2-4-meadow-scroll-desktop.png)

**Today, at 1280×800 with 7 kept plants:**
- The page is 1094px tall, so the whole page scrolls.
- The scene is meant to be sticky (§7 Layout), but its `top` is `--control-h-primary + 2 × --space-5`, about 76px
  (`src/style.css:212`). The top bar is 138px at 760–1365px (the helper chips take a second line). **The bed's top row
  slides under the bar.** This is a bug in its own right; the other spot-check session should log it.
- The rail scrolls away too, so Seeds and Well leave the screen.
- A long partner list or an open popover makes it worse.

Phone and tablet are fine: each place is its own room, and only the room scrolls between the sticky top bar and the
fixed tab bar.

**A (rec.): only the panel scrolls (≥1200px).**
- The page is exactly the window height (`100dvh`).
- The top bar, the scene and the rail never move.
- The place panel is the one scroll container: `overflow-y: auto; overscroll-behavior: contain`, with
  `scrollbar-gutter: stable` so content doesn't shift when it overflows.
- Wheel, touch and keyboard (it gets `tabindex="-1"` and is focused when a place opens) all scroll it.
- Popovers anchored in the Meadow still work: Radix portals to the body and re-positions on scroll.
- **Pushback on the alternative "scroll only the Meadow field":** a scroll area nested inside a page that scrolls is a
  thumb trap on touch screens and hides the field's lower half. No.

**B: keep page scroll and fix stickiness.** Set the scene's and rail's `top` to the bar's real height (a token
`--topbar-h`, set per breakpoint). This is a smaller change, but the bar's height changes with the helper chips and the
window width, so the token has to track three heights. It is fragile.

**Rule to add (§7 Desktop):** "At ≥1200px the page never scrolls. The top bar, scene and rail are fixed in place; the
place panel scrolls inside itself (`overscroll-behavior: contain`) and keeps its scroll position per place until you
leave the place."

---

## 5. "Pollinate Pebble with:": its own container?
![partner picker](mockups/phase2-5-partner-picker-phone.png)

**Today** (`src/ui/pairing/PartnerPicker.tsx:16–21`): a rose box holding only the title (`DetailsBox` with no children),
then the face grid *outside* it, then Cancel. The question and its answers look like two unrelated pieces.
"Who rests instead?" (`src/ui/mothers/WhoRests.tsx:18–27`) has the same split.

**A (rec.): one box holds the question and the answers.**
- Surface box, border edge (`.details-box`), title `🐝 Pollinate Pebble with:`, the face grid inside it, Cancel below it.
- Not rose: this is a bee action (item 2 A).
- Sleeping partners (designer item 3) come last: disabled-bg, dashed edge, the face greyed, their 😴/🌙 disc
  top-right, and the subline `Wake first`. A tap shakes it and says `Wake Puddle first` (D144).
- "Who rests instead?" gets the same box.
- At 360px the box padding drops to `--space-4` so the four faces keep 70px each. With 5+ partners the grid wraps to a
  second row; it never scrolls sideways.

**B: a plain legend line over the grid, no box.** The lightest option, but the popover then has a voice bubble, a
legend and a grid floating together, and the step doesn't read as one choice.

**Taps:** pollinate = 3 (plant, 🐝 Pollinate, partner), unchanged.
**Rule to add (§4 Details):** "A pick-one step inside details (partner, who rests) is one `.details-box`: the question as
its title, the choices inside, and Cancel under the box. Choices that can't be picked stay in the grid, last, blocked,
with their reason."

---

## 6. Herb pots
![herb pots](mockups/phase2-6-herb-pots-phone.png)

**Today** (`cornerView.ts:12–23`, `PotLayer.tsx`, `PotSpot.tsx`, `MakePotCorner.tsx`), checked in the build:
- **A saved pot puts ＋ marks on every corner, on every tab.** With 1 pot waiting the phone bed showed 19 corner marks.
  Corners with no open plot beside them show as dim ＋.
- **The hover tip and the popover stack** (seen at 1280: "Make a pot here · −150" above the open 🪴 Herb pot popover).
  The CSS `[data-tip]:hover::after` (`src/style.css:222`) doesn't know a popover is open. It is also hover-only, which
  the guide already bans.
- **The yellow lines** are `.plot.touched` (`src/style.css:339`): the same 3px accent outline as the "tile target glow"
  and close to the ✓ Ready ring. They read as "ready" or "look here", not "this herb helps these".
- **A growing pot** is a 🌱 on terracotta with no timer; you have to tap it. The full pot gets a 3px green ring
  (`src/style.css:519`).
- Pots and ＋ marks are 38px (`src/style.css:512`), under the 44px tap target.

**A (rec.), following the designer's Option B (placing mode):**
- **Outside the mode:** the bed shows only real pots (and one being made). No ＋ and no dim corners. The `1 🪴 pot
  waiting` chip stays under the bed and gets a `Place` action.
- **Entering the mode** (designer: the Herbs tab, the waiting chip, and an herb seed's `Need a 🪴 pot` line): a mode bar
  appears above the bed. It is a primary-soft strip with a primary edge, `🪴 Place a pot · tap a ＋`, and a `Done`
  button (44h). Esc and tapping outside the bed also leave the mode.
- **In the mode:** a ＋ appears only on corners that touch an open plot. Dim corners never show.
- **Tapping a ＋ previews it.** The plots it would help get a primary-soft 2px inner edge, a soft leaf wash, and the
  herb's icon small in the corner. A second tap on the same ＋ places the pot (or opens `🪴 Make herb pot`).
  - The preview **replaces the yellow outline everywhere**: a selected pot's popover uses it too. Accent outlines are
    left for "look here" glows.
  - Colour isn't the only signal: the edge plus the herb icon show which plots are helped.
- **No hover tips on pots or ＋.** The preview and the popover say it all, so nothing can stack.
- **The herb popover** states its help in one line (designer): `🌿 Plots beside it grow 1.5× faster`.
- **The waiting chip:** always `1 🪴 pot waiting`, never "pot" without 🪴 (designer rule).

**Growing ring (6b, rec.).** A growing pot wears the gift mark's conic ring (`src/style.css:453`) in **primary green**:
3px, `--p` = growth, border track, with an ink hairline outside. When it fills, it becomes today's full-pot green ring,
so the finished state is the ring completing.
- Contrast: green 5.7:1 against the cream gap, 3.8:1 against the track.
- The pot's label already says "growing, helps in 39 minutes".
- Reduced motion: the ring jumps once a second like the bars (no glint on rings).

**Tap target:** give pots and ＋ a 44px hit area (`::before` inset −3px) and keep the 38px drawing.

**Fallback B (if KC rejects the mode; designer A):**
- Outside the Herbs tab the bed is just as calm.
- On the Herbs tab only useful ＋ show (no dim ones). A waiting pot no longer lights up other tabs; the chip jumps to Herbs.
- The tile preview, no hover tips, and the growing ring all stay the same.

**Taps:** set a waiting pot = 3 in the mode (chip, ＋ preview, ＋ again). That is one more than today's 2; the extra tap
buys the preview and a calm bed. Hidden one tap away: every ＋.

**Rule to add (§4 Herb pot):** "Corner ＋ marks exist only in the 🪴 placing mode, only where a pot would touch an open
plot. A herb's reach is shown as the preview edge + herb icon on the plots, never an accent outline. Pots and ＋ have no
hover tips. A growing pot shows a primary progress ring (`--mark-corner-ring` width)."

**Aside, seen while checking:** on phone the kind tabs with Herbs scroll sideways (the "Veggies" tab is cut off), which
breaks the "never sideways" rule (§7). This is for the other spot-check session or the bug log.

---

## 7. Progress bars that look alive
![progress bars](mockups/phase2-7-progress-phone.png)

**Today:**
- `Bar` (`src/ui/common/Bar.tsx`) and `ProgressLine` set a width once a second, with no transition.
- They appear on growing tiles, the details bars, the Almanac, the Hive slots, the gift chip and the helper chips.
- On an hours-long timer the fill doesn't move visibly at all.
- Diagonal stripes **already mean "going to seed"** (`.bar.seed`, `src/style.css:1534`, D76).

**Libraries.** None of our options helps here. Radix (adopted for overlays) has a `Progress` primitive, but it only
gives `role="progressbar"` and values, no animation. Bootstrap's animated stripes are about 6 lines of CSS. This is our
own CSS either way, and that's fine.

**A (rec.): a slow glint plus a smooth fill.**
- A soft light band (white at 55% → transparent, 40% of the fill's width) passes along the fill once every 2.4s, on
  `--dur-bob`'s beat. All bars stay in sync, so a bed full of timers breathes together instead of flickering.
- The fill eases `width 1s linear` between ticks, so short timers visibly creep.
- It runs only on running timers. Ready, paused (⏸) and blocked bars stay still.
- It is drawn as a transformed pseudo-element, which costs almost nothing.
- **Reduced motion:** no glint and no easing; the fill steps as it does today.
- It never flashes (less than once a second, low contrast).

**B: moving stripes (Bootstrap; KC's reference).**
- Stripes already mean "going to seed". Using them everywhere would erase the seed head's signal, or the seed bar would
  need a new look.
- A full bed of 12 scrolling bars becomes the busiest thing on screen.
- Reduced motion: stripes stay, without moving.

**C: a breathing tip.** A cream bead at the fill's end gently swells on the same beat. It marks "now" quietly, but tile
bars would need 2px more height and the gift chip's 3px line can't hold a bead.

**Rule to add (§6 Motion table):** "Progress fill, running: `width` 1s linear; a glint sweeps once per `--dur-bob` (2.4s,
ease-in-out, all bars in sync); never on ready, paused or blocked bars. Reduced motion: neither." New token:
`--dur-glint: var(--dur-bob)`.

## Discussion
- The "Pollinate" blocked state and the sleeping partners follow the game designer's item 3 A. If KC picks the
  designer's 3 B (wake and pollinate in one flow), the sleeping faces stay tappable and lose the dashed look.
- If KC picks designer item 2 C (one "Resting" state), the 😴 disc in item 5's sleeping face becomes 🌙 only.

## Decision
**KC, 2026-12-10: all items as recommended** (D151, recorded by the PM; [decision log](../open-questions.md)): 1a A, 1b C,
2 A, 3 A, 4 A, 5 A, 6a A (with the designer's placing mode, D147 item 6), 6b the ring, 7 A.
- On item 5, KC asked why sleeping plants can't pollinate. The answer is the designer's item 3: pollinating plants keep
  their seat and drink Water while their gifts pause, so the Water is the price of a seedling, and letting resting
  plants pollinate would make "rest them, then pollinate" the solved pick. The recommendation stands unless KC objects.
- The designer's item 2 went to one rest state (D148), so the sleeping partner's disc is 🌙 only; its word is open (#84).
- Item 4 supersedes bug #189's sticky fix at ≥1200px.

**Artist calls, 2026-12-10 (one-line fixes, D144; measured in the build at 360, 390 and 1280px):**
- **Meadow head (#188): the kind alone, `Generous radish`.** Dropping only `🌳 Rooted` still left ` · (🌙) Resting`
  at 87–100px, so `Generous radish` (107px) cut at 360 and `Generous pumpkin` (123px) at 360 and 390. The state
  already shows right under the head on the Awake / Resting switch (selected, ✓) and on the spot, so the head drops
  it too ("say each fact once"). Works with either rest word (#84). Rejected: drop `🌳 Rooted` only (still cuts
  common kinds); the disc without its word (a lone ☀️ reads as decoration).
- **Basil on a growing crop: `Growing · 🌿 basil helps`** (159px of 190px; uses the shared word Helps).
- **Dig up, seed back: KC's own words, `The seed comes back, the Water does not`.** The button's subline has 292px at
  360px (308px from 390px); KC's words are 272px, so they fit. The 237px in the bug was the old `…, not the Water`
  form. The PM's fallback isn't needed.
- **Garden name spacing** (`--garden-tag-max-w-two: calc(100% - 236px)`, `--space-3` padding both sides): OK.
- **Withdrawn: the locked Herbs study "📖 pulse".** Not reproducible: the button (`.study.blocked`, no subline) gets
  `data-nudged="flash"`, but with no `<small>` nothing flashes, so it shows only the ring and shake. What I saw was most
  likely the researcher chip's 📖 page turn.
