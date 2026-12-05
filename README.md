# Browser Game

This repository holds the initial architecture for a browser game. The stack is provisional until the game design and first playable loop are available. There is no runnable game yet.

## Proposed architecture

Start with **Vite and TypeScript** in one package. The browser can run the first prototype without an account, backend, or deployment service. Keep the game rules independent of the browser so they can be tested directly and so changing the renderer doesn't mean rewriting gameplay.

| Layer | Responsibility |
| --- | --- |
| Game rules | Own game state and apply player actions or simulation steps. Keep DOM, rendering, storage, and network calls out of this layer. |
| Browser client | Translate input into game actions, render state, and handle presentation concerns such as menus and audio. |

Pick the renderer when the first scene is clear: use the DOM for a game built around controls, text, or cards; consider Phaser if the core loop needs a 2D world with sprites, a camera, or collision. Revisit the client architecture if the design calls for 3D.

## Decisions to make from the design

- **Core loop and timing:** What does the player do repeatedly, and what ends a run? A turn-based game can advance on actions; a real-time simulation may need to update at a fixed step independently of drawing.
- **Multiplayer:** If the game requires shared state, decide who owns it before building the loop. Competitive real-time play generally calls for a server-authoritative simulation; a local-only game doesn't need a server.
- **Progress:** Define what should survive a reload and whether players need it across devices before choosing a storage model.
- **Inputs and display:** Identify the target devices and whether touch, keyboard, mouse, or gamepad is needed for the first playable.

## First implementation

Once the design is available, pick one loop with a clear starting state, a meaningful player decision, visible feedback, and a way to finish and restart. Scaffold Vite and TypeScript, build that loop with placeholder visuals, and test the rules separately from the browser. Defer accounts, save syncing, and networking unless the loop itself requires them.

There is nothing to install or run locally until the playable scaffold is added.
