# The endless garden: how land keeps growing past 12 plots

**Date:** 2026-12-10 · **By:** game designer · **For:** KC, PM, simulator
**Question:** #12, KC direction D135 ("Ideally endless or near with rising costs. Confer with designer and sim.")
**Brief:** none yet. D135 is the intent, and it builds after D29 slice 1.
**Read with:** D99 (today's plot ladder), D27 (slowing down), D53 / #38 (coins pile up after two weeks),
D80 (28k research studies), [caps draft](../progression/caps-draft.md), [end-game ideas](../progression/endgame-ideas.md) #1,
plants.md 4b (fixed 4-wide grid, fenced 2×3 areas, herbs need fixed neighbours).

## What has to hold
- **No player maths.** The next piece of land shows one price and one wait (`Next plot · 9,000 🪙 · 1 d 12 h`),
  and the only comparison is against the coins you hold. No formula is shown.
- **The grid stays 4 wide** so neighbours never change (herbs). Land grows **downward**, in fenced 2×3 areas,
  two side by side. How it scrolls or pages on a phone is the artist's call.
- **#38:** coins held on day 35 are about 11k / 44k / 33k (casual / regular / active, with D80), and every
  price-only option ends by day 30–35. Land is the lasting want the sim said month 2 needs.
- **"Near-endless" comes for free** if each plot's price grows faster than one plot adds to income: the gap
  between plots keeps widening, so there's no need for a hard cap.
- **Two risks of more land:** more taps per visit (a chore), and water (new plots sit empty if the Well can't fill
  them, caps draft).
- **Build time** rises to the 36 h cap and then holds there (caps draft: one builder slot). Past the cap, only the
  price keeps rising.

## Options

### A. The ladder keeps going (numbers only, the KISS baseline)
- **Identity:** the same plots, forever, each a bit dearer.
- **How it plays:** after plot 12 a new fenced area appears below, and its tiles unlock one at a time, as today.
  Each plot is about ×1.5 the last `[PLACEHOLDER: multiplier, sim]`: 13: 24 h · 2,700 🪙 · 14: 30 h · 4,000 ·
  15: 36 h · 6,000 · then 36 h each at 9k, 13.5k, 20k, 30k, 45k (plot 20) … about 230k at plot 24.
- **Feels:** steady pride, a fence that keeps moving back. At a regular player's ~6k a day, plot 18 is a few
  days of saving, plot 20 a week, and plot 24 a month.
- **Phase:** mid into end game. **Replay:** none of its own.
- **Pros:** it uses a sink that already exists, so there's nothing new to learn. It answers #38 directly, and it's
  the simplest thing to sim. It also makes Well levels wanted again, because new plots need water, so coins and
  the builder alternate (D53's target).
- **Cons:** plot 30 is plot 3 again: more, not different. It adds taps. **Resembles:** every farming game's "clear
  more land" (Hay Day, FarmVille), with no difference to point to.
- **Size:** small (a constant and a scrolling grid).

### B. Each new area is a choice of what it borders (recommended)
- **Identity:** your garden grows in a shape you chose, toward what you care about.
- **How it plays:** when an area's plots are all bought, the next fence offers **2–3 kinds of area**. Each kind shows
  what it adds, in things you already have:
  - 🟫 **Open bed**: 6 plots.
  - 🌳 **Hedge bed**: 4 plots + 2 herb-pot corners (herbs' neighbour verb, more room to place them).
  - 🌼 **Meadow edge**: 3 plots + 2 Meadow spots (room for more rooted friends and families).
  - (later) 🪨 **Stone bed**: 4 plots that only fit trees and bushes (D29's Soil milestones)
    `[PLACEHOLDER: kinds and counts]`.

  Picking the kind is free. Inside the area, plots unlock one at a time at **A's prices** (one ladder, whatever the
  kind), so the cost is always just "the next plot".
- **Feels:** "my garden is the one with the long hedge and all the herbs." Two players' gardens at day 60 look and
  play differently.
- **Phase:** mid into end game. **Replay:** a different shape each garden, and each area's pick depends on where
  you are (plots short, friends waiting for a spot, herbs).
- **Pros:** it's a choice, not just a price. It grows the systems that already exist (herbs, the Meadow, D29's
  categories) rather than adding new ones. It has A's numbers, so it's still the #38 sink, and it's phone-friendly.
- **Cons:** each kind needs art, and the kinds must not have a solved pick (the sim checks). Meadow spots and
  pot corners are capped knobs today (caps draft), so this lifts those caps through land rather than levels.
- **Resembles:** land expansion in farming games and Islanders' "pick your next tile pack". The difference is that
  each area is a lasting say in *which of your systems grows*, and nothing is random.
- **Size:** medium.
- 💰 Cosmetic area looks (fence styles, path stones) could be a paid extra. That's low risk because it's looks only.
  For the PM to add to `monetization-ideas.md`.

### C. Bold: past the garden, new places that break one rule (end-game #1, direction A)
- **Identity:** the garden doesn't get bigger, your world does: each new place plays by a different rule.
- **How it plays:** land past plot 12 (or past B's first few areas) is a **new place** with its own small grid and
  its own ladder. The first is the **🪷 pond**, opened by D29's 💧 Water milestone, which already plans water plants.
  Its rule: **pond plants use no water, and they spread** into empty pond cells on their own. You steer them with
  stepping stones and by thinning (harvest), not by planting. The sprite-swap test passes because you'd still
  play it differently. Each place's first cell costs about what the garden's next plot would
  `[PLACEHOLDER]`, so coins keep sinking. Later places: a dry slope (grows only while you're away), a shade grove.
- **Feels:** discovery. "I have a pond now, and it does its own thing."
- **Phase:** end game. **Replay:** high: every place is a new puzzle, and places can come one per content update.
- **Pros:** it's what KC asked for in end-game #1. It gives coins a use that water doesn't block (the caps draft's
  "uncapped water outruns everything" risk), and it adds visits that aren't more taps on the same plots.
- **Cons:** big. Every place is a new rule set, art, and a sim. It also doesn't help month 2 soon.
- **Resembles:** OGame's planets (KC's own reference). The difference is that each place changes *how* you play,
  not just how much.
- **Size:** big.

## Recommendation
**B, on A's numbers, with C as the end game's first place later.** A alone meets #38 but only gives more of the same;
B is A plus one real choice per area, and it grows the herbs and the Meadow we already have. The simulator should
run **A first** as the baseline (it's B with one kind), then B's kinds. C is designed on its own once D29's Water
milestone exists, and the pond is where "endless" stops meaning "more plots".

**Pushback:** I don't think plots alone should be the endless part. Past about plot 20 a plot is a week's saving for
one more square of the same, and every one adds taps. Let the price curve make plots near-endless and taper
naturally, and let new places (C) and the seed track carry the true long tail. This also reverses the caps draft's
"field: capped, a phone screen holds only so many plots": the fixed 4-wide grid plus downward areas handles the
screen.

## What the simulator should test
1. **A's ladder past 12** (×1.3 / ×1.5 / ×2 per plot, time up to the 36 h cap), days 0–90, casual / regular / active:
   when does each profile buy plots 13–30? How many days pass between plots (target `[PLACEHOLDER: about 3–5 days in
   month 2, about a week in month 3]`)? Coin-choice rate on days 14–60, and coins held on days 35 and 60, against
   today's 11k / 44k / 33k?
2. **Water and the builder:** how many new plots sit empty because the Well can't fill them (dead buys)? Do Well
   levels become wanted again, so coins and the builder alternate (D53)?
3. **D27 and chores:** does more land go to long crops (good) or short ones (taps per visit climb)? Report taps per
   visit by day.
4. **B's kinds:** is any kind (open / hedge / Meadow edge) a solved pick for a profile on days 20–90?
5. **D80 together:** does the plot sink starve the 28k studies, or do they alternate?

## Discussion

## Decision
Pending.
