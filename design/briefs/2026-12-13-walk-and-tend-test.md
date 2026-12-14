# Brief: walk-and-tend test slice (Option A)

**Date:** 2026-12-13 · **For:** Devin (build), KC (plays) · **Status:** Approved by KC as "Option A for now" ([D308](../open-questions.md)); scope = PM call, KC can override
**Links:** [proposal](../proposals/2026-12-13-walk-and-tend.md) · [D309 walking is a gate](../open-questions.md) · [D307 isolation model](2026-12-13-comparison-build.md)

## Intent
KC: a gardener you walk to plants and tend in the world, instead of menu actions. Test tap-to-walk on the existing grid.

## Who and why now
KC, on desktop or phone, over about 10 visits. It is also KC's way to feel an answer to #132 (is there a game here?).

## Goals
- Walking and tending feels like play, not a menu in costume.
- Walking is a **gate on purpose** (D309): finite speed and reach, so layout matters. No instant travel in the test.
- A plant's want is visible on the plant ("thirsty", aphids), and answering it differs by friend.

## What success feels like
After ~10 visits KC can say: did I want to walk, did the layout ever feel poorly reachable or a toll, did a plant feel like a friend, was any visit fun. If no visit was fun, walking does not rescue it.

## Scope (thin)
One screen: the built first friend plus one corn and one radish on existing grid cells; a gardener that walks cell to cell on tap; at most two visible wants (dew, one pest); one bee box to carry and place; one tool carried at a time (tests reach and trips); dawn clock as a setting. Everything `[PLACEHOLDER]`.

## Constraints and non-goals
- **Isolated:** own localStorage key, throwaway, not wired to the real save or garden (like D307).
- Tap-first (D310 platform lean); no keys, free-walk, terrain or pathfinding beyond the grid.
- No economy changes, no polish. First slice: no decay, invitation only.
- **Second step (D311, PM call, KC can override):** KC chose b for #134: neglect may nudge a trait, never remove anything. After the first visits, add one thin version: aphids left past x seconds `[PLACEHOLDER]` make that plant's offspring a little more aphid-vulnerable; one pest, one trait, shown on the card, nothing lost. If b feels too boring, c stays open.
- Size: small to medium, about the D307 build. Say so if it grows.
