// Mouse and keyboard input, wired to the game's actions. It owns no rules: it
// turns clicks and keys into calls on the handlers it is given.

/** The keys that pick rack tiles (1 to 8). */
const TILE_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8'];

/**
 * Attach input for a game. `handlers` carries onStart, onTile(index),
 * onSlot(slot), onForge, onClearLast, onClearAll and onRestart; `renderer`
 * gives the rack and slots elements to listen on.
 */
export function createInput(document, renderer, handlers) {
  const rack = renderer.rack;
  const slots = renderer.slots;
  const startButton = document.getElementById('start-button');
  const forgeButton = document.getElementById('forge-button');
  const clearButton = document.getElementById('clear-button');
  const againButton = document.getElementById('again-button');

  startButton.addEventListener('click', handlers.onStart);
  againButton.addEventListener('click', handlers.onRestart);
  forgeButton.addEventListener('click', handlers.onForge);
  clearButton.addEventListener('click', handlers.onClearLast);

  rack.addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (tile === null) return;
    handlers.onTile(Number(tile.dataset.index));
  });
  slots.addEventListener('click', (event) => {
    const slot = event.target.closest('.slot');
    if (slot === null) return;
    handlers.onSlot(Number(slot.dataset.slot));
  });

  document.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const screen = handlers.currentScreen();
    if (event.key === 'r' || event.key === 'R') {
      if (screen !== 'howto') handlers.onRestart();
      return;
    }
    if (screen === 'howto') {
      if (event.key === 'Enter' || event.key === ' ') handlers.onStart();
      return;
    }
    if (screen === 'end') {
      if (event.key === 'Enter') handlers.onRestart();
      return;
    }
    if (TILE_KEYS.includes(event.key)) handlers.onTile(TILE_KEYS.indexOf(event.key));
    else if (event.key === 'Enter') handlers.onForge();
    else if (event.key === 'Backspace') {
      event.preventDefault();
      handlers.onClearLast();
    }
  });
}
