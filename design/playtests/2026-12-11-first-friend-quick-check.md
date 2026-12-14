# Quick check: the first-friend slice (Paige)

**Date:** 2026-12-11 · **Build:** meadow-dev at 5bbfac8 (port 4176), fresh save, phone 390×844, clock at 1×, a prompt
player (acts as soon as something is ready, leaves seeds in the nursery while pairing) · **Brief:**
[first-friend slice](../briefs/2026-12-11-first-friend-slice.md) · **Read with:** Arthur's
[spot-check](../ui/2026-12-11-first-friend-spotcheck.md), Simon's [spots minute](../sim/2026-12-11-spots-minute.md),
and KC's own notes from today's play. I judge flow and friction, not fun.

## Timeline (game time from the first open)
| Beat | Brief's target | Here |
|---|---|---|
| Tap Bramble, hear "Me. Obviously me.", take their seed | 0:00 | 0:02 |
| Seed opens (Poppy corn, "Takes after Bramble"), taken, planted | ~0:15 | 0:12 / 0:35 |
| Sprout: voice revealed ("Ha. Took you long enough to plant me."), name, Bramble's greeting | ~0:40 | 1:05 |
| Leaves (tap) | | 1:35 ready, tapped 2:00 |
| Flower (tap): walks to the Meadow, gardener asks "Who should it visit?" | ~3:00 | 3:35 ready, tapped 3:58 |
| First cross Thimble × Moss → **Plum corn** | ~3:30 | started 4:11, opened 4:41, planted 4:54 |
| 3rd pairing (× Biscuit, 1 min rung) → Apricot | | 5:05 → 6:05 |
| **4th pairing (× Bramble, a backcross, spot 2's 10 s rung) → Poppy corn, mint spots** | ~15–20 min | **6:32** |
| +1 day (dev skip): Thimble's huff; Biscuit's seed on offer | | yes / yes |

## What works
- **The first choice is one choice.** Tapping an elder gives their voice and one big "Take Bramble's seed" button;
  after the pick, the others don't offer a seed. Reads as "pick a parent", not a starter menu.
- **Sprout → voice → name → parent's line** is the best minute of the slice: the reveal, the name box, Thimble's own
  joke on the name, and "Bramble: 'Look at that colour. That's mine, that is.'" in one card.
- **The flower moment** jumps you to the Meadow, with the gardener's question already up. Clear next step.
- **The first cross reads as a plan, visually:** the nursery card's Thimble — Plum — Moss strip shows red + blue made
  purple. (The picker itself says "Makes a corn" under all three, so the plan is the player's own guess; fine.)
- **The spots line lands** when you're on the Meadow: the gardener's bubble changes and the seed glows "New".
- Return after a day: the huff is warm and short; nothing was lost.

## Friction (my calls in the [backlog](../backlog.md) Now order)
1. **The staged opening isn't built (item 8 was cut), and it shows.** Taking the first seed lands you on the Garden
   with the whole shop: three tabs, seven crops with coin prices, four rocks at −25, locked land, Water and Coins up top.
   Worse, the seedling's plant row reads **"Get 380 🪙 in 10s"**: your first friend is priced like a crop to sell
   (bug #200). This is the "too many choices at the start" the slice exists to fix.
2. **The first choice is below the fold on a phone.** The gardener says "Pick one", but the screen shows two empty
   "Free" nursery spots and no elders; you have to scroll to find them (bug #201).
3. **The G1 offer is invisible while the spotted seed waits.** The spots line keeps the gardener's bubble (by
   design), so on a return the offer only shows if you happen to tap Biscuit. Small; it clears once the seed is taken.
4. Screen-reader text drops words: the nursery says "Thimble × and Moss"; a named friend's line reads "Thimble says: ?
   Fine." (bug #202, low).
5. Arthur's list (corn reads as a beet / tulip / radish; an elder's empty "More info"; "Corn spro…" cut off) — triaged
   in the backlog.

## Spots: the minute, and the T2 count
Spots landed at **6:32** here; Simon's sim puts busy players at ~7–8 min, eager ones at ~7, and one-at-a-time players
at 27–38 min. That's well under the brief's 10-minute line for anyone who keeps the bee busy, and it lands mid-flurry:
the plum first cross was still a sprout, not yet a friend you'd raised. **PM call (D210, KC can override): raise the
count to 5** for the phone preview (busy ~8–12 min; one at a time ~16 play-min / ~67 min by the clock). Not 6 (it
hits a 10-minute rung); not 7–8 (water squeeze, hours for careful players). **KC's play today wins:** if his spots at 4
felt right, it stays 4.

## Merged with KC's play (2026-12-11)
KC's notes, verbatim: [playtest log](../playtest-2026-12-10.md), "First-friend slice play". Each item below is a PM
call (now vs punt), KC can override. Art and cosmetic polish wait until the stage needs them (KC, 2026-12-11).

| # | KC's note (short) | Call | Why |
|---|---|---|---|
| K1 | Elder dialogue: refined, not excited; each a bit different | **Punt** → Desireé, the voice pass (batch C) | Placeholder lines, "names last"; the voices get rewritten with the dialogue design, not line by line now |
| K2 | Remove the seeds / planting system (not the garden) | **Now (Meadow builds only):** hide the seed shop, coins and water, paused not removed (D211) | Subtraction, cheap, reversible (as D178/D185 did for honey and research); it is the "too many choices" problem |
| K3 | Gardener dialogue system: now or wait? | **Wait one round** → after batch C's goals | Paige's answer below |
| K4 | Dialogue repeats ("that's mine, that is" 3–4 times) | **Punt** → Desireé, batch C | KC: fine for the POC; variety rules belong with the dialogue design |
| K5 | The Leaves step feels pointless (a tap with no choice) | **Punt build** → Desireé, batch C (give it a choice or cut it) | R2 is KC's call (D190); the fix depends on idle vs active |
| K6 | Coins and water feel needless; water blocks planting a hybrid | **Now:** gone from the Meadow builds with K2 (D211) | Real friction KC felt; their future goes to batch C |
| K7 | Can't cancel a pollination | **Answer below**; rule → Desireé batch A | Not decided anywhere: an oversight |
| K8 | How to get more patterns? | **Next (design now)** → Desireé batch B | Not designed yet; the hook KC wants next |
| K9 | The Meadow is smaller than the garden | **Stretch** (UI redo once the design settles) | KC's own timing; hiding the shop (K2) shrinks the garden meanwhile |
| K10 | Taking a seedling jumps to the garden; "plant it now?" | **Punt** (Next session, QOL) | KC: not needed now; K2 changes the garden anyway |
| K11 | Hybrids lose spots | **Next (design now)** → Desireé batch B | As built, a spotted × plain seed takes one parent's pattern 50/50 (D209), after a 10-minute raise; that is a design question, not a bug |
| K12 | Bug: a busy plant can be picked from another plant's sheet and pairs twice | **Now**, bug #203, rule from Desireé batch A | The Looks brief's rule is one pairing at a time (as built), so the fix is likely small |
| K13 | "Pollinate mode": pick partners on the Meadow, not in a list | **UX only, now** → Arthur, cursory, no mocks | KC: UX can be explored now, UI waits for the redesign |
| K14 | Tap a finished seed to open it (a present) | **Design now** → Desireé batch A (+ Arthur's UX note) | Small, feel-first, sits in the same pollination flow |
| K15 | Can't get more spots; players will chase spots | **Next (design now)** → Desireé batch B | Same as K8 and K11 |
| K16 | Idle-like or active tycoon? | **Fork for KC** → Desireé batch C, goals first | Core direction (#97) |
| K17 | Personalities shallow mechanically; reward both personality-lovers and min-maxers | **Fork for KC** → Desireé batch C | Same question as K16, seen from the player types |

**Changes to the plan this morning:**
- **The staged opening (brief item 8) is dropped:** with the shop, coins and water hidden there is nothing to stage
  (D211).
- **#200 ("Get 380 🪙") is moot** once coins are hidden; it closes with D211.
- **T2's count stays at 4 for now** (D210 held): KC raised inheritance, not timing, and batch B may change how spots
  enter. It's one constant, so it gets set with batch B.
- Still Now: #201 (elders in view at the first choice), an elder's empty More info, the "Sprout" label.

**Paige on K3 (the gardener dialogue system): wait, one round, not long.** What the system has to do depends on
batch C. An idle game's gardener speaks on returns and long gaps. An active game's gardener walks you step by step.
It also depends on what's left after K2. Building it now would encode a flow we're about to change. KC's on-rails
description is the right goal; it goes into batch C's goals, and the system is built right after KC confirms them.
Today's one bubble covers the POC.

**Paige on K7 (cancelling a pollination): an oversight.** Nothing in the briefs or decisions covers it. The only way
back is the few-second Undo toast after you start ("Undo instead of confirms"). With rungs up to 15 minutes and the
no-punishment promise, PM lean: a pollination can be cancelled while the bee is out, nothing lost. Desireé sets what
happens to the spot's rung (batch A), then it goes in Devin's batch.

## KC's further notes (2026-12-11), triaged
| # | KC's note (short) | Call | Why |
|---|---|---|---|
| K18 | A bee count instead of nursery slots ("mechanically the same but more thematic") | **Design now** → Desireé, batch B ([#100](../open-questions.md)); Arthur considers bees in his pollinate-mode note | It touches what batch B already reopens: the spot unlock count (shared with T2's pairings count), the per-spot ladder, and where D214's wrapped seeds wait once spots aren't the limit. D212 is unaffected: one bee per plant either way |
| K19 | British spelling (colour, centre); KC is American | **Punt** to the text pass before players ([#99](../open-questions.md)); no change now | KC: "not worth the time" |
| K20 | Phone and desktop layout changes wait for a full UI/UX pass, unless an action is blocked | **KC decision, D215**; applied to the backlog | Arthur's polish list stays punted; #201 is not blocking (you can scroll), so it's kept only because it's already in Devin's build; pollinate-mode stays a UX note for the redesign |

## KC's play, round 2 (after 95f36ce), triaged
KC's words: [playtest log](../playtest-2026-12-10.md), "First-friend slice play, round 2". PM calls, KC can override;
D215 applies (UI polish waits unless an action is blocked).

| # | KC's note (short) | Call | Why |
|---|---|---|---|
| K21 | "Spicy corn / Poppy corn" is redundant, also next to "Says what they think"; what do these mean? | **Next:** the meaning goes to Desireé (#97, personalities); the labels wait for the UI/UX pass | Fixing the words before personalities mean something would be redone |
| K22 | Mechanics feel good; timing and flow need updating; ready for Desireé + Simon | **Next, after KC's batch B picks:** a timing and flow pass (Desireé + Simon) | Batch B changes the pace (later flower time, count); tune once |
| K23 | An elder could leave once their primary is made | **Design → Desireé, KC fork** (#101) | Friends leaving touches the heart and the no-punishment promise |
| K24 | How to get the other primaries? | **Answer:** G1 is built (each unpicked elder offers their seed on a return after 4 h+); folds into #101 if elders leave | The dev skip counts as time away, so +1h ×4 shows it |
| K25 | Garden + Meadow as one place? Do harvests come back? | **KC fork** (#104), asked with K34 | The answer to "do harvests come back" settles it |
| K26 | Bug: the "New" tag stays after taking a seedling | **Now**, #204, a one-item build | Real bug, cheap, misleads ("something's here") |
| K27 | Surprise spots on the 5th pairing can wreck a planned solid colour | **Desireé revises T2 in batch B; KC fork** | The moment must surprise without overriding a plan |
| K28 | Two near-identical plants clutter the Meadow | **Design → Desireé, KC fork** (#102) | Any answer involves letting a friend go or grouping them: heart |
| K29 | Keeping spots feels random ("roll 10× and never get it") | **Desireé revises B1; KC fork** | Batch B's B1-2 already removes the coin; KC's Punnett / dominant-recessive idea is a new option |
| K30 | Dominant / recessive, Punnett squares: controllable but a puzzle | **Into B1's revision** | Pushback below |
| K31 | Spots × spots → stripes was fun, but unmet expectations could disappoint | **Into B2's revision** | The hint must set honest expectations |
| K32 | Stripe colours look random | **Answer + check** | By rule, stripes take the two parents' spot colours mixed, with a few degrees of jitter. If they looked random, the rule isn't visible, or it's a bug: Devin checks with #204 |
| K33 | "X's great-grandchild": what defines it; a family tree? | **Design → Desireé, PM call** (#103); a tree view waits for the UI/UX pass | As built, it names your nearest first-generation friend up the line (the elders are skipped), not the oldest |
| K34 | "worth more as a working game than the previous harvesting kind" | **Confirm with KC** (#95, with #104) | Core direction: record as KC's leaning until he confirms |

**Pushback on K30 (Paige):** KC's standing preference is "no player math or lookup tables where avoidable", and a
Punnett square is exactly that. The goal under it is right: a puzzle you control. So Desireé's revision should judge
options on that goal: control without arithmetic, the outcome shown before the bee flies (as B1-2's picker does), and
a hidden-trait twist only if it stays visible (e.g. "carries spots"). Dominant/recessive belongs in there as an option,
scored against "no math", not adopted as Punnett squares.

## KC's pod-build play (7867e07), triaged
KC's words: [playtest log](../playtest-2026-12-10.md), "Pod build play". PM calls, KC can override; D215 applies.

| # | KC's note (short) | Call | Why |
|---|---|---|---|
| P1 | Several nursery slots early, but only one plant can pollinate | **Now, into the D225 build** (D229) | Early on your one friend is the only one who can pair (never elder × elder), so a second bee is a promise the game can't keep |
| P2 | Elder names: formal, lasting, unlike the stock names | **Next small build**, Desireé drafts three names | "Names last" is fine; KC asked, it's three constants, and the elders are the gardener's (the guide's) |
| P3 | Bug: opening a menu in the Meadow pauses the bees' flight | **Stretch** (UI/UX pass), #205 | Low; an animation, no action blocked (D215) |
| P4 | "Take the seedling" takes only the plain one; expected both | **Now, into the D225 build**, #206 | D225's brief already says the stowaway takes the next place in the row: the pick plants both |
| P5 | Redundant combos (10 plain reds): a currency, or disallow? | **Design → Desireé, with #102** (KC fork via batch C Q3) | Paige's view below |
| P6 | Many dev tools are irrelevant | **Next session**, Devin, small | Dev-only; trim the Meadow builds' panel to skip, speed, reset and the Meadow presets |
| P7 | The 4-hour G1 seed is underwhelming and unannounced | **Design → Desireé** (small) | Paige's view below; goes with #101 (elders) |
| P8 | Pollination time by generation, not by count | **Design → Desireé + Simon** (a variant in run 1–2); KC fork on rhythm | Paige's view below |
| P9 | Stowaway works for now | **No action** | Good enough (KC) |

**Paige's views for Desireé:**
- **P5 (redundant combos):** no currency (D211/D217: no currency until a successor earns one) and no hard "no" in
  the picker (a refusal is a punishment for curiosity). Instead, visible state: the pod line or the seed shows
  "already in your Meadow" so the player chooses knowingly, and D228's "let them all drift" is the brake. Whether a
  friend can ever leave stays batch C Q3 / #102.
- **P7 (G1 seed):** make it a foreshadowed present, not a refresh notice: when you pick your first elder, the others
  say they'll have something for you "next time you visit" (visible: a little bundle by each unpicked elder with "come
  back later"); on return it waits wrapped like a pod (D214) and opens in front of you. No push, no nagging.
- **P8 (by generation):** it is garden-native and gives depth a cost, but by itself it keeps first-generation pairings
  (with the elders) fast forever, so breadth and near-twins get *cheaper* (#102). If tried, pair it with the per-bee
  ladder rather than replacing it. Simon adds it as a variant; D227 (the raise ladder) is unaffected. The pace is KC's
  rhythm call (batch C Q1).

## KC's play on both cores (fa9ecb9 + d42c212), triaged
KC's words: [playtest log](../playtest-2026-12-10.md), "Both cores, side by side". PM calls, KC can override.

**The read:** the opening swung from too slow (D245) to too many, too fast (D250). In 3–5 minutes KC had 5+ friends
and 8+ seeds waiting, was "click managing", and "plants as friends was lost completely". The heart is at stake, so this
outranks the core comparison: neither core can be judged while the opening buries every friend.

| # | KC's note (short) | Call | Why |
|---|---|---|---|
| Q1 | The drift button is big; almost tapped it by accident | **Punt** to the UI/UX pass (KC: "Probably wait for ui redo") | Undo covers a mis-tap; no action blocked |
| Q2 | Opening a one-choice seed, starting the seedling and blooming are pointless taps | **Now (part):** an all-alike pod opens straight to its sprout again (D251). **The rest → Desireé** (open and bloom taps) | G6: every tap a choice or a reveal; D214's present and D225's bloom tap now read as empty to KC |
| Q3 | Drift isn't a real choice early | **Now (with Q2):** no drift card for an all-alike pod (D251); drift stays on mixed pods | Early pods are mostly all-alike |
| Q4 | The Undo toast covers the Meadow and blocks actions | **Now, bug #208** | Blocks actions: D215's exception |
| Q5 | Too many, too fast; most clicks pointless; friends lost | **Design → Desireé, goals first; KC forks inside** (#108) | The core value; numbers alone swung it both ways |
