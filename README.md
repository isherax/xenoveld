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

1. Compare three recruits and draft one. Emberhorn can anchor the front line, Riftwing pierces armor and grows quickly, and Sporeveil heals a wounded teammate.
2. Deploy two creatures. Enemies target the front slot first; Tempo determines who acts before whom.
3. Run a battle and read the round-by-round report. Both deployed creatures gain experience, including after a loss. You can revise the lineup and retry.
4. Clear both encounters to earn another draft. The roster carries into the next, tougher gauntlet.

The campaign automatically saves in this browser profile. It does not sync across devices and can be lost when site data is cleared. No accounts, network service, or credentials are required.

## Architecture

- `src/game/`: browser-independent campaign transitions and seeded battle resolution. A battle returns the outcome and the events used in the report. Resolving a battle applies rewards in the same state transition that records its outcome.
- `src/content/`: typed species, planet, and encounter definitions. Individual creatures reference a species and carry their own experience and starting variation.
- `src/persistence/`: one versioned, validated local storage snapshot, including the current draft offer and battle report. An unreadable save stays untouched until the player chooses to replace it.
- `src/ui/`: responsive React screens styled with Tailwind and shadcn primitives. The UI presents state and sends player actions to the rules layer.

The prototype uses Vite and TypeScript. It does not commit the design to exact combat formulas, long-term roster limits, or defeat penalties. Validate that draft picks change lineup decisions and battle performance before expanding the content or adding tactical controls.
