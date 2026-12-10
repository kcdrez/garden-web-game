# Build plan: the smallest playable B+ "plant friends" test

**Date:** 2026-12-09 · **By:** PM · **For:** KC (approve before any code) · **Status:** Test 1 built and **ended** (KC, 2026-12-10, D69); test 2 next, after the Meadow tweaks (D70)
**Brief:** [2026-12-09-bplus-playable-test](../briefs/2026-12-09-bplus-playable-test.md) · **Design:** [B+ write-up](../proposals/2026-12-09-plant-friends-bplus.md) ("Smallest playable test", rounds 12–13) · **Sims:** [mechanics](../sim/2026-12-09-bplus-mechanics.md), [water](../sim/2026-12-09-bplus-water.md)
All numbers are `[PLACEHOLDER]`. KISS: nothing below is a new mechanic; where the build can't hold a design rule as written, it's a question for KC (section 7).

## 1. Goal and the feelings to test
**Goal:** feel the B+ life cycle on the phone in one sitting: a crop you chose to keep becomes a named friend, grows up, and becomes a mother who drinks from your well and gives back.
The feelings (from the B+ test section):
1. **Is "let it stay" a real choice?** (not always right, not always wrong)
2. **Do random gifts feel like a nice surprise, or noise?**
3. **Does anyone open the details view, and do casuals ignore it happily?**
4. **Does a mother garden of 5+ feel like friends, or a counter?**
5. **Is the hatch (and its colour) a delight?**

## 2. In / Out
**Recommend: two play tests, not one.** Test 1 answers feelings 1–4. Test 2 adds the hatch (5) and the Grown stage's verb. Each is playable on the phone on its own, and test 1's answers may change test 2.

**Test 1: friend → mother (In)**
- Radish and pumpkin only can be befriended (the rest of the 12-08 game stays as it is).
- 💛 Let it stay on a ready radish/pumpkin; a name; 2 personalities (Eager, Generous).
- Gifts: one held, ripen on a timer, one roll on the odds, chip label while ripening, contents once ripe, tap to collect.
- The 💧 petal (tilts to 🍯, +1 portion).
- Details view ("more info"): odds, base + petal shift, portions.
- Stages: Friend → Grown (full size, colour fully shows) → "I think I'm ready" → Graduate (plot frees).
- Mother garden: a plain list/grid panel in today's UI (no canvas).
- Mothers drink upkeep from the one shared well, guard keeps ¾ for planting, newest nap first, 💧/🌙 rest switch, "Who rests instead?", well line `mothers 3 of 5 drinking`. Gifts ripen on drinking time only.
- Line seeds by tap (instead of her gift), pouch per line, carry her personality and colour ± a small shift. Personality bonuses on those crops (Eager grows faster, Generous sells for more).
- Colour from sprout on every radish/pumpkin (natural hue ± a shift).

**Test 2: Grown verb + the hatch (In, after test 1)**
- Grown friends pass their personality to the plots beside them; a plot touching two: the player picks, the pick sticks; badge "Eager · from Pip".
- One pairing: radish × pumpkin → one hybrid, two-tone finish, blended tint, personality roll; the seed waits like a gift; the hatch at sprout.

