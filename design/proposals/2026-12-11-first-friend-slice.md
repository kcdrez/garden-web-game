# The first-friend slice: one friend of your own, in the gardener's Meadow

**Date:** 2026-12-11 · **By:** Desire · **For:** KC (decides the forks), Paige (scope, brief, records), Devin (builds),
Arthur (a spot-check only; art is placeholder until sprites, D184)
**Status:** proposal; nothing decided.
**Brief:** none yet for this slice. It comes from Paige's order in [open questions](../open-questions.md) ("What's first
next", item 3) and the [backlog](../backlog.md) (Now, item 3). The parent brief is
[life with your plant friends](../briefs/2026-12-10-plant-friends.md). Paige may want a short slice brief once KC picks.
**Links:** D179, D183, D185–D187 in [open questions](../open-questions.md) · [plant friends](2026-12-10-plant-friends.md)
(shape A §2.3, R2.3 huff, R2.5 first pollination, R2.6 slice 2) · [Awake / Resting](2026-12-11-awake-resting-meadow.md) ·
[feel-test sheet](../briefs/2026-12-11-feel-test-and-waiting-picks.md) · [Looks slice brief](../briefs/2026-12-10-looks-slice.md) ·
KC's notes: [playtest](../playtest-2026-12-10.md), "Meadow + Looks slice play" · code: `src/mode.ts`,
`MEADOW_START` in `src/game/content.ts`, `src/game/meadowStart.ts`

## For KC
- **The slice in one line:** you still start in the Meadow, but it's **the gardener's Meadow**: the four friends you
  know are the gardener's old friends (the elders). You pick **one** seed, raise it with a few taps you watch
  happen, and it joins them. When it flowers, **you pick which elder the bee visits**. That's the first pollination
  (R2.5), about 5 minutes in. From then on pairing is the loop, as in the build you liked, with one friend of your own
  at its centre.
- **What changes from today's Meadow build:** one starting choice instead of six pairs, two beds and a shop. Your own
  friends grow through a short raise before they can pair (today a kept child pairs at once). A teasing (spicy)
  personality exists, so the huff (H1) has someone to say it.
- **Pushback 1:** D179's "first week one, maybe two friends" and the Looks loop you enjoyed ("a child from this
  morning is a parent this afternoon") can't both be true. I read D179 as **"one at a time"** (each new friend gets
  your attention while they grow up), not as a cap of two for the week. You need to confirm that reading.
- **Pushback 2:** my own slice 2 from round 1 (a verb per kind, treats, errands, chat memory, four personalities with
  25 lines each) is too big, and it tests a different question. Your play says pairing is the loop. This slice adds
  only the raising that makes each child a friend rather than a card. Per-kind verbs are a later slice.
- **Three forks:** the opening's shape (O1 recommended; O3 is the bold one), how long a new friend takes to raise (R2
  recommended), and who picks the first pollination's partner (P2, you).

---

## The question
What does the player do in the first session or two once shape A's opening (D179: one friend first, then another) is
built on the Meadow proof of concept, with the first pollination (R2.5) and the huff (H1) in it?

## KC's direction (settled, not reopened here)
- **Shape A** (D179). **R2.5 goes in** (D186 item 3). **H1** is a one-line tease that ends warm, from spicy or bossy
  friends only, with no state (D186 item 1).
- **No currency** in the test build (C3: the pairing timer is the only limit). C2 blossoms are added only if a trigger
  fires (D186 item 2).
- **The 15 m hold stays** (D186 item 4, D187 item 3).
- **Hidden in the Meadow:** gifts, honey, research and the Awake switch, so pairing is the whole loop (D185).
- **Art is placeholder** until sprites (D184), so no design time goes on colours.
- **From KC's play (D187):** starting in the Meadow is more fun. Too many choices at the start (a note for the final
  tutorial, fine for a demo). Waits were filled by looking: the Meadow, the "Child of" line, dialogue, planning combos,
  opening plots.

## What today's Meadow build is (read from the code)
- **A fresh save** (`meadowStart`) puts four rooted friends in the Meadow (Bramble red plain, Biscuit yellow with plum
  spots, Moss blue with butter stripes, Pip a radish). It adds two beds, 100 coins and a full Well.
- **The loop:** pick any two → the bee → a seed in a nursery spot (ladder 10 s … 15 m, per spot) → the look shows →
  take it to the tray → plant it in a bed → it grows in 2 min → keep it and name it → it can move to the Meadow at once
  (`friendStages: Infinity`) → it pairs.
