# Scaling up the walk-and-tend slice: friends, wants, a pacing budget (2026-12-13)

By Desmond. Proposes only; KC decides. Brief: [walk-and-tend scale-up](../briefs/2026-12-13-walk-and-tend-scale-up.md).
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

### E (KC's picture, added 2026-12-13). Friends who call out: a few needs at once, you choose the order, time is what you spend
- **Identity:** each plant has a voice. A bubble pops ("ahh! aphids! help!"), fades in a few seconds, the icon stays (aphids buzzing, a droopy drop). Several plants call at once; you pick who first. Meanwhile you run a slow errand: carry plants 3 and 4 to the nursery, bring a bee (~15 s of real work to fill with tending), carry the seed to a new plot before it dries.
- **Goals check (E-specific):** (1) *a real choice, not a list*; (2) cap and calm: never more than 3 calls showing; (3) consequences shape, never remove; (4) timers become time you fill.
- **Is it the to-do list KC feared? Honest answer: it is one unless three things hold.** (a) The needs *differ in what waiting does*, so "nearest first" or "loudest first" is not the answer. (b) Ignoring is safe (nothing dies, ever). (c) A cap. A list is a set of equal chores with one answer; E is a decision only if urgency is *personal*. Overcooked works because deadlines are hard and shared; we have no fail state, so the tension has to come from *who* is waiting, not *that* someone is.
- **Personalities make the order differ (the core of E):** *loudness is not importance.* **Panicker** (corn): huge bubble, shakes, but forgives instantly and waiting does little. **Stoic** (radish): tiny quiet icon, never complains, but waiting changes it most. **Sulker** (sunflower): fine for a while, then turns away and greets you coolly next visit until you stand with it. **Patient** (herb): needs slow, shrugs ("take your time"). So the loud one is rarely the one to rush to; reading friends is the game. The mix changes every time (which friends, which call), so no fixed best order. Honest limit: once KC knows the four, the order is learnable; replay comes from new personalities and combinations, and from walking distance (the stoic is far, the panicker is next to you).
- **The consequence (b, soft trait-shaping, nothing lost):** waiting stamps a trait on the *next seed*: a plant tended quickly gives a lush, trusting seedling; one that waited long gives a hardy, stoic one (different tint and behaviour, neither better). A carried seed that sits too long becomes a dry-leaning kind, not a dead one. So time *is* a resource (your order decides what grows) without any loss. **c would add** memory: the friend remembers (the sulker's cool greeting, a warm one for the one you rescued), which turns order into relationship. Add c only if b reads as bookkeeping.
- **Cozy rules:** cap 3 visible calls (the rest queue unseen, one new about every 10-20 s); windows are minutes, not KC's 2 s/10 s (slice-test numbers); no timer bars, no counts; consequences **only accrue while you are in the garden**, so being away never costs (banned: punishment for a missed day); when the nursery chain and calls are done the garden settles (A's bench). A visit ends by itself.
- **Does it fix the playtest gaps?** Waiting: yes, the strongest answer so far (15 s becomes a carry-and-tend window). Friends: yes, voice plus A's behaviours (animations become the personality voice). Not a picture: they speak to you.
- **vs other games:** *Overcooked/Diner Dash*: timed patience bars, score, fail. Ours: no bar, no score, personality decides urgency, consequence is character. *Stardew*: needs are one-off and done at leisure; ours are live. *Cozy Grove/Spiritfarer*: closest (friends who ask); our difference is simultaneity plus a moving errand. Honest: in the first minute it will read as Diner Dash. If the personalities do not show, it is exactly that.
- **KC's worries, honestly:** *Stress ("manage the icons")* is real; the dials are the cap, the call rate and the window length, all numbers (KISS: tune before adding a rule). *Tycoon*: it tips there if we add counts, scores or efficiency numbers; keep none. Without any consequence time is not a resource and it is a pleasant chore loop; b is the lightest thing that keeps it a resource.
- **Phase:** early = 3-4 friends and the nursery errand; mid = more personalities, bees with moods; end = a garden of traits you raised. **Replay:** which personalities call together, which traits you raised. 💰 (extra personalities, cosmetic bubbles; not in the loop). **Size:** medium-big (bubbles, 4 behaviours, nursery chain, trait tint).
- **Pros:** answers the waiting and friends complaints at once; real choices. **Cons:** stress risk; "who first" needs friends legible in seconds; the consequence reads as an invisible rule unless the tint is clear.

