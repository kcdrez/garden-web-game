# Seed card clarity: say what each number is

**Date:** 2026-12-09 · **Owner:** UI designer · **Status:** Proposal, decision pending
**Scope:** the seed card (recipe strip) under the seed row in the Garden dock. No code changed.
**Mockups:** [seed-card-options.html](mockups/seed-card-options.html) (open in a browser; phone width stacks, desktop shows a grid) ·
phone: [A](mockups/seed-card-a-phone.png) · [B](mockups/seed-card-b-phone.png) · [C](mockups/seed-card-c-phone.png) ·
desktop: [all options](mockups/seed-card-desktop.png)

## The question
KC's play feedback (2026-12-09): *"the hints and icons work but are confusing. unless we explain
what each of these mean, not sure if itll be clear."*

Today the card reads (visible text, then the hidden screen-reader words in brackets):

```
🫜 Radish | 🪙 1 (costs 1 coins) | 💧 1 (1 water) → ⏱️ 10s (grows in 10s) → 🪙 4
```

### KC's direction
- The card should read on its own. A tutorial at each new mechanic unlock will help, but it is
  not the fix for this card.
- Visible state and simple comparisons, no player math.
- "costs 1 coins" is wrong grammar.

### What the player sees and feels now
I looked at the built card at 390 px and 1280 px (`src/ui/garden/recipe.ts`, `SeedRecipe.tsx`,
`RecipeSticker.tsx`; `.recipe` / `.st` in `src/style.css`). The problems:

1. **🪙 means two opposite things in one row.** `🪙 1` (you pay) and `🪙 4` (you get) look the
   same. Only the background tint differs (sunken vs accent-soft), and under deutan/protan
   those two tints are almost the same beige. **Colour is doing the work alone, which breaks our
   own rule.**
2. **The arrows have to explain everything.** `→ ⏱️ 10s →` reads as a sum or a swap, not as
   "plant, wait, sell". Nothing says "sells".
3. **The words exist only for screen readers.** The labels ("costs", "grows in", "sells for") are
   already written, just hidden. Sighted players get the bare icons.
4. **On phone the plant name is hidden** (`.recipe-who` is `display:none` under 760 px), so the
   row starts with a coin and nothing says what it is for. The selected packet above helps, but the
   card doesn't stand alone.
5. Small: owned seeds read `×1 yours` next to a packet that already shows a `×1` badge and a price.

Feel we want: **a seed packet's back.** You glance at it and know what you put in, what you get
and when, the way a recipe card says "Ingredients / Makes". Plain words, no decoding.

## Options
All three keep the sticker look, the tokens and the icon table. None adds a tap or hides anything
behind one: choosing a seed is still 1 tap and planting 1 more. The card is read-only info.

### A · Captioned stickers (small)
Keep the one-row strip and the arrows; each sticker gets a one-word caption above its number:
`Seed` / `Water` → `Grows` → `Sells` (plus `or bees`, `Again`, `Pot`, `Helps` where they apply).

```
┌──────┐┌──────┐  ┌──────┐  ┌──────┐
│Seed  ││Water │→ │Grows │→ │Sells │
│🪙 1  ││💧 1  │  │⏱️ 10s│  │🪙 4  │
└──────┘└──────┘  └──────┘  └──────┘
```
Mockup: [phone](mockups/seed-card-a-phone.png), [desktop](mockups/seed-card-desktop.png) (top right).

- **Pros:** smallest change (one extra line of 12px caption text per sticker, same data). Keeps
  the recipe-strip look KC has already seen. Each icon is now named where it appears.
- **Cons:** on phone, anything beyond the simplest radish **wraps at an unpredictable spot**: the
  arrow ends up at the end of a line, and "Sells" starts the next one (see the owned radish,
  sunflower, strawberry, basil in the phone mockup). The flow it relies on breaks exactly when the
  plant gets interesting. Stickers grow from 34 to 46 px tall. Pay and get still sit side by
  side, so comparing them still means reading across the row.
- **Size:** small.

### B · Two lines: Plant / Get (small–medium) ★ recommended
Split the card into what you put in and what you get back, each line led by a word. Time becomes
plain words on the Get line.

```
Plant  [🪙 1] [💧 1]
Get    [🪙 4]  in 10s
```
Variants (all in the mockup):
```
Plant  [🫜 your seed ×1] [💧 1]            ← a seed you own (primary-soft, as today)
Plant  [🪙 2] [💧 1 · have 0]               ← water short (dashed warning, as today)
Get    [🪙 6] or [🍯 1]  in 20s             ← flower
Get    [🪙 33]  in 15m, then every 5m        ← fruit (replaces ⏱️ / 🔁 stickers)
Plant  [🪙 40] [💧 10] + pot [🪴 50 🪙]      ← herb
Helps  🌿 nearby plots grow 1.5× faster      ← herb, third line
```
Mockup: [phone](mockups/seed-card-b-phone.png), [desktop](mockups/seed-card-desktop.png) (bottom left).

