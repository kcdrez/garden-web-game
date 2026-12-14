# Discovery-first: build the game around the first-hybrid moment (Desmond)

No brief yet (Paige is writing a synthesis; link it here when it exists). Context: [juggle friends audit](2026-12-13-juggle-friends-audit.md), [bee slice 1](2026-12-12-bee-slice-1-pollinate.md), [replay engine](2026-12-13-replay-engine.md), Meadow start in `src/game/content/meadow.ts`. Direction, not a build.

## Question
KC leans away from timed juggling: "a timed game like this can't have the emotional impact I want... everything is missing something." His best moment in any build: the first hybrid. The dialogue, a new colour and a new shape he hadn't seen, a charming bee animation, then "I wanted to try other experiments and was bummed we only had one." Is a discovery-first game the missing thing?

## Goals (what the reveal needs)
- **G1 Surprise:** the result is not known beforehand. It must be *unforeseeable but legible after*: "ah, that's the yellow from Rowan".
- **G2 A felt possibility space:** I sense there is much more than I've seen, without a list of it.
- **G3 Ritual and charm:** the pairing is a small scene (bee, pollen, a pause, a sprout), not a form.
- **G4 Voices:** the plants react to the pairing and to the child. Friendship is who they turn out to be.
- **G5 Want-more:** one result makes me think "what if I paired those two?".
- Non-goals: scores, streaks, loss, FOMO, a completion count, random rolls for money (D311, cozy).

## What made the moment, and what broke it later
- **Made it (already exists):** Meadow pairing with elders' three voices; a bee flight with a timer; child inheriting a colour (hue, saturation, brightness) and a pattern; a name and lines for the newborn. Colour is continuous (a real range), so a child could be a shade nobody saw: that is the part that landed.
- **Broke it in the juggle build:** (1) **a fixed grid of 6 looks x 4 personalities, with a book showing every outcome in advance**: no surprise, a finish line, an unlock path. (2) **Ghost preview** of the result removed the one unknown. (3) **Breeding as a chore** between watering tasks: "why plant more?" had no answer because there was no wanting. (4) **One breeding available in the first sitting**: the want-more had nothing to feed on (his "only had one").
- **Conflicts to flag:** D316/D322 (breeding in two steps with a ghost card) and the book-as-grid are *contrary* to this. Timers (OGame-style, anticipation) survive only as short *ritual* time, see waiting below.

