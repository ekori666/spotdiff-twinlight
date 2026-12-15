import { FIELD, PANELS, PALETTE, FONT, HUD_H } from './config.js';
import { LEVELS } from './levels.js';
import { SCENE_DRAW, drawScene } from './scenes.js';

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
    // Uniform scale: fit panel width so scene elements and rings stay circular.
    const scale = p.width / FIELD.width;
    // Vertical offset centres the 720-tall field inside the (taller) panel.
    const oy = Math.round(py + (p.height - FIELD.height * scale) / 2);
    return { px, py, scaleX: scale, scaleY: scale, ox: px, oy, w: p.width, h: p.height, scale };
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
    ctx.scale(tr.scaleX, tr.scaleY);
    // No inner field clip: backgrounds extend vertically to fill the panel.
    drawScene(ctx, level.id, changed, t);

    // rings for found
    for (const idx of state.found) {
      const d = level.diffs[idx];
      const ring = state.ringEffects.find(r => r.x === d.x && r.y === d.y);
      const age = ring ? (t - ring.start) : 1;
      const progress = Math.min(1, age / 0.4);
      const baseR = Math.min(42, Math.max(34, d.r > 40 ? 40 : d.r + 8));
      const radius = baseR + (1 - progress) * 8;
      // outer white ring
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(d.x, d.y, radius + 3, 0, Math.PI * 2);
      ctx.stroke();
      // inner green ring
      ctx.strokeStyle = '#6ee7a8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      // check badge
      if (progress >= 1) {
        ctx.fillStyle = '#6ee7a8';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0b1020';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(d.x - 5, d.y);
        ctx.lineTo(d.x - 1, d.y + 5);
        ctx.lineTo(d.x + 6, d.y - 5);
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
    if (state.wrongX && t - state.wrongX.born < 0.7) {
      const w = state.wrongX;
      if (w.panel === panelIndex) {
        const age = t - w.born;
        const shake = Math.sin(age * 40) * 5 * (1 - age / 0.7);
        ctx.strokeStyle = '#ff6b7a';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w.x + shake - 16, w.y - 16);
        ctx.lineTo(w.x + shake + 16, w.y + 16);
        ctx.moveTo(w.x + shake + 16, w.y - 16);
        ctx.lineTo(w.x + shake - 16, w.y + 16);
        ctx.stroke();
        // circle
        ctx.strokeStyle = 'rgba(255,107,122,0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w.x + shake, w.y, 22, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // floating texts
    for (const f of state.floats) {
      if (f.panel !== undefined && f.panel !== panelIndex) continue;
      const age = t - f.start;
      if (age < 0 || age > 1.2) continue;
      ctx.globalAlpha = 1 - age / 1.2;
      ctx.font = `900 32px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(0,0,0,0.85)';
      ctx.strokeText(f.text, f.x, f.y - age * 40);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y - age * 40);
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // panel label chip (A/B, top-left)
    roundRect(tr.px + 8, tr.py + 8, 46, 26, 6, 'rgba(0,0,0,0.55)');
    text(panelIndex === 0 ? 'A' : 'B', tr.px + 31, tr.py + 21, 16, '#fff', 'center', '800');
    // panel name label (top-centre, always visible)
    const pname = panelIndex === 0 ? 'ORIGINAL' : 'WITH 11 DIFFERENCES';
    const pw = panelIndex === 0 ? 110 : 180;
    roundRect(tr.px + (tr.w - pw) / 2, tr.py + 8, pw, 24, 6, '#0b1020', '#ffffff');
    text(pname, tr.px + tr.w / 2, tr.py + 20, 12, '#ffffff', 'center', '800');

    // lens
    if (state.lens && state.lensPos.panel === panelIndex) {
      const lp = state.lensPos;
      const tr2 = panelTransform(panelIndex);
      const sx = (lp.x - tr2.ox) / tr2.scaleX;
      const sy = (lp.y - tr2.oy) / tr2.scaleY;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, 60, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(lp.x, lp.y);
      ctx.scale(2.0, 2.0);
      ctx.translate(-sx, -sy);
      ctx.beginPath();
      ctx.rect(-FIELD.width, -FIELD.height, FIELD.width * 3, FIELD.height * 3);
      ctx.clip();
      drawScene(ctx, level.id, changed, t);
      // rings small? skip for lens to keep simple
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, 60, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawHud(state, level) {
    ctx.fillStyle = PALETTE.hud;
    ctx.fillRect(0, 0, FIELD.width, HUD_H);
    const total = level.diffs.length;
    const found = state.found.length;
    const remaining = total - found;
    // left title
    text('Lantern Market', 16, 16, 14, PALETTE.accent, 'left', '800');
    text('Spot the Difference', 16, 34, 10, PALETTE.muted, 'left');
    // centre-top HUGE remaining count
    const bigText = found === 0 ? `${total} TO FIND` : `${remaining} LEFT`;
    text(bigText, FIELD.width / 2, 24, 40, '#ffffff', 'center', '900');
    // right: timer + score (top)
    const m = Math.floor(state.time / 60);
    const s = Math.floor(state.time % 60);
    const ts = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    text(ts, FIELD.width - 330, 18, 22, PALETTE.text, 'center', '800');
    text('time', FIELD.width - 330, 40, 10, PALETTE.muted, 'center');
    text(String(state.score), FIELD.width - 230, 18, 22, PALETTE.accent, 'center', '800');
    text('score', FIELD.width - 230, 40, 10, PALETTE.muted, 'center');
    // bottom row chips
    roundRect(16, 40, 250, 20, 10, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.2)');
    text(`Level ${state.levelIndex + 1} — ${level.name}`, 141, 50, 12, PALETTE.text, 'center', '700');
    roundRect(276, 40, 90, 20, 10, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.2)');
    text(`Found ${found}/${total}`, 321, 50, 12, PALETTE.text, 'center', '700');
    roundRect(FIELD.width - 170, 40, 120, 20, 10, 'rgba(251,191,36,0.15)', 'rgba(251,191,36,0.4)');
    text(`Hint (${state.hintsLeft}) · −150`, FIELD.width - 110, 50, 12, PALETTE.hint, 'center', '700');
    // buttons (safe margin from right edge)
    const bx = FIELD.width - 46;
    roundRect(bx, 6, 30, 26, 6, 'rgba(255,255,255,0.1)');
    text(state.muted ? 'U' : 'M', bx + 15, 19, 13, PALETTE.text, 'center', '700');
    roundRect(bx, 38, 30, 20, 6, 'rgba(255,255,255,0.1)');
    text('||', bx + 15, 48, 11, PALETTE.text, 'center', '700');
    // progress bar (full width) at bottom of HUD
    const barY = HUD_H - 6;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(0, barY, FIELD.width, 6);
    ctx.fillStyle = PALETTE.good;
    ctx.fillRect(0, barY, FIELD.width * (found / total), 6);
  }

  function drawTitle(state, t) {
    // two panels night market behind
    const lvl = LEVELS[0];
    for (let p = 0; p < 2; p++) drawScenePanel(p, { ...state, found: [], screen: 'play' }, lvl, t);
    // HUD visible around card
    drawHud({ ...state, found: [], levelIndex: 0, screen: 'play', time: 0, score: 0, hintsLeft: 3 }, lvl);
    // dim overlay (below HUD only, so HUD stays full brightness)
    ctx.fillStyle = 'rgba(10,14,30,0.5)';
    ctx.fillRect(0, HUD_H, FIELD.width, FIELD.height - HUD_H);
    // intro card
    const cardW = 600;
    const cardH = 470;
    const cardX = Math.round((FIELD.width - cardW) / 2);
    const cardY = 160;
    roundRect(cardX, cardY, cardW, cardH, 16, 'rgba(20,14,30,0.62)', 'rgba(255,255,255,0.28)');
    const cx = FIELD.width / 2;
    text('Lantern Market', cx, cardY + 46, 40, PALETTE.accent, 'center', '900');
    text('SPOT THE DIFFERENCE · 6 SCENES · 66 DIFFERENCES', cx, cardY + 86, 13, PALETTE.text, 'center', '700');
    // world text (two lines)
    text('The festival stalls hang twin pictures side by side,', cx, cardY + 118, 13, PALETTE.muted, 'center');
    text('and one has been tampered with. Find every change', cx, cardY + 138, 13, PALETTE.muted, 'center');
    text('before the lanterns burn down.', cx, cardY + 156, 13, PALETTE.muted, 'center');
    const rules = [
      'Click a difference on either panel.',
      'Wrong click: +5 seconds.',
      'Hint (3 per level): costs 150 points.',
      'Quick finds build a combo.',
      '11 differences per scene, 66 in all.',
    ];
    let ry = cardY + 172;
    for (const r of rules) {
      text('• ' + r, cx, ry, 13, PALETTE.text, 'center');
      ry += 22;
    }
    text('Every difference is fair: removed, recoloured,', cx, ry + 6, 12, PALETTE.hint, 'center', '700');
    text('moved, resized, flipped or added.', cx, ry + 22, 12, PALETTE.hint, 'center', '700');
    // start button
    const btnY = cardY + 312;
    roundRect(cx - 130, btnY, 260, 44, 12, 'rgba(255,209,102,0.25)', 'rgba(255,209,102,0.6)');
    text('Open the night market', cx, btnY + 22, 16, PALETTE.accent, 'center', '800');
    // level-select pills below button
    const pillW = 150, pillH = 32, gap = 10;
    const pillsPerRow = 3;
    const rowW = pillsPerRow * pillW + (pillsPerRow - 1) * gap;
    const startX = (FIELD.width - rowW) / 2;
    const pillY0 = btnY + 60;
    text('Mouse/touch · H hint · P pause · arrows+Enter keyboard · magnifier', cx, pillY0 + 2 * (pillH + gap) + 12, 10, PALETTE.muted, 'center');
    for (let i = 0; i < LEVELS.length; i++) {
      const col = i % pillsPerRow;
      const row = Math.floor(i / pillsPerRow);
      const px = startX + col * (pillW + gap);
      const py = pillY0 + row * (pillH + gap);
      const unlocked = i < state.unlocked;
      const current = i === state.levelIndex;
      roundRect(px, py, pillW, pillH, 8, current ? 'rgba(255,209,102,0.3)' : 'rgba(255,255,255,0.1)', current ? 'rgba(255,209,102,0.7)' : 'rgba(255,255,255,0.2)');
      text(LEVELS[i].name, px + pillW / 2, py + pillH / 2, 11, unlocked ? PALETTE.text : PALETTE.muted, 'center', '700');
    }
  }

  function drawMap(state, t) {
    // bright gradient background
    const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
    g.addColorStop(0, '#1a3a5a');
    g.addColorStop(0.5, '#2a4a6a');
    g.addColorStop(1, '#0f2a40');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    // pattern dots
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 80; i++) {
      ctx.beginPath();
      ctx.arc((i * 97) % FIELD.width, (i * 53) % FIELD.height, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    text('Level Map', FIELD.width / 2, 40, 32, PALETTE.accent, 'center', '800');
    text('6 scenes · 66 differences in all', FIELD.width / 2, 62, 14, PALETTE.muted, 'center');
    // total score chip
    roundRect(FIELD.width / 2 - 90, 74, 180, 28, 14, 'rgba(0,0,0,0.35)', 'rgba(255,255,255,0.2)');
    text(`Total score: ${state.totalScore}`, FIELD.width / 2, 88, 14, PALETTE.text, 'center', '700');
    const cols = 3;
    for (let i = 0; i < LEVELS.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 120 + col * 360;
      const y = 120 + row * 260;
      const unlocked = i < state.unlocked;
      // card
      roundRect(x, y, 300, 220, 12, unlocked ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)', 'rgba(255,255,255,0.2)');
      // thumbnail
      if (unlocked) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 10, y + 10, 280, 150);
        ctx.clip();
        ctx.translate(x + 10, y + 10);
        const s = 280 / FIELD.width;
        ctx.scale(s, s);
        drawScene(ctx, LEVELS[i].id, false, 1.0);
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(x + 10, y + 10, 280, 150);
        text('Locked', x + 150, y + 85, 20, PALETTE.muted, 'center');
      }
      text(LEVELS[i].name, x + 150, y + 180, 16, PALETTE.text, 'center', '700');
      const st = state.stars[i] || 0;
      for (let k = 0; k < 3; k++) {
        const filled = k < st;
        ctx.fillStyle = filled ? PALETTE.accent : 'rgba(255,255,255,0.2)';
        const cx = x + 120 + k * 30;
        const cy = y + 200;
        // star shape
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10);
        for (let j = 1; j <= 10; j++) {
          const a = (j * Math.PI) / 5 - Math.PI / 2;
          const r = j % 2 === 0 ? 10 : 4;
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
      }
    }
    // back button
    roundRect(40, FIELD.height - 60, 120, 40, 8, 'rgba(255,255,255,0.12)');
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