## Is A's criticism fair, and is C a reskin?
- **A:** partly fair. "Nothing happens unless you walk" is my reveal rule, and the garden should *call* to you; I drop the radius. The behaviours are worth keeping (they become E's voice).
- **C:** yes, a basket is tools with a guess, and that is fine: as a *layer inside E* (how you answer a call, learned by trying) it adds discovery without being the game.

## Scoring
| | Friends | Not a list | No idle waiting | Calm rest | Size |
|---|---|---|---|---|---|
| A they notice you | good | good (reveal, no queue) | good | good (bench) | medium |
| B daylight meter | weak | weak (spend before dark) | good | OK | medium-big |
| C basket | best | best | weak | good | medium |
| E calls and choices | best | good only if personalities differ | best | good (settle) | medium-big |

## Pushback
- **The budget as a meter (#136):** a gardener-side meter makes every tap cost something; D313 says "pacing only", but pacing can come from the *friends* instead (who is awake, when the garden settles). Try A's numbers first; a meter is the fallback (KISS), and B stands ready if KC wants a visible one.
- **More plants is not more to do unless they differ.** 8 identical corns would be the same list twice as long. Four behaviours, not eight kinds.
- **"Waiting got boring"** may also mean the timers: the want delay (20 s) is short. With 8 plants and jitter, someone is almost always inviting; I would not add anything to cover idle time that the nursery and bee do not already.

## Recommended step-two scope for Devin (throwaway, own save key, A)
1. **Batch 1, plants and wants:** grid 6x4, 8 plants (keep the first friend), 4 behaviours (shy, showy, fidget, sleepy) as CSS reacting to the gardener's distance; want kinds dew, aphids, company (company = stand adjacent 3 s, no tool); wants revealed only within 2 cells; one want per plant, jittered delay, ignored wants quietly fade; each answer drops a small find (seed or sparkle).
2. **Batch 2, settle, bee, nursery:** about half the plants awake at once; after N answers (N hidden) the light warms to dusk, the gardener walks to a bench, a few seconds of rest show something grown, plants wake; bee box releases a trailing bee (dawdler or zoomer) that visits a tapped bloom; a 2-cell nursery turns a carried seed into a new plant after about 60 s.
3. **Explicitly not in it:** keys, pathing, aphid neglect nudge, a meter, neighbors.
4. **KC's test:** after ~10 visits note (a) could I name three friends by behaviour? (b) did I ever feel I *had* to answer? (c) did the bench feel like a break or a stop? (d) did a new sprout feel like mine?

## Throwaway slice for E (own save key, one Devin batch plus a half)
- 4 plants, 4 personalities (panicker, stoic, sulker, patient), 2 needs (thirst, aphids), bubble that fades with a lingering icon; cap 3 calls, a new random call every ~10-20 s.
- One breed chain: pick up plants 3 and 4, carry to the nursery, tap a bee (~15 s), carry the seed to a plot; if it sits past ~60 s it becomes the dry-leaning kind.
- One soft consequence (b): wait length tints the next seedling lush or hardy. No c, no scale-up, no scores, no bars, consequences only while in the garden.
- **Playtest judges:** (a) did I pick an order by *who they are*, or by nearest/loudest? (b) did it feel like a list or whack-a-mole at any point? (c) were the 15 s filled? (d) did I notice or care about the tint? (e) can I name the four by voice? (f) did it end calmly? **Kill signal:** if (a) is "nearest" and (b) is yes, personalities are not carrying it: retune the numbers (windows, cap) first, then drop E.

## Recommendation (revised)
**E**, with A's behaviours as its voice and A's reveal radius dropped; C only as a later answer layer; B's meter skipped. I changed my mind because E answers the waiting complaint, which A did not, and because personality-driven urgency is a real decision. It stays safe only through the cap, the no-fail rule and consequences that shape, so run the slice before any scale-up. Pushback: KC's own examples (2 s, 10 s) are test numbers; at real scale make windows minutes.

## Discussion
2026-12-13: KC found A passive and C tools-in-disguise; E added from his sketch and audited above.

## Decision
Pending. Lettered options for KC: **a.** A "they notice you". **b.** B daylight meter. **c.** C basket of gifts. **d.** E friends who call out (recommended, with A's behaviours as voice). **e.** Mix (name which). Paige: please add a pointer under #135/#136 or a new question (I don't edit open-questions).
