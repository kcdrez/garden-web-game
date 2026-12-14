# Plan: discovery prototype build (Paige, 2026-12-14)

Brief: [discovery test](../briefs/2026-12-13-discovery-test.md) (D326) · Spec: [Desmond's trait and voice spec](../proposals/2026-12-14-discovery-trait-voice-spec.md) · Context: [Options A-D](../proposals/2026-12-13-discovery-first.md). Status: PM call, KC can override.

## Devin: start here
1. Build only the IN list below. Everything under CUT stays out, even if it looks easy.
2. New files go in `src/ui/prototypes/`, all prefixed `discoveryTest*`. One new row in `src/ui/dev/DevPanel.tsx`, copying `WalkTendRow.tsx`. No new Vite mode.
3. Own localStorage key `gardenDiscoveryTest.v1`. Nothing in the real save. Use `blendColour`, `clearOfSoil` and the colour names unchanged.
4. Put the rules (`breedChild`, `claimFor`) and the line data in plain `.ts` files with no React and no browser calls, taking `now` and `rng`. The screen is thin and throwaway; the rules and records are what survives.
5. Typecheck only. No tests. Don't commit. If it grows past the size below, stop and tell me.
6. Done = the checklist at the bottom.

## Verdict: go, with cuts
Desmond's spec is sound. The cuts below drop about a third of its writing and animation, and keep every part that is pure data or rules. The "toy" worry is real, so the build keeps the four doors open (one per "then what" direction) without building any of them. The playtest, not this build, is what shows whether a pairing needs a reason.

## Build list (throwaway test: does it survive a pivot to 1 resident, 2 wish, 3 widening, 4 swap?)
**IN (reused by any direction)**
- **Child record and the three elders as the same record shape**: survives 1-4. See the data model.
- **`breedChild(a, b, rng, now)`**: colour wobble, leaf and petal by coin flip with a 1-in-5 odd roll, glow 1-in-12 (coin flip if a parent glows), voice, quirk. Survives all four (a wish matches on traits; a swap sends the record).
- **`claimFor(child, a, b)` plus the reaction lines**: shape, voice, colour, odd. Desmond's table as data. This is where the charm lives; survives 1 (opinions) and 2.
- **Three-stage reveal as timestamps** (`stageAt`: colour, shape, voice), derived from `now`, so it works after a reload or an absence. Survives all.
- **Up to 3 seeds growing, parents freed at once**: a list in the store. Costs nothing, and the brief asks for it (question 2).
- **Quirks: 4 of the 8** (hums, "...probably", counts, "Noted."). Data only; add the rest later.
- **Bred shelf**: one line per child, "Name · A x B · A's pointed leaves, B's orange". Children can be picked as parents.
- **Glow**: a flag plus a faint shimmer and one extra line. The one mutation the brief asks for.

**IN (screens, clearly throwaway)**: a pick-two screen with the three elders and the shelf; a seed card showing its current stage; placeholder leaf and petal drawn from a shape id, colour as a tint. A CSS bee slide or a 🐝 stands in for the flight. Use the real bee animation only if it mounts alone in under about an hour; do not refactor it.

**CUT or deferred**
- **Voice mixed per moment (the "other parent's voice for one moment")**: one voice per child plus its quirk. Reason: extra data per moment, and a resident build will reshape it anyway.
- **Quirks 5-8**: add if the first four feel thin.
- **The end-of-reveal parent line and the glow-beat parent line**: keep only the glow line. Reason: the claim line already carries the parents' reaction.
- **Patterns, a second mutation, an overnight stage, a naming screen**: names reuse the existing picker or "Little {A}". Reason: out of the question's scope.
- **Bee flight as its own art pass, sound, transitions**: placeholder only.

## Data model (pivot-friendly; plain JSON, so a child can later be a resident, a wish target or a swap)
```
Plant = { id, kind: 'elder' | 'child', name, parents: [id, id] | null,
          parentNames: [string, string] | null,   // snapshot, so an origin line works for a plant we don't hold
          colour: {h,s,b}, leaf, petal, glow: boolean, voice, quirk | null, bornAt }
Seed  = { id, parents: [id, id], startedAt, stageAt: {colour, shape, voice}, childId }   // the child is made at pairing, stored hidden until its stage time
Store = { v: 1, plants: Plant[], seeds: Seed[], log: Event[] }
```
Ids are unique strings (`c-` plus base36), never array positions. Trait values are string ids from one `SHAPES` table, so widening later is a data edit, not a migration. No field refers to the screen. Nothing here carries over to the real game's save.

## Data for a valid test (local only, no analytics service)
One capped array (last 500) in the same key, written by one `logEvent(type, data)` function. Events: `session` (open time, gives return gaps for question 5), `pair` (parent ids, whether each is a child, how many seeds were already growing: questions 1, 2), `stage-seen` (seed, stage, ms after it was ready: shows whether waiting was a gate), `shelf-open`, `reveal-skip`. A "Copy log" button in the screen puts the JSON on the clipboard, and a one-line "Note" box adds a free-text event. It is NOT a server, a tracker or a dashboard, and it cannot judge question 3 (did I care about a child) or 4 (a pull to look something up); KC's own words answer those.

## Size
Small to medium, about 6 new files and one row (rules, line data, store plus log, screen, row, a style file), roughly 1.5-2 dev days. Larger than the cut list says means stop and re-scope.

## Forks for KC
None that are genuinely his. PM calls, KC can override: shape rule by coin flip, not two copies per part (Desmond's lean); wobble starts at hue +-12 and is tuned from KC's first three children; wall-clock stages, not overnight; no ghost, no count, no list (the brief's non-goals).

## Non-goals
No residents, wishes, neighbours or swaps, no new kinds arriving, no pressure clock, no economy, no tutorial, no polish, no changes to pairing, `colour.ts` or the real save, no tests, no commit.

## Definition of done
- [ ] `npm run typecheck` is green.
- [ ] `npm run meadow:bloom:dev` opens with the new row in the Dev panel, and the screen closes cleanly.
- [ ] One full flow works: pick two, seed grows through colour, shape and voice, a parent reacts, the child lands on the Bred shelf, and it can be picked as a parent.
- [ ] A second pairing can be started while the first is growing, and a reload keeps every seed at its stage.
- [ ] The dev speed-up (the Dev panel's clock speed, or a local x60 toggle if the prototype can't read it) makes a full reveal take a few seconds.
- [ ] "Copy log" produces the five event types.
