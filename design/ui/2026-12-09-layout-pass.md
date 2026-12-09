# Layout pass: desktop first, with the B+ plant-friends pieces (2026-12-09)

**Question:** KC played the build (the old layout + the D30 theme layer + the developer's
`[PLACEHOLDER]` B+ pieces) and found it crowded and hard to navigate. What should the desktop
layout be, and where does each B+ piece live, so the D30 layout pass fixes KC's points instead of
reskinning them?
**KC's direction (2026-12-09):** "buttons are crowded. communicating what does what is hard and i
made the system so i can only imagine what another user thinks. clicking a friend on a plot with
all the info at the bottom of the garden is confusing and weird layout. new buttons on a plot makes
it expand vertically which looks weird. tabs for each section (well, beehive, almanac, etc) is
awkward. colors on the ui are bland. scrolling the list horizontally is bad. lots of whitespace on
desktop. some of this will be solved with a tutorial at each new mechanic unlock so lets ignore
that but its still hard to navigate around."
**Scope:** desktop first (KC plays on desktop now), phone must keep working. Tutorials and
onboarding are out. Builds on the approved Option D "Storybook hybrid" (D30,
[style-guide.md](style-guide.md), [ui-audit](2026-12-09-ui-audit.md)). B+ design:
[plant-friends-bplus](../proposals/2026-12-09-plant-friends-bplus.md) (layered disclosure: glance
label on the tile, numbers in details). Test plan: [bplus-playable-test](../plans/2026-12-09-bplus-playable-test.md).

## What the player sees today, and the feel we want
Today a click on Pip writes a sentence plus three buttons *under the whole garden*, far from her
plot; her tile grows a "🎓 Graduate" button and gets taller than its row; five tiny text tabs
(Well · Shop · Bees · Almanac, then Mothers wrapped to a second line) hide everything else; mother
cards each carry two unlabelled 💧/🌙 toggles; the page is a beige column in a wide beige window.
The feel we want: **a sunny garden you look *into***, plants as the brightest thing, the details of
a friend opening right where she grows, and every button saying in words what it does.

## 1. Audit: does Option D (as mocked) already fix KC's points?
| KC's point | D as mocked | Why |
|---|---|---|
| Buttons are crowded | **Partly** | D moved harvest choices off the tiles into the dock, 44px targets. But D predates B+: Graduate, petal, gift chip, rest switch were never placed. |
| Hard to tell what does what | **Partly** | D's take buttons have words + gains ("Sell +6"); the B+ 💧/🌙 toggles and icon-only chips aren't covered. |
| Friend info at the bottom of the garden | **No (desktop)** | D's phone uses a sheet (fine). D's desktop said "no sheets" and was never mocked, so details had nowhere to go. |
| Plot tiles grow when buttons appear | **Fixed for crops, not friends** | D's tiles are a fixed 84px, actions in the dock. Friend tiles (chip + Graduate) weren't designed. |
| Tabs for each section are awkward | **No (desktop)** | D desktop = A5: two rows of tabs (Yard/Almanac/Shop, then Well/Beds/Hive), worse than today. Phone's tab bar + Yard scene is fine. |
| Colours are bland | **Partly** | D's grass, wood bed and ink stickers are much livelier, but the build only got the tokens on the old beige layout, and A5's desktop is linen. |
| Horizontal scrolling list | **No** | D's seed tray "scrolls sideways" by design. |
| Whitespace on desktop | **No** | A5 centres a fixed garden in a wide page; never redone for D. |
| Hard to navigate | **Partly** | Phone tab bar yes; desktop never designed. |

So D is the right *look*, but its desktop layout and every B+ piece need designing. That is this pass.

## 2. Shared rules (all three options)
These hold in every option; the options only differ in **navigation** and **where details open**.
- **Tiles never grow.** Plot tile = a fixed 132×132 box (phone 80×94): sprite slot, name line,
  **one** status line. No buttons inside a tile; actions live in details. State shows as corner
  marks: 💧 petal (top-left; solid = filled, dashed = empty), ✓ Ready / ✓ Gift (top-right),
  🎓 Ready (rose pill, top-left, replaces the petal mark when a Grown friend is ready).
- **Tap = the obvious thing.** Ready crop or ripe gift with a "Harvest to" pick on: tap takes it
  (Undo toast). Anything else: tap opens its details.