**Out (cut from the design's test list, or deferred)**
- *Grown sharing personality* → test 2. Not one of the five feelings, and the sim found layout payoff small (+1–4% vs random). **Cost:** in test 1 the Grown stage has no verb of its own (only looks). Watch whether it feels empty.
- *Pairing / hybrid / hatch* → test 2. It's the biggest single step and needs drinking mothers working first.
- Bond, mood lines, quirks (not in the test list; bond only feeds quirks and free seeds).
- 🌱 soil and 😊 company petals (only 💧 is in the test list).
- Personalities other than Eager and Generous.
- Well flow levels 11+ ×2 (round 13): **the build has no flow levels** (its well upgrades are size; flow comes from Water lore batches). Nothing to apply it to. See Q3.
- Everything the design already lists as out: free seed drops, dye, canvas arranging, zoom, 📷, porch, honey treat, study, slow kinds, elders, other hybrids, level 2. Also: Harvest-to sweep (not in the 12-08 build; tapping collects), the UI reskin (D30, on hold), web push.

## 3. Build steps (one commit each; rules + unit tests first, then UI)
| # | commit | what KC can try after it | size |
|---|---|---|---|
| **Test 1** ||||
| 0 | `chore:` save v16 + migration; B+ pace constant; dev panel: pace toggle, "+1 day" skip | nothing new to see; old garden still loads | small |
| 1a | `feat:` colour rules: radish/pumpkin roll a colour at planting, stored on the plot (tests) | — | small |
| 1b | `feat:` tinted sprout art for radish/pumpkin | plant 6 radishes: six slightly different reds | small–medium (art, Q4) |
| 2a | `feat:` let it stay, names, personality, gift timer, one roll, portions, collect (tests) | — | medium |
| 2b | `feat:` 💛 action, friend card, gift chip (label → contents), tap to collect | keep a radish, get the first gift; feeling 1 and 2 start | medium |
| 3 | `feat:` 💧 petal + gift label rule + details view (rules+tests, then UI) | fill a petal, see "coins and honey" flip to "honey and coins"; open more info | small–medium |
| 4 | `feat:` stages and graduation, mother garden panel (rules+tests, then UI) | a radish grows up in ~14 min, graduate her, plot frees | medium |
| 5a | `feat:` mothers drink: upkeep, ¾ guard, seats, newest naps, rest/wake, gifts on drinking time (tests) | — | **big** |
| 5b | `feat:` well line, 💧/🌙 switch, "Who rests instead?" | 5+ mothers, some napping; feeling 4 | medium |
| 6 | `feat:` line seeds by tap, pouch, personality bonus on crops (rules+tests, then UI) | tap a pumpkin mother for seeds, plant an Eager line, see it grow faster | medium |
| → | **Play test 1** (tester runs once here, then KC) | | |
| **Test 2** ||||
| 7 | `feat:` Grown influence + pick-and-stick (rules+tests, then UI) | plant around Pip, see the badge | medium |
| 8a | `feat:` pairing, hybrid plant, colour blend, personality roll (tests) | — | medium–big |
| 8b | `feat:` pair tap-tap, seed bundle, hatch reveal, two-tone finish | the hatch; feeling 5 | medium |
| → | **Play test 2** | | |

Test 1 is about **8 commits, medium–big overall**; step 5a is the big one. Test 2 is about 3 commits, medium–big.

## 4. Numbers (all `[PLACEHOLDER]`)
**Pace (the dev speed-up for B+):** all B+ timers (stages, gifts, pairing) run at design time **÷ 720** (one design day ≈ 2 real minutes). Crops, the well, builds and research stay real time, so the crop-vs-friend comparison still feels true. A dev toggle switches ÷720 / ÷60 / ÷1. The existing 1× / 60× / 600× speed and skip buttons still move everything.
| timer | design | at ÷720 |
|---|---|---|
| radish: friend → grown → ready | ~2⅓ d → 7 d | ~5 min → ~14 min |
| pumpkin: friend → grown → ready | 7 d → 21 d | ~14 min → ~42 min |
| gift (friend: plot time; mother: drinking time) | 12 h | 1 min |
| pairing (test 2; the design gives none) | 12 h | 1 min |

**Gifts:** `6 + 1 per filled 💧 petal` portions, one held. Portion = 0.1 × (gift interval ÷ her kind's grow time) × her kind's harvest value, so 6 portions ≈ 0.6× what that plot would earn as crops (radish ≈ 14 🪙 a gift, pumpkin ≈ 11 🪙). Honey and notes at D27 rates (5 🪙 = 1 🍯, 4 🪙 = 1 📖), rounded, at least 1. This tracks *her kind's* crop value, a simplification of "tracks the player's crop income" (Q6).
**Odds:** Eager 50/40/10, Generous 34/33/33 (🪙/🍯/📖); 💧 petal +20 to 🍯. Label thresholds as in the design (60 / 15 / 15 / 5).
**Petal:** costs 💧 5; filled until the next gift ripens, then clears (the design doesn't say how long a petal lasts).
**Personality:** rolled 50/50 at befriending; line seeds carry the mother's. Eager: grows in ×0.8 the time. Generous: sells for ×1.25 (the build has no yield, so "bigger harvest" becomes value).
**Water:** guard keeps ¾ of the flow for planting → seats = ¼ × flow ÷ upkeep, oldest drink first. Upkeep: **1/hr per drinking mother in the test** (Q3; the design's 4/hr gives the 12-08 well only 1–2 seats). Today's flow is 20/hr (24 / 30 / 40 with Water lore) → 5 to 10 seats.
**Line seeds:** tap = 3 seeds instead of her gift; pouch 5 per line; colour ± 4° hue, ± 3 saturation/brightness.
**Colour:** radish hue ~350°, pumpkin ~28°, ± 20°; saturation 60–85, brightness 45–75 (inside the 25–90 band).
**Unlocks:** 💛 Let it stay opens after the first pumpkin harvest (same moment the hive unlocks), so D6's first five minutes stay a straight path. The mother garden panel appears at the first graduation.
**Names:** a list of ~20 friendly names, picked at random, no rename in the test.
**Hybrid (test 2):** pumpkin's value, a 1-min grow time, ×2 water; personality: a parent's, 1 in 5 "any"; two-tone finish; hue midpoint ± 4°.

## 5. Save handling
**Recommend: bump to version 16 and migrate 15 → 16.** It's additive and small: empty friends/mothers/pouches, and a colour rolled for any radish/pumpkin already growing. KC keeps their garden, plots and water, which makes 5+ mothers reachable sooner. Saves older than 15 still start fresh, and the dev "new game" stays for a clean run.
Rejected: reset (the prototype's usual habit) because it throws away the plots test 1 needs, for no real saving.
**Risk:** the phone preview is a sandboxed page where `localStorage` may not keep the save. The ÷720 pace means test 1 fits one sitting (~1 hour), so this is OK; a multi-day test would need hosting elsewhere.

## 6. Size and risks
- **Overall:** test 1 is medium–big (about 8 commits), test 2 medium–big (about 3). I'd stop and re-scope if step 5a grows past one commit plus fixes.
- **Mothers drinking under compute-on-read (5a):** seats change only on events (graduate, rest, wake, research finishing), so it stays timestamp-based, but each mother's gift clock must bank drinking time across naps. Most bug-prone step; heavy unit tests.
- **Fractional water:** 1/hr upkeep against 15-min batches means quarter units. Keep water fractional inside and show whole numbers.
- **Art:** emoji can't be tinted cleanly; feeling 5 depends on the colour reading (Q4).
- **Pace bias:** gifts every minute may read as noise just because they're frequent. KC should try one ÷60 stretch before answering feeling 2.
- **UI rework:** B+ screens built in the pre-D30 UI get redone at the reskin. Keep them plain.
- **Scope creep magnets:** bond and quirks, more personalities, canvas arranging. All held to later.

## 7. Questions for KC
1. **Two tests** (test 1 friend → mother with water and line seeds; test 2 Grown influence + pairing and the hatch)? *Recommend yes:* test 1 answers four of the five feelings sooner, and the hatch builds on working mothers. Cost: Grown has no verb in test 1.
2. **Pace ÷720 for B+ timers only** (radish mother ~14 min, pumpkin ~42 min, a gift a minute), crops and well real time, ÷60 as a toggle? *Recommend yes.*
3. **Test water: upkeep 1/hr instead of 4/hr**, keep the ¾ guard, skip "levels 11+ ×2"? The 12-08 well flows 20–40/hr, not D29's 50–130/hr, so 4/hr gives 1–2 seats and "5+ mothers" would be mostly napping. 1/hr gives 5–10 seats, close to the water sim's ratio. *Recommend 1/hr for the test;* the real numbers return with the D29 well.
4. **Colour art:** a simple tinted SVG sprout and plant for radish and pumpkin (UI designer, small) vs a CSS hue filter on the emoji (free, muddy)? *Recommend SVG*, since feeling 5 is about colour.
5. **Save:** migrate v15 → v16 (keep your garden) vs reset? *Recommend migrate.*
6. **Gift size** tracks her own kind's crop value (simple, exact 0.6×) rather than your whole garden's income (needs an income history the build doesn't keep)? *Recommend her kind for the test.*

## Decision (KC, 2026-12-09)
1. **Two tests.**
2. **Dev timers per kind of thing**, whatever makes sense to control (e.g. friend stages, gifts, mother upkeep, crops, well), not one global ÷720.
3. **Keep the proposed numbers** (including test upkeep 1/hr, ¾ guard, no "levels 11+ ×2"); KC will ask for tweaks during the test.
4. **Simple, very primitive** tinted SVG radish and pumpkin.
5. **Start fresh:** bump the save version and reset; no 15 → 16 migration.
6. **Gift size from her own kind's crop value for now.** How gift size should track crop income is logged as open (#27 in `design/open-questions.md`).
- **Desktop for now;** no phone preview needed.
- **Before step 0: the D30 theme layer** (KC chose option A): `src/theme.css` from `design/ui/style-guide.md`, and today's stylesheet pointed at it, so B+ UI is built on the theme. The full D30 layout pass waits until after test 1.

## Step 6 details (KC, 2026-12-10)
1. **The tap:** when a mother's gift is ripe, the player picks the gift **or** 3 seeds of her line;
   either way her next gift starts. A choice, never a roll.
2. **Numbers:** Eager ×0.85 grow time, Generous ×1.15 value (R14, already in `content.ts`), not
   the ×0.8 / ×1.25 above. Only Eager and Generous exist in test 1.
3. **Free seed drops in gifts:** not in test 1. The tap is the only source.
4. **Showing them:** a line's seeds sit in the seed tray with her face and "3 left"; the pouch holds
   `[5]` per line. Seed card B: Plant reads `−1 🎃 Pip's seed`; Get shows her boosted number with
   her personality (e.g. "🪙 21 · Generous", "in 2m 33s · Eager"). UI designer spot-checks.
5. **Save:** bump the version and start fresh (no migration).

## To fix later (KC, 2026-12-09)
- Step 1 colour: pumpkins look muddy on brown soil and the darkest shades near the soil colour
  (raise the brightness floor or lighten the soil); sprouts barely show their colour (tiny bulb).
  Feeling 5 needs colour visible at sprout. KC: carry on, fix contrast later.

## Play test 1 ended (KC, 2026-12-10; D69)
KC: "I think in general meadow is good. Needs some tweaking but worth continuing and ending test 1."
- **Verdict:** the friend → rooted cycle is worth continuing. The tweaks are KC feedback batch 13 (#116–#126 in
  `design/ui/2026-12-09-kc-feedback-l3.md`): the Meadow's look (#120, #121), its words (#123 "drinking"), care
  as a real choice (#125), the near-full pouch (#126), and three easy wins (#119, #122, #124).
- **The five feelings, as far as KC said:** 1–4 are answered "good, keep going" overall. Care (#125) and the pouch
  (#126) are where "is it a real choice?" failed. Feeling 4 (friends or a counter?) leans counter on looks alone (#120).
  Feeling 5 (the hatch) is test 2.
- **Also built during test 1, beyond this plan:** speaking plants A (D50), herb pots (D52), the fruit drink (S1),
  first-hour numbers (D55) and the three-crop tutorial (D61–D66).

## Test 2: what changes before it's built (PM, 2026-12-10; D70)
- **Order:** the Meadow tweaks (#120–#126) first, because pairing and the hatch happen in the Meadow. Then steps 7–8.
- **Refresh before building:** steps 7–8 were written on 2026-12-09, before line seeds, the tutorial and the
  Meadow on the rail. The PM refreshes this section with the game designer once the tweak pass is decided:
  where the pair tap lives in today's Meadow, and how the hybrid seed sits next to line seeds in the pouch and tray.
- **Water stays on test 1's numbers** (decision 3: 1/hr upkeep, ¾ guard), so the D29 well can't retune test 2 mid-test.
- **Scope question for KC (#48):** PM lean is to build step 8 (pairing and the hatch) alone and move step 7 (Grown
  influence) to after test 2, unless KC felt the Grown stage was empty in test 1.
