# Elders and the jars, leans and dishes

## Question
KC saw elders gather dew/nectar, settle a lean and put out dishes. Intended, or a bug?

## What the design says
- Elders' role (D204, D237, D243): the first pick's parent, always-available pairing partners, and gift-givers when a child of theirs blooms. They never leave (D235).
- D268, D271, D273 (jars, nectar table, open-handed, settle later) say "friends" and never mention elders. Searched: no line includes or excludes them. **Undecided, not a ruling.**

## What the code does today
- No `elder` check in dew.ts, nectarTable.ts, stageMoments.ts or settleLean.ts. Elders have no lean (starter has none), so they count as **open-handed**: they give either jar at the smaller share, can sit at the nectar table, and can "settle later" on a lean. **An oversight**, not a decision. It also has a quirk: three free open-handed givers exist from minute zero.

## Goals
- Every plant feels like a friend (no second-class plants), and elders stay special.
- Early game has something to DO before your first friend blooms.
- No solved picks, no punishment, no new mechanic unless needed (KISS).

## Options
1. **Elders are friends in everything (just make it intended).** Same jars, dishes, lean choice. Pros: zero work, no special cases, friends-are-friends. Cons: elders give open-handed shares from the start, and settling an elder's lean is a free choice with no history, so the pick is cheap. Size: small (copy and numbers only).
2. **Elders give and dine, but are not asked to pick a lean (they stay open-handed for good).** They are old and rooted in their ways: either jar, smaller share. Pros: a clear identity ("elders give freely, friends specialise"); keeps early game things to do; removes the odd settle prompt. Cons: one small special case. Size: small.
3. **Bold: each elder arrives with a lean from their colour/raise (Rowan sun, Linden sun, Yew shade, say) and it shows from the start.** It teaches the leans before your first friend, and gives the elder pick a real flavour (who do you take first?). Pros: identity-first, a meaningful first pick. Cons: ties the first pick to the economy (risk of a "solved" best elder; mitigate by mixed leans and equal shares); needs a rule that elders can't change. Size: small-medium.
4. (Not recommended) Retire elders from jars and dishes. Cons: breaks friends-are-friends and empties the early game.

Resembles: nothing notable.

## Recommendation
Option 2: it is the smallest change, keeps elders warm and useful, and avoids a cheap lean pick. Option 3 is worth KC's thought if the first pick should matter more. Pushback: KC should say whether the free early open-handed gathering is wanted; Simon could check that it doesn't speed the early game too much.

## Discussion

## Decision
Pending.
