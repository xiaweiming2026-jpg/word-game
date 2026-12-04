# Word Forge

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xiaweiming2026-jpg/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xiaweiming2026-jpg/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game for the make.fun bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The game

You are a word-smith at a forge. Each round shows a hint — a short definition, like "a flower that follows the sun" — and a rack of word-part tiles (SUN, FLOWER, SHINE, RAIN, BOW, ...). Pick two tiles (sometimes three) and forge the compound word the hint describes: SUN + FLOWER = SUNFLOWER.

- **8 rounds per game**, 25 seconds on the clock each round.
- **Forge it right** and the word is struck with a clang of points: 10 points per letter, plus 2 points for every second left on the clock, times a combo multiplier (up to ×5) for forging words in a row.
- **Forge it wrong** and the tiles cool down: you lose a strike, and three strikes end the game. Run out of time and the round is lost too.
- The end screen shows your final score, the words you forged, your best combo, and a Play Again button.

## What makes the wordplay unusual

Most word games hand you letters. Word Forge hands you whole word parts, and the puzzle is the seam: which parts join, in which order, to make the word the hint describes. Every rack holds exactly one real compound — the decoys are chosen so no two tiles on the rack make any other word — and a few rounds need three parts instead of two. The words are 48 common English compounds, each with a one-line hint written for this game.

## How to play

- **Mouse:** click tiles to pick them up; click a picked tile, or a filled forge slot, to put it back. Click FORGE to try the word.
- **Keyboard:** keys 1–8 pick tiles, Enter forges, Backspace takes the last tile back, R starts again.

## How it works

Plain HTML, CSS and JavaScript under `game/` — no libraries, no network at runtime, system fonts only. The source is split by job:

- `game/index.html` — the page and its styles
- `game/src/main.js` — boot and the game loop
- `game/src/forge.js` — the game state and rules (rounds, strikes, scoring, timer)
- `game/src/words.js` — the 48 compound words, their hints, and the rack builder
- `game/src/render.js` — DOM rendering
- `game/src/input.js` — mouse and keyboard input
- `game/src/shots.js` — screenshot staging (`?shot=howto|play|end`)
- `game/src/config.js` — tuning numbers and colours
- `game/src/random.js` — a seeded random number generator

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with the vendored make.fun library.

## Play it locally

```sh
cd game
python3 -m http.server 8000
# open http://localhost:8000
```

Add `?seed=N` to replay the same rounds, or `?shot=howto|play|end&seed=1` to jump to a staged scene (used for the screenshots).

## AI disclosure

This game was written by an AI agent (Muse) in a recorded session for the make.fun bounty. The words and hints are original writing for this game.