- **Friend tile:** soil tile + **rose name ribbon** ("💛 Pip") instead of the plain name, so a friend
  differs from a crop by shape and word, not colour. Status line = the **gift chip**.
- **Gift chip, three states:** ripening = dashed edge (dashed = "not yet") + glance label +
  thin rose progress line (`🎁 coins & honey`); ripe = solid sunflower + what's inside
  (`🍯 ×4 · 🌱`) and the tile gets the ready ring + "✓ Gift"; paused = hatched + `⏸ 40m left`
  (mothers napping/resting). On phones the ripening chip shortens to `🎁 4h`; the label is in details.
- **Mother garden is in the scene** (desktop: a fenced patch beside the bed; phone: a strip under
  the bed that opens the mother garden screen). Mother tile 108×116: face, name, state word,
  gift chip. **Drinking** = solid sticker, 💧 badge, blue word. **Napping** = dashed, sunken,
  😴, face slightly faded (the well is short; not her choice). **Resting** = solid, dusk-lavender,
  🌙 (your choice). Each state has a shape, an emoji and a word.
- **Well mothers line = cups:** one cup per mother; filled = drinking, dashed = not
  (`💧 5 of 8 drinking` + ●●●●●○○○). Same line in the Well, the mother garden header and the Well's
  nav status. Past 12 mothers, words only.
- **Rest switch** moves off the card into her details: two labelled halves **"💧 Drink | 🌙 Rest"**,
  46px, ✓ on the chosen one. Napping mothers show **"💧 Wake her now · someone else rests instead"**.
- **"Who rests instead?"** = a step inside the same details: a grid of the drinking mothers' faces
  (76px buttons, name + gift time) + Cancel. Never a wrapping row of chips.
- **Details content** (friend): her mood line, **Her gift** (chip + time + bar), **Petals**
  (`💧 Water petal · Fill · 5 💧` with "her next gift leans to 🍯 and grows a little", or ✓ Filled),
  **More info ▸** (odds and portions, the B+ details layer). Grown + ready: **🎓 Graduate** (rose
  primary, subline "to the mother garden · 5 of 8 drinking"). A ready crop with nothing picked:
  Sell / Bees / Notes with gains, **💛 Let it stay** (rose, "Keep her as a friend: a name and gifts"),
  **🌾 Let it go to seed**.
- **No sideways scrolling anywhere.** Kind chips and seed packets wrap. Phone shows the current
  kind's first packets + Pip's line seeds + an **＋ All** packet that opens a grid sheet.
- **More colour, same Storybook direction:** grass ground across the whole desktop scene (not a
  beige page), each place gets its own tint circle (well blue, hive honey, almanac leaf, shop
  tomato, friends rose), rose for everything friend/mother, dusk lavender for resting.
- Every piece, every state: [component board](mockups/lp-components.png)
  ([HTML](mockups/lp-components.html)).

## 3. Options (desktop 1440×900)

### L1. Inspector column · size: medium
[L1-1 Pip selected](mockups/lp-l1-1-desktop.png) · [L1-2 who rests](mockups/lp-l1-2-desktop.png) · [HTML](mockups/lp-l1-inspector.html)
- Three fixed columns: **scene** (bed + mother garden + dock, on grass) · **place rail**
  (Well, Hive, Almanac, Shop, each with icon, name and a live status line like "Honey ready") ·
  **inspector** (380px). The inspector shows the place you picked, or whatever you clicked in the
  garden; "← Well" takes you back.
- **Pros:** nothing ever covers the garden; one panel for all details (simplest mental model,
  simplest build: today's tab body becomes a selection); great for comparing (keep Pip's page open
  while watching her plot).
- **Cons:** details are still ~600px from the plot (better than "under the garden", but KC's point
  is only half answered); clicking a plot replaces the place you were looking at; on phone it
  becomes sheets anyway, so desktop and phone behave differently.

### L2. Yard map · size: big
[L2-1 Pip popover](mockups/lp-l2-1-desktop.png) · [L2-2 Well drawer + rest switch](mockups/lp-l2-2-desktop.png) · [HTML](mockups/lp-l2-yard-map.html)
- No columns, no tabs: the whole window is the yard. Places stand on the grass around the bed
  (🪣 Well, 🛒 Shop, 🐝 Hive, 📖 Almanac) with name tags and live status tags. Clicking a place
  slides its page in from the right and pushes the yard over. Plot and mother details open in a
  **popover beside the tile**.
