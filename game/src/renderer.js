import { FIELD, PANELS, PALETTE, FONT, HUD_H } from './config.js';
import { LEVELS } from './levels.js';
import { SCENE_DRAW } from './scenes.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const w = Math.round(window.innerWidth * ratio);
    const h = Math.round(window.innerHeight * ratio);
    canvas.width = w;
    canvas.height = h;
    view.scale = Math.min(w / FIELD.width, h / FIELD.height);
    view.x = (w - FIELD.width * view.scale) / 2;
    view.y = (h - FIELD.height * view.scale) / 2;
  }

  window.__fieldW = FIELD.width;
  window.__fieldH = FIELD.height;

  function tfield() { return { scale: view.scale, x: view.x, y: view.y }; }

  function panelTransform(panelIndex) {
    const p = PANELS;
    const px = panelIndex === 0 ? p.leftX : p.rightX;
    const py = p.top;
    const scale = Math.min(p.width / FIELD.width, p.height / FIELD.height);
    const ox = px + (p.width - FIELD.width * scale) / 2;
    const oy = py + (p.height - FIELD.height * scale) / 2;
    return { px, py, scale, ox, oy, w: p.width, h: p.height };
  }
  window.__panelTransform = panelTransform;

  function text(value, x, y, size, color, align = 'left', weight = '700') {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }

  function roundRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  function drawScenePanel(panelIndex, state, level, t) {
    const tr = panelTransform(panelIndex);
    const changed = panelIndex === 1;
    ctx.save();
    // panel bg
    ctx.fillStyle = PALETTE.panel;
    roundRect(tr.px, tr.py, tr.w, tr.h, 8, PALETTE.panel);
    ctx.beginPath();
    ctx.rect(tr.px, tr.py, tr.w, tr.h);
    ctx.clip();
    ctx.translate(tr.ox, tr.oy);
    ctx.scale(tr.scale, tr.scale);
    // clip to field
    ctx.beginPath();
    ctx.rect(0, 0, FIELD.width, FIELD.height);
    ctx.clip();
    const fn = SCENE_DRAW[level.id];
    if (fn) fn(ctx, changed, t);

    // rings for found
    for (const idx of state.found) {
      const d = level.diffs[idx];
      const ring = state.ringEffects.find(r => r.x === d.x && r.y === d.y);
      const age = ring ? (t - ring.start) : 1;
      const progress = Math.min(1, age / 0.4);
      const radius = d.r + 6 + progress * 10;
      ctx.strokeStyle = PALETTE.ring;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      // checkmark
      if (progress >= 1) {
        ctx.strokeStyle = '#6ee7a8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(d.x - 8, d.y);
        ctx.lineTo(d.x - 2, d.y + 8);
        ctx.lineTo(d.x + 10, d.y - 8);
        ctx.stroke();
      }
    }

    // hint pulse
    if (state.hintPulse && state.hintPulse.until > t) {
      const d = level.diffs[state.hintPulse.diffIndex];
      const age = t - (state.hintPulse.until - 1.5);
      const pulse = 0.5 + 0.5 * Math.sin(age * 8);
      ctx.strokeStyle = `rgba(251,191,36,${0.6 + 0.3 * pulse})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r + 12 + pulse * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(251,191,36,0.12)`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r + 12 + pulse * 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // particles
    for (const part of state.particles) {
      const age = t - part.born;
      if (age < 0 || age > part.life) continue;
      const a = 1 - age / part.life;
      ctx.globalAlpha = a;
      ctx.fillStyle = part.color;
      ctx.beginPath();
      ctx.arc(part.x + part.vx * age, part.y + part.vy * age, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // wrong X
    if (state.wrongX && t - state.wrongX.born < 0.6) {
      const w = state.wrongX;
      if (w.panel === panelIndex) {
        const age = t - w.born;
        const shake = Math.sin(age * 40) * 4 * (1 - age / 0.6);
        ctx.strokeStyle = '#ff6b7a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w.x + shake - 12, w.y - 12);
        ctx.lineTo(w.x + shake + 12, w.y + 12);
        ctx.moveTo(w.x + shake + 12, w.y - 12);
        ctx.lineTo(w.x + shake - 12, w.y + 12);
        ctx.stroke();
      }
    }

    // floating texts
    for (const f of state.floats) {
      const age = t - f.start;
      if (age < 0 || age > 1.2) continue;
      ctx.globalAlpha = 1 - age / 1.2;
      text(f.text, f.x, f.y - age * 40, 22, f.color, 'center', '800');
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // panel label chip (subtle, top-left)
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    roundRect(tr.px + 8, tr.py + 8, 110, 24, 6, 'rgba(0,0,0,0.45)');
    text(panelIndex === 0 ? 'ORIGINAL' : 'FIND CHANGES', tr.px + 14, tr.py + 20, 13, '#fff', 'left', '700');

    // lens
    if (state.lens && state.lensPos.panel === panelIndex) {
      const lp = state.lensPos;
      const tr2 = panelTransform(panelIndex);
      const sx = (lp.x - tr2.ox) / tr2.scale;
      const sy = (lp.y - tr2.oy) / tr2.scale;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, 90, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(lp.x, lp.y);
      ctx.scale(2.4, 2.4);
      ctx.translate(-sx, -sy);
      ctx.beginPath();
      ctx.rect(-FIELD.width, -FIELD.height, FIELD.width * 3, FIELD.height * 3);
      ctx.clip();
      const fn = SCENE_DRAW[level.id];
      if (fn) fn(ctx, changed, t);
      // rings small? skip for lens to keep simple
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, 90, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawHud(state, level) {
    ctx.fillStyle = PALETTE.hud;
    ctx.fillRect(0, 0, FIELD.width, HUD_H);
    // logo
    text('Twinlight Atelier', 16, 20, 20, PALETTE.accent, 'left', '800');
    text('Spot the Difference', 16, 44, 12, PALETTE.muted, 'left');
    // level name
    text(level.name, FIELD.width / 2, 22, 20, PALETTE.text, 'center', '700');
    // found dots
    const total = level.diffs.length;
    const found = state.found.length;
    text(`${found}/${total} found`, FIELD.width / 2, 46, 14, PALETTE.muted, 'center');
    const dotStart = FIELD.width / 2 - (total * 14) / 2;
    for (let i = 0; i < total; i++) {
      ctx.fillStyle = i < found ? PALETTE.good : 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.arc(dotStart + i * 14 + 7, 54, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // timer
    const m = Math.floor(state.time / 60);
    const s = Math.floor(state.time % 60);
    const ts = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    text(ts, FIELD.width - 260, 22, 24, PALETTE.text, 'center', '800');
    text(`par ${Math.floor(level.par / 60)}:${String(level.par % 60).padStart(2, '0')}`, FIELD.width - 260, 46, 12, PALETTE.muted, 'center');
    // score
    text(String(state.score), FIELD.width - 150, 22, 24, PALETTE.accent, 'center', '800');
    text('score', FIELD.width - 150, 46, 12, PALETTE.muted, 'center');
    // hints
    text(`Hints ${state.hintsLeft}`, FIELD.width - 60, 22, 16, PALETTE.text, 'center', '700');
    // buttons
    roundRect(FIELD.width - 40, 10, 30, 30, 6, 'rgba(255,255,255,0.1)');
    text(state.muted ? 'U' : 'M', FIELD.width - 25, 25, 14, PALETTE.text, 'center', '700');
    roundRect(FIELD.width - 40, 46, 30, 22, 6, 'rgba(255,255,255,0.1)');
    text('||', FIELD.width - 25, 57, 12, PALETTE.text, 'center', '700');
  }

  function drawTitle(state, t) {
    // two panels garden behind
    const lvl = LEVELS[0];
    for (let p = 0; p < 2; p++) drawScenePanel(p, { ...state, found: [] }, lvl, t);
    // overlay
    ctx.fillStyle = 'rgba(10,14,30,0.55)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('Twinlight Atelier', FIELD.width / 2, 200, 64, PALETTE.accent, 'center', '800');
    text('Spot the Difference', FIELD.width / 2, 260, 28, PALETTE.text, 'center', '600');
    text('Find every change between the twin scenes.', FIELD.width / 2, 300, 18, PALETTE.muted, 'center');
    // buttons
    const btns = ['Play', 'Levels', 'How to play'];
    for (let i = 0; i < btns.length; i++) {
      roundRect(FIELD.width / 2 - 110, 360 + i * 60, 220, 44, 10, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.25)');
      text(btns[i], FIELD.width / 2, 382 + i * 60, 20, PALETTE.text, 'center', '700');
    }
  }

  function drawMap(state, t) {
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('Level Map', FIELD.width / 2, 40, 32, PALETTE.accent, 'center', '800');
    text(`Total score: ${state.totalScore}`, FIELD.width / 2, 72, 16, PALETTE.muted, 'center');
    const cols = 3;
    for (let i = 0; i < LEVELS.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 120 + col * 360;
      const y = 120 + row * 260;
      const unlocked = i < state.unlocked;
      // card
      roundRect(x, y, 300, 220, 12, unlocked ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.15)');
      // thumbnail: draw scene small
      if (unlocked) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 10, y + 10, 280, 150);
        ctx.clip();
        ctx.translate(x + 10, y + 10);
        const s = 280 / FIELD.width;
        ctx.scale(s, s);
        const fn = SCENE_DRAW[LEVELS[i].id];
        if (fn) fn(ctx, false, 1.0);
        ctx.restore();
      } else {
        text('Locked', x + 150, y + 85, 20, PALETTE.muted, 'center');
      }
      text(LEVELS[i].name, x + 150, y + 180, 16, PALETTE.text, 'center', '700');
      const st = state.stars[i] || 0;
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = k < st ? PALETTE.accent : 'rgba(255,255,255,0.2)';
        ctx.beginPath();
        ctx.arc(x + 120 + k * 30, y + 200, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // back button
    roundRect(40, FIELD.height - 60, 120, 40, 8, 'rgba(255,255,255,0.1)');
    text('Back', 100, FIELD.height - 40, 16, PALETTE.text, 'center');
  }

  function drawWin(state, t) {
    const level = LEVELS[state.levelIndex];
    // show scene dimmed
    for (let p = 0; p < 2; p++) drawScenePanel(p, state, level, t);
    ctx.fillStyle = 'rgba(10,14,30,0.6)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('Level Complete!', FIELD.width / 2, 180, 44, PALETTE.accent, 'center', '800');
    text(level.name, FIELD.width / 2, 225, 22, PALETTE.text, 'center');
    // stars
    for (let k = 0; k < 3; k++) {
      const filled = k < state.winStars;
      ctx.fillStyle = filled ? PALETTE.accent : 'rgba(255,255,255,0.2)';
      ctx.beginPath();
      // star shape simple
      const cx = FIELD.width / 2 - 40 + k * 40;
      const cy = 290;
      ctx.moveTo(cx, cy - 16);
      for (let i = 1; i <= 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 16 : 7;
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }
    text(`Time ${Math.floor(state.time / 60)}:${String(Math.floor(state.time % 60)).padStart(2, '0')}`, FIELD.width / 2, 340, 18, PALETTE.text, 'center');
    text(`Mistakes ${state.mistakes}`, FIELD.width / 2, 365, 18, PALETTE.text, 'center');
    text(`Hints left ${state.hintsLeft}`, FIELD.width / 2, 390, 18, PALETTE.text, 'center');
    text(`Score +${state.score}`, FIELD.width / 2, 415, 18, PALETTE.accent, 'center', '700');
    roundRect(FIELD.width / 2 - 110, 460, 220, 48, 10, 'rgba(255,255,255,0.15)', 'rgba(255,255,255,0.3)');
    text('Next Level', FIELD.width / 2, 484, 20, PALETTE.text, 'center', '700');
    // confetti
    for (const c of state.confetti) {
      const age = t - c.born;
      if (age < 0 || age > c.life) continue;
      const x = c.x + c.vx * age;
      const y = c.y + c.vy * age + 0.5 * 40 * age * age;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(c.rot + c.vr * age);
      ctx.fillStyle = c.color;
      ctx.fillRect(-6, -3, 12, 6);
      ctx.restore();
    }
  }

  function drawComplete(state, t) {
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('All Scenes Complete!', FIELD.width / 2, 200, 48, PALETTE.accent, 'center', '800');
    text(`Total score: ${state.totalScore}`, FIELD.width / 2, 260, 24, PALETTE.text, 'center');
    const stars = state.stars.reduce((a, b) => a + (b || 0), 0);
    text(`Stars: ${stars} / ${LEVELS.length * 3}`, FIELD.width / 2, 300, 20, PALETTE.muted, 'center');
    roundRect(FIELD.width / 2 - 110, 380, 220, 48, 10, 'rgba(255,255,255,0.15)');
    text('Play Again', FIELD.width / 2, 404, 20, PALETTE.text, 'center', '700');
  }

  function drawPaused(state, level, t) {
    for (let p = 0; p < 2; p++) drawScenePanel(p, state, level, t);
    drawHud(state, level);
    ctx.fillStyle = 'rgba(10,14,30,0.6)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('Paused', FIELD.width / 2, 320, 48, PALETTE.text, 'center', '800');
    text('Press P or Esc to resume', FIELD.width / 2, 370, 18, PALETTE.muted, 'center');
  }

  function draw(state, screen, inputObj) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);

    const t = state.t;
    const level = (state.screen === 'play' || state.screen === 'paused' || state.screen === 'win') ? LEVELS[state.levelIndex] : null;

    if (state.screen === 'title') {
      drawTitle(state, t);
    } else if (state.screen === 'map') {
      drawMap(state, t);
    } else if (state.screen === 'complete') {
      drawComplete(state, t);
    } else if (state.screen === 'win') {
      drawWin(state, t);
    } else {
      if (level) {
        drawScenePanel(0, state, level, t);
        drawScenePanel(1, state, level, t);
        drawHud(state, level);
        if (state.screen === 'paused') {
          ctx.fillStyle = 'rgba(10,14,30,0.6)';
          ctx.fillRect(0, 0, FIELD.width, FIELD.height);
          text('Paused', FIELD.width / 2, 320, 48, PALETTE.text, 'center', '800');
          text('Press P or Esc to resume', FIELD.width / 2, 370, 18, PALETTE.muted, 'center');
        }
      }
    }

    // crosshair
    if (state.screen === 'play' && inputObj) {
      const ch = inputObj.crosshair;
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ch.x - 12, ch.y); ctx.lineTo(ch.x + 12, ch.y);
      ctx.moveTo(ch.x, ch.y - 12); ctx.lineTo(ch.x, ch.y + 12);
      ctx.stroke();
    }

    // lens update position from mouse
    if (state.lens && window.__mouse) {
      const m = window.__mouse;
      // determine panel
      let panel = 0;
      if (m.x > PANELS.leftX + PANELS.width) panel = 1;
      state.lensPos = { x: m.x, y: m.y, panel };
    }
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, resize, panelTransform };
}
