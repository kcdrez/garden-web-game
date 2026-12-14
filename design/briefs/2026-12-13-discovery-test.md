# Brief: discovery and breeding test (Option A)

**Date:** 2026-12-13 · **For:** Desireé (traits and lines), Devin (build), KC (plays) · **Status:** Approved by KC ([D326](../open-questions.md)); scope = PM call, KC can override
**Links:** [proposal](../proposals/2026-12-13-discovery-first.md) · [D325 best moment](../open-questions.md) · [D324 lean](../open-questions.md)

## Intent
KC: "i want to do discovery and breeding as a small test next." Find out whether breeding for surprise, with no pressure clock, is the missing thing. A test, not a direction change: #132 and #140 stay open.

## Who and why now
KC alone, several short sittings. His best moment was the first hybrid and he "was bummed we only had one" (D325); this gives him many.

## What success feels like
After the first child: a small gasp. After the third: he names a pairing he wants to try. Waiting is charming, never a gate. He cares about a child more than its parents.

## Smallest slice (everything `[PLACEHOLDER]`)
- 3 starting elders (Rowan, Linden, Yew, `MEADOW_START.friends` in `src/game/content/meadow.ts`, with their three voices). Pick two, the existing bee flight plays.
- Result: a **seed** that reveals in three stages (colour, then shape, then voice), about 20-40 s total (placeholder). Optional: start another pairing meanwhile.
- Traits: **continuous colour** (hue, saturation, brightness blend, reuse `colour.ts` and the pairing rules); **a few shape traits** (about 4 for leaf, 4 for petal, mixed or blended); one rare mutation; a voice mixed from the parents' lines plus one quirk.
- Parents react at the reveal ("It has my frills!"); the child speaks. Writing budget goes here, not into shape count.
- A simple **"bred" shelf**: each child with its parents' names (one-line origin). Children can pair onward.

## Non-goals
No ghost preview, no book grid or silhouettes, no counts or "x of y", no pressure clock, nothing decays or is lost while away, no scores, no economy, no neighbours, no wishes, no tutorial or polish, placeholder art.

## How it's built (throwaway-safe)
Prototypes (dew, walk, juggle) are separate screens opened from `src/ui/dev/DevPanel.tsx` rows (`src/ui/prototypes/`) with their own localStorage key and style file; they run inside the `meadow-bloom-dev` build (`npm run meadow:bloom:dev`, `src/mode.ts`). **Add one more prototype row there; no new Vite mode, nothing wired into the real save.** Reuse pairing, colour and bee animation, do not change them. Check the pure rules are `now`-based and testless (idea phase: typecheck only). Size: small to medium; Devin says so if it grows.

## Questions KC's playtest answers
1. After the first child, did it surprise me? After the third, do I name a pairing to try?
2. Was waiting charming or a gate? Did I start another pairing during it?
3. Did I care about a child more than its parents? Which, and why?
4. Any sense of a list to finish, or a pull to look something up?
5. Would I come back tomorrow to see who grew?

## Decided for you, override if you want
- **Where it runs:** a prototype row in the existing bloom dev build, not a new mode (a new mode adds a save key, tab title and package script for no gain).
- **Seed stages:** wall-clock seconds, with the dev speed-up for checking; no overnight stage in the first cut.
- **Genuine forks for KC:** none yet.