- **Pros:** the most colour and life; matches the phone's Yard scene; room for decorations and
  neighbour visits later.
- **Cons:** only looks right with real art (emoji places look like big buttons); the drawer hides
  half the yard, so you can't watch the well and a mother at once; two kinds of overlay; most
  build work; it's the farm-sim convention we chose not to lead with in D (reskin risk).

### L3. Place rail + popovers (recommended) · size: medium
[L3-1 Pip popover + Well](mockups/lp-l3-1-desktop.png) · [L3-2 who rests + Hive](mockups/lp-l3-2-desktop.png) · [phone](mockups/lp-l3-phone.png) · [HTML desktop](mockups/lp-l3-rail-popover.html) · [HTML phone](mockups/lp-l3-phone.html)
- L1's skeleton (scene · place rail · place panel), but plot and mother details open in an
  **anchored popover right beside the tile**, with a pointer to it. The right panel is only for
  places, so the Well stays open while you look at Pip or wake Hazel.
- **Rail instead of tabs:** a vertical list next to the panel it controls (not at the far edge),
  each entry with a tinted icon, a word and a live status ("Well · 78/160 · 5 of 8 drink",
  "Hive · Honey ready" with a badge). It tells you *why* to go there, which tabs can't.
- **Width used:** garden + mother garden side by side on grass, dock under the bed, places on the
  right. No empty beige.
