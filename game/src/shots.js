// The screenshot scenes behind ?shot=howto|play|end. Each one drives the real
// game forward from a fresh start, so the frame is what a short game really
// looks like and the same seed always gives the same frame.
import { ROUNDS_PER_GAME } from './config.js';

/** The rack index of each part of the current round's word, in order. */
function correctTileIndexes(game) {
  const state = game.state;
  return state.round.target.parts.map((part) => state.round.rack.indexOf(part));
}

/** Play the current round perfectly: pick the right parts, forge, move on. */
function playRoundPerfectly(game) {
  for (const index of correctTileIndexes(game)) game.selectTile(index);
  game.forge();
  game.completeFeedback();
}

/**
 * Set the game to the named scene (howto, play or end; any other name is
 * howto) and return the screen to draw.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    game.startGame();
    // One tile already in the forge, the clock frozen mid-round.
    game.selectTile(correctTileIndexes(game)[0]);
    game.freezeTimer(18);
    return game.state.screen;
  }
  if (name === 'end') {
    game.startGame();
    // Perfect play advances one round per forge, so eight rounds is the
    // whole game; the cap is only there so a staging fault can never spin
    // the tab forever.
    let staged = 0;
    while (game.state.screen === 'play' && staged <= ROUNDS_PER_GAME) {
      playRoundPerfectly(game);
      staged += 1;
    }
    return game.state.screen;
  }
  game.toHowto();
  return game.state.screen;
}
