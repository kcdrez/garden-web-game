# Fruit drink: "a drink for every berry" (S1, D54)

**Question:** how does a fruit plant that's waiting for its drink look, read and respond? Design source:
[first-hour crops, "Follow-up 2026-12-11", S1](../proposals/2026-12-11-first-hour-crops.md#s1-a-drink-for-every-berry-recommended).
**Direction (designer, D54):** the plant waits "green and happy"; the cue "must not read as thirsty or sad"; the
card shows the drink and the pick like a crop's row, with no math.

The developer built it before the style guide covered it (commit `afe4118`), so this file judges the developer's
calls and adds the spec to the style guide (§4 "Fruit drink"). No new theme tokens are needed; everything reuses
existing ones.

## Spot-check 2026-12-09
Branch `worktree-agent-aa389ea4f1fefce95`, own dev server on port 5297, 390×844 (phone) and 1280×860 (desktop).
States checked: waiting with water, waiting when short, after the drink, keyboard focus, seed card (Fruits tab).

### The developer's calls
| # | Call | Verdict |
|---|---|---|
| 1 | Waiting tile: 🌳 plus a plain `.tag`, no corner mark | **Keep the look, change the tag text.** The plain white pill puts it with the tiles that are "your move" (`Plant`, `+4 🪙`); it isn't amber, dashed or drooping, so it reads as content, not thirsty. No corner mark is right: the petal mark already means "a kept plant, (not) watered", and a dashed water mark would read as thirsty. **But** `Water · 5 💧` doesn't fit a phone tile: at 390px it shows `Water · …` and **the cost is cut off** (needs ~83px, has ~65px). Use `−5 💧` at every size: the cost chip from the seed card, and the mirror of the ready tile's `+4 🪙` (minus = you pay, plus = you get, by §4a, not by colour). It fits at 390px with room (about 52px of text). |
| 2 | Drink box in the details (Care box pattern) | **Approved.** Same box, same button (`Water · 5 💧` / disabled `Need 5 💧`), same muted line under it. Fits the 360px popover. |
| 3 | Seed card "Again" row `−5 💧 → 🪙 47 in 15m` | **Approved, over the brief's `💧5 → 🍓47`.** The developer is right: `🍓47` reads as 47 strawberries, and it breaks §4a (costs are number first with a minus; gains are icon first). The arrow is a `.ledger-word`, so it's muted and not a chip. "Again" joins the shared words. Fits one line at 390px. |
| 4 | Tap when short opens the details (no nudge or pulse) | **Approved.** The details answer at the tile, with the disabled `Need 5 💧` saying why; that's the D36 rule ("the card says what's short"). A pulse would read as "your plant is thirsty", which is the feeling S1 must avoid. |
| 5 | No toast after a drink | **Approved.** The tile visibly changes (tag → 🌳 Strawberry + bar + `15m`), the water count drops, and planting has no toast either. No Undo: 5 💧 spent on purpose isn't worth a toast; a mis-tap costs water that would be spent anyway. |
| 6a | `Picked · waiting for a drink` (details subline) | **Approved.** Calm and true; "waiting" is the designer's word. |
| 6b | Tile aria-label `Strawberry, waiting for a drink, 5 water` | **Change.** A tap waters it, so the label must say so, verb first like the empty plot's `Plant Radish, 6 water`. Can water: `Water the strawberry, 5 water`. Short: `Strawberry, waiting for a drink: need 5 water` (the tap opens the details instead). |
| 6c | `Water the strawberry` (drink row) | **Approved.** Matches the Care box's `Water Pip`; a plain plant gets "the", a kept plant its name. |

### Must fix before merge
1. **Phone tag is cut off.** The waiting tile's tag reads `Water · …` at 390px, so the player can't see the cost
   of the one-tap drink. Tag text becomes `−5 💧` (U+2212 minus) at every size (`drinkTagText`). The details
   button keeps `Water · 5 💧`.
2. **Tile aria-label says what the tap does.** `Water the strawberry, 5 water` when it can drink;
   `Strawberry, waiting for a drink: need 5 water` when short (`waitingPlotLabel` takes the shortfall).

### Follow-up (not blocking)
1. **When is the water coming?** Short of water, the details say `Need 5 💧` but not when. Add the seed card's need
   line under the drink row (`Need 3 more 💧 · next +5 in 14m`, same `.ledger-need` look). The Care box has the
   same gap, so fix both together. Small.
2. **Dig up is only reachable when short.** With water, a tap waters at once, so a player who wants to dig up a
   waiting strawberry must water it first (then dig it up from the growing tile's details). Fine for now; flag for
   the PM if players ask. (Same shape as a one-choice ready tile.)
3. **`Its next 🍓: 🪙 47 in 15m.`** renders with a gap before the colon (the emoji's side bearing in the muted
   line). Cosmetic; leave it unless real art keeps it.
4. **🌳 means two things** (the Meadow, and a fruit plant between fruits). Already noted in §5; real art for the
   fruit plant (a strawberry bush, not a tree) removes it. Waiting and regrowing share the same sprite on purpose:
   it's the same calm plant; only the tag or timer changes.
5. **A tiny "drink" motion** (a drop falling into the tile, 300ms) could make the drink feel like care. Not needed
   for the loop; note for the polish pass.

### Checked and fine
- Colour blindness: waiting is told apart by its pill and the missing timer, not by colour. Tag text `#2A2320` on
  `#FFF8EC` is the existing tag pair (passes AA).
- Focus ring visible on the waiting tile (phone and desktop); tap target 80×100 phone, 141×141 desktop.
- After the drink, the tile becomes the regrowing state (🌳, name, empty bar, `15m`); the water drops by 5.
- Seed card screen-reader sentence ends "Again, after each pick: give it 5 water to get 47 coins in 15 minutes."
- Tap counts: pick + drink = **2 taps** per berry, no dialog (style guide §8).

## Discussion
(KC's and the PM's notes go here.)

## Decision
Spec decided by the artist (2026-12-09) and added to the style guide §4 "Fruit drink"; the two must-fixes go back
to the developer. KC or the PM can override.
