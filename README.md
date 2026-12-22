# BioDot

A pixel art puzzle game for phones. You are a slime mold crossing a night forest. Circle food to eat it, drink before you dry out, stay away from slugs, and reach the lit stump to fruit.

![Four of the habitats](docs/habitats.png)

There are 80 levels in five habitats, and the game is in beta.

## How to play

- **Drag** from the slime to stretch a strand. Let go and you move to its tip.
- **Close a loop** around food to eat everything inside. If the loop holds two or more of one kind and no other food, the rest of that kind nearby is drawn in too.
- **Grow.** Your biomass sets how far you can stretch. Every 4 food adds 1, and merging with a dormant piece of your own kind adds 2.
- **Use the hills.** Climbing costs extra stretch and downhill is free. Resting on high ground adds to your reach.
- **Drink.** Every move costs 1 water. A puddle fills you up once, then turns to mud.
- **Watch the red cells.** Stop on one and a slug or beetle will bite you.
- **Fruit.** Once you have eaten enough, reach the stump. More food means more fruiting bodies, up to three.

Each later habitat adds a twist: beetles in the rotten log, rain in the glow bog and drying sunlight on the lichen scree.

## Testing the beta

Please [open a playtest report](../../issues/new?template=playtest.yml). The most useful things to know are your phone, the level where you got stuck or bored, and whether the game ever missed your finger.

Progress is saved in your browser only. Clearing site data or changing phones resets it.

## Working on it

There are no dependencies. You need Node 18 or later.

| Command | What it does |
|---|---|
| `node tools/build.js` | Joins `src/` into `index.html` |
| `node tools/check.js` | Checks that all 80 levels are navigable and can be finished |
| `node tools/difficulty.js` | Shows how hard each block of levels is for a bot |

To play locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

| File | Contents |
|---|---|
| `src/engine.js` | Rules, level generator and the bot. No drawing |
| `src/sprites.js` | Pixel art |
| `src/game.js` | Rendering, touch, sound and screens |
| `src/page.html` | Page layout and styles |

Edit `src/`, then run the build. Do not edit `index.html` by hand. Every push to `main` is checked and then published to GitHub Pages.

## The biology

Real slime molds eat bacteria, yeasts, algae and fungi, are grazed on by slugs and beetles, go dormant when they dry out, fuse with genetically matching neighbours, and climb to a bright, dry place to fruit. The Species page in the game covers what is real, what is invented, and the sources.

## Fonts

Jersey 10 and Pixelify Sans, both under the SIL Open Font License. The licences are in `fonts/`.
