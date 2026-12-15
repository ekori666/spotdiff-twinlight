import { LEVELS } from './levels.js';

export function stageShot(name, stateObj) {
  const { state } = stateObj;
  const S = state;
  S.shot = name;
  S.t = 12.34;
  S.frozenT = 12.34;
  S.lens = false;

  if (name === 'cover') {
    S.levelIndex = 0;
    S.found = [];
    S.time = 0;
    S.score = 0;
    S.hintsLeft = 3;
    S.mistakes = 0;
    S.combo = 0;
    S.lastFind = -999;
    S.screen = 'title';
    S.unlocked = 1;
    const lvl = LEVELS[0];
    S.ringEffects = [];
    S.floats = [];
    S.particles = [];
  } else if (name === 'market') {
    S.levelIndex = 0;
    S.found = [0, 1, 2];
    S.time = 44;
    S.score = 980;
    S.hintsLeft = 3;
    S.mistakes = 1;
    S.screen = 'play';
    const lvl = LEVELS[0];
    S.ringEffects = S.found.map(i => ({ x: lvl.diffs[i].x, y: lvl.diffs[i].y, start: S.t - 1, combo: 1 }));
    S.wrongX = { x: 1000, y: 200, panel: 1, born: S.t - 0.3 };
    S.floats = [{ x: 1000, y: 156, text: '+5s', start: S.t - 0.3, color: '#ff3b4a', panel: 1 }];
  } else if (name === 'garden') {
    S.levelIndex = 1;
    S.found = [0, 1, 2, 3];
    S.time = 58;
    S.score = 1560;
    S.hintsLeft = 2;
    S.mistakes = 0;
    S.screen = 'play';
    const lvl = LEVELS[1];
    S.ringEffects = S.found.map(i => ({ x: lvl.diffs[i].x, y: lvl.diffs[i].y, start: S.t - 1, combo: 1 }));
    S.lens = false;
    S.hintPulse = { diffIndex: 6, until: S.t + 10 };
  } else if (name === 'map') {
    S.screen = 'map';
    S.unlocked = 6;
    S.stars = [3, 2, 3, 2, 3, 1];
    S.totalScore = 8420;
  } else {
    S.screen = 'title';
  }
  return { screen: S.screen };
}