- **Pros:** **the two coin numbers stack in one column**, so "1 in, 4 out" is a simple
  comparison with no math. In vs. out is carried by a word, not a tint, so it holds under every
  kind of colour blindness. Reads as a sentence ("Plant for 1 coin and 1 water, get 4 coins in
  10s"). Predictable on phone: line 1 is always cost, line 2 always gain, none of the five mockup plants
  wraps mid-line at 390 px. Drops two icons (⏱️, 🔁) and both arrows, so it's less to
  read, not more. The visible text and the screen-reader sentence can be the same words.
- **Cons:** about 40 px taller on phone (two rows instead of one) in the radish case; an herb takes
  three lines. That pushes the dock up a little in the thumb zone (not yet checked against the
  full Garden screen at 844 px; I'll check at the spot check). "in 15m, then every 5m" is longer than two stickers on a narrow phone
  (on a very narrow phone it would wrap under the coin chip; still readable, since the
  words go with it).
- **Size:** small–medium (one component's markup and CSS; `recipe.ts` already has the groups).

### C · The grow line (bold, medium)
The card draws the trip: a seedling on the left with its costs under it ("Plant"), the same
progress track a plot uses in the middle with the time on a pill, and the grown plant on the
right in its ready ring with what it sells for ("Ready, sells"). Fruit and herbs add
"🔁 then every 5m" under the track.

```
 Plant                          Ready, sells
  (🌱) ━━━━─── ⏱️ 10s ────────▶  ((🫜))
[🪙1][💧1]                         [🪙4]
```
Mockup: [phone](mockups/seed-card-c-phone.png), [desktop](mockups/seed-card-desktop.png) (bottom right).

- **Pros:** the most "garden" of the three: it previews what will happen on the plot (seedling,
  bar filling, ready ring), so the card teaches the loop and the plot's look at the same time. Very
  little text. Pleasant on desktop, where the dock is wide.
- **Cons:** tallest (about 90 px on phone). When the left side has three costs (herb) or a warning
  (water short), the track shrinks to a stub and the costs wrap into a stack (see sunflower,
  basil). The ready ring and track are borrowed from the plot, so a quick glance can read the card
  as a plot. That's a new kind of confusion. More to build and to keep in sync with the plot's art.
  It still has a pay-coin and a get-coin at opposite ends with no words beside them; the captions
  "Plant" / "Ready, sells" carry it.
- **Size:** medium.

## Fixes that apply to whichever option wins
- **Grammar:** one plural helper for every label: "costs 1 coin", "costs 2 coins", "1 water",
  "1 seed yours". The visible text and the screen-reader text come from the same words.
- **Screen readers:** the whole card is one sentence, read in order, e.g. "Radish. Plant for 1 coin
  and 1 water. Get 4 coins in 10 seconds." Durations are spoken in full ("10 seconds", not "10s").
- **Phone name:** B and C don't need the plant name on phone (the selected packet above names it,
  and the row labels carry meaning), so the current hide stays. A would want it back.
- **Owned seed:** say "your seed ×1" (B) rather than "×1 yours".

## Should the pattern carry to other rows?
Yes, in a light form: **anything that both spends and gives shows the spend line above the gain
line, each led by a word.** A row that only spends leads with a verb ("Costs", "Needs"). Today's
candidates (each a separate small change; not part of this proposal's scope):
- **↩ Return button** subline `+1 🪙` → "get 1 🪙 back" (same coin ambiguity as the card).
- **Clear-a-plot cost box** and **pot** costs → lead with "Costs".
- **Place upgrade / research buttons** (`Raise / 90 🪙 · 40m`): the verb is already the label; add
  "takes" before the time if KC finds the `·` unclear there too.
- **Ready tag** gain chip `+6 🪙` stays: the `+` and the moment (a ready crop) already say "get".

A shared word list goes in the style guide once one option is approved: **Plant · Get · Helps ·
Costs · in · then every · or**.

**Shared rule: a minus on every cost** (KC, 2026-12-10). Anything you lose shows a real minus sign
(U+2212 `−`, not a hyphen), number first, icon after: `−1 🪙`, `−1 💧`, `−50 🪙` (pot),
`−1 🫜 your seed`. Water short keeps its suffix: `−1 💧 · have 0`. Gains keep no sign on the seed
card (the `Get` / `Ready, sells` label and the accent tint carry them); the ready tag's `+6 🪙`
stays as it is. Screen readers never hear "minus": the strip is `aria-hidden` and the card is read
as one sentence with verbs ("costs 1 coin and 1 water", "uses 1 of your radish seeds").

## Accessibility check (option B)
| Pair | Ratio | Needs |
|---|---|---|
| Row label (text) on surface | 14.6 | 4.5 ✓ |
| "in 10s" (text-muted) on surface | 6.2 | 4.5 ✓ |
| Sticker text on sunken / accent-soft / primary-soft | 12.1 / 12.7 / 12.3 | 4.5 ✓ |
| Warning text on warning-soft (water short) | 5.3 | 4.5 ✓ |

In vs. out no longer depends on colour: the words "Plant" and "Get" carry it. Water short keeps its
dashed edge and the words "have 0". Option A's caption (text-muted) on primary-soft is 5.2 ✓.
Option C's ready ring (accent) on surface is only 1.7, so it relies on its 2px ink outline, as on
plots.

No new colours or tokens. B needs one new size token when built: `--recipe-label-w` (52 px, the
label column) `[PLACEHOLDER: confirm at build]`.

## Inspiration and what's ours
Drawn from the back of a real seed packet and from a recipe card ("Ingredients / Makes"). Farm
games usually put sell price in a hover tooltip or a stats panel. We show it on the card, all the
time, in two lines of plain words, with no hover (it has to work on touch and in the app later).

## Recommendation
**B, two lines: Plant / Get.** It fixes the real problem (the same coin icon meaning pay and get,
told apart only by tint) with words, not colour. It makes the comparison KC wants a vertical glance,
reads the same on every plant type, and removes icons and arrows rather than adding them. The cost
is about 40 px of dock height on phone, which I think is worth it for a card players read at every
planting. A is the fallback if KC wants zero height change, but its phone wrapping is a real
problem. C is lovely on desktop but gets cramped on phone and borrows the plot's look in a way
that could confuse.

## Discussion
- **KC feedback (2026-12-10)** on the B and C phone PNGs: *"Those are pretty good. I think we need
  to have a minus sign when you lose things though."* KC hasn't picked B or C yet.
  - **Changed (B and C only; A and "Now" left as they were):** every cost chip now shows a real
    minus, number first: `−1 🪙`, `−1 💧`, the pot `🪴 −50 🪙`, water short `−1 💧 · have 0`.
    Gains unchanged. The minus rule is added to the shared word list above.
  - **Owned seed:** reads `−1 🫜 your seed` (was `🫜 your seed ×1`). Planting uses the seed up, so
    it is a loss like the others and gets the same minus; "−1" also replaces the "×1", which
    repeated the packet badge. In C the chip moved under the seedling with the other costs, and
    the caption is "Plant" like the bought radish.
  - **Basil pot:** the word before the pot chip is now "pot", not "+ pot", so a plus never sits
    next to a minus.
  - **No `+` variant added.** The labels (Plant / Get, Plant / Ready, sells) and the tint already
    separate in from out, and a sign on both sides adds noise. Easy to add if KC wants to compare.
  - **Screen readers:** each card is one `.sr-only` sentence, e.g. "Radish. Plant: costs 1 coin and
    1 water. Get 4 coins in 10 seconds." The visual strip is `aria-hidden`, so "minus" and emoji
    names are not read.
  - **Side effects to know:** in B, costs are now number-first (`−1 🪙`) while gains stay icon-first
    (`🪙 4`), so the two coin icons no longer sit in the same column; the numbers still stack. If
    KC prefers, gains can switch to `4 🪙` to line up (my lean if B wins; not done, since gains
    were to stay as they are). C got taller on phone: strawberry and basil costs now stack one per
    line under the seedling (the basil card is about 210 px tall at 390 px wide).
  - Re-rendered: [B phone](mockups/seed-card-b-phone.png), [C phone](mockups/seed-card-c-phone.png),
    [desktop](mockups/seed-card-desktop.png). The emoji font differs a little from the first
    render (render environment), not a design change.

## Decision
**B, Plant / Get, with a minus on every cost (KC, 2026-12-10).** KC: "B. C is too busy."
Open from KC on the same day: does the water need to say "−1 water per hour"? Answer: no plant
drinks over time. Seed water is paid once, at planting (fruit and herb repicks are free); only
Rooted friends in the Meadow drink per hour. Wording to make "once" clear is still to settle at build.
