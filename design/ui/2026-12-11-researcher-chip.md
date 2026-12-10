# Researcher chip: where it goes (#35, placement half)

UI designer, 2026-12-11. **Status:** proposal; KC decides, the PM records.

## Question
KC (batch 7, #67): *"i think we should do a similar thing with the researcher section like we did with the
builder. the helper text in the almanac feels weirdly placed rn"*. The PM agrees with the pattern (one slot,
one character, shown like the builder chip) and asks the UI designer where it goes, because the style guide
says the phone bar has **no room** for a second chip (§7). Open question #35 in
[open-questions.md](../open-questions.md).

**Not decided here: who the researcher is.** The game designer recommends the master gardener
([proposal](../proposals/2026-12-11-lock-lines-seed-sources-researcher.md), #35 option A; not decided by KC).
Mockups use the GD's placeholder **🧑‍🌾 + 📖** (dozing over the book when free, reading when busy). If KC picks
another identity, only the sprite and the words change; the placement below doesn't depend on it.

**Survives D29/D42:** the research slot stays in D29, so the chip does too. Only "what's being studied"
words come from v2 today.

## The feel
At a check-in the bar should answer "who's working for me, and for how long?" in one glance, before you
touch anything: the builder hammering, the gardener reading. Two small helpers, each doing one thing. When
both are free, the bar is quiet (two sleeping figures), not a to-do list.

## What's shared by both options
- **Same frame as the builder chip** (style guide §4 "Builder chip"): free = primary-soft, dashed 2px ink edge,
  no lift, 💤; busy = surface, solid ink edge, `--lift-sm`, 4px (desktop) / 3px (phone) progress line,
  primary fill. Every value is the builder's; no new tokens.
- **Sprite:** 🧑‍🌾 placeholder in the builder's sprite slot. **📖 is the researcher's mark and is always on**
  (bottom-right badge), so the two helpers differ by more than a small face: builder = 👷 (+🔨 when busy),
  researcher = 🧑‍🌾 + 📖. Free adds 💤 top-right, as the builder. Never colour alone: words, edge
  (dashed/solid), 💤 and the badges each carry the state.
- **Words:** desktop title/subline: free **"Free to study"** / "Tap to pick a chapter"; busy **"Studying
  🌱 Soil 2"** / "9m 59s left" (`formatDuration`). Phone tag: **free** / **9m**. Screen reader: "Free to study.
  Open the Almanac." / "Studying Soil 2, 9 minutes 59 seconds left." No `aria-live`.
  `[PLACEHOLDER: researcher words until the identity is decided]`.
- **Motion, "page turns"** (busy only): the 📖 badge tilts −8deg → 0 about its spine (`transform-origin: 0
  100%`) and the figure doesn't move: same cadence tokens as the hammer (`--dur-builder-tap` 1.2s × 4 on
  mount, loops while hovered/focused, then still). Gentler than the hammer on purpose: reading is quiet.
  Reduced motion: none.
- **Arrives** when the Almanac opens (the Hive is built), not before: there's no research slot until then.
  Arrival: the usual pop (`--dur-pop`), reduced motion: fade.