- **Personalities:** only `eager` and `generous`, which are gift odds and crop perks. Their `intro` lines still say
  "Coins or Honey", and honey is now hidden. Neither would huff.
- **The lineage line** names the nearest *parentless* friend. Today that's one of the four starters.

---

## The slice, step by step (with my recommendations O1 + R2 + P2)

### Session 1 (about 15–20 minutes)
| When | What happens | The player's choice | What they feel |
|---|---|---|---|
| **0:00** | The Meadow, as today, but the four friends are **the gardener's elders**. A small mark shows they're the gardener's. The gardener (a voice line in the guide bubble, no portrait): "These old things are mine. This one's going to be yours." Three seeds wiggle by the gate. | **Pick one of three seeds.** All three are pumpkins `[PLACEHOLDER: kind]`, each with a look none of the elders has and a different personality: generous, eager, **spicy**. The wiggle shows the personality (spicy jiggles impatiently). | "Which one's mine?" One choice, not six pairs and a shop. |
| **0:10** | Plant it in your bed (one bed shows; see the staged opening below). | | |
| **0:20** | **Sprout:** a face. Name them; first line. | the name | "Hello, you." |
| **0:20–1:20** | Tap an elder and they talk *about your sprout* ("Small, isn't it. We were all small."). | where to look | the Meadow is alive around a newcomer |
| **~1:20** | **Leaves are ready.** A ready step waits for your tap, forever, with nothing lost. Tap: they stretch while you watch, then a new line. | when to look | the growing moment: "I saw it happen." |
| **~3:00** | **Flower.** Same ceremony. Now they can be a parent. They walk into the Meadow beside the elders. | | pride |
| **~3:10** | **The first pollination (R2.5).** The gardener: "Your Fern's flowered, and the bee's buzzing about. Who should it visit?" The partner picker shows the elders with their looks in words ("Moss: blue, butter stripes"). | **Pick an elder.** The first plan: "red and my white… pink?" | "I'm making something." |
| **~3:20** | The seed opens (first rung of the ladder, 10 s). Its look shows on the coat: "Child of Fern and Moss". | | "Oh, look at you." |
| **~3:30** | Plant it. Its raise is longer than the first friend's (R2, `[PLACEHOLDER: flowers at ~10 m]`). **Now the shop and the builder appear** (staged opening), and the gardener hands you the second bed. | what to plant, which plot to open | the garden opens up at the moment there's a reason for it |
| **3–20 min** | Fern pairs again with another elder (rung 2, 30 s). The second nursery spot is used once you have two friends who can flower. Waits are filled the way KC filled them: looking, the "Child of" line, planning, plots. | which elder; which seed to raise next | "One more, and then I'll go." |
| **leave** | The hold is 15 m. Someone is mid-raise, or a seed waits. | | leaves on a question (F4) |

**The rule that keeps it about your friend:** *the bee always visits one of yours.* Every pairing has at least one of
the player's own friends in it. Elders are a palette, not a second breeding herd. It also cuts the opening's choices
from six pairs to three.

### Session 2 (later that day)
- **News, not debt (F5):** seeds waiting in their spots, and a friend whose next step is ready for your tap.
- **The gardener's saved seed** `[PLACEHOLDER: the first open after ≥ 4 h away]`: "I kept this one for you." One of
  the two starters you didn't pick goes to your tray. The third comes at the next such return. That keeps shape A's
  "you never lose a starter", and it makes being away *bring* something. Cut first if the build runs long.
- **Your first friend-with-friend pairing:** two of your own, no elder. "Child of Fern and Clover": all yours.

### Session 3 (the next day): the huff (H1)
- **The first open after ≥ 1 day away** `[PLACEHOLDER: 1 day]`: **one** friend speaks first.
  - If you have a spicy friend, they huff and hug in one line: "HOW RUDE. A whole day! ...Come here, look what the bee
    did."
  - Otherwise an eager or generous friend says a warm welcome line.
- **The rules (R2.3):**
  - one line per return, from one friend;
  - no state, nothing withheld, no warming up;
  - never the same line twice in a row;
  - no stronger after a longer absence.
- **Why the spicy seed matters here:** spicy enters your family only if you pick it (or the gardener's saved seed
  brings it). After that, children inherit it 50/50, so whether your Meadow teases you is a family trait you chose.

---

