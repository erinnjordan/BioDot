# BioDot

**You are a slime mold. It is night, you are hungry, and the forest floor is drying out.**

BioDot is a pixel art puzzle game for your phone. Stretch out, loop around your food, drink from puddles, keep clear of slugs, and reach the lit stump to fruit.

### [Play it in your browser](https://erinnjordan.github.io/BioDot/)

It's free, with no ads and nothing to install.

<p align="center"><img src="docs/play.gif" width="300" alt="A slime mold stretches around a group of mushrooms, eats them, and grows"></p>

## How to play

**Drag** from the slime to stretch, and let go to move there.

**Close a loop** around food to eat everything inside. Circle two or more of one kind, and nothing else, and more of that kind nearby is drawn in too.

**Eat to grow.** The bigger you are, the further you can stretch. Wake a dormant piece of your own kind and it merges with you.

**Read the land.** Climbing costs extra stretch, downhill is free, and resting on high ground lengthens your reach.

**Drink.** Every move dries you out a little. Each puddle fills you up once.

**Stay off the red cells.** That's where something hungry can reach you.

**Fruit.** Once you've eaten enough, get to the stump. The more you eat on the way, the more fruiting bodies you raise. Eat every last piece and the level turns gold in your level list.

## 25 habitats, 150 levels

The game opens with a short poem, and each habitat begins with a look at its forest by night. Watch them again under Story and levels on the title screen, where you can also replay any level you have reached. How to play covers every rule, and you can open it from the pause button in the middle of a level.

![Ten of the habitats: first snow, cherry blossom, violet heath, midnight spruce, red maple, bluebell wood, burnt ground, polar night, amethyst wood and foxfire](docs/habitats.png)

| What changes | Where you first meet it |
|---|---|
| Slugs, and frogs that eat them | Moss floor and Leaf litter |
| Beetles, much faster than slugs | Rotten log |
| Rain that refills the puddles | Glow bog |
| Sunlight that dries you out twice as fast | Lichen scree |
| Snow, with far less food to find | First snow |

After that the forest keeps mixing them, from pink cherry blossom and red maple to violet heath, polar night and foxfire. Every sixth level is a hard one.

![Night scenes from twelve of the habitats](docs/nights.png)

Along the way you unlock five more slime molds to play as, from pink wolf's milk to white coral slime.

## Meet the forest

![Slime mold, foods, predators, neighbours and fungi from the game](docs/species.png)

Nearly everything here is based on real biology. Slime molds really do eat bacteria, yeasts, algae and mushrooms. They go dormant when they dry out, fuse with matching neighbours, get eaten by slugs and beetles, and climb somewhere bright and dry to fruit.

The Species page in the game introduces 21 organisms and life stages, says where the game bends the truth, and lists its sources.

## Good to know

- Works in any modern phone or desktop browser. Add it to your home screen to play full screen.
- Plays in German on a phone set to German, and in English everywhere else. You can switch in Settings.
- Your progress is saved in the browser you play in.
- The game is plain JavaScript with no dependencies. The source is in `src/`, and `node tools/build.js` puts it together.
- Fonts: Jersey 10 and Pixelify Sans, under the SIL Open Font License.
