# Juggle slice: do the plants still feel like friends? (Desireé)

Brief: [walk-and-tend-juggle](../briefs/2026-12-13-walk-and-tend-juggle.md). Context: [juggle revision](2026-12-13-juggle-revision.md), [F spec](2026-12-13-why-breed-f-spec.md). D234 (personality = who they are plus a small visible inherited effect), D311 b (soft consequences). Throwaway slice.

## Question
KC: the slice feels like "Overcooked garden edition"; plants lost nearly all personality or reason for being there; the new book sounds like an unlock path, not a friends path. Did we abandon the friends heart? He wants breeding, personalities and friends combined.

## Honest answer
Not abandoned on purpose, but yes in effect. **My call:** in the revision I recommended playing batches 1+2 (triage, breeding) "before adding personality rules". Batch 3 (personality rules) and 4 (evening scene, memory) were the only parts that made friends *different from each other* and *remember you*. Deferring them left a slice where plants are interchangeable need-dispensers. KC's read is correct and the cause is my sequencing.

## Goals (what "plants as friends" must mean here)
- **F1 Different to play:** I can tell who someone is from how they behave and what tending them costs me, without reading.
- **F2 Specific:** each plant wants something only *they* want (not everyone: water/aphids).
- **F3 Remembers:** what I did yesterday shows in how they greet me today, and changes what they ask.
- **F4 Mine:** I have a favourite; I would be sad to skip them; a choice can be about *them*.
- **F5 Breeding is family:** a child is someone's child, with a history I can read.
- Non-goals: scores, loss, streaks, numbers, tables (D311 b). Consequence stays a mood or a lean, never loss.

## Audit: what makes each friend, and what doesn't
- **Is a friend today:** a name, a face, a voice (4 sets of lines); sulker really cools (the only real rule); child history line ("Corn's face, Radish's calm"); a want line.
- **Is not:** all six answer the same two needs (thirst, aphids), the same way, for the same reward. Panicker/stoic/patient differ only in bubble length and text. Nothing carries over between days. A child's "want" is a delivery chore to another plant that has no feelings about it. The book is 24 silhouettes: a completion grid, so it reads as an unlock path. Thanks lines are generic. No friend has a favourite, a fear or a link to another friend.
- Result: triage is about *which cell*, never *which friend*.

## Option A: Personality rules forward (batch 3 first)
- **Identity:** each personality changes what happens, not just the words.
- **How it plays:** panicker calls often, small, forgives; stoic never bubbles, only a visible droop, hurt if missed; sulker cools (exists) and stops calling after two skipped days; patient's need rolls into tomorrow free. Each personality also has its own need flavour (panicker wants shade, stoic wants company, sulker wants to be asked first, patient wants nothing).
- **Feels:** "Radish is quiet, I have to look for them." Phase: early; replay from who you breed (mix changes the garden's rhythm).
- **Pros:** smallest fix, uses D234. **Cons:** still reads as a rules puzzle if lines don't name what happened; no memory yet. Resembles Overcooked/Stardew only on busy hands. **Size:** small-medium.

## Option B: A relationship that grows (memory + book as people)
- **Identity:** each friend has a bond shown as a visible face and one saved line, not a number.
- **How it plays:** helping someone warms them a step (face: wary, easy, glad, fond); they greet you by what you did ("You came back for me twice."). Warmer friends ask for different things (a stranger wants water; a fond one asks you to sit with them, or to meet a friend). **The book becomes their page:** one entry per friend you have actually met, showing their face, parents, what they like, one thing they said about you. No empty silhouettes, no grid, no unlock count; a new page opens when a child first sprouts, then fills as you know them.
- **A choice about a specific friend:** two calls at once, one from a fond friend, one from a new child: skipping isn't a score, it is a line tomorrow ("I waited for you. It's fine.").
- **Feels:** pride and warmth; coming back to see how Corn is now. Phase: early to end; replay is the different friends you raise.
- **Pros:** the real friends path; fixes the book; also grows with days. **Cons:** needs saved memory, writing per personality per bond step; risk of "guilt" tone (mitigate: lines always forgiving). **Size:** medium.

## Option C (bold): Errands for people, not plants
- **Identity:** drop the generic need entirely. The day is **friends asking about each other**: Corn is worried about Radish, Herb misses Lavender. You carry a word, a watering, a seed between specific friends.
- **How it plays:** each day 3-4 small errands that are about two friends; the garden's social map (who is close to whom) is the game. Breeding a child changes the map (it joins a friendship).
- **Feels:** a village you are the neighbour of; reads closest to "plants as friends". Resembles Animal Crossing errands, but ours are bred and plant-to-plant.
- **Pros:** breaks the chore loop. **Cons:** dissolves the walk-and-tend juggle KC just iterated on; large writing; may feel like a fetch-quest list. **Size:** big.

## Option D (honest): This is a different game
- If KC likes the juggle itself (the hands-busy loop), the friends heart may be a *flavour layer* and that is a valid game: a cosy garden sim. It would have to be stated so and the heart in CLAUDE.md reworded. I do not recommend it; the problem is fixable inside the slice (A+B), and KC said he wants the heart.
- **Size:** none (a direction call). Cost: reopens the founding intent.

## Recommendation
**A then B**, in thin batches; hold C as the bigger question if neither lands; D only if the playtest says the juggle is what KC loves.
- Pushback on myself: sequencing "triage, then breeding, then personality" was backwards for this game. Personality should have been first.
- Pushback on KC's phrase: a book of entries is not the problem; a *grid of blanks* is. Keep the book, make it pages about people.
- Note the tension: more friend rules means more to read. Keep each rule visible on the plant (droop, cool, shake), never a table.

## Thin throwaway scope for Devin (existing JuggleTend files, 1-2 items per batch)
1. **Personality rules** (`juggleTendRules.ts`, `juggleTendWorld.ts`): spawn rate/behaviour per personality, stoic droop with no bubble, panicker shake, patient roll-over; sulker already cools.
2. **Per-friend need flavour** (`juggleTendWorld.ts`): one personal need per personality (shade, company, asked-first), reuse the bubble path.
3. **Memory** (`juggleTendDay.ts`, `juggleTendStore.ts`): per friend `bond` step (wary/easy/glad/fond) from today's answered/left; morning line names what happened.
4. **Book as pages** (`juggleTendGarden.ts`, `JuggleTendBook.tsx`): replace the 6x4 grid with a page per friend (face, parents, bond, one line); no counts.
5. **Child tie** (`juggleTendLife.ts`): make the `want` a friend who answers differently by personality and bond.

## KC's playtest should judge
- Do I care about any plant? Name one. Would I have skipped them, and did it feel like a choice?
- Could I tell Corn from Radish by watching, with no text?
- Did a friend greet me by what I did? Did it feel warm, not guilty?
- Is the book a list to finish, or people to visit?

## Discussion
(none yet)

## Decision
Pending. Options: **A** personality rules forward, **B** bond and book as pages, **C** errands for people, **D** different game. Recommended: A then B.