- **Tap:** busy → opens the Almanac with the studied chapter glowing (`showResearch(id)`, the same as a
  requirement link); free → opens the Almanac (focus to its title). One tap. Starting research stays **2
  taps** (chip → a chapter's study button), as the builder's "chip → Raise".
- **The Almanac without the "Studying …" row:** the row at the top of the Almanac goes (the chip says it).
  The studied chapter's row keeps "studying…" and gains what the removed row had: the time
  (`📖 9m 59s`, tabular, muted) and an 8px progress bar under the chapter's text. So inside the Almanac you
  still see progress where it happens.

## Option A: two helpers side by side (recommended)
Mockups: [phone, busy](mockups/researcher-a-phone-busy.png) ·
[phone, both free](mockups/researcher-a-phone-free.png) ·
[desktop 1280, busy](mockups/researcher-a-desktop-busy.png) · script:
[researcher-chip-render.cjs](mockups/researcher-chip-render.cjs) (real build, chip cloned from the builder's).

- **Phone (<760px):** a **second hanging tag**, left of the builder's, same ledge, gap `--space-3` (6px):
  `right: calc(var(--space-4) + <builder tag width> + var(--space-3))`. In practice: the tags sit in a row from
  the right, researcher first. (Easiest built as one flex wrapper hanging from the ledge holding both
  buttons, so the gap needs no measured width.) Each tag 34px tall with a 44px hit area into the bed's rim, as
  the builder's. Both together are ~150px wide at "free"/"9m" and ~175px at "1h 12m"; the ledge is 390px,
  so there's room, and the left half stays clear.
- **Desktop / tablet (760px+):** a second chip right after the builder chip, gap `--space-5`. At 1280px both
  fit in the bar on one line (mockup); below that the bar already wraps.
- **Order:** builder rightmost (it was there first; muscle memory), researcher to its left.
- **Pros:** exactly the pattern KC asked for; reuses the built component; visible from the garden at every
  check-in; each tag one meaning.
- **Cons:** two tags hang over the bed's top rim; on scroll they sit over the top-right tiles of the row
  under the bar (the builder tag's known cost, now twice as wide). Two "free" tags side by side read alike
  at a glance; the 📖 badge and the fixed order are what tell them apart.
- **Size:** small (a second instance of the builder chip, the Almanac row change, one motion).

## Option B: the Almanac's place entry carries the researcher (no bar chip)
The game designer's suggestion. Mockups: [phone](mockups/researcher-b-phone-busy.png) ·
[desktop 1280](mockups/researcher-b-desktop-busy.png).

- **Desktop:** the 📖 Almanac rail entry gets the 🧑‍🌾 figure on its icon circle's corner (asleep or
  reading) and keeps its status line ("Studying · 9m 59s"). Tap: as the rail entry.
- **Phone:** the same on the Almanac's place entry, which sits **below the dock** (mockup: you scroll past
  the whole seed tray to see it).
- **Pros:** nothing new in the bar; no tags over tiles; the least build.
- **Cons:** on phone it's out of sight at every check-in, which is the opposite of KC's ask ("like the
  builder"); the researcher becomes a badge on an icon, not a helper you see; the builder and researcher
  live in two different places, so "who's working?" needs two looks.
- **Size:** small.

Considered and dropped: **one shared "helpers" tag** on phone (👷 9m | 🧑‍🌾📖 1h, two halves of one
sticker). Saves ~6px over A, but two buttons in one sticker blur "what does this tap do?" and the frame
stops matching desktop.

## Recommendation
**A.** KC asked for "the same thing as the builder", and A is literally that, visible where the check-in
happens. B solves the room problem by hiding the researcher, which on phone means not seeing them at all.
A's real cost is the scrolled state (two tags over the top tiles). If play shows that bothers, the fallback
is the one already noted for the builder: both become 44px icon-only buttons inside the bar, at the right of
the currencies (water's word line shortens to make room).

**Tap counts (check-in):** see research status: 0 taps (A; B desktop), scroll (B phone). Start research
from the garden: 2 (A: chip → study), 2 on desktop / scroll + 2 on phone (B). Hidden one tap away: the
chapter list and costs (in the Almanac).

**Style guide changes after approval:** §4 "Builder chip" becomes "Helper chips (builder, researcher)" with a
researcher column; §7 phone top bar: "two hanging tags"; §4 Almanac: the studied chapter row carries time and
bar; §5 icon table: 🧑‍🌾 researcher (placeholder) "researcher", 📖 badge "studying".

## Discussion
- Game designer, 2026-12-11: master gardener as researcher (placeholder 🧑‍🌾📖), and if the bar has no room,
  the Almanac's rail icon could carry the busy state. That's option B here; I recommend A because the phone
  rail is below the dock and out of sight at check-in.

## Decision
Pending.
