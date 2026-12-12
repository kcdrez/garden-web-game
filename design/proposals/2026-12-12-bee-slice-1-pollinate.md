# Bee slice 1: pollinate only (D287)

**Question (D287):** for the first bee batch (pollinate only, [D270](../open-questions.md)), what does the player do and see: how a bee is obtained and after which friend; what pollinate does between two flowering friends; the bright/dim icon on that one task; what the weakness costs (no punishment, nothing paid).
**Brief:** none written; the intent is D269/D270 and [bee-friends](2026-12-11-bee-friends.md) (B with A's dialogue; they/them; one strength and one weakness per task, bright/dim; plain bees allowed; odds allowed on wild pollen kind). Forage, gather, watch, nurse are out of scope.

## What already exists (so the batch stays small)
A pairing sends a bee on a flight (a timer), the bee rests after it, and a pod results. Today bees are interchangeable: `pairingLadderMs` (flight length by flights carried) and `beeRestMs` (rest after) in `src/game/content/meadow.ts`; `bees: { start: 1, after: [5, 10] }`; a stowaway bee after the 4th pairing (#108). Slice 1 only has to make each bee *someone*.

## Goals
1. A bee is a friend with a face: a name, a voice line, one thing they are good at and one they are not.
2. Choosing *which* bee to send is a real, tiny choice, with no best bee.
3. The weakness is a slower or odder day, never a failure, a loss or a bill.
4. It reads at a glance (bright/dim icon), no numbers to compare.
5. Reuses flight and rest timers already built; no new resource.

**Non-goals:** the other four tasks; knack learning (D270 option 3, the later goal); touching colour, parentage or pod outcome (D270); extra bees to buy (D270 is silent; 💰 not proposed here).

## Option A: Quick or steady (recommended)
- **Identity:** each bee is either a *quick flyer who tires* or a *slow, steady flyer who is always ready*.
- **How it plays:** at a pairing the player picks a bee (a small row of faces). Bright icon = the strength, dim = the weakness, on the same task, so each bee has one of each:
  - *Quick* (bright wing, dim pillow): shorter flight, but a longer rest after.
  - *Steady* (bright pillow, dim wing): longer flight, but little or no rest.
  - Both just scale the existing flight and rest timers. A *plain* bee (no icons) uses the ladder as is.
- **Obtained:** bee 1 is the one already in the garden since the elder's first pairing; name and icons appear at the first pairing (their introduction line). Bee 2 turns up on their own after **friend 3's first flower** [PLACEHOLDER: today the build says the 5th pairing; sooner gives the choice earlier, Simon checks pacing].
- **Feels:** "Quick Pip is off again, but Pip will need a nap." Planning in the tiny rhythm of OGame-ish waiting, but as a mood, not a spreadsheet.
- **Phase:** early (the first choice at friend 3), mid (a hive of 3 bees with different rhythms; plan around a day away: steady while out, quick while here). Replay: each garden's bees get different mixes.
- **Pros:** zero new mechanics, no losses, both traits are costs and gains (no solved pick). **Cons:** the weakness is just time, so it is a mild weakness; only tempo, so bees feel like two types until tasks 2-5 arrive. Resembles none directly (Stardew's workers are fixed; this is a rhythm choice).
- **Size:** small.

## Option B: Fussy hands (wild pollen odds)
- **Identity:** every bee has a *style of hands*: *tidy* (bright: pairs mostly as expected) vs *wandering* (dim: more often brings back stray pollen from elsewhere, the spotted surprise).
- **How it plays:** same flight; no timer change. The weakness is more surprise. A wandering bee sometimes drags in a wild pollen, like the stowaway's spots; a tidy bee almost never does.
- **Feels:** delight and a little unpredictability ("Mimsy got into the foxgloves again"). Not a loss, though some players want the exact pod.
- **Pros:** uses D270's allowed odds; strong surprise. **Cons:** the player can't tell tidy from wandering before sending, and outcomes become "who do I trust?" odds-feel (flirts with min-maxing a pod, which D270 forbids); needs Simon first. **Size:** medium. Resembles "breeding RNG" games; our difference is that it never hides the parents.

## Option C (bold): the bee is dim until they've met the flower
- **Identity:** no fixed strength at birth. A bee's pollinate icon starts *dim* for every kind of friend and *brightens* for each friend they've pollinated: strength is learning, weakness is being new.
- **How it plays:** a new bee, sent to a kind of friend they haven't met, flies slower (a shy flight) and says so; after one visit that kind is bright for them. The row of faces shows each bee's brightness for the *two friends in this pairing*, not a number.
- **Feels:** a bee who grows with your garden, the warmest of the three; pride when they know your friends. Closest to D270's goal (option 3) and to C in bee-friends.
- **Cons:** the choice is about *who has met whom*, a mild solved pick (send the veteran), and it punishes variety for a while; the bee collection must grow and be tracked, harder to read at a glance. Needs a "met" record per bee per kind. **Size:** medium-big. Resembles Pokemon friendship only loosely: here familiarity changes timing, not power.

## Scoring
| Goal | A | B | C |
|---|---|---|---|
| Face and identity | yes | yes | yes, most |
| No solved best | yes | partly (odds) | weak (veteran wins) |
| No punishment | yes | yes | mild (shy flights) |
| Glance-readable | yes | unclear | harder |
| Reuses built timers | yes | no | partly |
| Small | yes | medium | medium-big |

## Recommendation
**A.** It meets every goal with timers that already exist and is the least risk to the cozy contract. Keep C as the later layer on top of A (a bee's tempo stays, brightness for kinds grows). B only if KC wants odds on the first batch; Simon should model it first.

## Open for KC (lettered)
1. **When does bee 2 come?** a. After friend 3's first flower (recommended: the choice exists early); b. as built, after the 5th pairing.
2. **Does bee 1 get icons at once?** a. Yes, at the first pairing (recommended); b. plain until bee 2 arrives, so the first bee has no weakness to feel.

## Discussion
(none yet)

## Decision
Pending.
