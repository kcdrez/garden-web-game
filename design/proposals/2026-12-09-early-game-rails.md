# Early-game rails: what you see, the shop, one-tap harvest, the title

**Date:** 2026-12-09 · **By:** game designer · **Status:** Decision pending (KC)
**Source:** [KC's feedback on the L3 build](../ui/2026-12-09-kc-feedback-l3.md), points #4, #6, #11, #12, #13
**Brief:** no dedicated brief for this task. The nearest is [the B+ playable test brief](../briefs/2026-12-09-bplus-playable-test.md)
(KC plays from a fresh start, so the first minutes come before the friends). KC's own words in the
feedback file stand in for the intent below. **Ask:** does KC or the PM want a short brief for this?
**Related:** D6, D8, D17, D23, D24, D25, D29 in [open-questions.md](../open-questions.md);
[tech-tree.md](../progression/tech-tree.md) (the seed track); `src/game/content.ts` (unlocks, prices).
**Lane:** this file covers the game rules (what appears and when, what a tap does). The UI designer
owns how it looks (#8 seed line, #14/#15 feedback states). The PM owns #10 (pages).

## The question

KC, after playing the L3 build from a fresh start:
- **#4:** "i dont think we should have the locked items in the list for the seeds… its a giant list
  and overwhelming at first. should add them incrementally as you unlock them or something."
- **#6:** "start of the game theres like 8 veggies that are unlocked but you cant afford most of them
  yet. need to rethink the on the rails from a ui ux perspective so users arent overwhelmed."
- **#11:** "is the shop even providing much? theres already the quick plant button. should
  reconsider if this is actually usable or if theres a better solution."
- **#13:** "maybe when theres only one choice we just do it and then explain later 'hey now you can
  do two things'… i want to showcase upcoming features as you play but i dont want to overwhelm the
  users with a million buttons either."
- **#12:** "need a better name/title than just 'My Garden'. fine placeholder."

**Direction from the brief rules:** KISS. Prefer removing or reordering to new mechanics.

## What the build does today (why it feels like that)

- **10 seeds are `start`** in `content.ts`: 8 veggies (radish 1 🪙, lettuce 2, carrot 5, peas 5,
  pumpkin 24, onion 42, melon 60, potato 268), sunflower 2 and strawberry 68. You start with 0 🪙 and
  one radish. So at minute 0 the seed bar shows 8 veggie chips, 7 of them dimmed.
- **The seed bar already hides locked seeds**; the **Shop shows every seed**, locked ones with
  "🔒 Bees 1" or "🔒 A later Almanac chapter". That's the "giant list".
- **The four kind tabs** (Veggies, Flowers, Fruits, Herbs) show from the start, even Herbs.
- **D8's straight path was never built into the lists.** D8 said "buy the next seed (only one
  option)". The price ladder is the only thing doing that job, and a list of 8 hides the ladder.
- **The seed bar already buys and plants in one tap** (D23). The Shop's own jobs are: buying ahead
  (redundant), ↩ returning a seed (the soft-lock net, #16), the numbers line (water, time, sale,
  honey and hive time, D25), and the locked preview.
- **Harvest is always two taps:** tap the ready plot, then 🪙 Sell in the popover, even when Sell is
  the only button. That breaks D17's own rule: "a step should only cost a click if it holds a choice."

---

## Part 1 (#4 + #6): what the player sees, and when

### Option 1A: Shorter start list (content numbers only)
- **Identity:** fewer seeds are `start`; the rest move behind gates that already exist.
- **How it plays:** start = radish, lettuce, sunflower, carrot, pumpkin (D8's path). Peas, onion,
  melon, potato and strawberry move behind the first pumpkin harvest (the gate the hive and 💛 Let
  it stay already use) or the first well levels. The Shop stops listing locked seeds (the seed bar
  already doesn't).
- **What the player feels:** less noise, but still 3 dimmed chips at minute 0.
- **Phase:** early. No replayability effect.
- **Pros:** a pure `content.ts` edit plus one filter. Zero new rules.
- **Cons:** the pumpkin (24 🪙) is still a dimmed chip at minute 0. And five seeds then arrive at
  once on the first pumpkin, together with the hive and Let it stay: the first return becomes the
  overwhelming moment instead. Doesn't give the one-at-a-time feeling D8 wanted.
- **Resembles:** any game that gates its shop by level. Nothing special, and it doesn't need to be.
- **Size:** small.

### Option 1B: A seed appears the first time you can afford it (recommended)
- **Identity:** the price ladder becomes the rails; the list grows one seed at a time.
- **How it plays:** a seed shows in the seed bar (and anywhere else seeds are listed) once it's
  unlocked **and** you've had enough coins to buy it at least once (and the well holds its water).
  Once it's shown, it stays forever. A new arrival gets a "new" mark until you first plant it, and
  the first few arrivals get a master gardener line (D5/D12 fixed points). Kind tabs appear only
  once a kind has a seed to show (no Herbs tab on day 1). Locked seeds never show in a seed list.
  Their preview lives in the Almanac, where you'd act on it ("→ 1: 🪻 Lavender and 🍀 clover").
  - With today's prices it already plays like D8: radish → (first harvest, 4 🪙) lettuce +
    sunflower → carrot + peas at 5 → pumpkin at 24 → onion 42 → melon 60 → strawberry 68 →
    potato 268.
  - Numbers, if KC wants strictly one at a time: sunflower 3 🪙 and peas 6 🪙 split the pairs. I'd
    keep the pairs: veggie vs flower at 2 🪙 is D8's "first choice" (step 6) and D14's mix.
  - **Optional add-on, KC's call:** exactly **one** "next" seed shows dimmed after the others with
    its price (e.g. a 🎃 silhouette, "24 🪙"). It's a goal to save toward and a small showcase. It's
    one item, not a list. It's off if KC wants nothing unaffordable showing at all.
- **What the player feels:** "ooh, something new" every few minutes in session 1 (surprise,
  pride: *I earned that*). Nothing in the list says no.
- **Phase:** early (session 1 and day 1). Later it fades out naturally: a mid-game player can
  afford everything, so new seeds appear the moment their unlock lands. It fits D29 as-is: a
  Relative seeded on the track is "unlocked", and shows when affordable. No replayability effect;
  this is onboarding.
- **Pros:** no new resource, no new building, no script. One remembered set (`seen seeds`) and one
  filter. Uses the price ladder that already exists. Removes the "8 dimmed chips" and the "giant
  list" in one rule. Works for D29's seed track later without changes.
- **Cons:** you can't plan toward a seed you've never seen (the add-on answers it). A returning
  player with lots of coins and a fresh unlock sees several seeds at once (fine by then). It's
  per-save state, so the save version goes up. It narrows D23's "show what's coming" for seeds
  (the PM records it): the Almanac and the place rail still preview what's coming.
- **Resembles:** idle games (Cookie Clicker) reveal buildings as you near their price. Honest
  read: the reveal is a common onboarding pattern, and that's fine for plumbing. What's ours is
  what the reveal is *of*: each seed is a future friend, so "a new seed!" is the first hint of a
  new kind of friend.
- **Size:** small.

### Option 1C: The master gardener hands you each new seed
- **Identity:** a scripted first session: the guide gives you each new kind, one at a time.
- **How it plays:** D8 as a script. After each step the master gardener gives you one seed of the
  next kind ("try a sunflower, the bees will love it"); only then does it appear in the seed bar.
  The script ends at the first pumpkin; after that, 1B's reveal rule takes over.
- **What the player feels:** welcomed and guided; each seed comes with a little story.
- **Phase:** session 1 only.
- **Pros:** the warmest version; gives the mascot (D5) a real job; each kind gets an introduction.
- **Cons:** a script to write and maintain, and a mascot that doesn't exist in the build yet.
  It's rigid: a player who wants to just grind radishes still gets pulled along. It fights D18's
  free-form first session. Most of its warmth can be layered on 1B later (the guide's line on the
  first few reveals).
- **Resembles:** most mobile tutorials ("here, take this"). Different only in tone, so it's not
  original on its own.
- **Size:** medium (script + mascot art + copy).

### Option 1D (bold): Your plants show you the next plant
- **Identity:** breaks the shared assumption that coins decide what you see. *Growing* does.
- **How it plays:** at the start only the radish is in the seed bar. The first harvest of each kind
  reveals the next one on a short starter line (radish → lettuce → sunflower → carrot → pumpkin →
  onion → melon → potato), with the plant itself as the messenger ("your radish left a lettuce
  seed behind"; you get that one seed free). Prices stay as they are.
- **What the player feels:** plants leading to plants from minute one, which is the B+ heart in
  miniature. The garden teaches you, not the shop.
- **Phase:** early. It trains players for D29's seed track (Relatives) and B+ line seeds, so later
  systems feel familiar.
- **Pros:** the most on-theme; it teaches "plants make plants" before Go to seed exists.
- **Cons:** a **second source of new plants**, which D29 explicitly ruled out ("every new plant
  comes from exactly one place… so no 'research it or seed it?' confusion"). A free seed per reveal
  is a tiny new economy rule (and the #16 decision rejected free seeds as a money printer; one each
  is harmless but it's still a rule). The order is fixed, so it's a script in disguise. It's a new
  mechanic to solve a list-length problem, which KISS says to avoid while 1B exists.
- **Resembles:** Stardew Valley's crafting recipes from friends, loosely. Ours differs in that the
  *plant* gives it, but that's flavour on top of a fixed list.
- **Size:** small to medium.

**Recommendation for Part 1: 1B**, with the "one next seed" add-on if KC likes it. It's one rule on
existing state, it rebuilds D8's straight path from the prices we already tuned, and it scales into
D29 untouched. Keep 1D's idea ("your plant left you a seed") for the B+ seed drops and D29's seed
track, where it's the one source, not a second one. **Before test 1:** yes (small). Pair it with the
Shop change below so there's only one seed list left to filter.

---

## Part 2 (#11): the Shop

### Option 2A: Remove the Shop place; the seed bar is the shop (recommended)
- **Identity:** one place for seeds, right under the garden.
- **How it plays:** the 🛒 Shop leaves the place rail (Well, Hive, Almanac, later Mothers). Its
  jobs move:
  - **Buying:** already done by the seed bar (tap a seed, tap a plot).
  - **↩ Return a seed:** on the seed's own details (e.g. tapping the selected chip again), only
    when you own one. With no buying ahead, you only own seeds from the start radish, dig-ups (D16)
    and, later, line seeds, so this is rare.
  - **The numbers line** (water, time, sale, honey and hive time, D25): on the seed's details,
    in the UI designer's "show, don't tell" form (#8).
  - **Locked preview:** gone from seed lists (Part 1); the Almanac keeps it.
- **What the player feels:** "I pick a seed and plant it." Nothing to learn twice.
- **Phase:** all. Later the seed bar holds D29 Relatives and B+ line seeds (the pouch stays with
  its mother) without another place.
- **Pros:** removes a whole place and a duplicate list. Fewer places on the rail helps the UI
  designer's #1 and the PM's #10. It also keeps the word "Shop" free for a later cosmetics store, if
  there ever is one, so it won't be confused with the seed list.
- **Cons:** the seed details need a home and some UI work. Buying several seeds ahead goes away (I
  can't find a reason to keep it: you can't plant more than your free plots anyway). Revises D23's
  tab list and D25's "the Shop shows each flower's honey" (the PM records it). `npm run stuck`
  should be rerun after the change, to confirm #16's soft-lock net still holds with return living
  on the chip.
- **Resembles:** most farm games keep a separate store (Stardew's Pierre, Hay Day's roadside shop).
  Dropping it is the difference, and it's a real one: buying is part of planting here, not an errand.
- **Size:** small for the rules (none change). Small to medium for the UI (seed details).

### Option 2B: Keep a place, but make it the seed shed (a catalogue, not a store)
- **Identity:** a place for knowing your seeds, not buying them.
- **How it plays:** the Shop becomes a "seed shed": one packet per kind you've seen, with its
  numbers, how many you've grown, and later its D29 seed track (Relative → Trick → Heirloom) and the
  friends of that kind. Buying stays in the seed bar.
- **What the player feels:** pride (a growing collection), and a place to plan.
- **Phase:** mid and end game, when the seed track and friends exist. Adds a collection goal
  (replayability through "fill every packet").
- **Pros:** a natural future home for the seed track and the collection-book idea (#17, #24's
  field journal).
- **Cons:** nearly empty in the early game, which is exactly when KC asked the question. It's a
  second list again until the seed track exists. Medium work for a feature that isn't due yet.
- **Resembles:** collection books (Animal Crossing's Critterpedia, Pokédex). Ours would differ by
  being a working tool (the seed track lives there), not only a checklist.
- **Size:** medium.

### Option 2C: Keep the Shop, hidden until it has a job
- **Identity:** progressive disclosure: the place appears when you first own a seed you didn't plant.
- **How it plays:** today's Shop, minus locked rows, absent from the rail until you own a spare seed
  (a dig-up or a line seed).
- **Pros:** smallest change.
- **Cons:** keeps the duplicate list; a place that appears for "returns" is odd. Doesn't answer
  KC's "is it providing much?" (it isn't).
- **Size:** small.

**Recommendation for Part 2: 2A now; 2B is the later shape if the seed track needs a home.** A place
that duplicates the seed bar costs attention every session and gives nothing back. **Before test 1:**
hiding the Shop place is tiny, but ↩ return must move first (soft-lock net). If the seed details UI
isn't ready, keep return reachable and hide the place after test 1.

---

## Part 3 (#13): harvest choices without a million buttons

### Option 3A: One choice is one tap; the second choice gets announced (recommended)
- **Identity:** D17 applied to the plot: a tap only asks when there's something to ask.
- **How it plays:**
  - A ready plot with **one** place to go (a veggie before 💛 Let it stay and the Almanac) harvests
    on one tap, and the gain floats up ("+4 🪙"). The Undo toast (planned after step 6) covers a
    slip.
  - A ready plot with **two or more** (a radish or pumpkin once Let it stay is open; a flower once the
    hive is built; anything once the Almanac is open) opens its popover as today. The tile looks
    different when it holds a choice (the UI designer picks how).
  - **The announcement:** the *first* time any ready plot has a second choice, the popover opens on
    it with the new button marked "new", plus one master gardener line ("Now you can keep one as a
    friend"). That's KC's "hey, now you can do two things".
  - **No disabled future buttons** ("📖 Notes: locked"). Showcasing what's coming lives in one or
    two places only: the place rail's locked entries and (if KC wants) Part 1's one "next" seed.
- **What the player feels:** early harvest is snappy and tactile; each new choice arrives as a
  small event, not as clutter that was always there.
- **Phase:** early mostly. Mid game nearly every plot has 2+ choices once 📖 notes open, so
  two taps would return. That's what D24's "Harvest to" mode is for (1-tap 🪙/🍯/📖 for the visit;
  not in the 12-08 build). **Flag:** the PM may want "Harvest to" sooner than planned, roughly when
  the Almanac opens.
- **Pros:** no new mechanic; a rule the game already has (D17), applied consistently. The first
  pumpkin sells in one tap and *then* the game says "next time, you could keep one", which lines
  up with the hive unlock on the same harvest.
- **Cons:** the same tap does different things on different plots (a lettuce sells, a radish asks).
  The tile marker has to make that visible, or it'll feel random. A one-tap sell with no Undo yet
  could cost a plant someone meant to befriend, but only on plots with no Let it stay, so it can't.
- **Resembles:** most idle and farm games harvest on one tap. The difference is the rule, not the
  tap: our taps only ask when there's a real choice.
- **Size:** small (a choice count per plot, and a once-only flag for the announcement).

### Option 3B: Tap always does the default; choices sit on the tile as badges
- **Identity:** harvesting is always one tap; extra options are small badges on the ready tile.
- **How it plays:** a tap sells (or sends a flower to a hive with room). A 💛 badge on a
  befriendable plant, or long-press, opens the rest.
- **What the player feels:** fastest possible harvest; the heart badge showcases Let it stay
  in the scene.
- **Pros:** consistent; one tap everywhere, forever; the 💛 badge on the tile is good marketing for
  the B+ heart.
- **Cons:** a "default" is a standing setting in disguise (D24 rejected those as passive and easy
  to forget). Long-press is hidden on phones. The 📖 and 🍯 choices get buried.
- **Size:** small to medium.

### Option 3C (bold): No popover: the choices are the tile
- **Identity:** a ready plant shows its choices *as* itself: tap the coin, the jar or the heart.
- **How it plays:** a ready tile splits into its choices (one choice = the whole tile). This was
  D24's original "choose on the plot", which moved into a popover with L3.
- **Pros:** zero extra taps at every stage; you see every choice at a glance.
- **Cons:** #26 already found three buttons too small on a phone tile, and KC just said everything
  feels too small (#2). It's mostly a layout question, so it's the UI designer's call.
- **Size:** medium (layout).

**Recommendation for Part 3: 3A.** It's KC's own suggestion, and the rules already support it.
**Before test 1:** yes (small). It also makes the first 💛 Let it stay a *moment* rather than a
button that was always there, which serves test 1's feeling 1.

---

## Part 4 (#12): the title

Names last. "My Garden" stays as `[PLACEHOLDER: title]`. Two notes for later:
- **Pushback on the question:** the header and the game's name may be two different things. The
  header could show *the player's* garden name (chosen at start, seen by neighbors later:
  "Juniper Hollow"), which is identity first. The game's brand name is a separate, later decision.
- **Candidates, logged only (no ranking):** Kindred Garden · Seedfolk · Tend · Little Plot ·
  Sprout & Kin · Friends in the Furrows · Patchwork Garden. To revisit when the identity settles
  (plant friends, mothers, neighborhoods).

No 💰 options in this file. (2A keeps "Shop" free for a possible later cosmetics store, which the
monetization pass can pick up; nothing to log yet.)

---

## Summary: small enough before B+ test 1
| change | size | before test 1? |
|---|---|---|
| 1B reveal-by-reach (+ kind tabs appear with their first seed) | small | yes |
| 1B add-on: one "next" seed | tiny | if KC wants it |
| Shop lists no locked seeds (if the Shop stays at all) | tiny | yes |
| 2A remove the Shop place (return + numbers move to the seed details) | small rules / small–medium UI | hide after return has a home; otherwise after test 1 |
| 3A one choice = one tap; first second choice announced | small | yes |
| Title | none | placeholder |

## Questions for KC
1. Part 1: reveal seeds when you can first afford them (1B)? And should **one** "next" seed show
   dimmed as a goal, or nothing unaffordable at all?
2. Part 2: remove the Shop place and fold it into the seed bar (2A)? Is buying ahead something you'd
   miss?
3. Part 3: one tap when there's one choice, with a one-time "now you can do two things" (3A)? And
   should "Harvest to" come forward to when the Almanac opens, so mid-game stays one tap?
4. Title: should the header show the player's own garden name, with the game's name decided later?

## Discussion
*(KC's pushback and the designer's replies go here.)*

## Decision
**KC, 2026-12-09:** take the recommendations: **1B** seeds appear once affordable and stay, kind tabs appear with their first seed · **2A** remove the Shop place once ↩ Return has a home in the seed's details · **3A** one choice = one tap; the first second choice opens the popover with a "new" mark and one guide line · title stays "My Garden" as a placeholder.
Answers: (1) **show one dimmed "next" seed** as a goal · (2) buying seeds ahead: probably not missed, KC will feel it out in play · (3) **bring "Harvest to" (D24) forward** to when the Almanac opens · (4) **the header shows the player's own garden name**; the game's name later · (5) no separate brief needed (KC's feedback file is the intent).
For the PM to record: revisions to D23 (places list, "show what's coming") and D25 (honey per flower moves from the Shop).