## How R2.5 and H1 fit
- **R2.5 *is* the first pairing.** It doesn't need its own system. It's the existing pairing, with the gardener's line
  as the prompt, the elders as partners and the "one of yours" rule. It lands at ~3 minutes, inside R2.5's own ≤ 15 m
  target. That's where KC's hook arrived in the POC (minute 3).
- **H1 needs two small things that don't exist yet:**
  1. a **last-seen time** on the save;
  2. **a personality that teases.** Today's two personalities are gift odds. In the Meadow, where gifts are hidden,
     they're only voices anyway. So this slice treats personality as **voice only** and adds **spicy** as a third
     voice. Bossy can come later; one teaser is enough to test the joke.

---

## Fork 1: the opening's shape

### O1: Shape A in the gardener's Meadow (recommended)
- **Identity:** your first friend grows up among the gardener's old friends.
- **How it plays:** as the table above. The POC's four starters become the gardener's elders. You raise one seed of
  your own. The bee always visits one of yours. Elders stay this slice; how they move on kindly is later (shape B).
- **What the player feels:** "I'm joining a place that's alive, and this one is mine."
- **Phase and replay:** the first hour. Which seed you pick (look and voice) colours the whole family.
- **Pros:**
  - It keeps what KC found more fun, the Meadow from second 1, and adds D179's "one friend first".
  - It answers "too many choices" without a tutorial: one choice, then one choice.
  - The hook arrives at ~3 minutes.
  - It reuses the POC's roster, pairing, ladder, spots and lineage almost as built.
