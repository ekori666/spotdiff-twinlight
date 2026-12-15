import { LEVELS } from './levels.js';
import { createRandom } from './random.js';
import { FIELD } from './config.js';

export function createGameState() {
  const rng = createRandom(9001);
  const state = {
    screen: 'title', // title, map, play, paused, win, complete
    levelIndex: 0,
    found: [], // diff indices found
    time: 0,
    score: 0,
    combo: 0,
    lastFind: -999,
    mistakes: 0,
    hintsLeft: 3,
    hintPulse: null, // { diffIndex, until }
    pausedTime: 0,
    effects: [], // floating texts, particles, rings
    crosshair: { panel: 0, x: 640, y: 360 },
    audioEnabled: true,
    muted: false,
    totalScore: 0,
    stars: [], // per level stars
    unlocked: 1,
    rng,
    t: 0, // idle phase seconds
    frozenT: null,
    lens: false,
    lensPos: { x: 0, y: 0 },
    hintCost: 100,
    wrongPenaltyTime: 5,
    wrongPenaltyScore: 50,
    ringEffects: [],
    particles: [],
    floats: [],
    shake: 0,
    wrongX: null,
    lastWrong: 0,
    confetti: [],
    levelComplete: false,
    winStars: 0,
    // staged shot overrides
    shot: null,
  };

  // load progress
  try {
    const raw = localStorage.getItem('twinlight.progress');
    if (raw) {
      const p = JSON.parse(raw);
      state.unlocked = p.unlocked || 1;
      state.stars = p.stars || [];
      state.totalScore = p.totalScore || 0;
      state.muted = !!p.muted;
    }
  } catch {}

  function save() {
    try {
      localStorage.setItem('twinlight.progress', JSON.stringify({
        unlocked: state.unlocked, stars: state.stars, totalScore: state.totalScore, muted: state.muted,
      }));
    } catch {}
  }

  function currentLevel() { return LEVELS[state.levelIndex]; }
  function resetLevel() {
    state.found = [];
    state.time = 0;
    state.mistakes = 0;
    state.hintsLeft = 3;
    state.hintPulse = null;
    state.effects = [];
    state.ringEffects = [];
    state.particles = [];
    state.floats = [];
    state.shake = 0;
    state.wrongX = null;
    state.combo = 0;
    state.lastFind = -999;
    state.confetti = [];
    state.levelComplete = false;
    state.t = 0;
  }

  function startLevel(i) {
    state.levelIndex = i;
    resetLevel();
    state.screen = 'play';
  }

  function foundCount() { return state.found.length; }
  function totalDiffs() { return currentLevel().diffs.length; }

  function isFound(idx) { return state.found.includes(idx); }

  function findDiff(idx) {
    if (isFound(idx)) return false;
    const now = state.time;
    const comboBonus = (now - state.lastFind <= 3) ? state.combo * 50 : 0;
    state.combo = (now - state.lastFind <= 3) ? state.combo + 1 : 1;
    state.lastFind = now;
    const base = 100;
    const gain = base + comboBonus + Math.max(0, 50 - state.mistakes * 5);
    state.score += gain;
    state.found.push(idx);
    const d = currentLevel().diffs[idx];
    state.ringEffects.push({ x: d.x, y: d.y, start: state.t, combo: state.combo });
    state.floats.push({ x: d.x, y: d.y - 20, text: `+${gain}`, start: state.t, color: '#6ee7a8' });
    // sparkle particles
    for (let i = 0; i < 14; i++) {
      state.particles.push({
        x: d.x, y: d.y,
        vx: (rng() - 0.5) * 200,
        vy: (rng() - 0.5) * 200,
        life: 0.6 + rng() * 0.3,
        born: state.t,
        color: rng() > 0.5 ? '#ffd166' : '#7dd3fc',
      });
    }
    if (state.found.length >= totalDiffs()) {
      state.levelComplete = true;
      spawnConfetti();
    }
    return true;
  }

  function wrongClick(x, y, panel) {
    state.mistakes += 1;
    state.combo = 0;
    state.time = Math.max(0, state.time + state.wrongPenaltyTime);
    state.score = Math.max(0, state.score - state.wrongPenaltyScore);
    state.shake = 0.3;
    state.wrongX = { x, y, panel, born: state.t };
    state.floats.push({ x, y: y - 10, text: '-5s', start: state.t, color: '#ff6b7a', panel });
  }

  function useHint() {
    if (state.hintsLeft <= 0) return false;
    const unfound = currentLevel().diffs.map((d, i) => i).filter(i => !isFound(i));
    if (unfound.length === 0) return false;
    const idx = unfound[Math.floor(rng() * unfound.length)];
    state.hintsLeft -= 1;
    state.hintPulse = { diffIndex: idx, until: state.t + 1.5 };
    state.score = Math.max(0, state.score - state.hintCost);
    state.floats.push({ x: currentLevel().diffs[idx].x, y: currentLevel().diffs[idx].y - 20, text: `-${state.hintCost}`, start: state.t, color: '#fbbf24' });
    return true;
  }

  function spawnConfetti() {
    for (let i = 0; i < 60; i++) {
      state.confetti.push({
        x: rng() * FIELD.width,
        y: -20 - rng() * 100,
        vx: (rng() - 0.5) * 120,
        vy: 60 + rng() * 120,
        rot: rng() * Math.PI * 2,
        vr: (rng() - 0.5) * 4,
        color: ['#ffd166', '#7dd3fc', '#6ee7a8', '#ff6b7a', '#f2c94c'][Math.floor(rng() * 5)],
        life: 3,
        born: state.t,
      });
    }
  }

  function completeLevel() {
    const level = currentLevel();
    const stars = computeStars();
    state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex] || 0, stars);
    state.winStars = stars;
    if (state.levelIndex + 1 > state.unlocked) state.unlocked = state.levelIndex + 2;
    if (state.levelIndex === LEVELS.length - 1) {
      state.totalScore += state.score;
      state.screen = 'complete';
    } else {
      state.totalScore += state.score;
      state.screen = 'win';
    }
    save();
  }

  function computeStars() {
    let s = 1;
    const par = currentLevel().par;
    if (state.time <= par && state.mistakes <= 2 && state.hintsLeft >= 1) s = 3;
    else if (state.time <= par * 1.3 && state.mistakes <= 4) s = 2;
    return s;
  }

  function advanceLevel() {
    if (state.levelIndex < LEVELS.length - 1) {
      state.levelIndex += 1;
      resetLevel();
      state.screen = 'play';
    } else {
      state.screen = 'complete';
    }
  }

  return { state, save, currentLevel, resetLevel, startLevel, foundCount, totalDiffs, isFound, findDiff, wrongClick, useHint, completeLevel, computeStars, advanceLevel };
}
