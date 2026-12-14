# Scaling up the walk-and-tend slice: friends, wants, a pacing budget (2026-12-13)

By Desire. Proposes only; KC decides. Brief: [walk-and-tend scale-up](../briefs/2026-12-13-walk-and-tend-scale-up.md).
Decisions: D311 findings, [D312](../open-questions.md) (scale up), [D313](../open-questions.md) (pacing budget, provisional), #135/#136 (answered),
D309 (walking is a gate on purpose). Earlier proposal: [walk-and-tend](2026-12-13-walk-and-tend.md). Built slice: `src/ui/prototypes/walkTend*`
(4x3 grid, 3 plants, 2 wants: dew and aphids, 2 tools). All numbers `[PLACEHOLDER]`. KC's ideas are thrown out, not committed; I push back where I think so.

## Goals, targets, non-goals
- **Goals:** (1) KC walks to a plant because he is curious about *it*, not to clear a list; (2) a friend is told apart by what it does, with no text; (3) waiting is never idle, but a visit ends by itself, calmly; (4) nothing lost (D311 b, D313).
- **Targets:** KC can name 3 plants by behaviour after one visit; a want is never a surprise *chore* (he can ignore all of them and feel fine); a visit of 3-5 minutes has a natural end; scale cost stays small (about 2 Devin batches).
- **Non-goals:** keys, pathing, aphid neglect nudge, neighbors, monetization, a real economy.

## Why it felt "just a picture" and "going to be a list" (diagnosis)
- **Friends:** the three plants differ only in which want they rotate through. Identity needs a different *behaviour near you* and a different *way to be answered*, not more art.
- **To-do list:** wants are all visible at once, always the same two answers, always return on a timer. That is a checklist with a refresh. A list comes from *scanning* (all wants on screen) and *sameness*. Remove those two and the same wants read as invitations.
- **Boredom after learning the layout:** the layout was the content. Learning something needs to keep going: what each friend likes, what a visit turned up.

## Options (each answers all five questions)

### A. "They notice you" (recommended): behaviour near you, wants revealed by walking up, the garden settling as the budget
- **Friends:** each personality has an *idle behaviour that reacts to your distance* (all CSS/emoji, no text): Shy radish tucks in when you come within 1 cell and peeks out after; Showy sunflower turns toward you and sways bigger as you near; Fidget corn rustles and drops a leaf now and then; a Sleepy one stays closed until you stand beside it. Its *want* is in the same voice: shy wants *company* (stand next to it, no tool, 3 s), showy wants an audience (stand in front, ends with sparkles), thirsty wants the can, aphid-prone wants a bee box.
- **Wants stay invitations:** (1) **a want only appears when you are within 2 cells** (reveal by walking up; no board to scan, so no list); (2) at most one want per plant, never queued, arriving on a per-plant jittered delay (about 20-60 s, not one clock); (3) an unanswered want costs nothing: the plant just naps and the want goes away quietly; (4) every answer pays something *different* (a seed, a leaf for the shed, a visiting bee, a bloom) so the reward is surprise, not a tick.
- **Pacing budget (D313), numbers only:** no meter. The budget is *the friends*: only some are awake at once (about half), and once they have each had their turn the garden **settles**: light warms to dusk, the gardener sits on the bench, plants doze and something small has grown while you rested (sprout got taller, a new seed sprouted in the nursery), then they wake. Resting is a place you go (the bench), never a punishment: it is the payoff beat. Tune with: plants awake at once, want delay, how many answers until dusk.
- **More to do at small scale:** grid 6x4, 8 plants, 4 behaviours, 3 want kinds (dew, aphids, company). New things come from tending itself (seeds grow new plants in the nursery), not from a bigger list.
- **Bee and nursery:** the **bee box** releases a bee friend that trails you (with a personality: dawdler or zoomer) and visits the plant you tap; a visited bloom drops a seed. The **nursery** is a 2-cell plot: carry a seed there and a new plant sprouts in an open cell in a minute. This is where "more plants" comes from, and it grows from play, not from a counter.
- **Feel:** strolling, noticing, a shy one coming around. **Phase:** early = the first friends and the bench; mid = bees and nursery; end = a garden you grew. **Replay:** which friends sprout, which behaviours you meet.
- **Pros:** fixes both gaps without new systems; the budget is the same want delay as now, re-tuned; matches D309 (the walk reveals the garden). **Cons:** several behaviours means several small animations; reveal radius might hide things so a player thinks nothing is happening (test it). **Size:** medium. **Resembles:** Spiritfarer (needs by walking up), Animal Crossing; the difference is that the personality *is* the behaviour and the answer, and the rest is a beat, not an energy bar.

