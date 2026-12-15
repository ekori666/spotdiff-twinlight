import { LEVELS } from './levels.js';

export function stageShot(name, stateObj) {
  const { state } = stateObj;
  const S = state;
  S.shot = name;
  S.t = 12.34;
  S.frozenT = 12.34;
  // default no lens
  S.lens = false;

  if (name === 'cover') {
    S.levelIndex = 0;
    S.found = [0, 1, 2];
    S.time = 72;
    S.score = 1240;
    S.hintsLeft = 2;
    S.mistakes = 1;
    S.combo = 2;
    S.lastFind = 70;
    S.screen = 'play';
    const lvl = LEVELS[0];
    S.ringEffects = S.found.map(i => ({ x: lvl.diffs[i].x, y: lvl.diffs[i].y, start: S.t - 1, combo: 1 }));
    S.floats = [{ x: lvl.diffs[2].x, y: lvl.diffs[2].y - 20, text: '+350', start: S.t - 0.5, color: '#6ee7a8' }];
    S.particles = [];
  } else if (name === 'kitchen') {
    S.levelIndex = 1;
    S.found = [0, 1, 2, 3];
    S.time = 58;
    S.score = 1560;
    S.hintsLeft = 2;
    S.mistakes = 0;
    S.screen = 'play';
    const lvl = LEVELS[1];
    S.ringEffects = S.found.map(i => ({ x: lvl.diffs[i].x, y: lvl.diffs[i].y, start: S.t - 1, combo: 1 }));
    S.lens = true;
    S.lensPos = { x: 1020, y: 160, panel: 1 };
  } else if (name === 'market') {
    S.levelIndex = 3;
    S.found = [0, 1];
    S.time = 44;
    S.score = 980;
    S.hintsLeft = 3;
    S.mistakes = 1;
    S.screen = 'play';
    const lvl = LEVELS[3];
    S.ringEffects = S.found.map(i => ({ x: lvl.diffs[i].x, y: lvl.diffs[i].y, start: S.t - 1, combo: 1 }));
    S.wrongX = { x: 620, y: 300, panel: 1, born: S.t - 0.3 };
    S.floats = [{ x: 620, y: 285, text: '-5s', start: S.t - 0.3, color: '#ff6b7a' }];
  } else if (name === 'map') {
    S.screen = 'map';
    S.unlocked = 6;
    S.stars = [3, 2, 3, 2, 3, 1];
    S.totalScore = 8420;
  } else {
    // default start
    S.screen = 'title';
  }
  return { screen: S.screen };
}