## Design answers (my honest take, not decisions)
- **Size of the space:** enough that the second pairing already surprises, small enough to learn by feel. A grid of 24 is too small (all seen in an hour). Make **traits independent and continuous**: colour (a hue range, not 3 primaries), 1 shape trait per part (leaf, petal, stem: about 5 each, mix to blend), a pattern, a size, a voice. Roughly 5 x 5 x 8 x continuous colour is thousands of children, with only ~6 starting parents. The player doesn't need to know the count; they need to see that colours *blend* and shapes *mix*.
- **Hidden until grown?** Yes: the child is a **seed** whose outcome shows when it sprouts (colour first, then shape at leaves, then voice at bud), in stages. That *is* the waiting. No ghost preview. Show only **inherited-from hints** on the parents (say "Rowan's yellow, Linden's frilly leaf") *after* the reveal, never before.
- **What waiting is:** anticipation, never a gate. 2-4 minutes real time is enough, and is always optional: you can pair three more while the first grows. While waiting: the seed wobbles, parents gossip about what they hope for (lines), the bee has a small errand. Never "can't do anything until it hatches". Nothing decays when you're away (D311); a seed waits at its stage.
- **Friends from who they turn out to be:** a child's voice is a *mix* of parents' lines plus one new quirk; parents *react* at the reveal ("It has my frills!"). Over time they remember what they were bred from. A child has a one-line origin page, not a silhouette.
- **Minimum experiments before "more":** my guess **3-5**. First: a clean surprise. Second: "wait, mixing *these* changes *that*". Third: a hypothesis ("red plus yellow should be orange? it was pinker"). Test: after 5, does KC name a pairing he wants to try?
- **Avoiding a checklist:** no count, no silhouettes, no "x of y". A keepsake shelf the player *arranges* (a window, a bed, a garden corner) of what they raised. The only list is the player's own garden, and it fills in order of what *they* cared about.
- **Toy or game?** Honestly: mostly a toy with a purpose at the edges. A toy can be enough (Spore's creature creator was beloved on its own), but it needs a pull past hour 3. Don't hide that; the pull is *rare and odd arrivals* (a mutation trait that surprises even the rules), neighbours' gardens (visit, swap seeds), and a few elders' wishes as gentle prompts. Not pressure.

## Comparison
- **Viva Pinata:** closest: romance ritual, species discovered by feeding conditions, a Pinata dossier. Ours differs: continuous blends not fixed species; dialogue; no hunger or sickness. Its flaw for us: a *discovery checklist* (Pinata Vision). Avoid.
- **Creature breeders (Neopets, Flight Rising, Monster Rancher):** deep traits, but gene tables and market; ours has no tables and no trading economy.
- **Spore creature stage:** freeform making and sharing; ours is pairing, not sculpting, and the plants *speak*.
- **Stardew/Bee-sim hybrids:** recipe discovery with a reference wiki; ours has no recipes: no "right answer".

## Option A: Thin test, no clock (recommended first)
- **Identity:** the existing Meadow pairing, a much bigger result space, a "bred" shelf, no timers except the seed's stages.
- **How it plays:** 3 elders start. Pick two, the bee flies (existing animation), a seed appears, a short 20-40 s reveal in three steps, the child speaks, parents react. Child can pair onward. Space: continuous colour, 4 shapes x 2 parts, 8 voices mixed, one rare mutation. No ghost, no book grid; the shelf shows who you've raised with their parents' names.
- **Feels:** anticipation, a small gasp, "do that again". Phase: early; replayable by the unrepeatable children.
- **Pros:** tiny, tests only the question. **Cons:** may be too shallow for mid/end; art for shapes is placeholder. **Size:** small. Reuses Meadow and bees. Overlaps Viva Pinata only in the idea of breeding; ours has no fixed species.

## Option B: Experiments with a question (light goals)
- **Identity:** the same, plus a garden *wish* from a friend ("Old Yew dreams of a sky-blue with round leaves") you chase by experiments.
- **Pros:** gives a direction; ties to friends. **Cons:** can become a quest list/unlock path; a wish needs a clear way not to be solved by recipe. **Size:** medium. Risk of "solved best picks" if wishes are deterministic.

## Option C (bold): The garden is a gallery; the game is sharing (neighbours)
- **Identity:** breeding is the whole game; the *reason* is a neighbour's visit: they see your plants and you see theirs, and pairing across gardens (pollen on the wind, a bee carrying) makes something neither of you planned.
- **How it plays:** you send a bee with your child's pollen to a neighbour's friend; it comes back as a seed in *both* gardens, with different voices. Warmth with neighbours is the pull.
- **Feels:** gifts and surprises, an audience. **Pros:** strongest long-term replay, matches neighbourhood vision. **Cons:** needs a server/async before a test; a throwaway can fake it with a "neighbour" NPC garden. **Size:** big. Resembles Flight Rising/Animal Crossing visits; ours is cross-pollination as the gift. 💰 maybe cosmetic frames/shelf pieces (never rolls).

## Option D: Keep the juggle, bolt the reveal on
- **Identity:** the day loop stays; breeding becomes a special evening ritual with the Option A reveal.
- **Pros:** reuses the build. **Cons:** KC said the timed juggle doesn't carry emotion; the reveal gets squeezed between chores again, the original problem. **Size:** small-medium. I wouldn't.

## Recommendation
**A first, then B only if the playtest shows people want direction.** Hold C as the long game. Pushback: I would not claim "discovery-first" solves *friends* by itself; it solves *surprise and charm*. Friends arise only if the child's voice and the parents' reaction feel specific, so put the writing budget there, not in the number of shapes. Also: don't dump the timers; keep the OGame spirit as the seed's stages and a slow "coming back to see them grown", but no gate. If A is a toy and KC loves it, that is fine, but then say so and let the heart be "joy of discovery".

## KC's playtest should judge
- After the first child: did it surprise me? After the third: do I name a pairing I want to try?
- Was waiting charming or a gate? Did I start another pairing during it?
- Did I care about a child more than the parents? Which one, and why?
- Any sense of a list to finish? Any pull to look something up?
- Would I come back tomorrow to see who grew?

## Discussion
(none yet)

## Decision
**KC decision, 2026-12-13 ([D326](../open-questions.md)): Option A**, a small discovery/breeding test: "i want to do discovery and breeding as a small test next." A test, not a direction change: #132 and #140 stay open, D324 stands, CLAUDE.md unchanged. Supersedes the paused juggle batches and D322's ghost card and book grid for this test only. Brief: [discovery test](../briefs/2026-12-13-discovery-test.md). B, C and D not chosen now.
