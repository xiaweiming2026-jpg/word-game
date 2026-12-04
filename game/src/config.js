// Every tuning number and colour in one place. Word Forge is a DOM game, so the
// layout is fluid; the numbers below are the rules, not pixels.

/** Rounds in one game. */
export const ROUNDS_PER_GAME = 8;
/** Seconds on the clock for each round. */
export const ROUND_SECONDS = 25;
/** Strikes that end the game. */
export const MAX_STRIKES = 3;
/** Tiles on the rack every round, correct parts and decoys together. */
export const RACK_SIZE = 8;

/** Points for each letter of a forged compound (spaces do not count). */
export const BASE_POINTS_PER_LETTER = 10;
/** Bonus points for each second left on the clock when a word is forged. */
export const TIME_BONUS_PER_SECOND = 2;
/** The combo multiplier caps here (a streak of 5 or more forges in a row). */
export const MAX_MULTIPLIER = 5;
/** Seconds the forge feedback shows before the next round begins. */
export const FEEDBACK_SECONDS = 1.4;
/** Seconds the rack is frozen after a wrong forge. */
export const COOLDOWN_SECONDS = 1.2;

export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'word-forge.best';

export const PALETTE = {
  backdrop: '#171310',
  panel: '#221c17',
  panelEdge: '#3a2f24',
  ember: '#f08c1e',
  emberBright: '#ffb347',
  gold: '#f2c94c',
  cream: '#f5ead6',
  muted: '#a89a83',
  iron: '#4a4238',
  ironHot: '#6b5a44',
  good: '#7dc383',
  bad: '#e5534b',
  slot: '#2e2620',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
