// Boot and the one loop: the forge advances on a clock, the renderer paints what
// is there. The game moves between three screens: how-to, play and end.
//
// ?seed=N fixes the rounds and racks. ?shot=howto|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createForgeGame } from './forge.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const game = createForgeGame(createRandom(seed));
const renderer = createRenderer(document);
const state = game.state;

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

let best = readBest();

createInput(document, renderer, {
  currentScreen: () => state.screen,
  onStart: () => game.startGame(),
  onRestart: () => game.startGame(),
  onTile: (index) => game.selectTile(index),
  onSlot: (slot) => {
    const rackIndex = state.selected[slot];
    if (rackIndex !== undefined) game.selectTile(rackIndex);
  },
  onForge: () => game.forge(),
  onClearLast: () => game.clearLast(),
});

function runShot(name) {
  stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(state, best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let last = performance.now();
  let savedEnd = false;

  function frame(now) {
    requestAnimationFrame(frame);
    const seconds = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    game.tick(seconds);
    if (state.screen === 'end') {
      if (!savedEnd) {
        savedEnd = true;
        if (state.score > best) {
          best = state.score;
          saveBest(best);
        }
      }
    } else {
      savedEnd = false;
    }
    renderer.draw(state, best);
  }

  // Leaving the tab pauses the clock rather than letting a round run out unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) last = performance.now();
  });

  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
