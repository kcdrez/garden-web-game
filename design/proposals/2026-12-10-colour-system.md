# The colour system: what is colour for? (analysis)

**Date:** 2026-12-10 · **Author:** game designer · **Status:** analysis for KC, not a build plan
**Question (KC, D136):** "Not sure about color drift though. It's fun nod but I want the color system to be analyzed
before we do any more with it. What the color is for, benefits banes pros cons, what type of player, what stage of the
game, how much control should players have, etc."
**Brief:** none in `design/briefs/` yet; D136 is the direction. PM: add one if this goes further.
**Related:** [B+ write-up](2026-12-09-plant-friends-bplus.md) ("Colour: a tint system", round 10 dye, canvas) ·
[care and plots](2026-12-10-care-and-plots.md) (Option C, the hue nudge, D97) · [first hybrids](2026-12-09-first-hybrids.md)
(colour crosses, D34) · [pairing leg](2026-12-10-pairing-leg.md) (S2 off-colours) ·
[grown influence](2026-12-10-grown-influence.md) (option 3, colour drift) · artist's `design/ui/style-guide.md` (how colour is drawn).

## 1. What colour does today

**Built (src/game, src/ui):**
| Where | What it does |
|---|---|
| Planting (`rollColour`) | Radish (345° ± 15) and pumpkin (28° ± 20) roll a hue, saturation and brightness once. Other kinds have no colour yet. |
| Line seeds (`shiftColour`) | Her colour ± 4° hue, ± 3 saturation/brightness, kept in a 25–90 brightness band. A line can wander over generations. |
| Pollinating (`blendColour`) | Seedling = the parents' midpoint ± a little. |
| "Takes after Pip" (`takesAfter`) | Which parent a seedling "takes after" is decided by **colour distance** (ΔE). The only place colour decides a fact the game tells you. The words carry it, so it's readable without colour. |
| Soil clearance (#58) | Random rolls stay ΔE 15 from the soil. |
| Art (`PlantArt`) | The body is filled with the plant's tint inside an ink outline; the hybrid is two-tone "Dipped" (tier = finish, not hue). |

Personality, gifts, prices and rarity do **not** touch colour. There is no rarity or colour-named seed.

**Decided, not built:** the care hue nudge (D97: free, once per gift; per Option C it's actually a *shade* step,
lighter or deeper, not hue) · the late 🪙 dye, exact colour (round 10) · the Meadow canvas and 📷 picture (round 10) ·
colour crosses for pairs without a hybrid (D34). **Proposed, held or not chosen:** S2 off-colours past the band (#64;
D129 chose S3) · colour drift for "raised by Pip" (held, D136). **Principles on record:** "colour carries no gameplay"
(B+ principle 5) · "no year-long colour grind" and "late game, exact colour limited only by time" (KC, round 10) · bred
colours must stay reachable, even near the soil (KC, #58).

**Two things for the PM to check (not design calls):**
- `blendColour` runs the soil clearance on seedlings, which KC's #58 note says bred colours should skip.
- "Hue nudge" is named for hue but moves shade. Pick one word before it's built.

**What the count says:** a plant's colour can already come from **six sources** (roll, line shift, blend, care,
dye, and drift if added). Each one is small. Together, a player can no longer say *why* Pip is that colour, and colour
stops being a story you can read. That's the real risk behind KC's unease about drift, more than drift itself.

## 2. What colour could be for

| Job | Benefit | Bane | Serves | Stage |
|---|---|---|---|---|
| **Identity:** "this is Pip, not a radish" | The heart of the game (plants as friends); cheap; no balance work | Invisible to players who never look | Everyone, especially casual | First hour onward |
| **Lineage:** families look related | Shows breeding without numbers; "takes after" already uses it | Only works if the sources stay few and readable | Regular, collectors | Mid (lines, pollinating) |
| **Breeding goal** ("a deep pastel pumpkin") | Long-tail goal, endless replay, no economy risk | Drifts toward optimiser maths (ΔE, midpoints) and rerolling; KC's completionist worry | Active, collectors | Mid to late |
| **Self-expression** (canvas, pictures, Reddit) | Pride, sharing, a reason to keep mothers | Wants exact control, which kills surprise; needs the dye or a grind | Decorators | Late |
| **Reading state at a glance** | Fast reading | **Fails colour-blind players; banned** as the only signal. Already ruled out: state uses rings, icons, words | No one | No stage |
| **Trade value** in neighbourhoods | Warmth: "my red came from your garden" | Any value turns cosmetic into currency: rarity, hoarding, envy, pay-to-get pressure | Social, collectors | Neighbourhoods |

**My pick for its primary job: identity, with lineage as its grammar.** Colour says *who this plant is* and *whose family
they come from*. Breeding goals and pictures are welcome as side games on top, never the reason colour exists.

## 3. How much control, and when

| Control | Feels like | Risk |
|---|---|---|
| **None (random)** | Surprise at the sprout, "she came out pink!" | Completionists reroll; no agency |
| **Nudge** (care shade step) | "I raised her deeper" | Small; just one more source to read |
| **Steer** (choose parents, shift, S2) | Craft over generations | Midpoint maths and spreadsheets for optimisers; a "best pair" for a target colour is *solved*, though harmless while colour has no value |
| **Set** (dye) | Painting | Removes the surprise; fine late, deadly early |

A **ladder by stage** matches KC's round 10 call: none in the first hour → nudge early → steer mid → set late. The
solved-pick risk is **zero only while colour carries no value**. The day a colour is worth coins, or is rarer in a
neighbourhood, steering becomes maths and dye becomes a must-buy. That's the line to hold.

**Accessibility:** colour is never the only signal for state, tier, kind, personality or family. Today that holds
(the "takes after" words, the finish for tier). Shade (light/deep) reads better than hue for colour-blind players, so
any player-facing control should move shade first. A named colour in details (`deep rose`) is still unbuilt.

## 4. Framings

### A. Colour is a portrait (identity first)
- **Identity:** a plant's colour is part of who they are, like a face.
- **How it plays:** you get the roll at sprout; line seeds and seedlings look like family; care nudges shade; the dye
  comes late. Fewer sources: the shift stays small, and nothing else changes a grown plant's colour except care and dye.
- **Feels:** "that's Pip". Recognition, attachment.
- **Pros:** fits the heart of the game; no balance; casual-friendly; cheap. **Cons:** colour players get a quiet
  mid-game; some never notice. **Drift:** a poor fit. It changes a face for a reason you can't see. The badge and
  voice line carry "raised by Pip" better. **Size:** small (mostly *not* adding).
- *Resembles:* Tamagotchi and pet games' unique looks; ours ties it to a family you can see.

### B. Colour is a breeder's craft
- **Identity:** colour is the long-tail breeding goal.
- **How it plays:** steering is the point: parents, line shifts, S2 off-colours, a colour journal; dye stays very late
  or is cut.
- **Feels:** pride over generations.
- **Pros:** deep replay for active collectors. **Cons:** pulls toward maths and rerolling, which is KC's "year-long
  grind" worry back again; casuals get nothing. **Drift:** a *tool*, which is the problem: optimisers would plan
  placements around it. **Size:** medium.
- *Resembles:* Animal Crossing flower genetics; ours shows everything, but optimising is still the game.

### C. Colour is paint (self-expression)
- **Identity:** plants are pixels for your picture.
- **How it plays:** the canvas and dye arrive earlier, pickers and eyedroppers; breeding colour matters less.
- **Feels:** making something to share.
- **Pros:** great for decorators and social sharing. **Cons:** turns friends into material, against the heart; the
  surprise dies. **Drift:** noise that fights the painter; it would need an opt-out. **Size:** medium to big.
- *Resembles:* pixel-art games and Minecraft map art; the difference is that each pixel was raised.

### D. Bold: colour travels only between people
- **Breaks the assumption** that each player makes their own colours. No dye, no nudge: your garden's colours are
  fixed at roll, and **new colours only arrive through lineage**, including a neighbour's mother (D34 already puts
  level 2 behind a neighbour). A colour is a keepsake of who you met, never sold or ranked.
