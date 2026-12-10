# Showing the one builder (#44)

**Date:** 2026-12-11 · **Owner:** UI designer · **Brief:** [2026-12-11-builder-visibility.md](../briefs/2026-12-11-builder-visibility.md)
· **Open question:** #31 · **Board:** [builder-board.png](mockups/builder-board.png) ([page](mockups/builder-board.html))

## The question
KC (feedback #44): "the building has one queue but this doesnt seem obvious in the ui. maybe
eventually solved by literally having an npc guy sitting in the nav bar area and then goes to the
thing youre building then back up to the top? can we do a simple mock/skeleton of soemthing like
that?" Success: "I can see my builder is busy on the well, and I know they'll be free in 20
minutes." Two pieces: (a) the Slot chip the style guide already specs (never built), (b) a
skeleton of the walking builder. Out: building either, more slots or a queue, sound, real art.

## What the player sees now
Nothing until they try a second build: then a build button reads "🔨 Busy". A plot being cleared
shows ⚒️ and a timer on its tile; a well upgrade shows "Getting bigger · 6m" on the rail. Neither
says "this is your one builder, and they're busy".

## Mockups
Real build, mid-game, with overlays from [builder-render.js](mockups/builder-render.js). The figure
is plain shapes (straw hat, round head, green overalls, hammer), **no face and no name**: who the
builder is belongs to the game designer (identity first, names last). Pronoun: they.

### (a) Slot chip in the top bar (small)
| | Free | Busy |
|---|---|---|
| Desktop | [builder-a-desktop-free](mockups/builder-a-desktop-free.png) | [builder-a-desktop-busy](mockups/builder-a-desktop-busy.png) |
| Phone | [builder-a-phone-free](mockups/builder-a-phone-free.png) | [builder-a-phone-busy](mockups/builder-a-phone-busy.png) |

As the guide's "Slot chip" row: free = dashed edge, primary-soft, "🔨 Builder free / Tap to see what
to build"; busy = solid sticker, lift-sm, what it's doing ("Clearing a plot", "Well getting
bigger") + "29m left", 4px primary progress line along the bottom. Tap: free opens the first place
with something to build; busy opens that place, or scrolls to and focuses the plot. On desktop it
sits right after the currencies; on phone the four currencies fill the 390px bar, so it needs its
own 52px row.
- **Pros:** words carry it (free vs "29m left"), plus dashed vs solid, so no colour or motion is
  needed. One small component, already in the guide. The walking builder later lives *inside*
  this chip, so none of it is thrown away.
- **Cons:** on phone a 52px row on every screen. It's a status line; it doesn't feel like someone
  working for you.

**Copy change:** the guide's free subline "Tap to raise a knob" is jargon on the player's screen;
use "Tap to see what to build".

### (b) The walking builder (skeleton, big)
Desktop storyboard: [1 free](mockups/builder-b-d1-free.png) · [2 walk](mockups/builder-b-d2-walk.png) ·
[3 working](mockups/builder-b-d3-work.png) · [4 done](mockups/builder-b-d5-done.png) ·
[not in the garden: Well](mockups/builder-b-d4-well.png).
Phone: [1 free](mockups/builder-b-p1-free.png) · [2 working](mockups/builder-b-p2-work.png) ·
[3 off screen](mockups/builder-b-p3-offscreen.png) · [4 scrolled there](mockups/builder-b-p4-there.png).

- **Home:** desktop, the builder sits on a little bench inside the slot chip (the chip keeps its
  words). Phone, they sit on the top bar's bottom ledge at the right, legs over the grass, with a
  small tag under them ("free" / "🔨 29m"); the figure + tag is the 44×44 tap target. That replaces
  (a)'s extra phone row (the bed moves down ~12px so the tag hangs over grass, not a plot).
- **Start a build:** they hop off and walk over the grass to the job; the seat goes dashed. On
  desktop the seat is at the scene/rail border, so the path never crosses the panel's text.
- **Working:** they stand at the tile's corner (never over its Ready pill or name) and hold still,
  one hammer tap every 3s. Builds that aren't in the garden (Well, Hive): they work beside that
  place's rail entry, which is always on screen on desktop.
- **Target off screen (phone: the places are below the garden):** they walk down the screen edge
  and out. The ledge tag says where they went, "🔨 Well · 6m ↓", and a tap scrolls there. Scroll
  down and they're at the Well's entry. Nothing new is pinned at the bottom of the screen: a
  bottom edge tag would cover the dock, the same problem the toast had.
- **Done:** the tile pops (the existing harvest-pop motion), they walk home and sit; chip/tag
  "Builder free · Plot cleared ✓" for 4s, then "Builder free".
- **Off screen when the build finishes:** they appear on their seat (no walk you can't see).

**Motion (proposed; goes into §6 on approval)**
| What | Duration | Easing | Reduced motion |
|---|---|---|---|
| Walk to the job / home | ~0.8s phone, ~1s desktop (about 600px/s, max 1.2s) | ease-in-out | no walk: seat empties, builder fades in at the job, 120ms |
| Working | one hammer tap (300ms) every 3s | ease-out | none: still pose with 🔨 |
| Hop off / sit down | 160ms (`--dur-pick`) | `--ease-out` | instant |
| Done | harvest pop on the tile (450ms), then walk home | `--ease-out` | 150ms fade, then the fade-in at home |

Never in a loop that flashes; the walk never crosses a details popover or the dock (it waits on
the grass); screen readers hear the chip's words only (the figure is `aria-hidden`).

- **Pros:** warm. The wait reads as someone working for you, which is the brief's success line.
  On phone the figure + ledge tag cost no extra row. A natural body for the master gardener later,
  if the game designer makes them the same person.
- **Cons:** a new character before the guide (D5) exists. Placeholder shapes look cheap; it needs
  real art to be worth it. Paths across two layouts, scrolling, resizing and off-screen targets
  are real work and easy to get subtly wrong. Something always on screen near the plants competes
  with the ready bob (hence: still while working).

## Recommendation
**Build (a) next session, with the phone using the ledge tag instead of a 52px row.** It answers
the actual problem (you can't see there's one builder) with words, at small cost, and it's the
frame the walking builder will sit in.
**Park (b) as Stretch until the game designer has said who the builder is** (new character or the
master gardener) and there's art for them. The skeleton shows it works on both layouts, including
off screen, and nothing in (a) has to change to add it later. I'd push back on building (b) with
placeholder shapes: a stick figure walking across the garden would cheapen the storybook look more
than the chip helps.

Tap counts are unchanged: starting a build from the chip is 2 (chip → Build), as in style guide §8.
Nothing new is hidden; the chip adds one always-visible item.

## Open for the game designer (one line, per the brief)
Who the walker is (a new character or the master gardener), and whether they get a face or name
before the guide exists. The skeleton deliberately has neither.

## Discussion
- **KC, 2026-12-11:** the walking builder is "eventually, possibly", not now. This iteration: a hybrid
  of (a): a builder emoji in the chip, **sleeping when idle** and **visibly working during a build**
  (a simple bounce or hammer tap, a "chopping wood" feel); a real sprite later. Who the builder is
  (probably a new character) is undecided.
- **UI designer, 2026-12-11:** specced in the style guide §4 "Builder chip"; mockups
  [phone](mockups/builder-chip-phone.png) · [desktop](mockups/builder-chip-desktop.png) · [page](mockups/builder-chip.html).
  - **Emoji:** 👷 (Unicode 6, renders everywhere, gender-neutral base form) as the placeholder builder,
    **💤** badge when free, **🔨** badge when busy (🔨 is already the builder's icon in §5). Not used:
    😴 (a face, not our builder, and it's the mothers' "napping" mark), 🪓 / 🪚 (Unicode 12/13: missing or
    odd on older phones and Windows 10; 🪓 also reads as felling the garden's trees), ⚒️ (already "clearing
    a plot"), 🧑‍🌾 (reads as the player or the master gardener, which would decide the identity question).
  - **Phone:** the hanging tag still fits: 34px tall under the bar's ink line, a 44px hit area that
    reaches into the bed's rim, the bed 12px lower. Cost: scrolled, it can sit over a tile corner.
  - **Pushback, on "working" as a loop:** builds run minutes to hours. A hammer that taps the whole time
    fails WCAG 2.2.2 (anything that moves by itself for over 5s needs a pause control; level A) and
    competes with the ready bob, the one motion that should pull your eye. So it taps **4 times (4.8s)**
    when a build starts and when you open the game during one (the check-in moment, when you'd look),
    loops while you hover or focus the chip, and otherwise rests in the working pose (👷 + 🔨, the time
    and the progress line). If KC wants a constant loop, it needs an in-game "calm motion" toggle first
    (a separate small feature).
  - **Size:** small (one header component + CSS; no new rules). Tap counts unchanged (start a build: 2).

## Decision
**Hybrid chip now; walking builder later (KC, 2026-12-11).** The builder chip with a sleeping (free) /
working (busy) builder emoji, specced in the style guide §4 "Builder chip" (built next, small). The
walking builder (b) is Stretch ("eventually, possibly"), waiting on who the builder is (probably a new
character, undecided) and real art.
Open for KC: the 4-tap burst instead of a constant loop (see Discussion, WCAG 2.2.2).