### B. Daylight as the budget: a lantern that dims, a night garden
- **Identity:** the gardener's day is a visible light that slowly dims while you act (your lantern/sun); at dusk you rest and a night scene shows (fireflies, plants closed up, one nocturnal friend awake). Rest refills.
- **Feel:** a gentle day arc, "one more thing before dark". **Phase:** all; night adds a second set of friends (replay).
- **Pros:** a legible budget with no numbers; the night is new content. **Cons (honest pushback on D313's meter shape):** any meter that drains while you act turns acts into spending, which *is* the to-do pressure KC fears ("do it before dark"); it also adds a second set of friends (big content). Friends are not addressed. Pair it with A's behaviours if wanted. **Size:** medium-big. **Resembles:** Stardew's day/stamina, closely.

### C (bold). No wants: you carry a basket of gifts and the friends tell you what they like
- **Identity:** drop "needs" entirely. The gardener has a basket of 3 things (water, shade cloth, a bee, a neighbor seed). Nobody asks; you *offer*, and each friend reacts by personality (leans in, turns away, does a little dance). You learn what each likes by trying, like reading a person.
- **Budget:** the basket is finite (3 gifts); the shed is where you restock, so "finite" is a walk, not a meter. Nothing lost; a refused gift returns to the basket.
- **Friends:** strongest of all: identity is *discovered*, and the discovery is the replay (every friend is a small puzzle; no solved best pick, two friends may like different things each time).
- **Pros:** no to-do list is possible (no wants exist); curiosity is the loop; fits "choices over passive effects" and D309 (basket, reach). **Cons:** with no signal at all it is guessing; needs reaction hints (a plant that leans toward shade) or it frustrates; the least ambient life while you wait; **resembles** Animal Crossing gifts and Stardew's gift-giving (the difference is that gifts are garden acts and the reaction is behaviour). **Size:** medium, high animation cost per reaction.

## Scoring
| | Friends | Not a list | No idle waiting | Calm rest | Size |
|---|---|---|---|---|---|
| A they notice you | good | good (reveal, no queue) | good | good (bench) | medium |
| B daylight meter | weak | weak (spend before dark) | good | OK | medium-big |
| C basket | best | best | weak | good | medium |

## Pushback
- **The budget as a meter (#136):** a gardener-side meter makes every tap cost something; D313 says "pacing only", but pacing can come from the *friends* instead (who is awake, when the garden settles). Try A's numbers first; a meter is the fallback (KISS), and B stands ready if KC wants a visible one.
- **More plants is not more to do unless they differ.** 8 identical corns would be the same list twice as long. Four behaviours, not eight kinds.
- **"Waiting got boring"** may also mean the timers: the want delay (20 s) is short. With 8 plants and jitter, someone is almost always inviting; I would not add anything to cover idle time that the nursery and bee do not already.

## Recommended step-two scope for Devin (throwaway, own save key, A)
1. **Batch 1, plants and wants:** grid 6x4, 8 plants (keep the first friend), 4 behaviours (shy, showy, fidget, sleepy) as CSS reacting to the gardener's distance; want kinds dew, aphids, company (company = stand adjacent 3 s, no tool); wants revealed only within 2 cells; one want per plant, jittered delay, ignored wants quietly fade; each answer drops a small find (seed or sparkle).
2. **Batch 2, settle, bee, nursery:** about half the plants awake at once; after N answers (N hidden) the light warms to dusk, the gardener walks to a bench, a few seconds of rest show something grown, plants wake; bee box releases a trailing bee (dawdler or zoomer) that visits a tapped bloom; a 2-cell nursery turns a carried seed into a new plant after about 60 s.
3. **Explicitly not in it:** keys, pathing, aphid neglect nudge, a meter, neighbors.
4. **KC's test:** after ~10 visits note (a) could I name three friends by behaviour? (b) did I ever feel I *had* to answer? (c) did the bench feel like a break or a stop? (d) did a new sprout feel like mine?

## Recommendation
**A**, with C's "offer, don't demand" feeling kept as a later test (the answer to a want can be a gift; a plant can *decline* with a lean). Skip B's meter. If the settle feels like a timeout, fall back to B's dusk visuals without a meter.

## Discussion
(none yet)

## Decision
Pending. Lettered options for KC: **a.** A "they notice you" (reveal, behaviours, settle). **b.** B daylight meter. **c.** C basket of gifts. **d.** Mix (name which). Paige: please add a pointer under #135/#136 or a new question (I don't edit open-questions).
