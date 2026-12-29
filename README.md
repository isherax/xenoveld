# Xenoveld

Xenoveld is a single-player sci-fi strategy game about drafting alien creatures and developing a crew. The proof of concept covers one planet, Vespera, and a repeatable two-encounter gauntlet.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Use `npm test` for the campaign tests, `npm run lint` for linting, and `npm run build` for a production bundle in `dist/`.

## Play the prototype

1. Start with two baseline crew and a draft of three candidates: one Bulwark, one Striker, and one Support. Recruit one. At least one candidate is Rare or better. Sunvault is a Legendary Bulwark that appears in about 1% of drafts. Compare stats as well as rarity: Sunvault acts early, but an Epic Monolith has heavier armor and a Common Cairnback grows faster. Commons are matte; Rare, Epic, and Legendary species have distinct foil finishes that do not affect combat.
2. Scout the opposing formation and deploy two creatures from your roster. Both teams target the front slot first, and Tempo influences turn order. Choose whether to fight normally, raise damage on both sides, or lower it for the first two rounds.
3. Step through the battle with illustrated combatants, HP, and a round-by-round account of hits and healing, or jump straight to the result. Both deployed creatures gain experience, including after a loss. You can revise the lineup and retry.
4. Clear both encounters to earn another draft. The roster carries into the next, tougher gauntlet.

The campaign automatically saves in this browser profile, starting with the opening offer. Reloading resumes the current campaign. A save from an older development version starts a fresh draft. To restart yourself, choose **New game** and confirm. Saves do not sync across devices and can be lost when site data is cleared. No accounts, network service, or credentials are required.

## Architecture

- `src/game/`: browser-independent campaign transitions, weighted drafts seeded by campaign and run, and seeded battle resolution. A battle records both starting formations, round events and health snapshots, and the outcome. Resolving a battle applies rewards in the same state transition that records its outcome; playback never changes it.
- `src/content/`: typed species, draft pool, planet, and encounter definitions. Rarity sets the species' portrait finish; experience and variation belong to the individual.
- `src/persistence/`: one validated snapshot of the current schema in local storage, including the current draft offer and battle report. Earlier versions are replaced with a fresh draft. Unreadable or newer saves stay untouched until the player chooses to replace them.
- `src/ui/`: responsive React screens styled with Tailwind and shadcn primitives. The UI presents state and sends player actions to the rules layer.

Follow the [creature art guide](docs/creature-art.md) when illustrating new species. The prototype uses Vite and TypeScript. Exact combat formulas, long-term roster limits, and defeat penalties remain open for playtesting.
