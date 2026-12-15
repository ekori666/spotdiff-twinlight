import { FIELD, PANELS, STEP, MAX_FRAME } from './config.js';
import { createRandom } from './random.js';
import { createGameState } from './state.js';
import { createRenderer } from './renderer.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { LEVELS } from './levels.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');

const { state, save, currentLevel, resetLevel, startLevel, foundCount, totalDiffs, isFound, findDiff, wrongClick, useHint, completeLevel, advanceLevel } = createGameState();
const renderer = createRenderer(canvas);
const input = createInput(canvas, canvas);
const audio = createAudio();

window.__state = state;
window.__game = { state, startLevel, resetLevel, advanceLevel, useHint, findDiff };

function readProgress() { /* already in state */ }

function updateLevelComplete() {
  if (state.screen === 'play' && state.found.length >= (currentLevel().diffs.length) && !state.levelComplete) {
    state.levelComplete = true;
    // confetti already spawned in findDiff; ensure
  }
  if (state.levelComplete && state.screen === 'play') {
    // wait a beat
    if (state.time - state.lastFind >= 1.2) {
      completeLevel();
      audio.win();
    }
  }
}

function guessAt(x, y, panel) {
  const level = currentLevel();
  const sx = x;
  const sy = y;
  if (sx < 0 || sy < 0 || sx > FIELD.width || sy > FIELD.height) return;
  let hit = -1;
  for (let i = 0; i < level.diffs.length; i++) {
    if (isFound(i)) continue;
    const d = level.diffs[i];
    if (Math.hypot(sx - d.x, sy - d.y) <= d.r) { hit = i; break; }
  }
  if (hit >= 0) {
    findDiff(hit);
    audio.chime(state.combo);
  } else {
    wrongClick(sx, sy, panel);
    audio.wrong();
  }
}

function handleTitleClick(x, y) {
  const cx = FIELD.width / 2;
  const cardY = 95, cardH = 470;
  const btnY = cardY + cardH - 60;
  if (x >= cx - 130 && x <= cx + 130 && y >= btnY && y <= btnY + 44) {
    state.levelIndex = 0; resetLevel(); state.screen = 'play'; startLevel(0);
    return;
  }
  const pillW = 150, pillH = 32, gap = 10, pillsPerRow = 3;
  const rowW = pillsPerRow * pillW + (pillsPerRow - 1) * gap;
  const startX = (FIELD.width - rowW) / 2;
  const pillY0 = cardY + cardH - 120;
  for (let i = 0; i < LEVELS.length; i++) {
    const col = i % pillsPerRow;
    const row = Math.floor(i / pillsPerRow);
    const px = startX + col * (pillW + gap);
    const py = pillY0 + row * (pillH + gap);
    if (x >= px && x <= px + pillW && y >= py && y <= py + pillH) {
      if (i < state.unlocked) startLevel(i);
      return;
    }
  }
}

function handleMapClick(x, y) {
  if (x >= 40 && x <= 160 && y >= FIELD.height - 60 && y <= FIELD.height - 20) { state.screen = 'title'; return; }
  const cols = 3;
  for (let i = 0; i < LEVELS.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = 120 + col * 360;
    const cy = 120 + row * 260;
    if (x >= cx && x <= cx + 300 && y >= cy && y <= cy + 220) {
      if (i < state.unlocked) { startLevel(i); }
      return;
    }
  }
}

function handleWinClick(x, y) {
  if (x >= FIELD.width / 2 - 110 && x <= FIELD.width / 2 + 110 && y >= 460 && y <= 508) {
    advanceLevel();
  }
}

function handleCompleteClick(x, y) {
  if (x >= FIELD.width / 2 - 110 && x <= FIELD.width / 2 + 110 && y >= 380 && y <= 428) {
    state.levelIndex = 0;
    resetLevel();
    state.screen = 'title';
  }
}

