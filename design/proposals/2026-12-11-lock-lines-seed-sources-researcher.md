# Lock lines, where seeds come from, and who researches (#33, #34, #35)

**Date:** 2026-12-11 · **Status:** proposal (game designer). KC decides; the PM records.
**Brief:** no separate brief; the PM's triage rows serve as one: KC feedback #62, #63, #67 in
[`design/ui/2026-12-09-kc-feedback-l3.md`](../ui/2026-12-09-kc-feedback-l3.md) (batch 7) and
questions #33–#35 in [`open-questions.md`](../open-questions.md). Related: D29 (where plants come
from), D36 (any shown seed is selectable), D39 (one "next" seed, in its own kind's tab), D40 (links),
D41 (bed taps open details), D42 (Almanac v2 is a placeholder), #56 (one "🥕 Veggies" label until a
second kind arrives), D5 (master gardener), [tech tree](../progression/tech-tree.md).

**Scope:** what the player understands and does. The UI designer takes these answers and designs
the look, the placement and the exact copy. Wording below is working copy.

---

## #33 (#62): one hop, or show the chain?

**Question.** Before the hive is built, the Almanac's lock line should not change. Is
`🔒 Opens when your [🐝 Hive] is built` (the Hive linked, the Hive stating its own pumpkin gate) clear
enough, or must the Almanac show the whole chain?

### Option A: one hop (PM lean)
- **Identity:** every place states only its own gate, forever; the link is the chain.
- **How it plays:** Almanac: `🔒 Opens when your [🐝 Hive] is built.` Tap Hive → its details lead
  with its own gate in the same lock-line style (`🔒 Opens after your first [🎃 Pumpkin] harvest.`),
  then the build row once open.
- **Feels:** calm; a trail of breadcrumbs, each one true.
- **Phase:** early (first hour). Same pattern for every later gate (meadow, categories).
- **Pros:** text never moves; one rule everywhere (matches D41's meadow line); chains in this game
  are at most two deep, so one tap shows the next step.
- **Cons:** a player who only reads, never taps, doesn't learn the pumpkin step from the Almanac.
- **Size:** small.

### Option B: the full chain, always
- **Identity:** the lock line spells out every step: `🔒 Harvest a 🎃 Pumpkin → build the 🐝 Hive →
  opens.`
- **Pros:** nothing to tap. **Cons:** a mini lookup list; it duplicates the Hive's own gate (two
  places to keep in sync); gets long for deeper gates later. Rejected by me for KC's "no lookup
  tables" taste.
- **Size:** small.

### Option C (bold): a trail that ticks, not text that changes
- **Identity:** the lock shows the path as a short row of icons, `🎃 → 🐝 → 📖`, and steps you've
  done get a tick. The words never change; only the ticks do.
- **Feels:** pride: "I'm two-thirds there." Progress you can see, not read.
- **Pros:** solves "same from the start" and the read-only player; visible state, no math.
- **Cons:** a second lock pattern next to the one-line lock everywhere else; tempting to spread to
  every gate, which gets busy; only worth it for multi-step gates (today: just the Almanac).
- **Size:** small to medium (UI work).

**Recommendation: A.** KC's complaint was the moving goalpost, and A fixes exactly that. The second
hop is one tap with the D40 glow, and the Hive reached that way must lead with its own lock line in
the same style so the second hop reads like the first. Keep C in the pocket: if play test 1 shows
players stalling at the Almanac without tapping through, add the ticking trail to that one lock.

---

## #34 (#63): how players learn where each kind's new seeds come from

**Question.** Coins reveal veggies (and sunflower, strawberry), but research- and seed-track-locked
seeds are invisible, and a kind with nothing seen has no tab. KC's ideas: a consistent "ghost"
packet you tap for helper text, or a tap that takes you to the source.

### Option A: one "not yet" packet per tab (recommended)
- **Identity:** every kind's tab ends with exactly one faded packet: the next thing coming in that
  kind, and its card says where it comes from as a link.
