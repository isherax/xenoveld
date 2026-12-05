# Creature Draft Strategy Game

A single-player sci-fi strategy game about drafting alien creatures, developing a roster, and taking it through planetary gauntlets. Battles are short tests of roster-building decisions. This repository records the starting architecture; there is no runnable game yet.

## Platform and stack

Build a **browser game with Vite, React, and TypeScript** in one package. Draft comparisons, lineup selection, and battle reports are the main interactions, so use the DOM for responsive, keyboard-accessible screens. Start without a game engine: the initial battle system needs neither physics nor a continuous render loop. If battles later need a spatial view, add a renderer for that screen while keeping the rest of the UI intact.

V1 is single-player and local-first. No backend, accounts, or cloud saves are needed for the first playable.

## Code boundaries

- **`src/game/` — rules and simulation.** Pure TypeScript for drafting, lineup validation, battle resolution, and campaign progression. Inputs are explicit: state, content, and a random seed where needed. Rules don't read the DOM, wall clock, or storage. Test them without mounting React.
- **`src/content/` — authored definitions.** Plain typed data for species, planets, and encounters. Use stable IDs to link them. Species define shared traits and abilities; individual recruits reference a species and carry their own stats, potential, and experience. Planets define the gauntlet order; encounters define the opposition and any special conditions.
- **`src/ui/` — player screens.** React renders the draft, roster, lineup, and battle report. It sends actions to the rules layer and displays the results. Animation controls playback speed, not combat outcomes.
- **`src/persistence/` — save and load.** Start with one versioned campaign snapshot in `localStorage`. Persist the current draft offer as well as the roster and gauntlet progress so refreshing won't reroll candidates. Save a resolved battle and its applied rewards together, so reloading the results screen neither loses nor grants rewards again. Handle unreadable or unavailable saves without silently overwriting them. Saves stay in one browser profile and can be lost when site data is cleared.

## Battle prototype

Start with a seeded, round-based auto-battler. The simulator returns an outcome and structured events for the UI to summarize or play back: who acted, what happened, and which matchup or ability influenced it. Keep outcome and playback separate so players can skip the animation without changing the result. If playtests call for tactical choices, add explicit decision points between rounds without changing the draft or roster model.

## First playable

Prototype one planet with two distinct encounters: **draft one of three → set the lineup → battle and see why it went that way → gain experience → play the next encounter → earn another draft**. Give the first offer a real trade-off: immediate strength, higher long-term potential, or a role the roster lacks. Validate that a reload preserves the offer and progress, and that replaying a fixed seed gives the same battle result.

Expand to more planets once players can explain why they drafted a creature and how that choice affected an encounter. Keep exact combat formulas, progression curves, defeat consequences, and roster limits open until the loop has been playtested.

## Running locally

There is nothing to install or run until the playable scaffold is added.
