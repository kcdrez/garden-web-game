# Plant friends: what you do with them, from the first seed to the endgame (#92)

**Date:** 2026-12-10 · **By:** Desireé (game designer) · **For:** KC (core direction, decides), Paige (scope, records),
Arthur (feel), Devin and Simon (the slice in Part 3)
**Status:** round 1 picks are in from KC (shape A, E1, lineage you can see). **Round 2 below** (looks and breeding
depth, a spend currency, reveal pacing) is a proposal; nothing in it is decided.
**Brief:** [life with your plant friends](../briefs/2026-12-10-plant-friends.md)
**Links:** [#92 in open questions](../open-questions.md) · [cute-first](2026-12-10-cute-first.md) (this builds on it, and
corrects it in one place, see 3.1) · [core loop #91, on hold](2026-12-10-core-loop.md) · [story B (D176)](2026-12-10-story-progression.md) ·
Meadow start POC (70f3293, `npm run meadow`) · [brainstorm](../brainstorm.md)

## For KC
- **The hard problem:** Tamagotchi's engine is *need* (feed it or else). We've banned need. So the pull has to be
  **curiosity and news**: "what did Pip find?", "what will they learn?". Every activity is built around that.
- **The idea that holds it together: friends are shaped by what you do together.** Kind and personality are who they're
  born as. What you do with them leaves a mark that never fades (a tune they hum, a place they love, a trick). That
  makes every friend *yours*, and it's what makes friend #20 different from friend #2.
- **Kinds differ by their real biology:** corn has ears (it listens), pumpkins roll and wander, radishes hide
  underground, beans climb. Each kind has one signature verb and its own tempo.
- **Each new friend is a new track:** their activities start at seconds and slow down. That's #91's offset ladder,
  carried by friends instead of crops.
- **Endgame:** graduates raise the next generation (they *teach* sprouts what you taught them), you set your own family
  goals, and later (bold) you become a master gardener yourself and hand your lines to new players.
- **Recommendation:** first-week shape A (one friend at a time, your vision), endgame E1 (family and mentoring). Next
  slice: the three-seed pick with one signature verb per kind, chat that remembers, treats, and one errand. 2–3 real days.
- **Pushback:** activities have to scale with the number of friends. Ten friends times five chores each is a to-do
  list. In the Meadow, the verbs must become group verbs (who lives near whom, gatherings, mentoring).

---

## The question
KC, verbatim (#92): "im leaning more and more towards this idea. im envisioning a master gardener like prof oak in
pokemon 'i have 3 seeds, pick one' and you plant it and within the first few minutes it sprouts, gets a name, has
little dialog. you 'feed' it, do tasks for/with it, etc. then you get a second seed and do the same thing but its a
pumpkin instead of a corn so the activites are different in some way. then the first graduates to meadow and theres
more tasks to do and take care of, etc. then you can breed them, color coordinate, get personalities, their quotes
changes based on their personality 'spicy' ones have more spicy sayings. and thats the whole game. can still have more
terrain types later, can have weather and the plants react differently. neighbors still can be a thing, breeding for
colors can be a thing, etc. feels kinda like a tamogotchi, kinda like pokemon breeding. the things to do with your
plant friends are what will make or break it so we need to think hard on what those can be. and a late game collection
game might be lost after you get 2-3 graduated so need engame activities interesting too"

## KC's direction
- Goals before solutions.
- The activities make or break it. Think hard.
- Endgame must stay interesting after 2–3 graduates.
- The starter pick and breeding are fine conventions. No Pokémon or Tamagotchi names, creatures, looks or menus.

---

# Part 1: goals

## 1.1 What caring for a plant friend should feel like

**Minute to minute: they answer you.**
- Every touch gets a reaction within a blink: a wiggle, a look, a line. Never a dead tap.
- The reaction depends on *who they are* (kind and personality) and *what you've done together*.
- Small choices, quick payoffs: "this treat or that one?", "tell them which story?". The answer shows on their face.

**Day to day: you come back to news, not to a debt.**
- While you're away they live a little: they come back from a wander, learn the last bit of a trick, grow a step, say
  something new. You return to *see what happened*.
- Coming back after three days feels exactly like coming back after three hours, or warmer ("You're back! I saved you
  this.").
- Over the week, you notice they've *changed* because of you: they hum the tune you played them, they ask to go to the
  pond again. That's the pride: "I made them who they are."

## 1.2 What makes an activity good here
A good activity has all five:
1. **A choice.** Which treat, which place, which story, who goes with whom. Not "tap to do the thing".
2. **A reaction you see.** Specific to kind and personality. If two friends react the same way, it's a weak activity.
3. **A mark that stays.** It changes the friend a little and for good: a memory, a quirk, a line, a favourite. Marks
   never fade.
4. **A reason to come back.** Some activities resolve while you're away (a wander, a trick, a step), so you leave on a
   question.
5. **Free to skip.** Skipping it costs nothing and nothing gets worse. It only opens good things.

**The chore test:** if a player would say "I have to do X for each friend every day", it fails. Activities are
invitations, never upkeep.

## 1.3 How kinds differ (corn vs pumpkin)
**A kind's verbs come from its real biology.** Each kind has:
- **a body** (tall, round, underground, climbing), which Arthur animates;
- **a signature verb**, one thing only this kind does;
- **a tempo**: some kinds are quick and playful, some slow and patient;
- **places they love and things they find.**

| Kind | Real thing it's built on | Signature verb | Tempo |
|---|---|---|---|
| **Corn** | it has "ears"; it's tall and sees far | **Listen:** you tell it stories and play it tunes; it hums them back. Tall, so it spots what's coming ("A bee! Over the fence!") | chatty, minutes |
| **Pumpkin** | round, heavy, sprawling vines | **Roll and wander:** you send it rolling somewhere; it comes back hours later with a find and a story | patient, hours |
| **Radish** | lives underground, pops up fast | **Peekaboo and dig:** it hides in the soil, you find it; it digs up little buried things | quick, seconds |
| **Bean** (later) | climbs whatever is near | **Climb:** you build a pole and pick which way; it peeks over the fence or into the tree | steady |
| **Sunflower** (later) | turns to face the sun | **Follow:** it turns to follow your finger; it dances when it's sunny | playful |
| **Strawberry** (later) | sends out runners | **Runners:** it sends a runner exploring, which may root a tiny new friend | nurturing |
| **Pea** (later) | three peas in a pod | **A trio:** one friend who is three little voices that bicker and agree | chaotic |

Kinds are `[PLACEHOLDER: which kinds, which verbs]`. The rule is the point: **a pumpkin friend and a corn friend want
different things from you, and do different things for you.**

## 1.4 How personality shows
Personality is **temperament, not a stat.** It changes:
- **Voice:** what they say. KC's "spicy" ones say spicy things.
- **Reactions:** how they take an activity. A shy radish hides longer and is happier when found. A spicy corn heckles
  your story.
- **What they ask for** (see the invitations in 2.2).
- **How they get along** with others in the Meadow.

**Nature and nurture:**
- **Personality is nature.** They're born with it, and seedlings get it from a parent.
- **Marks are nurture.** They're earned from what you did together, and graduates can teach them (see E1).

**Today's personalities have to change.** Eager and Generous are gift odds (50/40/10). That's a stat wearing a
personality's name. In this design, personality never changes numbers.

Personality set `[PLACEHOLDER: names last]`: sunny, shy, spicy, dreamy, bossy, silly, sleepy, curious. 6–8 is
enough. Kind × personality makes the combinations: a shy pumpkin and a spicy pumpkin are different friends.

## 1.5 What the endgame is for
Why play on after 2–3 graduates? Not to collect more of them. **Because your friends keep having lives, and the
family keeps going somewhere you chose.**
- **Graduates aren't finished.** They get new things to do in the Meadow (raise sprouts, form friendships, go to
  gatherings), so each one still has news at day 30.
- **The family has a direction that the player sets.** "I want a family of musicians", "a blue shy pumpkin", "Pip's
  great-grandchild". These are goals the player writes, not a checklist the game hands out.
- **Later, the family reaches out:** to neighbours, and to new players.

## 1.6 Measurable targets
All numbers are `[PLACEHOLDER]` until KC plays the slice.

| # | Target | How we check |
|---|---|---|
| F1 | The first friend sprouts **≤ 60 s** after the pick; is named and speaking by **≤ 2 min** | Devin's slice, a stopwatch |
| F2 | Every touch reacts within **0.3 s**; no friend repeats the same line in the player's first two sessions | Arthur; a line count per moment and personality |
| F3 | In the first 30 min, **≥ 4 different activities** with the first friend, each with a choice, and at least one wait in each band: **≤ 30 s, 1–5 min, 10–30 min** | playtest; Simon later |
| F4 | **Every session ends with ≥ 1 open question per friend** (a wander out, a trick half-learned, a step coming, a seed waiting) | playtest checklist |
| F5 | **Every return after ≥ 1 h has news** for each friend: a find, a line, a step. None of it is a debt | playtest |
| F6 | **Absence-neutral:** after 3 days away, a friend looks and talks no worse than after 3 minutes. Zero meters | Manny: screenshots after 3 min vs 3 days |
| F7 | **Attention doesn't grow with friend count:** things asking for a tap stay **≤ ~5** whether you have 2 friends or 20 | count on screen at 2, 8 and 20 friends |
| F8 | **No solved pick:** no activity is more than **40%** of week-1 activity taps; each starter is picked by **≥ 20%** of testers | playtest; Simon's profiles later |
| F9 | **Kinds differ:** after one session with a kind, a tester can say what it "does" (≥ 4 of 5 testers) | playtest question |
| F10 | **Personality shows:** shown two lines blind, testers match them to the personality **≥ 70%** of the time | playtest question |
| F11 | Second friend by session 2 (day 1); first graduation day 2–3; first pairing day 5–7 | slice clock |
| F12 | From week 2, each player has **≥ 1 goal they set themselves**; at day 30, every graduate still has something new weekly | playtest, later |
| F13 | The **active Meadow stays knowable by name** (~12–16 friends); everyone else goes somewhere kind, never deleted | playtest: "name your friends" |

## 1.7 Non-goals
- **No neglect punishment.** No sad, sick, wilting or dying plants when you're away. No "they missed you" guilt.
  Absence is neutral or warm.
- **No "keep it fed or else" meters.** No hunger, thirst, happiness or cleanliness bars, and nothing that drains.
  Feeding is a gift you choose. This also means **the Meadow's upkeep (friends drink 💧) goes**; it's a meter on
  friends.
- **No copying Pokémon or Tamagotchi names, creatures, looks or menus.** Words to avoid: professor, lab, trainer,
  evolve, "-dex", nature (as a stat), egg, poop, discipline. We already say "hatch" for a seed opening; that goes to
  the naming pass (names last).
- **No stats on friends.** No levels, power or grades. No battles or contests that rank friends against each other.
- **Friends are never income.** No friend produces currency on a timer. That's what turns creatures into machines
  (DragonVale).
- **Nothing rare by chance.** Colour and personality come from parents you can see. No rarity tiers, and no random
  rolls for sale.
- **No limited-time friends or activities.** Seasons repeat every year; nothing can be missed for good.
- **No mandatory variety.** A player who only loves one activity still progresses.

---

# Part 2: the activity design space

## 2.1 Candidate activities
**How to read the time column:** each friend's activities sit on their own ladder (#91's fast-then-slower, offset per
track). **Each new friend starts at the bottom of the ladder**, so the second friend is fast again even when the first
is on hours. Example ladder for a wander: 30 s, 2 m, 10 m, 1 h, 4 h, 12 h `[PLACEHOLDER]`.

### Early sprout (first minutes, the pot)
| # | Activity | You do | They do back | Kind and personality | Time | Verdict |
|---|---|---|---|---|---|---|
| 1 | **Naming** | pick or type a name | first line, in their voice | the line is personality's | instant | **strong** (built) |
| 2 | **The growing moment** | when a growth step is ready, you give the drink that sets it off | they stretch into the next stage while you watch, then a new line | how they stretch: corn shoots up, pumpkin puffs out | steps at 20 s, 1 m, 5 m, 20 m, then hours | **strong.** It's a ceremony, not a need: a ready step waits for you forever with nothing lost, so you get to *see* it happen |
| 3 | **Treats (KC's "feed")** | offer one of 2–3 treats from your beds | a clear like, love or "meh"; a love opens a new line or a little dance | **each friend has their own favourite,** found by trying. Not per kind, so there's no table to look up | instant; treat crops grow in seconds to minutes | **strong.** Keeps growing crops, with a new job: treats, not coins |
| 4 | **Chat** | tap to talk; sometimes they ask you something with 2 answers ("Rain or sun?") | they remember your answer and bring it back later ("You said you like rain! It's raining!") | the questions are the personality's; a curious one asks more | one new question per growth step, then about daily | **strong.** Cheap to write, huge warmth. Memory is the magic |
| 5 | **Pat and play** | poke, tickle, drag a leaf | giggles, wiggles | animation only (Arthur) | instant | **maybe.** Great feel, no choice. A toy, not an activity |
| 6 | **Sun or shade** | move their pot | a happy or grumpy face | kind-led (mint likes shade) | instant | **cut.** Implies a wrong spot, which is close to a need |

### Growing (the first week, the garden)
| # | Activity | You do | They do back | Kind and personality | Time | Verdict |
|---|---|---|---|---|---|---|
| 7 | **Signature verb: Listen** (corn) | pick a story or a tune (one of 3) | rustles along, then hums it back for good (a mark) | spicy heckles; dreamy falls asleep halfway | one new story per step; stories take 10 s, then 1 m, then 5 m | **strong** |
| 8 | **Signature verb: Roll and wander** (pumpkin) | pick a place (the pond, the gate, the old shed) | rolls off; comes back with a find and a story | shy ones stay close; curious ones go far | the wander ladder | **strong.** The best "come back to see" verb |
| 9 | **Signature verb: Peekaboo and dig** (radish) | find which bed they're hiding in (one of 3) | pops up, delighted; later, digs up buried things | shy ones hide longer and are happier when found | seconds | **strong** for minute 1–10 |
| 10 | **Signature verb: Climb** (bean, later) | build a pole, pick a way | peeks over the fence or into the tree: reports what's there | bossy ones narrate | minutes to hours | **maybe** (a later kind) |
| 11 | **Errands (any kind that can move)** | send them for something ("find a seed", "find something blue") | come back with it and "I found a thing! Yay me!" | finds depend on kind (radish digs, corn spots) | the wander ladder | **strong.** KC's favourite line. It's also how new seeds arrive (story B: friends are the source) |
| 12 | **Teach a trick** | pick one trick their kind can learn | they practise (you see the wobbly tries), then do it when tapped, for good | each kind has its own tricks; personality changes the flourish | 1 m, then 10 m, 1 h, 4 h | **strong.** A mark you chose. Story B's "Grown gives a trick" fits here |
| 13 | **Keepsakes** | give them a find to keep (a button hat, a pebble) | they wear or keep it, and talk about it | some love hats, some hate them | instant | **maybe.** Charming. 💰 (accessories are already parked) |
| 14 | **Little together-games** | catch falling leaves, count ladybugs | they cheer or sulk | per kind | under a minute | **maybe.** Scope risk, and a minigame can feel like a chore. One or two at most, later |
| 15 | **Tidy up** (pick off dead leaves) | | | | | **cut.** It implies decline |

### Meadow (graduates)
| # | Activity | You do | They do back | Kind and personality | Time | Verdict |
|---|---|---|---|---|---|---|
| 16 | **Who lives near whom** | place friends in the Meadow | neighbours slowly become friends: they lean together and chat | some pairs click, some bicker (kindly) | bonds grow over hours to days and never weaken | **strong.** The Meadow's core choice. A group verb that scales |
| 17 | **Overheard chats** | walk past, tap a pair | a two-line scene that depends on both personalities ("spicy and shy") | the whole point | new scenes as bonds grow | **strong.** Charm that scales with friends. Content cost: pairs of lines |
| 18 | **Mentoring** | choose a graduate to look after a new sprout | the sprout picks up one of the mentor's marks (a tune, a trick, a love of the pond). "Raised by Pip" exists already | a sunny mentor makes a sprout cheerier lines | lasts the sprout's growing-up | **strong.** Gives graduates a job forever |
| 19 | **Gatherings** | host a picnic, a sing-along, a race; pick who comes | everyone reacts by personality; it becomes a page in the family book | corn sings, pumpkins roll in late | prep 1 h to 1 day | **maybe-strong.** A group verb. Must never rank anyone |
| 20 | **Wanders from the Meadow** | send a graduate further (the woods, the hill) | farther places, longer trips, better stories; they bring back seeds of new kinds | as 11 | the ladder's slow end, 4–24 h | **strong.** The long "come back to see" |

### Pairing
| # | Activity | You do | They do back | Kind and personality | Time | Verdict |
|---|---|---|---|---|---|---|
| 21 | **Matchmaking** | pick two friends who've bonded | the bee carries pollen; a seed waits in the clearing | colour from both parents (built); personality from one; a mark may be taught | the pairing ladder (POC: 20 s, 2 m, 10 m, 1 h, 4 h) | **strong** (built) |
| 22 | **Meeting who arrived** | name them; see who they take after | first line; looks like a parent | from the parents | instant | **strong** (built) |
| 23 | **Guess who they'll be** | before the seed opens, guess which parent they take after | the reveal | | the wait | **maybe.** Adds a question to the wait, but feels like a quiz. Try only if the wait feels empty |

### Endgame
| # | Activity | You do | They do back | Kind and personality | Time | Verdict |
|---|---|---|---|---|---|---|
| 24 | **Wishes** (goals you set) | pin a wish in the family book: "a blue shy pumpkin", "a family of singers" | the book shows who's closest as faces you can compare, no maths | any combination | days to weeks | **strong** |
| 25 | **Visiting neighbours' sprouts** | send a graduate over the fence | they play with a neighbour's sprout and both remember each other | | hours | **strong, later** (needs neighbours) |
| 26 | **Passing it on** | give a seed from your family to a new gardener | postcards from the friend who grew up somewhere else | | days | **strong, later** (bold E3) |
| 27 | **Weather and seasons** | nothing new to do: the same activities change (rain: pumpkins wallow in puddles; wind: corn sings) | new lines and new finds | kind-led | real time | **maybe, later.** Out of scope now. Never limited-time: seasons repeat |
| 28 | **The friendly fair** | enter friends for ribbons | "most surprising colour", "loudest hummer": everyone gets one | | days | **cut for now.** Too close to a ranking |

**Summary:** strong: 1–4, 7–9, 11, 12, 16–18, 20–22, 24 (and 25–26 later). That's enough for a whole game, and **most of
it is writing and reactions, not systems.**

## 2.2 How the activities reach the player: menu or invitation?
A real fork, and it shapes everything:
- **Menu:** you tap a friend and pick from their activities. Clear, and you lead.
- **Invitation:** the friend has **one idea at a time**, shown as a small bubble ("Can we go to the pond?", "Tell me a
  story?"). You can say yes, offer something else, or ignore it forever. They never ask twice and never escalate.

Invitations are more alive (personality shows in *what they ask*) and give a reason to come back ("Pip has an idea").
But they slide toward nagging if they pile up. Hence first-30 shape C below.

## 2.3 Shapes for the first 30 minutes and the first week

### Shape A: One friend at a time (KC's vision, recommended)
- **Identity:** you raise one friend from a seed, then another, and each joins the Meadow in turn.
- **First 30 minutes:**
  - **0:00.** The gardener at the gate: "I've three seeds here. Which one's yours?" Corn, pumpkin, radish
    `[PLACEHOLDER]`. Each wiggles in its own way when you tap it, showing its tempo.
  - **0:10.** You plant it. **0:30:** it sprouts, with eyes. Name them, and they say their first line.
  - **1:00.** Their first question: "Rain or sun?"
  - **1:30.** The first growing moment: a drink, and they stretch.
  - **2–5 min.** The gardener gives three treats to try. You find the first like. A treat bed opens: radish treats grow
    in 10 s and pop in pairs (#91's abundance).
  - **5 min.** The signature verb opens: a first story for corn, a first roll for pumpkin, a first hide for radish.
  - **10 min.** The second stage: new lines and the first errand (30 s, then 2 min).
  - **15–25 min.** "I found a thing!" A keepsake. A 10-minute errand. Treats, chat.
  - **30 min.** They set off on a 1-hour wander, or start learning a trick. The gardener: "Come and see them later. I
    might have another seed for you." You leave on a question.
- **First week:**
  - **Day 1, evening.** They're back with a story, and a new stage. **The second seed is one of the two you didn't
    pick** (the gardener kept it for you; you never lose a starter). Its tracks start fast again.
  - **Day 2–3.** The first friend graduates and walks into the Meadow. The Meadow opens "who lives near whom" and
    overheard chats.
  - **Day 3–4.** The third starter. A first find of a new kind's seed on a long wander.
  - **Day 5–7.** The first two Meadow friends have bonded, and you pair them for the first time. The seed opens. Choose
    a mentor.
- **What the player feels:** "this one is mine", then "they're different", then "they're a family".
- **Pros:**
  - Deepest attachment: one friend gets your whole attention first, the Pip effect.
  - The ladder restarts with each friend, so every day has a fast part.
  - Matches KC's own picture.
- **Cons:**
  - The Meadow arrives on day 2–3, so the POC's best part is a day away.
  - The pick of three is the most recognisable Pokémon beat. It's a convention KC accepts; we make it ours with the
    wiggling seeds, the gardener at a garden gate (not a lab), and getting the other two later.
- **Size:** big as a whole; the slice is small to medium.
- **Resembles:** Pokémon's starter pick; Tamagotchi's raising. Different: no need meters, kinds play differently by
  biology, and the friend is shaped by what you do.

### Shape B: The gardener's Meadow from minute 1
- **Identity:** your first sprout grows at the edge of the gardener's own Meadow, among their old friends.
- **How it plays:** as A, but the Meadow is on screen from second 1, full of the gardener's elder friends (non-player
  friends with names and voices). They talk to your sprout, cheer its first step, and one of them mentors it.
  Graduation means walking in and joining them. As your family grows, the elders move on kindly ("off to see the
  hill"), and the Meadow becomes yours.
- **What the player feels:** "I'm joining a place that's already alive", then "it's ours now".
- **Pros:**
  - Keeps what KC loved in the POC on screen from the start.
  - Teaches mentoring and overheard chats by example before you can do them.
  - The Meadow is never empty or lonely.
- **Cons:**
  - Your friend competes with the elders for attention.
  - The elders leaving has to feel happy, never like loss.
  - More writing.
- **Size:** big.
- **Resembles:** Animal Crossing (a place with residents before you). Different: the residents are plants that teach
  your plant.

### Shape C (bold): The plant leads
- **Identity:** there's no activity menu. Each friend has one idea at a time, and you say yes or offer something else.
- **Breaks:** "the player picks what to do". Here the friend proposes, and you shape.
- **How it plays:** a spicy corn asks "Tell me something scary." A shy radish asks "Will you find me?" A pumpkin asks
  "Can we go to the pond?" Saying yes starts the activity. "Something else?" opens the two other things they'd like.
  Ideas wait forever, one per friend, never stacked, never repeated as nagging. A new idea comes after the last one is
  done, or each growth step.
- **What the player feels:** they have wants of their own. Their personality is visible in what they ask for, not only
  in what they say.
- **Pros:**
  - The strongest "plants feel like friends" of the three.
  - Personality becomes a behaviour.
  - A natural reason to come back ("Pip has an idea"), and the screen holds at most one ask per friend (F7).
- **Cons:**
  - Can feel like being given chores if ideas read as requests. The wording must be wishes, not tasks.
  - Less player control: a player who wants a specific trick must wait for or ask for it ("Something else?" must reach
    everything).
  - With 20 friends, 20 ideas is a list. In the Meadow, ideas would have to be per group or rarer.
- **Size:** medium on top of A (it's how activities are offered, not new activities).
- **Resembles:** Tamagotchi's calls for attention; The Sims' wants. Different: no penalty for ignoring, never more than
  one, and they're wishes, not needs.

## 2.4 Endgame shapes

### E1: Family and mentoring (recommended first)
- **Identity:** graduates raise the next generation, and the family takes a direction you choose.
- **How it plays:** pairing (built) + mentoring (18) + wishes (24) + the family book (a tree of who came from whom,
  with each friend's marks). A sprout gets personality from a parent (nature) and marks from its mentor (nurture), so a
  family can *become* musical, or adventurous, over generations. Wishes are goals you pin: "a dreamy blue corn who hums
  Pip's tune". Nothing rare by chance: everything traces back to parents and mentors you can see.
- **Feels:** pride in a lineage; warmth when a great-grandchild hums the first friend's tune.
- **Replay:** every family drifts differently; a second family line with a different wish plays differently.
- **Pros:** builds on built code (pairing, colour, "takes after", "raised by"); graduates keep a job; goals are the
  player's own, so there's no solved best.
- **Cons:** breeding can turn compulsive (pair, pair, pair). Keep pairing waits real and outcomes readable. Population
  needs an answer (E3, or the hedge from cute-first).
- **Size:** medium on top of pairing.
- **Resembles:** Pokémon breeding; DragonVale; **Sonic Adventure's Chao Garden** (creatures shaped by what you give
  them). Different: marks are memories and tricks, not stat grades; mentors are other friends you choose; no races.

### E2: The Meadow as a living place
- **Identity:** the Meadow becomes a small community with its own stories.
- **How it plays:** who lives near whom (16), overheard chats (17), gatherings (19), long wanders (20); later weather
  and seasons change all of them (27). Friends form best-friendships and little rivalries. Old friends become "elders"
  who tell the young ones stories about you.
- **Feels:** "I'm the gardener of a little village."
- **Pros:** scales with friends (group verbs); mostly writing; warm.
- **Cons:** it can drift into watching rather than doing. Needs the arrangement choice to matter (bonds feed pairing).
  Content-hungry.
- **Size:** medium, then grows with writing.
- **Resembles:** Animal Crossing villagers; The Sims' relationships. Different: residents are your family, and their
  bonds decide who you can pair.

### E3 (bold): Pass it on
- **Identity:** the endgame is the opening, from the other side: you become a master gardener.
- **Breaks:** "the endgame is about your own garden".
- **How it plays:** when a newcomer moves into your neighbourhood, the seeds they're offered at the gate can come from
  established players' families. Yours could be one of the three. Your graduates visit their sprout (25). You get
  postcards as it grows up. Without neighbours yet, the gardener's other apprentices (non-player) fill the role.
- **Feels:** the warmest pride in the game: someone else's Pip came from yours.
- **Pros:**
  - Answers population kindly: seedlings have somewhere wonderful to go.
  - Social without competition.
  - Totally ours. I can't name a game that does it.
- **Cons:**
  - Needs neighbours and a server.
  - Newcomers' seeds come from strangers, so lines and names need moderation.
  - A newcomer's first friend shouldn't arrive with heavy history; it needs to feel like *theirs*.
- **Size:** big, later.

---

# Part 3: carry-over, next slice, recommendation

## 3.1 What carries over
**From the built game:**
- **Kept:** names; voice lines by moment (`voice.ts`, which becomes the base of chat); pairing, the clearing, the
  seedling's opening, colour blending, "takes after", "raised by"; the Meadow field; bounces; growth stages; crops and
  beds (as treat beds); the builder (it builds *places for activities*: a pond to wander to, a pole to climb, more
  Meadow).
- **Changes:** personalities become temperaments with voices (no gift odds, no perks); gifts become finds from
  errands; the Almanac becomes the family book.
- **Retired:** honey as a currency, 📖 notes and research, Meadow upkeep (friends drinking 💧), gifts on a timer,
  petals. Coins shrink to a small shop (treat seeds, keepsakes), if they stay at all `[PLACEHOLDER: no currency design
  until KC has felt the verbs]`.

**From #91:**
- **The fast-then-slower ladder:** kept, on every activity.
- **Offset tracks:** kept, and stronger: **each new friend is a new track**, and each new activity on a friend starts
  at seconds.
- **The abundant early pops:** kept in the treat beds.
- **The water rule:** kept for treat beds only. Water never touches a friend.
- **Story B's "friends are the source":** kept. New seeds come from errands and wanders.
- **Goes:** the Hive as a currency source, the book's honey bursts, the tutorial's crop-to-coin steps.

**Where I correct cute-first:** I recommended two friends at once in a full Meadow from minute 1 (option B). KC's
picture (one friend first) is better for attachment. Shape B above keeps the Meadow on screen without making you raise
two at once.

## 3.2 The smallest next slice (after the Meadow start POC)
**The question it answers:** without the Meadow, does doing things with *one* friend bring KC back on day 2, and does
the second kind feel different?

**"The first friend" slice (small to medium):**
1. The gardener's three seeds: corn, pumpkin, radish. Each wiggles in its own way.
2. Sprout at 30 s; naming (built); 4 growth steps on a ladder (20 s, 1 m, 5 m, 20 m, then 2 h) with the growing moment.
3. **One signature verb per kind,** kept tiny: radish peekaboo (3 beds); corn listen (3 stories, hummed back);
   pumpkin roll-and-wander (3 places).
4. **Chat that remembers:** 5 questions, each answer brought back once.
5. **Treats:** one treat bed, 3 treat crops, each friend with a hidden favourite.
6. **One errand** on the ladder (30 s, 2 m, 10 m, 1 h, 4 h) that comes back with a find and a line.
7. **Four personalities, including spicy,** with ~25 lines each `[PLACEHOLDER: I write them]`.
8. The second seed (one of the two not picked) at the first long wait.
9. **No Meadow, no pairing, no coins, no honey.** The POC keeps testing those.

Optional, one toggle: **shape C's invitations** (one idea per friend) on or off, so KC can feel both.

**KC plays it 2–3 real days.**

**What would tell us it's wrong:**
- KC stops tapping the friend after day 1.
- The kinds feel like reskins.
- The lines get stale by day 2.
- KC asks "what's the point?" (that would mean marks and graduation have to come sooner).

## 3.3 Recommendation
- **First week: shape A**, with B's elders as the fallback if the empty Meadow felt lonely in the POC. Test C's
  invitations as a toggle in the slice.
- **Endgame: E1 first** (it extends built pairing and gives graduates a job), **E2 grows with writing**, **E3 is the
  north star** once neighbours exist. E3 is also the kindest answer to population.
- **The one rule to adopt now:** *friends are shaped by what you do together, and marks never fade.* It's what makes
  activities matter, kinds and personalities readable, and the endgame personal.

## 3.4 Pushback on the question
1. **"That's the whole game" needs a spine.** Activities alone are toys. What makes them a game is that **they change
   the friend** (marks) and **feed the family** (mentoring, wishes). Without that, KC's late-game worry comes true at
   friend #3.
2. **Need was Tamagotchi's engine, and we've banned it, rightly.** Curiosity has to do that job, which means *news*
   on every return (F5). This is the riskiest goal here, and only real-day play can test it.
3. **Attention must not grow with friends (F7).** Per-friend activities are right for the first 3 friends and wrong
   for the 10th. The Meadow's verbs must be group verbs.
4. **Writing is the real cost, not code.** Most strong activities are lines and reactions: kinds × personalities ×
   moments. Plan for a writer's budget (me, then a pass with Arthur).
5. **Dev speed flatters again.** Judge the slice at real pace, as with the POC.
6. **Personalities today are gift odds.** Changing them is required, not polish.

💰 Parked (added to [monetization-ideas.md](../monetization-ideas.md)):
- extra wander places (permanent, shown up front);
- extra stories and tunes for listening;
- keepsake looks (these overlap the accessories already parked).

---

# Round 2: looks, a spend currency, and reveal pacing (2026-12-10)

**Input:** KC's response and Meadow POC notes, verbatim in [playtest-2026-12-10.md](../playtest-2026-12-10.md) ("Meadow
start POC + #92 response"). **Already picked by KC:** first-week shape A (one, maybe two friends), endgame E1 (family
and mentoring), plus a lineage you can see ("Pip's g-g-grandchild").

## For KC (round 2)
- **Your "oo I want a blue pumpkin" at minute 3 is the strongest signal we've had.** I think it's real, and it fits:
  **looks are nature** (from parents), **marks are nurture** (from what you do together). Pairing becomes the
  heartbeat of the mid and endgame; friendship is why each result matters.
- **Looks (recommended L1, "five dials, take after"):** colour, pattern, pattern colour, leaves, shape. ~12–16 options
  each, so 100,000+ looks per kind. The rule fits on one line: **each look comes from one parent, and two parents who
  match on a look make something new on it.** No hidden genes, no maths. The seed shows its look when the pod opens.
- **Named surprises ("folk forms"),** like your dog-pumpkin, are grounded in real plants that look like animals (swan
  gourds, snake gourds, monkey-face orchids). A pumpkin line with floppy leaves and a curly vine becomes a **pup gourd**:
  still a plant, its leaves flop like ears and its vine wags. That's ours, not a melon that walks like a dog.
- **Bold (L2):** kinds are the dials. Cross kinds over generations, and a friend carries *body parts* from each: a
  pumpkin body, corn tassel hair, bean tendril arms, radish root feet. That's your chimera. Big art cost; a later layer.
- **"How rude, you left us!":** yes, **as a joke that ends in a hug in the same breath**, and only from personalities
  that would say it (spicy, bossy). Nothing lost, no "warming up" period, no state that gets worse with time. A
  "mad for a while" version breaks our no-neglect rule, and I'd push back on that part.
- **The currency:** I'd spend it on **the next generation, not on friends' care.** Blossoms `[PLACEHOLDER: name]`
  open in the clearing while you're away; each one is a pairing. Come back after 2 days and the clearing is full: a
  burst of reveals. Absence becomes the *best* return, which also turns your "how rude" moment warm.
- **Pacing:** the reveal never waits long; the *next pairing* does. Reveals: 10 s, 30 s, 1 m, 2 m, 5 m, then hold at 5 m.
  The slow clock is blossoms refilling (minutes on day 1, about 2 h by week 2).
- **One tension with shape A:** your hook arrived at minute 3, but shape A's first pairing is day 5–7. I propose a
  **first pollination in session 1:** your first friend flowers, the gardener's bee brings pollen from an old friend
  of theirs, and you get your first "what will this be?" seed inside 15 minutes.
- **Next slice changes:** do a **looks slice on the Meadow POC first** (it already has pairing and colour), then the
  first-friend slice. Details in R2.6.
- **Art cost is the big unknown.** Arthur needs to weigh in before you pick (R2.2).
- **Brief:** colour-breeding depth and a currency were out of scope in Paige's brief. Your notes pull them in, so Paige
  may want to update it.

## R2.1 Goals and targets (before solutions)

### What looks and breeding should feel like
- **Minute 3: "I want to make *that*."** A goal the player invents from what they see, not one the game hands out.
- **Every reveal: "ooh, look at you!"** Then a name, a face, a voice. The result is a friend, never a collectible card.
- **Over a week: "I'm getting closer."** You can see you're walking toward blue, because each step is on screen.
- **Over a month: "this family is mine."** Pip's great-great-grandchild has Pip's spots and hums Pip's tune.
- **With neighbours: "come and see!"** Pride in showing, not in ranking.

### Targets (all `[PLACEHOLDER]` until KC plays)
| # | Target | How we check |
|---|---|---|
| L1 | **Readable:** after 3 reveals, a tester can say where a seedling's looks came from ("colour from Moss, spots from Pip") ≥ 4 of 5 | playtest question |
| L2 | **No maths:** a player can plan a next step ("pair these two for blue") by looking at two friends, never a table or a wiki | playtest: watch them plan |
| L3 | **Goals arrive by themselves:** ≥ 3 of 5 testers name a look they want within their first 3 reveals | playtest question |
| L4 | **Depth:** a goal like "blue spotted pumpkin with curly leaves" takes **3–5 generations** from the starters; folk forms take **4–7** | Simon's model |
| L5 | **Variety stays:** after 6 generations, a family still shows ≥ 4 different values on every dial (no drift to grey or sameness) | Simon's model |
| L6 | **No ugly or invisible results:** pattern colour always shows against body colour | Arthur |
| L7 | **Not a slot machine:** no rarity tiers, no "shiny" odds, nothing paid touches a result, and the seed's look shows before you commit to planting it | design review; monetization pass |
| L8 | **Friends, not cards:** every planted seedling gets a name, a personality and lines; unplanted seeds wait without a face and never spoil | design review |
| L9 | **Lineage at a glance:** any friend can show "Pip's g-g-grandchild" (nearest named ancestor the player cares about) | design review |

### Non-goals (added to 1.7)
- **No hidden genes.** Animal Crossing's flower hybrids needed community spreadsheets to decode hidden genes. That's
  the player-maths trap we're avoiding. Everything a seedling can inherit is visible on a parent (or a visible echo,
  see L1's optional echoes).
- **No rarity.** No looks that are "rarer" by odds or tiers. Some looks take more generations; none take more luck.
- **No copied creatures.** Folk forms come from real plant oddities, never from a show or game's creature.
- **No culling.** A seedling with a face is never deleted, sold or "released". Unplanted seeds can be kept, gifted or
  given to the gardener's seed library, because they have no face yet.

## R2.2 Options: a looks and breeding system

### L1: Five dials, take after a parent (recommended)
- **Identity:** each friend's look is five visible dials; a seedling takes each dial from one parent, and matching
  parents make something new.
- **The dials** `[PLACEHOLDER: options and names last]`:
  | Dial | Options | Art cost |
  |---|---|---|
  | **Colour** (body) | ~16 named hues on a wheel (sky blue, plum, butter...) | none: a tint |
  | **Pattern** | ~12–14: plain, spots, stripes, speckles, rings, patches, swirls, freckles, stars, zigzag, marbled, blush | medium: one mask each, clipped to each body shape (cheap if procedural) |
  | **Pattern colour** | the same ~16 hues, kept clear of the body colour (L6) | none: a tint |
  | **Leaves** (the topper) | ~12: heart, curly, frond, droopy, spiky, twin, tassel, little flower, crown, ribbon, fan, sprout | medium: ~12 sprites, shared across kinds where possible |
  | **Shape** | 4–6 per kind: pumpkin round, squat, tall, ribbed, warty, heart | **high:** faces and animations must fit each body |
- **How genes pass on (the whole rule):**
  1. **Each dial comes from one parent, whole.** "Colour from Moss, pattern from Pip." No blending, so no drift to grey
     (today's built hue blend averages, which over generations converges; L5 is why I'd change it).
  2. **Two the same make something new.** If both parents match on a dial, the seedling steps **one neighbour along it**
     (sky blue parents make teal or blue-violet; two spotted parents make speckles or rings). This is how you *walk*
     to blue: the steps are visible, there's no table, and you plan by looking at two friends.
  - That's it. The seed's coat shows its colour and pattern when the pod opens; leaves and shape show at the sprout.
- **Optional, test later: echoes.** A friend shows one faint "echo" of a grandparent's look (ghost stripes on a leaf). A
  seedling can take the echo as a real dial. Depth without hidden genes. Skip unless L5 or L4 says we need it.
- **Folk forms (named surprises):** 10–20 hand-made friends with their own art, triggered by a **recipe across the
  family**: a kind, a dial or two, and a grandparent condition. Example: **pup gourd** = a pumpkin with droopy leaves
  and a curly-vine grandparent. Each form sits in the family book as a silhouette with clues that fill in as your
  family gets closer ("a pumpkin... droopy leaves... 2 of 3"). Deterministic: meet the recipe and the next pod has one.
  Others: **swan gourd** (tall, white, a curled neck), **dragon snap** (a snapdragon friend whose flowers talk), **lantern**
  (a pumpkin that glows at night). A few can also need a *mark* (the "songbird corn" needs a family of hummers), so
  nature and nurture both matter in the deep end.
- **Lineage and marks:** every friend's card says who they came from in one line ("Pip's g-g-grandchild"; Pip is the
  player's first friend or whoever they pin). The family book is a tree with faces. Looks come from parents (nature);
  marks come from mentors (nurture, E1). A sprout can have Moss's colour and Pip's tune: you can see both stories.
- **What the player feels:** "I can get there", then "I got there!", then "oh, I didn't expect *you*."
- **Phase and replay:** early: the first reveal is a delight. Mid: walking toward a goal. End: folk forms, long lines,
  wishes (24) now have something concrete to aim at. Replay: every family walks a different road to blue.
- **Pros:** readable (one rule plus one twist); deep (100,000+ looks per kind before folk forms); fits built pairing;
  goals are the player's own, so there's no solved best look.
- **Cons:** "take one parent's dial" can feel less magical than a true blend; the colour wheel walk could feel like
  grinding if steps are slow; shape is the costly dial (could launch with 2 shapes per kind and grow).
- **Size:** medium (rules small; art medium; folk forms grow over time).
- **Resembles:** DragonVale and My Singing Monsters (recipe hybrids); Animal Crossing flowers (colour breeding).
  Different: no hidden genes or odds tables; recipes need family depth, not two named parents; every result is a friend
  with a voice and a lineage, and folk forms are grounded in real plants.

### L2 (bold): Kinds are the dials, and chimeras are the deep end
- **Identity:** the biggest variety comes from crossing *kinds*: each kind in a friend's family lends a body part.
- **Breaks:** "a hybrid is a recolour of its parents". Here a hybrid's body is built from its ancestry.
- **How it plays:** each kind owns one part: pumpkin the body, corn the tassel "hair", bean the tendril arms, radish the
  root feet, sunflower the face ring, strawberry the runner tail. A cross-kind seedling takes its body from one parent's
  kind and **one part** from the other's. Generations stack parts: by generation 5 a friend can carry parts from 4–5
  kinds. **A chimera** is a friend with a part from every kind you've grown. Colour and pattern dials still apply on
  top. Folk forms become special part combos (the pup gourd is pumpkin body + bean tendril tail + droopy leaf ears).
- **What the player feels:** "what if I crossed *that* in?" Then wonder at a friend nobody else has.
- **Phase and replay:** mid to end game, after a few kinds are found on wanders. Replay: which kinds you found first
  shapes every family.
- **Pros:** the most original look of the three; makes finding new kinds (errands, wanders) matter; KC's chimera,
  literally; deep without any maths (you can see each part's kind).
- **Cons:** **big art cost:** a modular part rig per kind, with faces and animations that survive any combination;
  risk of ugly or creepy combos (Arthur's call on whether parts can stay cute); body-part language must stay gentle.
- **Size:** big. A later layer on top of L1, not a replacement.
- **Resembles:** Sonic Adventure's Chao Garden (creatures take parts from animals you give them); Spore. Different:
  parts come from family, not items; they're real plant organs, not animal parts.

### L3: Pods, not single seeds
- **Identity:** a pairing makes a pod of 2–4 seeds, each showing its look, and you choose which to plant.
- **Built on real biology:** each corn kernel can have a different father (glass gem corn); a pea pod holds several
  peas.
- **How it plays:** works with L1 or L2. The pod opens; seed coats show colour and pattern; you plant the one(s) you
  want. The rest go to the seed tin forever (no spoiling), or to a neighbour, or to the gardener's seed library.
- **What the player feels:** choice instead of luck: "*that* one."
- **Pros:** more agency, fewer pairings for the same progress; natural seeds to gift neighbours (showing off); answers
  population (only planted seeds get faces).
- **Cons:** more pairs of eyes on results means more of a "pull" feeling; a seed tin can fill up (needs a kind answer);
  adds a step.
- **Size:** small on top of L1.
- **Resembles:** plant-breeding sims (picking from a cross). Different: seeds are visible looks, not stats.

### Is this the core loop or a layer?
**Braided, with friendship as the heart.** Raising (activities, marks) is the early game; pairing (looks, lineage) is
the heartbeat of the mid and end game; each feeds the other: every reveal is a new friend to raise, and every raised
friend is a parent and a mentor. The danger is the reverse: if results are just looks with no face, it's a collection
game, and fast free reveals start to feel like pulls. **The test in play:** if KC plants seedlings and never talks to
them, looks have swallowed friendship, and we rebalance toward raising.

**Compulsion check (honest):** "see what you get" on short timers has the shape of a variable reward. It's fine only
because: results are readable from the parents (no odds to chase), there's no rarity, the look shows on the seed
before you commit, every result is kept, the blossom refill (R2.3) sets a gentle daily ceiling, and nothing paid ever
touches a result.

**Serves the endgame:** wishes (24) get concrete targets (a look, a folk form); E1's lineage gets faces worth tracing;
E3's seeds-to-newcomers carry a family's look out into the world.

**Serves neighbours:** visitors see your Meadow; the family book has a "proudest" page you choose; seeds (L3) are
gifts that carry your line ("from Juniper's Pip line"); a wish can be pinned publicly ("looking for spotted blue") and a
neighbour can answer with a seed. All showing, never ranking.

**Art cost (for Arthur):** colour and pattern colour are tints (free). Patterns are masks (medium, cheap if drawn
procedurally). Leaves are ~12 shared sprites (medium). **Shapes are the expensive dial** (faces and bounces per body).
Folk forms are bespoke (about one friend's worth of art each). L2's part rig is big. A cheap first pass: L1 with
colour, pattern, pattern colour and leaves only, and one shape per kind.

## R2.3 A spend currency, and "how rude, you left us!"

### Checked against the non-goals
- 1.7 says **no "they missed you" guilt; absence is neutral or warm**, and F6 says a friend after 3 days looks and talks
  **no worse** than after 3 minutes.
- KC's version ("a little mad at first but then warm up") fails both if "mad" is a state that lasts or needs work to
  undo. Then absence costs something (a cold greeting you have to fix), and it gets worse for exactly the players we
  want to welcome back: the sick, the busy, the ones who took a week off.
- **But the comedy is good**, and personality is what we sell. A spicy corn who says "HOW RUDE" is funny if it's a
  bit, not a grudge.

### Huff versions
- **H1: The huff that's a hug (recommended).** After ≥ 1 day away, *some* personalities do a one-line bit that turns
  warm in the same moment: spicy: "HOW RUDE. Two whole days! ...I saved you this pebble." Bossy: "You're late. Sit.
  Tell me everything." Shy hides, then pops up. Sunny just bounces. Rules: never more than one line; no state, no
  meter, no "warming up" period; nothing withheld; never the same huff twice in a row; it doesn't get stronger with
  longer absence (only the stories they saved get longer). Absence-neutral in state, warm in tone.
- **H2: Mad for a bit, then warms up (KC's literal version).** A short sulk you tap through. **I'd push back:** it's
  the Tamagotchi call-back in a softer coat, and it teaches "don't leave".
- **H3: No huff at all.** Safest; loses a good joke.

**F6 rewording (for Paige):** "After 3 days away nothing is lost, and the first minute back is at least as good as
after 3 minutes. A personality may tease, but only if the same line ends warm."

### Currency versions
**What a spend currency is for here:** pacing (so reveals can stay short) and a choice. Is it needed at all? Not for
raising: chat, treats and activities should stay free and unlimited. **For pairing, yes, something must set the
pace**, or fast reveals mean 40 seedlings a day for an active player and 5 for a casual one.

- **C1: Water spent on friends' care (KC's first thought).** **Pushback:** it rations affection. With 3 friends and
  water for one, the choice is "who do I love today?", which is guilt. It's also a meter on friends by another name.
- **C2: Blossoms for the next generation (recommended).** Blossoms `[PLACEHOLDER: name; could be water in the
  clearing's flower]` open in the clearing over real time while you're away. Each pairing uses one. The clearing holds
  a few; when it's full it just looks full and pretty, with no "wasted" counter. Come back after 2 days to a full
  clearing: several reveals in a row. **Absence makes the return better**, which is the warmest answer to "how rude".
  - **What it buys:** pairings only. Maybe later a big trip (a far wander), never a friend's care.
  - **Visible state, no maths:** you see open blossoms; one pairing, one blossom.
  - **Resembles:** OGame storage and every energy system (lives in mobile games). Different: it never gates care, it
    fills toward a party rather than draining, and it can't be bought (see 💰 risk below).
  - **Con:** a cap means a long absence "could have been more". Mild, and the same as any storage. Simon to size it.
- **C3: No currency, ladder only.** Pairing speed alone sets the pace (Devin's ladder, held at 15 m). Simplest (KISS),
  but the active/casual gap is wide and there's no welcome-back burst.

**KISS note:** C2 is a small new rule, but it replaces the pairing ladder's job as the brake rather than adding one on
top. For the POC, try C3 (Devin's ladder, already built) first, and add C2 only if KC feels the active-play flood or
misses a welcome back.

## R2.4 Pacing of "see what you get"

**The principle: the reveal never waits long; the next pairing does.** Waiting an hour to *see* is unfun (KC's
playtest); waiting an hour for the *next chance* is fine if you've just met someone new.

**Staged reveal per pairing:**
1. The pod opens: colour and pattern show on the seed coat at once.
2. Plant it: it sprouts with a face, leaves and shape at **10 s**.
3. Naming and first line follow (built).

**Targets `[PLACEHOLDER]`:**
| # | Target | Number |
|---|---|---|
| P1 | First "what will this be?" seed | **inside session 1, ≤ 15 min** (needs the first pollination, R2.5) |
| P2 | Pairing to pod (the reveal ladder) | **10 s, 30 s, 1 m, 2 m, 5 m, then hold at 5 m** with blossoms (C2). Without blossoms (C3), Devin's POC ladder (10 s, 30 s, 1 m, 2 m, 5 m, 10 m, 15 m, hold at 15 m) is the right test |
| P3 | Pod to full look | ≤ 10 s after planting |
| P4 | Blossom refill (C2 only) | start with 3; one opens every 20 m on day 1, 1 h by day 3, ~2 h by week 2; holds 4 |
| P5 | Reveals per day | day 1: 8–12 for an engaged player; week 1: 4–8; a once-a-day player never fewer than the clearing holds (4) |
| P6 | Active/casual gap | an always-on player gets ≤ 3× a once-a-day player's reveals |
| P7 | Planted friends | stay within Meadow room (F13); extra seeds wait in the tin |

Simon should model P4–P6 across profiles before anything is tuned; Devin's ladder is right for the POC as is.

## R2.5 The tension with shape A, and a fix
Shape A puts the first pairing on day 5–7 (F11). KC was hooked at minute 3 by pairing. Two kinds of fun are on
different clocks.

**Proposed: the first pollination (session 1).** At its third growth step (~5 min), your first friend flowers. The
gardener: "Old Bramble's been eyeing your flower." The gardener's bee brings pollen from one of the gardener's own
friends (shape B's elders, used once). A pod opens: your first seed, with a look you didn't choose. You can plant it
as your second friend (lineage from minute 15: "Pip's child"), or keep it in the tin and take a starter you didn't
pick as before. Pairing your *own* friends still opens with the Meadow (day 2–3), so it stays something to grow into.

**F11 becomes:** first seed with a surprise look in session 1; second friend by session 2; first graduation day 2–3;
first pairing of your own friends day 3–5.

## R2.6 The smallest next slice (updated)
**Change of order:** the looks question is cheaper to answer than the first-friend question, because the Meadow POC
already has pairing, colour and the clearing. Answer it first.

**Slice 1: "Looks" on the Meadow POC (small to medium).** The question: *does L1 keep KC chasing a look across real
days, and is it readable without maths?*
1. Three dials to start: **colour** (16 named hues, replacing the built blend), **pattern** (6: plain, spots, stripes,
   speckles, rings, patches), **pattern colour**. Leaves and shape later (art cost).
2. The two rules: each dial from one parent; matching parents step one neighbour.
3. The seed coat shows colour and pattern when the pod opens.
4. The lineage line on each friend ("Pip's g-g-grandchild") and a bare family tree.
5. **Two folk forms** reachable at generations 3–4 (one at dev speed in an afternoon), with clue silhouettes.
6. Devin's reveal ladder (10 s to 15 m). No blossoms yet (C3); add C2 only if KC feels a flood or misses a welcome back.
7. Optional: H1 huff lines for spicy and bossy friends.

**Slice 2: "The first friend"** as in 3.2, plus the first pollination (R2.5).

**What would tell us it's wrong:** KC can't say where a look came from (readability); the walk to blue feels like a
grind; KC stops naming seedlings (looks swallowed friendship); or two folk forms feel like a checklist instead of a
surprise.

## R2.7 Recommendation (round 2)
- **Looks: L1** (five dials, take after a parent, matching parents step), **folk forms** grounded in real plants,
  **L3 pods** as a small later add if seeds pile up or picking feels better than luck, **L2 chimeras** as the deep
  endgame layer once Arthur has costed a part rig.
- **Huff: H1**, the huff that's a hug. Push back on lasting "mad".
- **Currency: C2 blossoms** for pairing only, never for care. Try C3 (ladder only) in the POC first.
- **Pacing:** reveal fast, refill slow. A first pollination in session 1.
- **Next:** the looks slice on the POC, then the first-friend slice.

**Pushback on the question itself:**
1. **"Immensely large and deep" is good; "20 options per dial" is an art bill.** Variety from tints and masks is cheap;
   variety from shapes isn't. Start at 3 dials and grow toward 5.
2. **Generative and prescriptive pull against each other.** If folk forms are the "real" prizes, generative looks
   become filler. Keep folk forms few (10–20) and the generative space the main joy.
3. **Breeding depth and "see what you get" can turn into the compulsion we've banned.** The guards in R2.2 aren't
   polish; they're what keeps it cozy.
4. **The built hue blend should go.** Averaging colours drifts every family to the middle over generations (L5).

💰 Parked (added to [monetization-ideas.md](../monetization-ideas.md)):
- extra dial options (pattern or leaf packs, cosmetic, shown up front);
- folk-form clue pages;
- extra blossoms or a bigger clearing;
- portrait frames for the "proudest" page.

## Discussion
- **2026-12-10, KC (round 1 response, verbatim in [playtest-2026-12-10.md](../playtest-2026-12-10.md)):** shape A, E1,
  a visible lineage; a currency like water and "how rude you left us"; shorter playtest times; weird colours, textures
  and deep hybrids as a hook. **Desireé:** answered in Round 2 above. Pushback on a lasting "mad" (H2) and on water spent
  on friends' care (C1); both have kinder versions (H1, C2).

## Decision
Pending.
