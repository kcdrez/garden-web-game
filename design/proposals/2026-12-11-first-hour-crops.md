# First-hour crops: roles for the early crops, the onion and the strawberry (#32, KC feedback #49)

**Date:** 2026-12-11 · **By:** game designer · **For:** KC, PM, simulator
**Brief:** [crop-mix pacing review](../briefs/2026-12-10-crop-mix-pacing-review.md) (first-hour stage)
**Sim:** [first-hour crops](../sim/2026-12-11-first-hour-crops.md) · **Related:** D27 (slowing down), D29 (seed track, Relatives), D34 (hybrids), [early-game rails](2026-12-09-early-game-rails.md)

## The question
KC (#49): "3 raddish then jumped to peas util i get to pumpkin then i just do like 3 pumpkins to get
a surplus of coins which basically makes everything below it obsolete after like 15 minutes."
Lettuce and carrot were never planted. Open for KC (#32): is a ladder where early crops retire OK,
if they come back later as a choice?

**What the sim found (numbers as built):**
- Water, not coins, runs the first hour. The 24 💧 tank is gone by 3–4 min; then ~20 💧 an hour.
- Once coins stop binding (~8 min), the only question is 🪙 per 💧. One resource gives one ranking,
  so each early crop is best only for a moment.
- Lettuce is the sunflower's twin with nothing extra. Peas beat the carrot on water (light variant).
- **The onion is the solved pick of hour 1** (start seed, 42 🪙, 12.6 🪙/💧 vs pumpkin 8.9).
- **The strawberry** (start, 68 🪙, then 33 🪙 every 5 min with no water) is worth ~3× an onion per
  💧 for a 5-minute checker. Nobody plants it only because they never have 68 🪙 and 12 💧 at once.
- No crop-number change gave lettuce and carrot a lasting role; each one moved the dead pick.

**KC's direction that applies:** find the fun first; numbers before mechanics; choices over passive
effects; no solved picks; identity first. D27: short crops are weakened relatively, never directly.

**Root cause worth naming:** the *light* variant (½ the water, 0.7 of the price) is 1.4× better per
💧, and D27 means water binds at every stage. So every light crop (peas, onion, later pepper and
garlic) wins its row whenever water binds, and every *thirsty* crop loses. That's beyond hour 1,
so it goes to the later crop-mix stages, but it explains both the onion and peas over carrot.

---

## Option A: A clean opening ladder (numbers only)
- **Identity:** early crops are opening steps, each one right for a moment and each one *different*;
  the top of hour 1 is the pumpkin → melon climb the rows intend.
- **How it plays:** accept that early crops retire. Fix the three things that made it feel bad:
  - **Onion:** water `[10 → 14]` (sim's O1). It lands at ≈9.0 🪙/💧, melon's rate. Its identity
    becomes "the small long crop": a 1-hour plant for when you have 14 💧, not melon's 20. It stays
    a start kind, so D29's root list and D34's pairs don't change. (Unlocking it at Soil 1 would
    break D29's rule that research opens categories, never single plants, so I don't suggest it.)
    It's a long crop, so D27's no-nerf rule doesn't apply, but KC should confirm.
  - **Strawberry:** "start" is intended. It's the root of D29's fruit line, and D34's
    sunflower × strawberry needs it. Its numbers are the problem: they date from when it was a
    1-minute crop. Regrow `[5 min → 15 min]` (a pick becomes ~47 🪙, from the 15-minute row). It
    stays the "patient plant that keeps giving" and costs a plot instead of water.
  - **Split the twins:** lettuce sells `[6 → 7]` (seed stays 2), carrot sells `[18 → 20]` (seed
    stays 5). Raises only, per D27. The ladder becomes radish (the 1 🪙 opener), then lettuce (the
    coin pick at 2 🪙; a sold sunflower makes 4, lettuce 5) or sunflower (the honey pick once bees
    exist), then carrot (fastest coins while the tank is full) or peas (the water saver), then
    pumpkin. Leftovers: 1 💧 goes to lettuce, 2 💧 to peas (2 lettuces = 10 < peas 13, so peas
    don't die as they did in the sim's L).
- **What the player feels:** "ooh, something new" every couple of minutes, and every step reads as
  a choice between two different things, not a better and a worse copy. Pride when the pumpkin
  arrives.
- **Phase:** early (session 1). No replayability on its own; that comes from Option C.
- **Pros:** numbers only, small, uses what's built. Removes the solved pick and both twins. Fits
  D27 (long crops pay best per water) and the rails (a seed appears when affordable).
- **Cons:** lettuce and carrot still retire after ~3 min. That's honest; this doesn't pretend
  otherwise. The onion change is a cut to a start crop (it's a placeholder, but someone did play it).
- **Resembles:** any idle-game upgrade ladder (Cookie Clicker's early buildings). What's different
  is mostly Option C's promise; on its own, A is plumbing, and that's fine for minute 3.
- **Size:** small.

## Option B (bold): The first hour runs on plots, not water (numbers only)
- **Identity:** breaks the assumption A and C share, that water should limit the first hour. In hour
  1 the well is generous; your *plots and your next visit* are the limit, so the right crop depends
  on when you'll be back.
- **How it plays:** a much bigger first-hour water supply (start tank and/or early refill, ~4× the
  hour's water per the sim's sensitivity note), so plot time binds. Coins per plot-minute are
  nearly flat by design (12–20 🪙/min across early crops), so the pick turns on timing: radish or
  carrot if you're staying, pumpkin if you're leaving. That's the "active pick vs leave-it pick"
  #32 asked for. Water starts binding later, through D27's bigger, slower batches, and long crops
  take over. Early game = timing, mid game = water: each phase gets its own feel.
- **What the player feels:** "I'll be back in 5 minutes, so carrots." A small, real decision every
  visit.
- **Phase:** early, with a clear hand-off to the mid game.
- **Pros:** the only option that gives short crops a *lasting* role in hour 1 without a new
  mechanic. A distinct early-game feel.
- **Cons:** **untested at the needed size** (the sim's W, a start tank of 80, still gave no roles;
  it needs ~4× flow). It works against D27's "water batches stop trickle play at every stage", and
  it removes hour 1's "come back when the well refills" pull. Coins pour in faster, so the onion
  and strawberry fixes from A are required, not optional. Per-plot numbers would need their own
  tuning (today lettuce and peas trail per plot-minute).
- **Resembles:** classic farm games where seeds are judged on profit per hour of plot (Stardew's
  crop math). Different here: no one does the math; the choice is "when am I back?", which the
  seed card can show plainly ("ready when you're back in 5").
- **Size:** small to build (numbers), medium to tune.

## Option C (bold): Early crops are the roots of lines (D29, already planned)
- **Identity:** breaks the assumption that early crops are judged on coins at all. Each early crop
  leads somewhere different on the seed track, and the fast ones climb fastest.
- **How it plays:** no hour-1 change. When the D29 seed track lands, each early crop's Relative
  steps lead to a different line (lettuce is a real relative of the sunflower, which makes a lovely
  "they're family" note; the radish already pairs with the pumpkin in D34). Steps count *seedings*,
  not hours, so a 10-second radish climbs its track in a few check-ins while a pumpkin's track takes
  days. Planting a radish on day 5 isn't a mistake; it's "I want what comes after the radish".
- **What the player feels:** the radish comes back as an old friend with somewhere to go.
  Anticipation (what's its next Relative?) and pride in a line you raised.
- **Phase:** early to mid (day 1 onward); replayability, because different lines open different
  gardens.
- **Pros:** answers KC's open question with "yes, they retire, and they come back as a choice".
  Uses planned work, no new mechanic. Not a solved pick: lines lead to different places, not
  bigger numbers.
- **Cons:** does nothing for hour 1. It depends on the D29 slice (big, not scheduled before test 2).
  Every line needs its own solved-pick check.
- **Resembles:** tech-tree branching in most builders. Different here: the branch is a *plant*
  you raised, kept in its plot as a seed head, not a menu node.
- **Size:** big (it's D29), but only a note for the D29 slice brief now.

---

## Recommendation
**A now, with C written into the D29 slice brief.** Accept early crops as opening steps, but make each
step a real two-way choice and take away the two crops that skip the ladder: onion `[10 → 14 💧]`,
strawberry regrow `[5 → 15 min]`, lettuce `[6 → 7]`, carrot `[18 → 20]`. Then the promise to KC is
honest: they retire after a few minutes and come back on the seed track as somewhere to go, not as
bigger numbers. Run B as one optional sim pass only if KC is curious. I like its feel, but it costs
hour 1's water rhythm, and that's a D27 call.

**Pushback on the question:** I don't think "obsolete after 15 minutes" is the real complaint. A
ladder you climb fast is the rails working; nothing is lost when a rung retires. What felt bad was
two dead chips from minute one (lettuce, carrot) and a jump to the top with nothing to decide on
the way. A fixes the first and C the second. Also, the light variant (1.4× per 💧) will make a
solved pick in every row at every stage; that belongs in the crop-mix review's later stages, and
it touches peas, so D27 makes it KC's call.

## What the simulator should re-check
1. **Onion water 10 → 14**, everything else as built. Is the pumpkin → melon climb now the top of
   hour 1 for every profile? Is the hive time unchanged?
2. **Strawberry regrow 5 → 15 min** (pick ~47). Is it a "spare plot" choice and not the solved pick
   for the 5-min and 30-min checkers, in hour 1 and on day 1? If it's still on top, try seed
   `[68 → 100]`.
3. **Lettuce sells 6 → 7, carrot 18 → 20** with 1 and 2. Does every rung still get a moment
   (radish the opener, lettuce for 1 💧, peas for 2 💧, carrot while the tank is full, sunflower to
   the bees after the hive)? Does anything die instead?
4. *(Only if KC wants B)* first-hour water ×2 and ×4 (start tank, or refill +5/15m → +20/15m) on top
   of 1–3. Does plot time bind, and do the picks split by check-in profile?
5. *(For the day-1+ stages, diagnostic only)* light variant sells 0.7 → 0.6. How much of each
   row's solved pick is the variant itself?

## Follow-up 2026-12-11: the strawberry fix and the hive price
**Source:** [first-hour Option A re-check](../sim/2026-12-11-first-hour-option-a.md).
**Keep from A:** onion `[14 💧]`, lettuce `[7]`, carrot `[20]`. Every rung gets played and nothing
dies.

**Why numbers can't fix the strawberry.** The KISS rule asks for tested numbers before a rule
change, and the sim tested them: regrow 5 → 15 min, then 1 h; seed 68 → 100; pick prices down to
the break-even point. None of them work. The strawberry stays 2–4× on day 1 for 5- and 30-min
checkers until a pick sells for about 12 🪙 (−75%), and at that price it's gutted. The cause is a
rule, not a number: **a pick uses no water, and once water runs out, a spare plot costs nothing to
fill.** I was wrong that a slower regrow would fix it: for anyone who checks every 15 min or less
often, it only made each pick bigger. Note that this isn't just a strawberry problem. Every later
fruit (blueberry, grapes, cherry, apple, lemon) uses the same `fruit()` rule, so it will fill spare
plots the same way. A fix at the rule level fixes all six at once.

### S1: A drink for every berry (recommended)
- **Identity:** the fruit that stays: no seed and no replanting, but each new berry needs a drink.
- **How it plays:** you plant once (seed + water, as now). After each pick, the plant waits, green
  and happy, until you water it. Then the next berry starts on its regrow timer. It's the same tap
  and the same 💧 chip as planting a seed. Rule for every fruit: a drink costs about half the
  water of its regrow row `[PLACEHOLDER: 0.5]`, which puts a pick level with a normal crop per 💧
  once the crop's seed is counted (a crop earns about ¾ of its price per 💧 after the seed). That
  makes the strawberry `[6 💧]` per berry at `[47 🪙]`, the sim's own number. Keep the 15-min
  regrow ("patient"). Optional, and it helps the hive trap: seed `[68 → 34]`, the crop rule (a
  quarter of the row's price), so the strawberry is no longer the priciest start seed (melon 60,
  onion 42).
- **The choice it creates:** per 💧 it ties with the crops. Per plot-minute it loses to a pumpkin.
  It costs no coins after the first seed and no replanting. It's the pick for when coins are tight
  or you want fewer taps, and the wrong pick when plots are tight. A spare plot with a strawberry
  in it earns nothing unless you spend water, so the free fill is gone.
- **What the player feels:** caring for a friend who gives back: "give the strawberry a drink, and
  there'll be a berry when I'm back." It fits the friends' 2 💧 watering that's already built.
- **Not punishment:** a plant waiting for its drink never droops, shrinks or loses anything. It
  waits the way an empty plot waits. How the "ready for a drink" cue looks is the artist's call;
  it must not read as thirsty or sad.
- **Phase:** early (minute 30+), then every later fruit keeps it. Replayability: a light one, a
  water-for-coins choice that never solves itself.
- **Pros:** fixes the cause, not the symptom, for all six fruits. Reuses watering (no new resource,
  screen or building). No math: the card shows "💧6 → 🍓47" as crops do. Respects D29 (start kind,
  root of the fruit line) and D34 (sunflower × strawberry still has a parent). Fits D27: water
  binds at every stage.
- **Cons:** it's a rule change (allowed here, since the numbers were tested). Risk: the strawberry
  becomes "cute but never best". If the sim says nobody plants it, lower the drink to `[5 💧]`
  (a number, test first). More taps for fruit players (pick, then water). One tap could do both
  if there's water; that's a PM/UX call.
- **Resembles:** crops that need watering every day in Stardew Valley and Harvest Moon. The
  difference: missing a drink costs nothing; the plant just waits, and the water is a choice, not
  a chore.
- **Size:** small (a fruit rule plus one number per fruit).

### S2: The berry bed (the sim's (b), weighed honestly)
- **Identity:** strawberries live in their own little bed by the path, not in your plots.
- **How it plays:** a strip of `[2]` fruit spots that are open from the start and separate from
  plots. Picks stay water-free. Later, more spots as a knob on an existing building (D29: knobs,
  not forks). Trees would need their own spots (an orchard) when Soil opens them.
- **What the player feels:** pride in a permanent corner of the garden that's always there.
- **Phase:** early to end; a little collection as later fruits arrive.
- **Pros:** strong "stays" identity; fruit stops competing with crops; the cap is easy to read
  ("🍓 2 of 2").
- **Cons:** inside the cap it's **solved**: always fill the bed. It's a flat bonus, not a choice,
  against KC's "choices over passive effects". The free coins still need their own pick-price
  tuning so that 2 spots don't double day 1. A new place in the garden (layout and art). Each later
  fruit needs spots of its own. Doesn't fix the hive trap.
- **Resembles:** Stardew's fruit trees (their own permanent spot). Ours differs only in where the
  spots are, which I don't think is enough.
- **Size:** medium.

### S3 (bold): One of each fruit, a friend for life
- **Identity:** breaks the assumption S1 and S2 share, that fruit is a crop you buy in numbers. You
  grow **one** strawberry, and it's your companion.
- **How it plays:** each fruit kind can be planted once per garden (the packet shows "🍓 planted");
  if you remove it, you can replant it. Its picks stay water-free, and the plant grows into its
  D29 track (its Trick and Heirloom steps make *that plant* better), so it feels like a long-term
  friend. Later fruits make a small collection of singles: one blueberry bush, one grapevine, one
  cherry tree. Could arrive as the master gardener's gift (D6) instead of a 68 🪙 seed, which
  removes the hive trap.
- **What the player feels:** "that's *my* strawberry." It's the purest version of plants as
  friends. Anticipation for each new fruit friend.
- **Phase:** early to end; replayability through which fruits you've gathered.
- **Pros:** strongest identity and emotion; one plant can't fill spare plots; no water math.
- **Cons:** it's still free coins, so it's a passive must-have (a bonus, not a choice), and the pick
  price needs a cap-style tune. "Only one" can read as an arbitrary rule. It overlaps with the
  plant-friends system (mothers and named friends) and could blur what makes a friend special. It
  touches the D29 track, so it's KC's call.
- **Resembles:** the single special perennial of some idle and cozy games (Viridi's one pot of
  succulents). The difference is that it's one plant per *kind*, inside a full crop garden.
- **Size:** medium.

### Recommendation
**S1.** It's the smallest rule change that removes the cause, it fixes every future fruit at once,
and it turns fruit into a real water-for-coins choice instead of a free fill. Ask the sim to check:
(1) drink `[6 💧]` (and `[5]`): is the strawberry planted by at least one profile and best for
none on day 1? (2) Is regrow 15 min or 5 min better with a drink? (3) With seed `[34]`, does KC's
priciest-seed policy build the hive on time? S3 is the one I'd keep in mind for the D29 slice: its
feeling is lovely, but as a balance fix it only bounds the problem. I'd drop S2.

**Hive: lower it to `[95 🪙]`.** A player who climbs the ladder well shouldn't get the hive 4 minutes
*later* for it; that's the faster climb being punished by a cliff. 5% off the price is the smallest
fix and uses no new system. Caveat: a price tuned to one policy's coin count is fragile. If the sim
finds another policy landing just short of 95, use `[90]` for some slack. Accepting the 4 minutes is
OK as a fallback (a second pumpkin isn't a hardship), but it teaches "don't climb", and that's the
opposite of the rails.

**Pushback:** the hive trap (KC's priciest-seed play buying a strawberry with the hive money) is
partly a rails and UX question for the PM, but S1's seed `[34]` takes away most of it for free.

## Follow-up 2026-12-10: one tap to pick and drink (#127, D83)
**KC:** "Watering berries requires an action now? why? That doesn't seem great for long berries. You can't just
harvest and walk away." **The PM's call (D83):** the pick pours the drink in the same tap when the well has it.
When it doesn't, the plant waits as today.

**Does it keep D54's purpose? Yes, I confirm.** S1 exists for one reason: a pick must cost water, so spare plots
can't fill with free fruit once the well is dry. One-tap keeps that intact. The water still leaves the well every
berry, and with a short well nothing regrows. **Is it still a real cost when it's automatic? Yes.** A cost doesn't
have to be a tap. The `−N 💧` shows on the ready tag, it comes out of the same well your crops need, and it's what
makes a fruit plant "the pick when coins are tight, the wrong pick when water is". **That choice was always made at
planting** (fruit or crop in this plot), never per berry. The sim's bots pour every time they can, so the second
tap was a chore. I flagged it as one in S1 and should have pushed for one tap then.

**Two edges, neither worth a "pick only" button:**
- A pick can pour water you meant for a crop this visit. The tag shows the `−N 💧` first, and Undo takes it back.
- Picking a fruit you're about to dig up wastes its drink. Dig up is in the ready details, so dig up instead of
  picking. Undo covers a slip.

**KC's walk-away worry is only half fixed.** With a full well, pick and go works. With a short well (common on day 1,
and for long fruit picked at the end of a visit), the plant still waits for you to come back and tap. That hurts
most on cherry, apple and lemon, whose 2–8 h regrows are meant to run while you're away.

### W1. D83 as it stands (recommended)
One tap when the well has the drink. Otherwise the plant waits, and its tap pours later. **Pros:** no new rule. It
fixes the common case, and nothing is spent unseen. **Cons:** a short well still means a return tap. **Size:** small.

### W2. A short pick books its drink
When the well is short, the pick still happens, and the drink is **booked**: the next water to arrive goes to the
plant first, and its next berry starts then. The tile shows `💧 next batch`, and tapping it cancels the booking.
- **Pros:** true walk-away for long fruit. It's chosen at the pick (not the passive drain the PM rejected), and you
  can see it.
- **Cons:** it's still water taken from a batch you might have wanted for a crop when you come back, just
  signposted. It's a new state and a new rule. Several booked plants need an order.
- **Size:** small to medium.

### W3 (the PM's bold idea): a season of drinks paid at planting
Plant a fruit with its next `[N]` drinks paid up front (e.g. strawberry `[6 × 5 = 30 💧]` + seed). It fruits
`[N]` times with no further water, then waits for a new season.
- **Pros:** the fullest walk-away. One decision, made where the fruit-or-crop choice already lives.
- **Cons:**
  - The number is big to judge up front (30 💧 is most of a day-1 tank). That's KC's "no math" rule bent: is 30 now
    worth 6 berries later?
  - It changes fruit from "the plant that stays" to "a season".
  - Digging up mid-season strands paid water: either a refund rule, or a loss that feels like a punishment.
  - It brings back what S1 removed for the length of a season: a paid-up plant that fills the plot with no further
    cost while your crops go dry.
- **Resembles:** season passes for perennial crops. **Different:** not enough, honestly.
- **Size:** medium.

### Recommendation
**W1, D83 as the PM wrote it.** It keeps D54's cost, removes the chore, and needs no new rule (KISS). **W2 is the
fix if long fruit still feels tied to the screen** once cherry, apple and lemon are in play. They come with Soil
3+, not test 2, so judge it then. **I wouldn't take W3:** it trades a small tap for a big up-front number and a
dig-up problem.

## Discussion
(KC's pushback and replies go here.)

## Decision
Pending.
