// Paints the game state into the DOM. The renderer owns no rules: it reads the
// state the forge keeps and writes text, classes and tiles.
import { MAX_STRIKES, ROUNDS_PER_GAME, ROUND_SECONDS, SCREEN_END, SCREEN_HOWTO, SCREEN_PLAY } from './config.js';

/** The renderer for the page's three screens. */
export function createRenderer(document) {
  const howto = document.getElementById('screen-howto');
  const play = document.getElementById('screen-play');
  const end = document.getElementById('screen-end');
  const howtoBest = document.getElementById('howto-best');
  const score = document.getElementById('score');
  const round = document.getElementById('round');
  const combo = document.getElementById('combo');
  const strikes = document.getElementById('strikes');
  const timerFill = document.getElementById('timer-fill');
  const timerSeconds = document.getElementById('timer-seconds');
  const hint = document.getElementById('hint');
  const hintNeed = document.getElementById('hint-need');
  const slots = document.getElementById('forge-slots');
  const rack = document.getElementById('rack');
  const feedback = document.getElementById('feedback');
  const endTitle = document.getElementById('end-title');
  const finalScore = document.getElementById('final-score');
  const endForged = document.getElementById('end-forged');
  const endCombo = document.getElementById('end-combo');
  const endBest = document.getElementById('end-best');
  const forgedList = document.getElementById('forged-list');
  const status = document.getElementById('status');

  let lastRound = null;
  let lastScreen = '';

  /** The three strike slots: lost ones are filled red. */
  function drawStrikes(lost) {
    strikes.textContent = '';
    for (let index = 0; index < MAX_STRIKES; index += 1) {
      const slot = document.createElement('span');
      slot.className = `strike${index < lost ? ' lost' : ''}`;
      strikes.appendChild(slot);
    }
  }

  /** The rack tiles for the current round, rebuilt when the round changes. */
  function drawRack(state) {
    if (state.round === lastRound) return;
    lastRound = state.round;
    rack.textContent = '';
    state.round.rack.forEach((part, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile';
      tile.dataset.index = String(index);
      const key = document.createElement('span');
      key.className = 'key';
      key.textContent = String(index + 1);
      tile.appendChild(key);
      tile.appendChild(document.createTextNode(part));
      rack.appendChild(tile);
    });
  }

  /** The forge slots: picked parts in order, empty slots as dashes. */
  function drawSlots(state) {
    const needed = state.round.target.parts.length;
    slots.textContent = '';
    for (let index = 0; index < needed; index += 1) {
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'slot';
      const picked = state.selected[index];
      if (picked !== undefined) {
        slot.classList.add('filled');
        slot.textContent = state.round.rack[picked];
        slot.dataset.slot = String(index);
      } else {
        slot.textContent = '—';
        slot.dataset.slot = String(index);
      }
      slots.appendChild(slot);
    }
  }

  return {
    /** The rack element, so input can listen for tile clicks on it. */
    rack,
    /** The forge slots element, so input can listen for slot clicks on it. */
    slots,

    /** Paint `state` (and the best score) onto the page. */
    draw(state, best) {
      const screen = state.screen;
      howto.hidden = screen !== SCREEN_HOWTO;
      play.hidden = screen !== SCREEN_PLAY;
      end.hidden = screen !== SCREEN_END;
      if (screen !== lastScreen) {
        lastScreen = screen;
        if (screen === SCREEN_HOWTO) status.textContent = 'Word Forge. Press Enter or click Start forging to play.';
        else if (screen === SCREEN_PLAY) status.textContent = `Round ${state.roundIndex + 1} of ${ROUNDS_PER_GAME}. ${state.round.target.parts.length} parts to forge.`;
        else if (screen === SCREEN_END) status.textContent = `Game over. Final score ${state.score}.`;
      }
      if (screen === SCREEN_HOWTO) {
        howtoBest.textContent = best > 0 ? `Best score: ${best}` : 'No games played yet — be the first to light the forge.';
        return;
      }
      if (screen === SCREEN_END) {
        endTitle.textContent = state.forged.length === ROUNDS_PER_GAME
          ? 'A perfect forge — every word made!'
          : 'The forge cools';
        finalScore.textContent = String(state.score);
        endForged.textContent = `${state.forged.length} / ${ROUNDS_PER_GAME}`;
        endCombo.textContent = String(state.bestCombo);
        endBest.textContent = String(Math.max(best, state.score));
        forgedList.textContent = '';
        if (state.forged.length === 0) {
          const none = document.createElement('li');
          none.textContent = 'No words forged this time — the anvil waits. Try again!';
          forgedList.appendChild(none);
        } else {
          for (const entry of state.forged) {
            const item = document.createElement('li');
            item.textContent = `${entry.word} — `;
            const points = document.createElement('span');
            points.textContent = `+${entry.points} points`;
            item.appendChild(points);
            forgedList.appendChild(item);
          }
        }
        return;
      }
      // Play screen.
      drawRack(state);
      drawSlots(state);
      score.textContent = String(state.score);
      round.textContent = `${state.roundIndex + 1} / ${ROUNDS_PER_GAME}`;
      combo.textContent = `×${Math.max(1, Math.min(state.combo, 5))}`;
      drawStrikes(state.strikes);
      const seconds = Math.max(0, Math.ceil(state.timeLeft));
      timerSeconds.textContent = String(seconds);
      timerFill.style.width = `${Math.max(0, Math.min(100, (state.timeLeft / ROUND_SECONDS) * 100))}%`;
      timerFill.classList.toggle('low', state.timeLeft <= 5);
      hint.textContent = state.round.target.hint;
      const needed = state.round.target.parts.length;
      hintNeed.textContent = `Forge it from ${needed} part${needed === 1 ? '' : 's'} — the rack holds exactly one real word.`;
      const locked = state.feedback !== null || state.cooldownLeft > 0;
      for (const tile of rack.children) {
        const index = Number(tile.dataset.index);
        tile.classList.toggle('picked', state.selected.includes(index));
        tile.disabled = locked;
      }
      feedback.textContent = state.message;
      feedback.className = `feedback${state.messageKind ? ` ${state.messageKind}` : ''}`;
    },
  };
}