- **Feels:** "the violet line came from Sam's garden".
- **Pros:** gives neighbourhoods a warm, non-economic reason to visit; very original. **Cons:** solo players get a
  narrow palette until neighbours exist; it reverses KC's round 10 "exact colour late"; trading pressure if anyone
  starts valuing rare colours. **Drift:** the *centre* of it: "raised by Pip" is how colour moves. **Size:** big (needs
  neighbourhoods).
- *Resembles:* seed swaps in real life; I know no game that makes colour purely social.

## 5. Recommendation
**A, the portrait, as the rule; keep the late dye (C's best part) as KC already decided; save D's idea for when
neighbourhoods are designed.** Concretely: colour's job is identity and family. It never carries value, never shows
state alone, and its sources stay few enough that a player can tell why a plant looks the way it does. The control
ladder (none → nudge → steer → set) by stage stands.

**On drift: don't build it as colour.** It would be a fifth source, passive, and too small to see on a sprite. "Raised
by Pip" already lands through the badge, the name and her voice line. If KC wants a visible touch, give the badge a
tiny swatch of Pip's colour: it *shows* the family without changing the plant.

**Pushback:** the question underneath is "how many things change a colour?", not "is drift fun?". I'd also look
again at whether care's shade nudge and the dye both earn their place, or whether one is enough.

## Questions for KC
1. **Is colour's main job identity (who she is), or a breeding goal (something to chase)?** Everything else follows.
2. **Should colour ever be worth anything** (rarity, trade, a neighbourhood keepsake), or stay purely cosmetic forever?
3. **How many things may change a plant's colour?** Today: roll, line shift, blend; decided: care nudge, dye. Cap it there
   (no drift), or let drift in?
4. Smaller: should hybrid seedlings skip the soil clearance (your #58 note), and is the care nudge "hue" or "shade"?

## Discussion

## Decision
Pending.
