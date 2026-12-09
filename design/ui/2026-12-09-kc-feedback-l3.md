# KC feedback on the L3 core build (2026-12-09)

KC's words, verbatim, after playing the L3 core build on desktop (before reaching the mothers).
More feedback is coming. Owners and status are tracked in the table below.

> - big empty space in the middle. thats the mother garden right? lots of wasted space, need to rethink that.
> - plant (emojii) is very tiny, can barely see it. honestly i feel like the whole thing is zoomed out. font sizes small, icons small, buttons small
> - progress bar on water outside of pill
> - i dont think we should have the locked items in the list for the seeds. not sure best way to show this but its a giant list and overwhelming at first. should add them incrementally as you unlock them or something.
> - redesign ui for the currency. ogame doesnt have a pill so we they dont need a static width.
> - start of the game theres like 8 veggies that are unlocked but you cant afford most of them yet. need to rethink the on the rails from a ui ux perspective so users arent overwhelmed. similar to previous comment
> - garden sticky so when scrolling the shop list its not out of sight
> - i still dont love the long list "🫜 Radish · You have 1 · 1 🪙 each · 1 💧 · 10s · sells for 4 🪙". i want to think of a way thats more of a "show dont tell".
> - green bg and theming coming later?
> - ogame has literal pages for different things. allows for bookmarking and better navigation. can we/should we do that? our game is not as complex but might still be better ux
> - is the shop even providing much? theres already the quick plant button. should reconsider if this is actually usable or if theres a better solution
> - need a better name/title than just "My Garden". fine placeholder
> - worth having a disabled button on the popover when harvesting for things like "notes are locked". i have mixed feelings because i want to showcase upcoming features as you play but i dont want to overwhelm the users with a million buttons either. feels weird right now cuz its a two-click to harvest. i get why, but feels uneeded to a user initially. maybe when theres only one choice we just do it and then explain later "hey now you can do two things" or something
> - maybe a disabled/error state when trying to place a plant that you cant afford? we have the toast but that can be missed. hover state okay but not for mobile. ideas?
> - similarly when clicking a plot to open but you cant afford, theres zero feedback except cursor. bad for mobile. theres not even a click error on that one. same with unlocking via research prior to unlocks

## Triage (main session)
| # | point | owner | kind |
|---|---|---|---|
| 1 | mother garden wastes the middle | UI designer | layout |
| 2 | everything looks zoomed out (sizes) | UI designer | scale |
| 3 | water progress bar outside the pill | developer | bug |
| 4 | locked seeds in the list; overwhelming | game designer + UI designer | progressive disclosure |
| 5 | currency bar: no fixed-width pills | UI designer | layout |
| 6 | 8 veggies unlocked but unaffordable at start | game designer + UI designer | early game rails |
| 7 | garden sticky while scrolling the panel | developer (layout per UI designer) | layout |
| 8 | seed info line: show, don't tell | UI designer | layout |
| 9 | green background and theming | UI designer | in the L3 "after test 1" list; KC may pull it forward |
| 10 | real pages (URLs, bookmarks) like OGame | PM + developer | navigation |
| 11 | is the shop worth having? | game designer + PM | feature |
| 12 | a better title than "My Garden" | game designer (names last) | placeholder, later |
| 13 | harvest: one choice = just do it; teach the rest later | game designer + UI designer | progressive disclosure |
| 14 | can't-afford seed: clear state, not only a toast | UI designer | feedback states |
| 15 | locked/unaffordable plot tap: no feedback | UI designer, then developer | feedback states |
