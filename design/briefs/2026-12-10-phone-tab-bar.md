# Brief: a bottom tab bar on phones (instead of scrolling between the garden and the places)

**Date:** 2026-12-10 · **For:** artist (options and a mock), then KC · **Status:** Approved for design (PM, KC can override; KC raised it as a question). Build waits on KC seeing the mock (#62).
**Links:** [KC feedback #180](../ui/2026-12-09-kc-feedback-l3.md) · [D119](../open-questions.md) · [D47](../open-questions.md) (desktop fit B; phone and tablet keep the dock under the bed) · [desktop fit brief](2026-12-11-desktop-fit.md) · [routing plan, #29](../plans/2026-12-09-routing.md)

## Intent
KC: "For mobile, I'm not sure if the scrolling nature is the right solution. Many mobile apps have a toolbar on the bottom to switch between. I think id prefer that over the up and down scrolling. Would that work for us?"

## Who and why now
Phone players, KC first (KC tests on the phone preview). Measured on main 265156c at 390×844, `Meadow (mixed)`: the page is **1,509px tall on an 844px screen**. Top bar 58, the bed 356, the Seeds dock 256, then the places as a 2×2 card grid (152), then the open place's panel. Reaching the Meadow or the Well means scrolling past the bed and the seeds. Tapping a card scrolls the panel into view, so the bed goes off the top, and getting back to the bed is a scroll up. Test 2 puts its new moment (the bee pollinating, the seed opening) in the Meadow, which is at the bottom of that scroll.

## What success feels like
"Every part of my garden is one thumb tap away, and I never hunt up and down for it." It should feel like a small, calm app: the garden is home, and the places are rooms next door.

## Questions the artist answers (2–3 options, one bold, a recommendation, mocks at 390×844 and 360×740)
1. **What the tabs are.** The likely set is **Garden** (bed + Seeds), **Well**, **Hive**, **Almanac**, **Meadow**: five, which is the comfortable maximum at 360px. Where do places that are still locked go (hidden until open, as the rail shows them today, D56/D67)? What happens when a sixth place arrives (the D29 Field building, neighbours later)?
2. **Is the garden always visible?** Two honest shapes:
   - **Tabs swap the whole screen.** Clean and familiar. The bed is out of sight in the Well, Hive, Almanac and Meadow. D47's reasoning ("you're never doing both") says that's fine. But the bed's `✓ Ready` pips and the builder's work go unseen while you're away, so the tab needs a badge (`1 ready`).
   - **The bed stays and the tabs swap only the lower half** (Seeds / Well / Hive / …). The bed is always on screen, but at 844px the bed (356) plus a useful panel doesn't fit without the bed shrinking. That's a look change to the bed itself.
3. **The rail's status lines** (`80/160`, `No flowers yet`, `1 gift ready`, `Honey in 3m`). A tab has room for an icon, a word and a badge, not a line. Which statuses become badges (a count, a dot), and which are dropped on phones?
4. **Tap counts**, today vs. each option, for: plant a seed; harvest and choose Hive; open the Well and make it bigger; take a Meadow gift; pollinate (test 2); go back to the bed. Today: roughly 1 tap plus a scroll of about 300–700px for each place, and a scroll back.
5. **What moves with it:** the top bar (currencies, builder chip) stays at the top; toasts and the Undo anchor (on phones they sit at the plot); place links in text (D40) and shortcuts (`Hive ›`, `Well ›`) switch tabs; callouts; the dev button (bottom corner today); iPhone safe area under the bar.
6. **Tablet (760–1199px):** phone tabs, the desktop rail, or today's layout? Recommend one.

## Pros and cons (PM, for the artist to test, not decided)
- **For:** one tap to any place, with no scrolling; a pattern every phone user already knows; the Meadow gets a home as big as the bed's (good for test 2's bee); phone and desktop share one idea, "places", with a rail on desktop and tabs on phones; it fits the hash URLs per place (#29) when they come.
- **Against:** the bed may be hidden while you're in a place (shape 1), or squeezed (shape 2); the rail's status lines shrink to badges; five tabs is the limit, so it needs a plan for later places; it touches the app shell, every place panel's phone layout, link handling and toast placement, which makes it a **medium-large build** (bigger than any single feedback item, smaller than D29 slice 2).

## Constraints and out of scope
- Phones first. Desktop ≥1200px keeps D47's rail unless the artist shows a reason to change it.
- No new places, no new features. It's the same panels in a new frame.
- Not in test 2's build and not in the glossary batch. Order (D119): the artist designs now, KC sees the mock, and the build starts after test 2 merges and the glossary batch lands, before D29 slice 1.
- Out: theming, a "More" screen's contents, gestures (swiping between tabs), routing itself (#29, which can follow).