- **Phone:** same pieces. Popovers become bottom sheets (thumb reach); the rail becomes D's tab
  bar + Yard scene; the mother garden is a strip under the bed ("💛 Mother garden · 💧 5 of 8
  drinking · 1 gift ripe ›") that opens its own screen.
- **Pros:** answers every KC point directly (details at the plot, fixed tiles, no tabs, labelled
  actions, colour, no sideways lists, width used); desktop and phone share one rule (details open
  over the garden: popover on desktop, sheet on phone); medium build, mostly moving existing UI.
- **Cons:** a popover covers neighbouring plots while open (click another plot to move it, Esc or
  ✕ to close); popover placement needs a little logic (open on the side with room); one more
  thing to learn than L1 (two places details can be: panel for places, popover for plants).

### Taps (clicks) per action, desktop
Check-in (3 ready crops to coins, 1 ripe friend gift, 1 ripe mother gift, replant 3, start one upgrade):
| Step | L1 | L2 | L3 |
|---|---|---|---|
| Pick 🪙 Sell | 1 | 1 | 1 |
| Harvest 3 + collect 2 gifts | 5 | 5 | 5 |
| Replant 3 | 3 | 3 | 3 |
| One upgrade (slot chip or place → Raise) | 2 | 2 (+1 to close the drawer) | 2 |
| **Total** | **11** | **11–12** | **11** |

| One-off action | L1 / L3 | L2 |
|---|---|---|
| Fill a petal · Graduate · rest a mother | 2 (tile → button) | 2 |
| Wake a mother when all cups are taken | 3 (tile → Wake → pick who rests) | 3 |
| Let it stay (nothing picked) | 2 (ready tile → 💛) | 2 |
| Let it stay while a pick is on | 3 (unpick → tile → 💛) | 3 |

**Hidden one tap away (all options):** the odds and portions (More info), the rest switch (off
the card), the mood line, dig up, go to seed, other places' knobs, other seed kinds (phone: ＋ All).
Today's 💧/🌙 pair on every mother card, the Graduate button on the tile and the details under the
garden are gone.

## Recommendation
**L3, place rail + popovers.** It's the only option that puts a friend's details *at her plot*
on desktop while keeping places one click away and visible, and it is the same rule as the phone
(details over the garden). L1 is the safe fallback if popovers feel fussy in play; L2 is worth
revisiting for a decorated yard / neighbour-visit view once real art exists, not as the main screen.
**Inspiration:** picture-book gardens and seed packets (as D); the side rail with live status is
borrowed from desktop mail and sim sidebars, and the anchored "speech bubble" from map pins.
**What's ours:** the friend is a plant with a name ribbon in her own soil, cups for who's drinking,
and a mother garden you can see from the check-in screen.

**Pushback (for the game designer):** the glance gift labels must fit one tile line at desktop
(~16 characters). "a bit of everything" doesn't; I used "bit of all" as a stand-in. Please pick
short labels. On phones the tile shows only `🎁 4h`; the label is one tap away.

## 4. Style-guide changes needed (after KC decides)
Not applied yet; on approval they go into `style-guide.md` and `src/theme.css` together.
- **New colour tokens** (contrast checked 2026-12-09, WCAG 2.x):
  | Token | Hex | Use it for | Checks |
  |---|---|---|---|
  | `--color-friend` | `#A63D6B` | rose: friend ribbon edge, 🎓/💛 buttons, gift progress line | white on it 6.0 · on surface 5.7 · on bg 5.3 · vs track 3.8 (UI) ✓ |
  | `--color-friend-soft` | `#F9DFE8` | ribbon, mother garden header, friend details header | text 12.3 · muted 5.2 · vs soil 5.7 (ribbon on a tile) ✓ |
  | `--color-rest` | `#4D4A8C` | "resting" word, chosen 🌙 half | on rest-soft 6.3 · on surface 7.4 · on bg 6.9 · on grass 3.9 (shape only) ✓ |
  | `--color-rest-soft` | `#E6E4F2` | a resting mother's card | text 12.3 · muted 5.2 ✓ |
  | `--color-water-soft` | `#DCEAF6` | Well tint, chosen 💧 half, filled petal mark | text 12.6 · water 4.7 · muted 5.3 ✓ |
  | `--color-sky` | `#D7ECF5` | optional sky band (decoration) | text 12.7 (if ever needed) |

  All cards on grass keep the 2px ink outline (rose on grass is only 3.0, cards vs grass-dark ~2,
  so the ink line carries the edge). **Colour-blind check** (protan/deutan/tritan, Machado 2009):
  [lp-colorblind-check.png](mockups/lp-colorblind-check.png). Rose fades to grey-gold under
  protan/deutan but the ribbon shape + 💛 + name still mark a friend; napping (dashed + 😴),
  resting (lavender, solid + 🌙 + word) and drinking (💧 + word) all stay distinct.
- **Components to add:** friend tile, name ribbon, petal mark, gift chip (3 states), mother tile
  (4 states + selected), cups line, rest switch, Wake button, who-rests grid, **popover**
  (desktop ≥1024px; sheet below), **place rail** entry (tint icon, name, status, badge), place
  panel. Plot tile row: fixed size, "nothing inside a tile is a button".
- **Layout §7 desktop rewritten:** top bar · scene (bed + mother garden + dock, on grass) ·
  rail 160px · place panel 380px. Remove "seed tray scrolls sideways" (wrap + ＋ All).
- **Icons table:** 💛 friend · 🎓 graduate · 🎁 gift ripening · ⏸ paused · 😴 napping ·
  🌙 resting · 💧 water petal · cups ("N of M mothers drinking"), each with its screen-reader label.
- **Motion:** popover in 160ms fade + 4px move from the tile (reduced motion: fade only); ripe
  gift uses the ready bob.
- **Typography:** add 11px chip size on phone tiles (already the badge floor).
- Dev panel: should collapse to a small button in a corner; it currently covers the Mothers panel
  (developer's call, noted only).

## 5. Build size and when
**L3 overall: medium** (about the size of the D30 layout pass itself, plus the B+ pieces).
- **Before test 1 (small, mostly moving existing pieces):** fixed-height tiles with corner marks;
  friend/mother details in a popover beside the tile instead of under the garden (the content
  already exists); the labelled Drink/Rest switch and Wake button in that popover; who-rests as a
  face grid; cups line; the place rail replacing the tabs (Mothers leaves the tabs and sits in the
  scene as the mother garden); wrap the kind tabs and seed chips; the new colour tokens. These hit
  KC's crowding, "info at the bottom", tile growth, tabs and sideways-scroll points directly.
- **After test 1:** the full D skin (grass scene, wooden bed, top-bar slot chips, dock with
  Harvest to), phone sheets/tab bar/Yard scene, popover placement polish, the mother garden
  screen on phone, sky band and decoration.

## Discussion
- 2026-12-09: KC played the L3 core build; his visual feedback is answered in
  [Round 2](2026-12-09-layout-pass-r2.md) (scale, mothers to the rail, currency, show-don't-tell, can't-yet states).

## Decision
**L3, place rail + popovers (KC, 2026-12-09).** Its core ("before test 1" list) is built before test 1; the rest after. Rejected: L1 (details still far from the plot), L2 (big; needs real art; drawer hides the yard).
