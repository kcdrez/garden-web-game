# Phase 3 batch: spot-check

**Date:** 2026-12-10 · **By:** artist · **Build:** `ebc5f1e` (served from a clean export of that commit, so the
Almanac shelf work in progress isn't in it) · **Sizes:** 360, 390, 1280, 1440 · **Against:**
[phase 3 words](2026-12-10-phase3-words.md), the [style guide](style-guide.md), the
[unlock signs mockup](mockups/unlock-signs-phone.png) · **Decisions:** D155, D159–D164.
**For the developer:** apply the fixes below **after the Almanac shelf** (nothing here blocks it).
Line numbers are at `ebc5f1e`.

## Pass / fail per area

| Area | Result | Notes |
|---|---|---|
| Seed-tab signs: look | **Pass, 2 fixes** | Board, stake, tilt, faces and the faded flower match §8 at all four sizes. After a tap, the hover look hides the on look on phones (F1). On desktop the sign wraps onto a row by itself when the last row has one free slot (F2) |
| Seed-tab signs: tap | **Pass** | 1 tap shows the card, `aria-pressed` follows it, a second tap or another tab turns it off, and the picked seed stays picked. Focus ring shows on the 66×76 area |
| Sign card | **Pass, 2 fixes** | Words match §8's table exactly, before and after Soil 2 (the last clause drops). Links work: Sunflower opens its seed, Soil 2 opens the Almanac with Soil glowing. The emoji are read aloud (F3), and the Soil 2 link's label has an emoji in it (F4) |
| Faded next flower | **Pass, 1 tidy** | Lavender, then clover once the birds bring lavender, at .55 opacity and .8 when on. `22px` becomes a token (F5) |
| Seed-card source lines | **Pass** | `🐦 Birds brought it from your [🌻 Sunflower]` (one line at 360) and `📖 From [🌱 Soil 1] in the Almanac`, and nothing on a priced seed. The sentence says the words without emoji |
| Going to seed (preset "Soil 2: going to seed") | **Pass, 1 fix + 1 dev** | Button `🪻 Lavender · 4m` / `Goes to seed · Birds bring it · No harvest` fits one line at 360 (312px button). Spoken label, start toast, tile label, `Seed head` box and `Birds bring 🪻 lavender in 3m 54s` all match. Done toast `🐦 The birds left 🪻 lavender · In your seeds for good` matches, but on phones it shows at the bottom instead of at the plot (F6, an older bug in the hook). Before Soil 2 a ready sunflower has no go-to-seed button and no lock line ✓. The preset can't show the seed New line (F7, dev only) |
| Nursery pill | **Pass** | `🌱 Nursery` pill top-left of the busy clearing and as the seedling card's eyebrow, at all sizes. The clearing reads `Nursery: Moss and Nutmeg's seedling, new` |
| Seedling perk line | **Pass** | Head note and seed-card note: `Eager: grows in 15% less time` / `Generous: sells for 15% more 🪙`, number plain. Take the seedling goes to Seeds with its packet picked |
| Line-seed note | **Pass** | `Eager, like Pickle: grows in 15% less time`, `Generous, like Thimble: sells for 15% more 🪙` (one line at 1440; Thimble is the longest name), with no `· Generous` tag on the number |
| Meadow water words | **Pass** | Well row `−5 💧/hr for awake plants`, More info's three lines (`… drink 1 💧/hr each. Resting plants drink nothing.` · `The Well keeps most of its Water for planting, so up to 5 can be awake.` · `Fern wakes next, when the Well has room.`), and the Meadow note `Awake plants drink 5 💧/hr in all.` |
| Hidden `🪴 Place a pot` | **Pass** | Hidden with a pot waiting (the chip shows `1 🪴 pot waiting · Place`) and with basil picked. The unit tests cover the "empty pot on the bed" case. No sign on Herbs ✓ |
| Soil 2 row | **Pass** | `Next: 🌱 Bigger garden: plots 7–12 · Going to seed · 30m` wraps to 2 lines at 360 in today's Almanac (197px column). The shelf's 3-line exception (§4) is checked when the shelf lands |

## Fix list (for the developer, after the shelf)

| # | Where (`ebc5f1e`) | Change | Why |
|---|---|---|---|
| F1 | `src/style.css:1652` | Make it `@media (hover: hover) { button.sign:hover:not(:disabled, .blocked, [aria-pressed="true"]) .sign-board { background: var(--color-surface-sunken); } }` | On a phone the tap leaves `:hover` stuck, and this rule (1 type + 3 class-weight) beats the on rule at :1654 (1 type + 2). So the board stays cream after you tap it and never turns green. Seen at 360 and 390 |
| F2 | `src/style.css:1637` | `margin-left: var(--space-4)` → remove it (keep `margin-left: 0`) | Seeds panel at 1440: 359px wide, gap 6px. With 4 packets on the last row, the sign needs 296 + 66 = 362px, so it wraps onto a row by itself. The stake and tilt already set it apart. Guide updated |
| F3 | `src/ui/common/IconText.tsx:8`, `src/ui/common/LinkedLine.tsx`, `src/ui/garden/KindSignCard.tsx:11-12` | Add an opt-in prop to `IconText`, `iconsHidden?: boolean`, that puts `aria-hidden="true"` on each `.ic` span. Pass it through `LinkedLine` and set it in `SignText` | Today the card reads "bird Birds bring new flowers…", "coin New veggies show up as you earn coins", "open book Almanac". See the call below |
| F4 | `src/ui/common/links.ts:41` | label `` `Go to ${researchTitle(target.id)} in the Almanac` `` (keep `researchName` for `text`) | The label reads "Go to seedling Soil 2 in the Almanac". A label never carries an emoji (§5) |
| F5 | `src/theme.css` after :101 (**artist**, after the shelf) + `src/style.css:1651` and `:1572` | theme: `--icon-next-glyph: 22px; /* a plant you'll get, shown small: the go-to-seed result, the Unlock sign's next flower */`. style: `.sign-next { font-size: var(--icon-next-glyph); … }` and `button.go-to-seed .ic { font-size: var(--icon-next-glyph); … }` | See the call below. The guide's token table already lists it |
| F6 | `src/ui/garden/useLearnedToast.ts:24-33` | Keep the plots in their own ref: `const lastPlots = useRef(loaded.plots)`. In the relatives effect read `headTile(lastPlots.current, child)` and keep `relatives` in its ref. Then add a second effect, **declared after it**, `useEffect(() => { lastPlots.current = s.plots; }, [s.plots])` | The ref only updates when `relatives` changes, so a seed head started in this session isn't in `before`, `tile` is null, and the phone toast falls back to the bottom. Guide §4 says "at the plot on phones". Found here; the bug is older than this batch |
| F7 | `src/ui/dev/presets.ts:44-49` (dev only) | Before `grow(p, P, 'sunflower')`, send one flower to the bees (as `hiveAlmanac` does at :55) | The preset never used the Hive, so the Hive's New line wins the popover and the go-to-seed New line (`Your garden's grown…`) can't be checked from it. In real play Soil 2 costs honey, so the Hive's line is always seen first |

Not a fix, for the tester: on a phone at 600× speed, focus showed on the Water item after the seed head finished
(`--focus-ring` around it). It may be older than this batch (the tile unmounts under focus). Worth one keyboard pass.

## Calls

**🐦 read aloud: a shared fix, yes, but opt-in.** Changing `IconText` to hide every emoji would break the many places
where the emoji is the only word (`+6 🪙` in a tag, `−6 💧/hr`, `Gift size: 192 🪙 or 16 🍯`), and it's used in 33 files.
So `IconText` keeps reading emoji by default and gets an `iconsHidden` prop (F3) for lines whose words already say it.
The sign card is the first user. The icon table's 🐦 row (`aria-hidden` where the words say "birds") is met by F3 on
the card. The source line already hides its words (the sentence says them). The done toast reads its 🐦 like every
other toast reads its leading emoji. That's a wider toast question, and I'm not opening it here.

**The faded flower's `22px`: yes, a token**, but a shared one, not a sign-only one. The go-to-seed button's result emoji
is the same size for the same reason (a plant you're going to get, shown small). One `--icon-next-glyph` keeps the two in
step when real art replaces emoji. The seeding tile's `→` pill is 20px inside a 22px pill, a different job, so it stays
as is. `theme.css` is mine; I'll add the line after the shelf so I don't touch `src/` while it's being built (F5).

**Mockup vs §8's Next line: the table wins, and the developer was right.** The mockup said `Next: 🪻 Lavender · After
[🌱 Soil 2], let a [🌻 sunflower] go to seed.`; the table, written after D163/D164 settled on the kind label as the link
(`[🌻 Sunflower]`), says `Next: 🪻 Lavender · Birds bring it when [🌻 Sunflower] goes to seed · After [🌱 Soil 2].`
The table's line leads with birds (D162), and one sentence shape works for every pair. I updated the mockup HTML and
re-rendered both PNGs to match. I also fixed its stale screen-reader labels (`More flowers, next: lavender`) and the
source line's link (`Sunflower`).

## Style guide changes made
Header note for phase 3. §2 token table: `--icon-next-glyph` (pending in `theme.css`, F5). §4: the go-to-seed button
words and the New line, the seeding tile (spoken label, `Seed head` box, start and done toasts), the 🪴 entry rule and
the hidden `Place a pot` button, a new **Unlock sign** component row, the seed card's **perk line** and **source line**,
and the seedling card's eyebrow and perk line. Kept plant words: the Meadow note, the Well's Meadow row and More info.
§5: the 🐦 row, and the go-to-seed label. §8: the sign's tap counts (1 to read, 0 to get back to planting).