function handlePlayClick(x, y) {
  // HUD buttons
  if (y < 64) {
    const bx = FIELD.width - 46;
    // mute button
    if (x >= bx && x <= bx + 30 && y >= 6 && y <= 32) {
      state.muted = !state.muted;
      audio.setMuted(state.muted);
      save();
      return;
    }
    // pause button
    if (x >= bx && x <= bx + 30 && y >= 38 && y <= 58) {
      state.screen = state.screen === 'paused' ? 'play' : 'paused';
      return;
    }
    // hint button area (hints text) - click to use hint
    if (x >= FIELD.width - 130 && x <= FIELD.width - 70 && y >= 4 && y <= 40) {
      if (useHint()) audio.hint();
      return;
    }
    return;
  }
const panel = (x >= PANELS.leftX && x <= PANELS.leftX + PANELS.width) ? 0 :
                (x >= PANELS.rightX && x <= PANELS.rightX + PANELS.width) ? 1 : -1;
  if (panel < 0) return;
  const tr = renderer.panelTransform(panel);
  const sx = (x - tr.ox) / tr.scaleX;
  const sy = (y - tr.oy) / tr.scaleY;
  if (sx < 0 || sy < 0 || sx > FIELD.width || sy > FIELD.height) return;
  guessAt(sx, sy, panel);
}

// main loop
let last = performance.now();
let accumulator = 0;

function runShot(name) {
  stageShot(name, { state });
  let painted = 0;
  function paint() {
    renderer.draw(state, state.screen, input);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const inputObj = input;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    accumulator += dt;

    input.updateCrosshair();
    const actions = input.takeActions();

    // handle global actions
    if (actions & 2) { // mute
      state.muted = !state.muted;
      audio.setMuted(state.muted);
      save();
    }
    if (actions & 4) { // restart
      resetLevel();
    }
    if (actions & 8) { // pause
      if (state.screen === 'play') state.screen = 'paused';
      else if (state.screen === 'paused') state.screen = 'play';
    }
    if (actions & 1) { // hint
      if (state.screen === 'play' && useHint()) audio.hint();
    }
    if (actions & 16) { // confirm
      if (state.screen === 'title') { state.levelIndex = 0; resetLevel(); state.screen = 'play'; }
      else if (state.screen === 'paused') state.screen = 'play';
      else if (state.screen === 'play') {
        const ch = input.crosshair;
        const panel = ch.x < PANELS.leftX + PANELS.width ? 0 : 1;
        guessAt(ch.x, ch.y, panel);
      } else if (state.screen === 'win') advanceLevel();
      else if (state.screen === 'complete') { state.levelIndex = 0; resetLevel(); state.screen = 'title'; }
    }

    // click handling
    const click = input.consumeClick();
    if (click) {
      if (state.screen === 'title') handleTitleClick(click.x, click.y);
      else if (state.screen === 'map') handleMapClick(click.x, click.y);
      else if (state.screen === 'win') handleWinClick(click.x, click.y);
      else if (state.screen === 'complete') handleCompleteClick(click.x, click.y);
      else if (state.screen === 'play' || state.screen === 'paused') {
        if (state.screen === 'paused') state.screen = 'play';
        else handlePlayClick(click.x, click.y);
      }
    }

    // lens toggle with shift
    state.lens = input.isShift();

    // update simulation
    if (state.screen === 'play') {
      state.time += dt;
      state.t += dt;
      // score decay
      state.score = Math.max(0, state.score - dt * 0.5);
      // update particles cleanup
      state.particles = state.particles.filter(p => state.t - p.born < p.life);
      state.floats = state.floats.filter(f => state.t - f.start < 1.2);
      state.ringEffects = state.ringEffects.filter(r => true);
      if (state.wrongX && state.t - state.wrongX.born > 0.6) state.wrongX = null;
      if (state.hintPulse && state.t > state.hintPulse.until) state.hintPulse = null;
      if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);
      // confetti update
      state.confetti = state.confetti.filter(c => state.t - c.born < c.life);
      updateLevelComplete();
    } else if (state.screen === 'title') {
      state.t += dt;
    } else if (state.screen === 'win') {
      state.t += dt;
      state.confetti = state.confetti.filter(c => state.t - c.born < c.life);
    }

    // start music on first interaction
    if (state.screen !== 'title') audio.startMusic();

    // cursor
    canvas.style.cursor = (state.screen === 'play') ? 'crosshair' : 'default';

    // render
    renderer.draw(state, state.screen, inputObj);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
