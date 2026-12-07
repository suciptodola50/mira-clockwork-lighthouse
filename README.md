# mira-clockwork-lighthouse

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/suciptodola50/mira-clockwork-lighthouse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/suciptodola50/mira-clockwork-lighthouse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Mira & the Clockwork Lighthouse** — an original point-and-click adventure game that plays offline in a desktop browser from static files. At dusk, young keeper Mira reaches her lighthouse to find its great lamp dark and a storm coming. Oil the rusty door's hinge, unlock it with the brass key, climb to the lamp room, find the crescent-shaped Moon Gear on the keeper's shelf, fit it into the clockwork lamp and wind the light back on before the ships reach the rocks.

Every scene is painted in code and shows the full adventure interface: a storybook scene with Mira (and Biscuit the cat), three clearly labelled hotspots per scene, a dialogue line that carries the story, and an inventory strip. The game is complete and winnable, with a dawn ending.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

To hand the entry in (copies `game/` and `screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to play

Click a hotspot to look at it or use it. Click an inventory item to hold it, then click where it belongs: oil first, then the key; the gear first, then wind the lamp with the key. Press **R** to start over.

---

<sub>Entered on [make.fun](https://make.fun/?ref=dola-sucipto-2&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