- **Cons:**
  - The elders compete for attention with your friend (shape B's known con). The "one of yours" rule and the
    elders-talk-about-your-sprout lines are the counterweight.
  - The pick of three is still the Pokémon beat (KC accepted it). Ours: a gate, wiggling seeds, a gardener, and you
    get the other two later.
- **Size:** medium (mostly flags on what's built, plus writing).
- **Resembles:** Animal Crossing (a place with residents before you), Pokémon's starter pick. **Different:** the
  residents are the palette your friend's children are made from, and the first thing you do with them is make a
  family.

### O2: Literal shape A (no Meadow until the first friend graduates)
- **Identity:** a seed, a bed, one friend, as round 1 drew it. The Meadow opens on day 2–3.
- **How it plays:** R2.5 happens in the bed: the gardener's bee brings an elder's pollen to your flowering friend.
- **What the player feels:** the purest "this one is mine".
- **Pros:** the deepest attachment. It's the most faithful to D179.
- **Cons:**
  - It hides the Meadow, which KC just called the more fun start (D187 item 1).
  - The first session has only one friend's few taps to fill the waits. KC's waits were filled by the Meadow.
  - It needs the verbs (treats, errands) from round 1 to carry day 1, which is the big build.
- **Size:** big (the activities carry it).
- **Resembles:** Tamagotchi's raising (without need).

### O3 (bold): Make your first friend
- **Breaks:** "your first friend is a starter you pick". There's no seed pick at all.
- **How it plays:**
  - The gardener: "My old friends are flowering. Pick two, and the bee will do the rest."
  - Your first act in the game is a pairing of two elders. The seed opens in 10 s with a look you planned. You plant
    it, and *that* is your first friend: "Child of Bramble and Moss", with a lineage from friend #1.
  - After that, as in O1 (the bee always visits one of yours).
- **What the player feels:** "I made you." The hook (planning a look) is the game's first second, not minute three.
- **Phase and replay:** every new game starts from a different first plan. There are six pairs, so six families.
- **Pros:**
  - It cuts the starting choices to one (a pair).
  - It drops the most recognisable Pokémon beat entirely.
  - It teaches the only rule (looks come from parents) before anything else.
  - It's the cheapest build: no seed pick, no starter seeds.
- **Cons:**
  - It isn't KC's own picture (the gardener's "pick one").
  - Your first friend's personality is rolled from the elders, so spicy can't be chosen at the start; it would arrive
    later, by the gardener's gift.
  - It leans even harder on breeding over friendship.
  - Six pairs at second 1 is still a choice to read, though one look at two faces is easy.
- **Size:** small to medium.
- **Resembles:** I can't name a cozy game whose first act is choosing parents. Breeding games (DragonVale) start you
  with creatures and teach breeding later.

**Recommendation: O1.** It keeps both of KC's signals, "Meadow first" and "one friend first", and the hook still
lands at minute 3. O3 is the one I'd try if O1's opening still feels like too much to read: it's cheaper, and it's
ours. O2 I'd only revisit after per-kind verbs exist.

## Fork 2: how long a new friend takes to raise (when can they pair?)
D183 item 1 left this for this slice: today a kept child pairs at once (`[PLACEHOLDER: 0]`).

### R1: At once (as the POC)
- **How it plays:** a seed is planted, grows in 2 min, and pairs.
- **What the player feels:** fast looks, thin friends.
- **Pros:**
  - Generations come within minutes, which is KC's "faster upgrades".
  - Nothing to build.
- **Cons:**
  - A child is never little. "One at a time" means nothing.
  - Friends get cheap fast (D178 risk c). That's the "do you still name them?" warning sign.
- **Size:** none.

### R2: When they flower, a short visible raise (recommended)
- **How it plays:** each new friend goes seed → sprout → leaves → flower. Each step after the first waits for your tap
  (the growing moment) and brings a line.
  - **Flower is the visible gate:** a friend in flower can pair. No number to read.
  - **Numbers** `[PLACEHOLDER]`: the first friend flowers at ~3 m (sprout 10 s, leaves 1 m, flower 3 m). Each later
    friend flowers at ~10 m (sprout 10 s, leaves 2 m, flower 10 m).
  - A third generation is still reachable in about 45 minutes of active play.
- **What the player feels:** "they grew up while I watched, and now they're ready". It's raising, short enough to
  stay inside a session.
- **Pros:**
  - It gives "one at a time" a meaning inside a session.
  - The friend gets three moments with lines before becoming a parent.
  - Beds become the friend-pace knob (numbers only, KISS): more beds means more friends growing up at once. That
    makes opening plots, which KC enjoyed, matter.
- **Cons:**
  - It's slower than the build KC liked. The 10 m is a guess, so watch "times feel decent" in play.
  - A ready step waits for a tap, so a friend doesn't flower while you're away. You return to "ready to flower", which
    is news, but some players may want it done.
- **Size:** small to medium (a stage per planted friend; the tap ceremony; lines).

### R3: Days (literal D179)
- **How it plays:** a friend flowers on day 2–3. Pairing happens mostly through elders and seed coats until then.
- **What the player feels:** a real wait for a real friend.
- **Pros:** the strongest attachment per friend. It matches D179 word for word.
- **Cons:**
  - Generations crawl (one per 2–3 days). That's against D183 and KC's "more colours".
  - Seeds pile up in the tray.
  - The 15 m hold stops mattering because the friend is the wait.
- **Size:** small (a number), but it changes the game's whole tempo.

**Recommendation: R2.** It's the smallest change that makes a child a friend. Its numbers are placeholders to feel,
not to sim (Simon only if KC says it's too long).

## Fork 3: who picks the first pollination's partner?

### P1: The gardener picks (R2.5 as written)
- **How it plays:** "Old Bramble's been eyeing your flower." The first look is a surprise.
- **Pros:** a pure "what will this be?" moment.
- **Cons:**
  - It's a passive effect at the most important moment.
  - It teaches nothing about planning.

### P2: You pick an elder (recommended)
- **How it plays:** the same moment, but the gardener asks who the bee should visit, and the three or four elders show
  their looks in words.
- **Pros:**
  - It's a choice, made by looking at two friends. That's KC's "plan for future breeding combos", from minute 3.
  - It's the built partner picker.
- **Cons:** the first reveal is planned rather than a surprise. The pattern's 50/50 keeps a little surprise.

**Recommendation: P2.** Choices over passive effects, and it's the same build.

---

## What's new versus today's Meadow build
1. **The elders:** the four `MEADOW_START.friends` are the gardener's. They get a small mark and aren't counted as
   ancestors in the lineage line (the line names *your* first friend: "Fern's grandchild"). Suggest renaming the radish
   elder so "Pip" stays free for the player (KC's own example name) `[PLACEHOLDER: names last]`.
2. **The gardener's three seeds:** a pick at the start. Three pumpkins, three looks none of the elders has
   `[PLACEHOLDER: looks]`, and the personalities generous, eager and spicy.
3. **Raising (R2):** sprout, leaves, flower, each step after the first waiting for a tap, with a line. Flower = can
   pair and moves to the Meadow. This replaces "pairs at once" (D183 item 1) for the player's friends.
4. **"The bee always visits one of yours":** the partner picker never offers elder × elder.
5. **The first pollination's prompt:** a gardener line when the first friend flowers.
6. **A staged opening:** the seed shop and the builder show once the first pairing's seed is planted. The second bed
   comes then too. Until then, one bed.
7. **Spicy, voice only,** plus Meadow-build intro lines that don't mention coins or honey.
8. **The return:** a last-seen time; the H1 line on the first open after ≥ 1 day; the gardener's saved seed on the
   first open after ≥ 4 h.
9. **Writing:** about 40 short lines (draft below). This is the real cost, not the code.

## What stays hidden or out
- **Still hidden (D185):** gifts, honey, research, the Awake switch.
- **Settled to wait (D186):** a currency (C2 waits on its trigger).
- **Out of this slice:**
  - per-kind signature verbs, treats, errands, chat that remembers, marks, mentoring (E1), the family book;
  - folk forms, leaves and shape dials, more personalities than three;
  - elders moving on, neighbours;
  - the final tutorial (KC's "too many choices" note stays logged for it; the staged opening is a test of the idea,
    not the tutorial).
- **Unchanged:** the ladder, the 15 m hold, nursery spots (2, then after 3 and 10 pairings), the tray, colour and
  pattern rules.

## Thin build scope (one build for Devin; Meadow builds only)
**In, in order (cut from the bottom if it runs long):**
1. A fresh save with the elders marked as the gardener's; the lineage line skips elders.
2. The pick of three seeds; plant the pick in the one open bed.
3. Raising stages with the tap-to-grow step and a line per step; flower = can pair. First friend fast, later friends
   slower `[PLACEHOLDER: 3 m / 10 m]`.
4. "One of yours" in the partner picker; the gardener's first-pollination line.
5. Spicy (voice only) and the Meadow-build lines below.
6. Last-seen time and the H1 return line.
7. The staged opening (shop and builder after the first pairing's seed is planted).
8. *(Cut first)* The gardener's saved seeds on returns.

**Checks:**
- A fresh save shows one choice (three seeds).
- The first friend is named by ~30 s and flowers at ~3 m.
- The first seed from a pairing opens before 5 m.
- No pairing without one of yours.
- A friend never pairs before flower.
- After a faked 1-day gap, exactly one return line shows, and it never repeats twice in a row.
- After a faked 3-day gap, everything is as it was (F6).
- `npm test` and `npm run e2e` are green.
- The old POC save: a fresh save is fine (test bed), with a build note.

**Size:** medium. Items 1–4 are mostly flags on built systems. Items 5–6 are writing plus one timestamp. Say so if
item 3 isn't cheap: it's the heart of the slice, so cut 7 and 8 before it.

**What would tell us it's wrong:**
- KC skips the growing taps.
- KC stops naming children (looks swallowed friendship anyway).
- The elders feel like the real friends.
- The first five minutes still feel crowded.
- The huff reads as a scolding.

---

## Draft lines `[PLACEHOLDER: all; names last; Desire's first pass]`
Lines are written without quote marks; `{name}` is the friend's name and `{elder}` is an elder's name.

**The gardener**
- Pick: These old things are mine. This one's going to be yours. Which seed?
- First flower: Your {name}'s flowered, and the bee's buzzing about. Who should it visit?
- Shop opens: You'll want more room for little ones. Here's another bed.
- Saved seed: I kept this one for you. Didn't seem right to give it away.

**Elders, about your sprout (any personality)**
- Small, isn't it. We were all small.
- Did you see? It looked at me.
- The gardener talks to it more than to us. Rightly.

**Growth steps**

| | generous | eager | spicy |
|---|---|---|---|
| Sprout (named) | {name}. I like that. Thank you. | {name}! That's me! | {name}? Fine. It's growing on me. |
| Intro (Meadow) | I'll share anything. Mostly the sun. | I want to be big already! | I'm the interesting one. You'll see. |
| Leaves | Look, leaves. Two of them. | LEAVES! Did you see that? | About time. |
| Flower | Oh. I'm a flower now. | I flowered! Who's next? | Took me long enough. Worth it, though. |
| Paired | A bee! It tickles. | A bee! Wait and see! | Careful, bee. Those are my good petals. |
| Hatched | Look what we made. Be gentle with them. | It opened! Look, look! | Obviously they take after me. |

**Return lines (H1), first open after ≥ 1 day; one friend, one line**
- **Spicy:**
  - HOW RUDE. A whole day! ...Come here, look what the bee did.
  - Oh, *now* you're back. Fine. I saved you the sunny spot.
  - I was about to send a search party. Of one bee. Hello!
- **Eager:** You're back! You're back! So much happened!
- **Generous:** There you are. We kept your place warm.

💰 None in this slice.

## Discussion
_(for KC's pushback and my replies)_

## Decision
Pending.