- **How it plays:**
  - **(a) How many:** at most **one not-yet packet per tab**. If D39's single coin goal (the dimmed
    "next" seed with a price) lives in this kind, that's the packet. Otherwise the tab shows this
    kind's one **ghost** (source-locked). Only one tab is visible at a time, so the player never sees
    more than one not-yet packet; the "overwhelming locked list" (#4) can't come back. D39's single
    coin goal stays single.
  - **(b) Which seeds can be ghosts:** only a seed whose source the player can **see and act on
    now**: its parent plant is already in your seed tray (D29 Relative) or its research level is the
    next one in its chapter (v2 today). Never: seeds two steps away (parent not yet owned), hybrids
    (D34: hatching stays a surprise), Tricks and Heirlooms (they aren't packets). Coin-gated seeds are
    never ghosts; they're the priced "next" packet. If several qualify, an authored per-kind order in
    `content.ts` picks one (no player math, no "closest by numbers").
  - The ghost shows the plant (faded art and name), not a "?". Anticipation of a known friend beats
    mystery here; surprise is saved for hybrids.
  - Tapping it selects it like any seed (D36) and the seed card says where it comes from.
  - **(c) A kind with no seeds yet:** a kind's tab appears the **first time that kind has a packet or
    a ghost**, and not before. With #56 that's the moment the plain "🥕 Veggies" label becomes tabs
    (or a new tab joins); the new tab gets the usual "new" mark and, for the first one or two, a
    master gardener line (P9 style), e.g. "Your lavender could have a little herb friend one day."
    Never four tabs on minute one with three of them only ghosts.
  - **(d) Source wording**, one pattern for every source; each card has one **source line** and at
    most one **lock line**:
    - Coins: no source line; the price and D36's short state already say it.
    - Seed track (D29): `🌾 Comes from your [🌻 Sunflower] going to seed.` (the link opens that
      plant's seed track / details).
    - Research (v2 today): `📖 Comes from [🐝 Bees 1].` (link to the level).
    - A Relative whose category is closed (D29): source line plus `🔒 needs [🌱 Bushes & vines]`.
      These are two **side-by-side requirements** (plant and gate), not a chain, so it doesn't break
      #33's one-hop rule.
    - Template: "Comes from [the thing you act on]". It names the thing, never the screen, so it
      survives D42's switch from Almanac v2 to D29 without rewording; only the link target changes.
- **Feels:** anticipation ("lavender is next, and I know how"), never a wall of locks.
- **Phase:** early (flowers and fruit), mid (herbs, bushes, trees). Replayability: each new parent
  plant you grow lights the next ghost, so the tray keeps hinting at a new friend.
- **Pros:** one rule for all four kinds and every source; one packet visible at a time; wording
  is source-agnostic; reuses D36's seed card, D39's rule and D40 links.
- **Cons:** a tab can briefly have nothing to show once its kind is exhausted (fine: that's "you
  have them all"); the authored order is a small content job per kind; in v2 the flower ghost points
  at research, then after D29 at a plant, so players of test 1 will see the source change once (a
  build change, not a goalpost moving in play).
- **Size:** small to medium (selection rule + card lines; the tab rule is #56's).

### Option B: one ghost overall (strict D39)
- **Identity:** the single "next" slot can hold either a coin seed or a ghost, whichever comes first.
- **Pros:** the least on screen. **Cons:** doesn't answer KC's "flowers and fruits aren't obvious":
  while you're saving for potato, nothing says lavender exists; the goal hops between kinds.
- **Size:** small.

### Option C (bold): the parent tells you, not the tray
- **Identity:** no ghosts in the tray; a plant that could give you a new seed says so itself. A ready
  sunflower's details (and its seed-track step) show `🌾 Going to seed brings a 🌸 Lavender.`
- **How it plays:** you learn about new plants from the plants you already love, at the moment you
  can act (it's ready). The tray stays strictly "what you have."
- **Feels:** the heart of the game, plants that feel like friends: your sunflower "has a cousin."
- **Pros:** the info sits where the action is (KC's "takes you to the place", turned inside out); no
  tray clutter; D29 already plans the lock on the parent's packet, so it's half-built by design.
- **Cons:** only works after D29; doesn't help a player who looks in the tray asking "how do I get
  fruit?"; research-opened categories with no owned parent stay invisible. Closest to Stardew-style
  "a crop teaches you" hints, but tied to our seed-track choice, which they don't have.
- **Size:** small (after D29).

**Recommendation: A, with C's parent line added when the D29 slice lands.** A answers "where do I
look?" (the tray), C answers "what do I do?" (at the plant); together they point both ways. B is too
thin for KC's actual complaint. Pushback on the question: building this before D42's slice means the
flower ghost will say `📖 Comes from [🐝 Bees 1]` in test 1 and change later; I'd still build A's
selection rule and card lines now, since the template is the part that lasts.

---

## #35 (#67), who only: who is the researcher?

The builder is probably a new character (KC, undecided). Identities aren't decided here.

### Option A: the master gardener (recommended)
- **Identity:** the mentor studies with you: free = dozing over the open book; busy = reading,
  pencil out.
- **Feels:** warmth; the mascot is on screen every session in a natural role, not only in tutorials.
  Research reads as "lessons," which research.md already floated (KC leans "Almanac" as the name;
  this keeps the Almanac and puts the mentor at it).
- **Pros:** no extra character to learn; clean split with the builder (hands and outdoors vs head
  and book); the placeholder can be the guide's own emoji (🧑‍🌾 + 📖), so nothing gets swapped when
  the guide arrives; when D5 makes them your first neighbor, "comes over to study" still fits.
- **Cons:** the mascot is also the tutorial voice, so "they're busy studying" must never block a
  tutorial line (it won't; the chip is a slot, not the person's availability); if a second research
  slot ever exists (#8), a second researcher is needed and the mentor can't split.
- **Size:** small.

### Option B: a new character (a beekeeper who studies)
- **Identity:** research costs 🍯 and 📖, so a beekeeper-scholar who trades honey for know-how.
- **Pros:** ties research to the hive thematically. **Cons:** a third early NPC in the first hour
  (guide, builder, scholar), more to learn and to draw; splits the mentor's role.
- **Size:** medium (character design).

### Option C (bold): nobody; the book itself
- **Identity:** the Almanac is the researcher: closed when free, pages turning when busy.
- **Pros:** no character cost; matches the name. **Cons:** colder; breaks the builder chip's "a
  person is busy" symmetry, which is what KC asked for.
- **Size:** small.

**Recommendation: A, with a 🧑‍🌾📖 placeholder now.** It can wait for the guide: the identity
("the mentor at the book") matters now, the name and face come last. Pushback for the UI designer
(theirs to decide): if the phone bar truly has no room, the Almanac tab icon could carry the
researcher's busy state; that's a placement question, not a "who" one.

💰 Two paid-extra ideas added to `design/monetization-ideas.md`: looks for the helpers (outfits,
reading nook); a second researcher (second research slot).

---

## Discussion
(KC's pushback and replies go here.)

## Decision
Pending.
