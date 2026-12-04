// The game itself: state and rules, no DOM and no input. The loop in main.js
// calls tick() with the seconds since the last frame; the renderer reads state
// and paints it; input calls the methods below.
import {
  BASE_POINTS_PER_LETTER,
  COOLDOWN_SECONDS,
  FEEDBACK_SECONDS,
  MAX_MULTIPLIER,
  MAX_STRIKES,
  ROUNDS_PER_GAME,
  ROUND_SECONDS,
  SCREEN_END,
  SCREEN_HOWTO,
  SCREEN_PLAY,
  TIME_BONUS_PER_SECOND,
} from './config.js';
import { buildRound, pickGameWords } from './words.js';

/** A fresh game state, before the first round. */
export function createForgeGame(random) {
  const game = {
    random,
    screen: SCREEN_HOWTO,
    roundIndex: 0,
    words: [],
    round: null,
    selected: [],
    score: 0,
    combo: 0,
    bestCombo: 0,
    strikes: 0,
    forged: [],
    timeLeft: ROUND_SECONDS,
    frozen: false,
    feedback: null,
    feedbackLeft: 0,
    afterFeedback: null,
    cooldownLeft: 0,
    message: '',
    messageKind: '',
  };

  /** The letters of a word, without spaces, for scoring. */
  function lettersOf(word) {
    return word.replace(/ /g, '').length;
  }

  /** Points for forging `word` with the clock at `secondsLeft` and a streak. */
  function pointsFor(word, secondsLeft, streak) {
    const base = BASE_POINTS_PER_LETTER * lettersOf(word);
    const timeBonus = TIME_BONUS_PER_SECOND * Math.ceil(secondsLeft);
    const multiplier = Math.min(streak, MAX_MULTIPLIER);
    return { base, timeBonus, multiplier, total: (base + timeBonus) * multiplier };
  }

  /** Start round `index` (0-based) with a fresh rack and a full clock. */
  function beginRound(index) {
    game.roundIndex = index;
    game.round = buildRound(game.words[index], game.random);
    game.selected = [];
    game.timeLeft = ROUND_SECONDS;
    game.feedback = null;
    game.afterFeedback = null;
    game.cooldownLeft = 0;
    game.message = '';
    game.messageKind = '';
  }

  /** The game is over: show the end screen. */
  function endGame() {
    game.screen = SCREEN_END;
    game.feedback = null;
    game.afterFeedback = null;
  }

  /** Move on after the current round: the next round, or the end screen. */
  function advance() {
    if (game.strikes >= MAX_STRIKES || game.roundIndex + 1 >= ROUNDS_PER_GAME) endGame();
    else beginRound(game.roundIndex + 1);
  }

  /** Show a feedback message for FEEDBACK_SECONDS, then run `next`. */
  function showFeedback(kind, text, next) {
    game.feedback = kind;
    game.message = text;
    game.messageKind = kind;
    game.feedbackLeft = FEEDBACK_SECONDS;
    game.afterFeedback = next;
  }

  return {
    state: game,

    /** Back to the how-to screen. */
    toHowto() {
      game.screen = SCREEN_HOWTO;
      game.feedback = null;
      game.afterFeedback = null;
    },

    /** Start a fresh game of ROUNDS_PER_GAME rounds. */
    startGame() {
      game.words = pickGameWords(game.random, ROUNDS_PER_GAME);
      game.score = 0;
      game.combo = 0;
      game.bestCombo = 0;
      game.strikes = 0;
      game.forged = [];
      game.screen = SCREEN_PLAY;
      beginRound(0);
    },

    /** Freeze the clock (screenshot staging only) at `seconds` left. */
    freezeTimer(seconds) {
      game.frozen = true;
      game.timeLeft = seconds;
    },

    /** The rack tile at `index`: pick it up, or put it back if it is already held. */
    selectTile(index) {
      if (game.screen !== SCREEN_PLAY || game.feedback !== null || game.cooldownLeft > 0) return;
      if (game.messageKind === 'hint') {
        game.message = '';
        game.messageKind = '';
      }
      const tile = game.round.rack[index];
      const held = game.selected.indexOf(index);
      if (held !== -1) {
        game.selected.splice(held, 1);
        return;
      }
      if (game.selected.length >= game.round.target.parts.length) return;
      if (tile === undefined) return;
      game.selected.push(index);
    },

    /** Take the last picked tile out of the forge. */
    clearLast() {
      if (game.screen !== SCREEN_PLAY || game.feedback !== null || game.cooldownLeft > 0) return;
      game.selected.pop();
    },

    /** Empty the forge. */
    clearAll() {
      if (game.screen !== SCREEN_PLAY || game.feedback !== null || game.cooldownLeft > 0) return;
      game.selected = [];
    },

    /** Try to forge the picked tiles into the hinted word. */
    forge() {
      if (game.screen !== SCREEN_PLAY || game.feedback !== null || game.cooldownLeft > 0) return;
      const target = game.round.target;
      if (game.selected.length !== target.parts.length) {
        game.message = `Pick ${target.parts.length} part${target.parts.length === 1 ? '' : 's'} first — the forge needs ${target.parts.length}.`;
        game.messageKind = 'hint';
        return;
      }
      const forgedParts = game.selected.map((index) => game.round.rack[index]);
      // Two-part answers carry no space (RAINCOAT) while three-part food
      // phrases do (ICE CREAM CONE), so compare the parts with the spaces
      // stripped out of both sides.
      const forged = forgedParts.join(' ');
      if (forgedParts.join('') === target.word.replace(/ /g, '')) {
        game.combo += 1;
        game.bestCombo = Math.max(game.bestCombo, game.combo);
        const points = pointsFor(target.word, game.timeLeft, game.combo);
        game.score += points.total;
        game.forged.push({ word: target.word, points: points.total, combo: game.combo });
        const comboText = game.combo > 1 ? ` Combo x${points.multiplier}!` : '';
        showFeedback(
          'good',
          `Forged ${target.word}! +${points.total} points (${points.base} + ${points.timeBonus} time bonus).${comboText}`,
          advance,
        );
      } else {
        game.strikes += 1;
        game.combo = 0;
        game.selected = [];
        game.cooldownLeft = COOLDOWN_SECONDS;
        if (game.strikes >= MAX_STRIKES) {
          showFeedback('bad', `"${forged}" is not the word. The tiles cool down — that was strike ${game.strikes} of ${MAX_STRIKES}.`, endGame);
        } else {
          showFeedback('bad', `"${forged}" is not the word. The tiles cool down — strike ${game.strikes} of ${MAX_STRIKES}. Try again.`, () => {
            game.feedback = null;
            game.afterFeedback = null;
          });
        }
      }
    },

    /** Run the pending step at once (screenshot staging skips the wait). */
    completeFeedback() {
      if (game.afterFeedback === null) return;
      const next = game.afterFeedback;
      game.feedback = null;
      game.afterFeedback = null;
      game.feedbackLeft = 0;
      next();
    },

    /** Advance the clock and the feedback; called every frame with seconds. */
    tick(seconds) {
      if (game.screen !== SCREEN_PLAY || game.frozen) return;
      if (game.cooldownLeft > 0) game.cooldownLeft = Math.max(0, game.cooldownLeft - seconds);
      if (game.feedback !== null) {
        game.feedbackLeft -= seconds;
        if (game.feedbackLeft <= 0) this.completeFeedback();
        return;
      }
      game.timeLeft -= seconds;
      if (game.timeLeft <= 0) {
        game.timeLeft = 0;
        game.strikes += 1;
        game.combo = 0;
        game.selected = [];
        if (game.strikes >= MAX_STRIKES) {
          showFeedback('bad', `Time ran out on "${game.round.target.word}". That was strike ${game.strikes} of ${MAX_STRIKES}.`, endGame);
        } else {
          showFeedback('bad', `Time ran out on "${game.round.target.word}". Strike ${game.strikes} of ${MAX_STRIKES}.`, advance);
        }
      }
    },
  };
}
