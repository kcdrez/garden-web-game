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

## Discussion
(KC's pushback and replies go here.)

## Decision
Pending.
