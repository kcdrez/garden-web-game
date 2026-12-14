# A gardener you walk: tending in the world, not in menus (2026-12-13)

By Desmond. Proposes only; KC decides. KC's brainstorm (word vomit, not a decision): a player character walks the garden
(keys or point-and-click), walks up to a plant and tends it with a tool, sees it is thirsty or has aphids, carries plants to
the nursery, brings a bee box with a bee friend to pollinate. Question: [#133](../open-questions.md). No brief yet; Paige
should write one if KC wants this. Context: [#132](../open-questions.md) (KC's desktop playtest: timers are a gate for a
gate's sake, menu clicks aren't gameplay, plants are a picture in a grid, show-don't-tell), the
[comparison build brief](../briefs/2026-12-13-comparison-build.md) (D307), Kitchen Rush retracted. All numbers are `[PLACEHOLDER]`.

## Goals, targets, non-goals
- **Goals:** (1) something to DO while a timer runs; (2) plants feel like friends because you go to them and see them; (3) show, don't tell (a need is a picture, not a menu line); (4) stay cozy, nothing wilts.
- **Targets:** a first visit has doing within 10 s; every action is one gesture at the plant; works one-handed on a phone; a visit still ends in under a few minutes; most of the built game (cradle, stages, pairing, lens, voices, errands) still has a home.
- **Non-goals:** a Stardew clone (energy, calendar, farming sim); real-time danger; walking as a toll; a second game next to the first.

## Honest audit of the idea
- **It hits KC's three sharpest complaints directly.** "Menu clicks aren't gameplay" -> the gesture happens at the plant. "Static picture in a grid" -> plants have a place you go to and a visible state. "Show don't tell" -> thirsty is a droopy leaf and a little cloud, not a line of text.
- **It is not new to this project.** The gardener is already an on-screen character with flavour lines (D295, D300); the can-catch and bee errands are action prototypes. The missing piece is that you are *in* the garden.
- **Real risk 1: walking is a toll.** Walking 3 s to water a plant is charming for 20 visits and a chore by 60 (the exact "gate for a gate's sake" KC just named, moved from the clock into your feet). Every walk must buy something: an overheard line, a detour with a find, a plant you notice. Otherwise it fails.
- **Real risk 2: needs vs no-punishment.** KC already flagged that an unanswered need "still feels like a problem to solve". Visible thirst makes that louder. Rule needed: needs are *invitations*, never decay (thirsty plant just waits, looks slightly sleepy, grows at the same speed; tending gives a *different* result, e.g. the lean or a mark, not "the plant survives"). I can't promise this reads as neutral; a to-do list of droopy plants is still a to-do list. Mitigation: at most [PLACEHOLDER: 2] wants visible at once, and a plant with no want looks content, not fine.
- **Real risk 3: it is the biggest rework yet** on a project that has just paused after repeated rebuilds, and #132 asks whether to continue at all. A walk toy might be the cure or one more rebuild.
- **Overlap, honest:** Stardew Valley, Animal Crossing, Spiritfarer (tending creatures by walking up). Differences must come from what we already have: plants that are named friends with voices and lens lines, bees with errands, neighbours who visit. If the verbs are only water/weed, it is Stardew-lite; the difference is that each friend's *need is its personality*.
- **Does it answer waiting?** Partly. It gives something to do *while* waiting only if there is always a small, friendly job in reach; it does not remove timers (R3 dawn can stay). KC's other ask, "let things move along", is a separate dial and walking does not give it.
- **Does it answer friends?** Better than any menu option: you notice, approach, and a plant reacts to you. But friendship still rides on writing and reactions; movement alone doesn't make a friend.

## Options
### A. Walk-lite: one tap-to-walk gardener, tending at the plant (recommended to test first)
- **Identity:** the gardener *is* the cursor. Tap a plant: the gardener walks over (about 1 s) and tends it. Tap the ground: they walk there. No keys needed.
- **How it plays:** each plant shows its state in the world (droopy and a cloud = wants dew; a ladybird-sized aphid = wants a flick; a glow = ready for a name). Tending uses the held tool, chosen from a small tool belt or by what the plant shows. Carrying: tap a bloomed friend, the gardener lifts them, tap the nursery or the meadow to set them down. Bees: tap a bee box, the bee flies to the plant you tap next.
- **Feel:** moving through a place that is yours; noticing, then caring. Short walks are travel, not a toll.
- **Phase:** early = walk, water, first name; mid = pests, carrying, bee boxes; end = a lived-in garden with friends visiting. Replay: little; it improves the doing, not the variety (variety stays with pairing and kinds).
- **Pros:** one-thumb; reuses the built garden grid (walk along the grid cells, no free movement); smallest slice; phone-safe.
- **Cons:** tap-to-walk can feel like a delayed menu; a 1 s walk adds friction unless it is skippable (long-press = go instantly).
- **Size:** medium. Resembles Stardew without the farming sim; Hay Day without the walking.

### B. Free-walk garden: keys or a thumb stick, real tools, plants that react
- **Identity:** a small top-down garden you move through (WASD or a virtual stick), tools with real use (can, trowel, brush), plants that turn toward you.
- **How it plays:** you walk up, a prompt shows the tool, you hold to water. Carrying plants and bee boxes uses your hands (one thing at a time). Sprouts, pests and visitors appear in the space, not in panels.
- **Feel:** the strongest sense of place and of plants as neighbours.
- **Pros:** most "game"; show-don't-tell is native; carrying creates real decisions (who goes where, one trip at a time).
- **Cons:** a virtual stick on a phone is the worst-feeling control (KC already doubts phone play); the existing grid and panels get rebuilt; a long walk is the clearest toll; stack review (D307 brief) said stay on web and no free-flying bee, so real-time movement is a new engine concern. Size: big.

### C (bold). Your gardener is a friend too: walking replaces the *menu*, not the *timer*
- **Identity:** drop "tending" as chores entirely. You walk to *visit*; each plant is a place where a small scene plays when you arrive. What you do there is a one-gesture response to what they show (a drooping friend gets a hug of water, a fidgety one gets a game of tag with a bee).
- **How it plays:** no tool belt. The garden is a short path past 4-6 friends; arriving triggers their idle story; one gesture answers it. You carry nothing; friends and bees *walk to each other* on their own and you nudge introductions.
- **Feel:** a stroll with neighbours; the game becomes the encounters.
- **Pros:** answers friends and show-don't-tell hardest; small input; no chore list; cozy.
- **Cons:** least agency; becomes a walking visual novel if the scenes are thin; large writing and animation cost per friend; resembles Spiritfarer/Animal Crossing closely.
- **Size:** big on content, small on input.

## Scoring against the goals
| | Doing while waiting | Friends | Show-don't-tell | No-punishment risk | Phone | Size |
|---|---|---|---|---|---|---|
| A tap-to-walk | yes, if jobs are in reach | good | good | medium (needs are visible) | good | medium |
| B free-walk | yes | best | best | medium-high | poor | big |
| C visit scenes | some | best | best | low | good | big (content) |

## Fit with the built game
- **Meadow:** keeps working; the walk can extend to the meadow gate (carry a friend there). Meadow stays the "rest" place.
- **Pairing:** bring two friends together by carrying one next to the other (a real gesture instead of a menu).
- **Bees:** a bee box becomes an object you place; bee personality can finally show (a bee follows you or dawdles, matching the "button with a number" note).
- **Needs as the dew/pest idea from the comparison:** the dew catch becomes "water the droopy friend", no separate menu. This is the comparison's real answer: the same need, in the world.

## Tiny test slice (a throwaway, like the D307 dew build)
One screen, **Option A**, not wired to the real save (its own localStorage key): the built first friend plus one corn and one radish on the existing grid cells; a gardener sprite that walks cell to cell on tap; two visible wants (dew, one pest) at most; one bee box to carry and place; a "go instantly" long-press; the dawn clock as a setting. KC plays about 10 visits and notes: did I want to walk, did the walk ever feel like a toll, did a plant feel like a friend, was any visit fun. If no visit was fun, walking does not rescue it and #132's answer is deeper. Size: small to medium (about the D307 build). Keep it a prototype, not the real garden.

## Recommendation
Try **A as the test slice** after KC answers #132, not before: it is the only option that is cheap, phone-safe and checkable in 10 visits, and it addresses the three loudest complaints. I do not recommend B now (controls, rebuild, toll). C is worth keeping as the "friends" half later (the arrival scene is useful inside A). Honest condition: if KC's problem is "no game, only menus", walking may be a better menu; the slice has to feel like play, or we shrink (#132 option c).

## Pushback on the idea
- **Walking by itself is not fun; what you meet on the walk is.** Make each plant's want distinct in *how* you answer it (the friend's personality), or it is dragging a cursor.
- **"Carry plants to the nursery"** adds a job KC did not complain about; carrying only earns its place if it makes a choice (who stands next to whom), not a delivery.
- **Don't let this reopen the economy.** All current costs and timers stay; only the input changes.

## Discussion
(none yet)

## Decision
Pending.
