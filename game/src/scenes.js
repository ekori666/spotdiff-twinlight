// Six handcrafted scenes. Each draw function paints a dense 1280x720 illustration into ctx.
// `changed` selects the altered panel (right); `t` is the shared, frozen-for-shots idle phase.
// Differences are real visual changes embedded in the drawing, listed in LEVELS (data/levels.js).

import { FIELD } from './config.js';

export const SCENE_IDS = ['garden', 'kitchen', 'beach', 'market', 'library', 'aquarium'];

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const s of stops) g.addColorStop(s[0], s[1]);
  return g;
}

function rr(ctx, x, y, w, h, r, fill, stroke) {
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

function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
}

function text(ctx, s, x, y, size, color, align = 'left', weight = 'bold') {
  ctx.font = `${weight} ${size}px "Trebuchet MS", system-ui, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

// ---------- helpers for repeated props ----------

function drawPlant(ctx, x, y, size, hue) {
  // pot
  ctx.fillStyle = '#8b5a3c';
  ctx.fillRect(x - size * 0.35, y, size * 0.7, size * 0.45);
  ctx.fillStyle = '#6b4028';
  ctx.fillRect(x - size * 0.4, y - 4, size * 0.8, 6);
  // leaves
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    ctx.fillStyle = hue;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * size * 0.35, y - size * 0.25 + Math.sin(a) * size * 0.2, size * 0.28, size * 0.16, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#2d7a3e';
  circle(ctx, x, y - size * 0.3, size * 0.18, '#2d7a3e');
}

function drawTable(ctx, x, y, w) {
  ctx.fillStyle = '#d9a066';
  rr(ctx, x, y, w, 14, 4, '#d9a066');
  ctx.fillStyle = '#a06a3a';
  ctx.fillRect(x + 6, y + 14, 6, 34);
  ctx.fillRect(x + w - 12, y + 14, 6, 34);
}

function drawChair(ctx, x, y, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, 26, 12, 3, color);
  ctx.fillRect(x, y - 22, 4, 22);
  ctx.fillRect(x + 22, y - 22, 4, 22);
}

function drawLantern(ctx, x, y, color, lit, t) {
  const sway = Math.sin(t * 1.2 + x * 0.01) * 2;
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y - 20);
  ctx.lineTo(x + sway * 0.3, y);
  ctx.stroke();
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(x - 3 + sway * 0.3, y - 2, 6, 4);
  if (lit) {
    const g = ctx.createRadialGradient(x + sway * 0.3, y + 8, 2, x + sway * 0.3, y + 8, 28);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 28 + sway * 0.3, y - 20, 56, 56);
    ctx.fillStyle = color;
    circle(ctx, x + sway * 0.3, y + 8, 6, color);
  } else {
    ctx.fillStyle = '#555';
    circle(ctx, x + sway * 0.3, y + 8, 6, '#555');
  }
}

// ---------- scene: garden ----------
function drawGarden(ctx, changed, t) {
  // sky (extended to top)
  ctx.fillStyle = grad(ctx, 0, -320, 0, 360, [[0, '#6fb8ff'], [0.6, '#a8d8ff'], [1, '#d8eeff']]);
  ctx.fillRect(0, -320, FIELD.width, 680);
  // sun
  ctx.fillStyle = 'rgba(255,220,120,0.5)';
  circle(ctx, 1180, 80, 50, 'rgba(255,220,120,0.5)');
  ctx.fillStyle = '#ffd166';
  circle(ctx, 1180, 80, 34, '#ffd166');
  // clouds (extended to top)
  for (let i = 0; i < 8; i++) {
    const cx = 80 + i * 160 + Math.sin(t * 0.1 + i) * 10;
    const cy = -120 + (i % 4) * 90 + Math.cos(t * 0.12 + i) * 8;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    circle(ctx, cx, cy, 26, 'rgba(255,255,255,0.85)');
    circle(ctx, cx + 28, cy - 8, 32, 'rgba(255,255,255,0.85)');
    circle(ctx, cx + 60, cy, 26, 'rgba(255,255,255,0.85)');
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    circle(ctx, cx + 14, cy + 18, 18, 'rgba(255,255,255,0.5)');
  }
  // ground/terrace (extended to bottom)
  ctx.fillStyle = '#5e8050';
  ctx.fillRect(0, 360, FIELD.width, FIELD.height + 320);
  // grass texture
  ctx.fillStyle = '#6b8e5a';
  for (let i = 0; i < 180; i++) {
    ctx.fillRect((i * 71) % FIELD.width, 360 + (i * 37) % (FIELD.height + 280), 2, 6);
  }
  ctx.fillStyle = '#8fae7a';
  ctx.fillRect(0, 360, FIELD.width, 24);
  // stone path
  ctx.fillStyle = '#c9b89a';
  ctx.beginPath();
  ctx.moveTo(520, 360);
  ctx.lineTo(760, 360);
  ctx.lineTo(820, 720 + 320);
  ctx.lineTo(460, 720 + 320);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let i = 0; i < 12; i++) ctx.fillRect(500 + i * 26, 380 + i * 28, 30, 4);
  // back fence
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(0, 348, FIELD.width, 12);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = i % 2 ? '#8b6a4a' : '#6b4a2a';
    ctx.fillRect(10 + i * 32, 300, 6, 48);
  }
  // trees
  function drawTree(tx, ty, size) {
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(tx - size * 0.12, ty, size * 0.24, size * 0.9);
    ctx.fillStyle = '#2d7a3e';
    circle(ctx, tx, ty - size * 0.2, size * 0.45, '#2d7a3e');
    ctx.fillStyle = '#3fa34d';
    circle(ctx, tx - size * 0.25, ty - size * 0.35, size * 0.3, '#3fa34d');
    circle(ctx, tx + size * 0.25, ty - size * 0.3, size * 0.32, '#3fa34d');
    ctx.fillStyle = '#1f5a2e';
    circle(ctx, tx, ty - size * 0.5, size * 0.22, '#1f5a2e');
  }
  drawTree(60, 230, 120);
  drawTree(1220, 240, 130);
  drawTree(1100, 300, 90);
  // bushes
  for (let i = 0; i < 8; i++) {
    const bx = 40 + i * 150;
    const by = 355;
    ctx.fillStyle = '#2d7a3e';
    circle(ctx, bx, by, 18, '#2d7a3e');
    circle(ctx, bx + 14, by - 6, 14, '#3fa34d');
    circle(ctx, bx - 12, by - 4, 12, '#3fa34d');
  }
  // flower beds
  for (let i = 0; i < 6; i++) {
    const fx = 200 + i * 170;
    const fy = 350;
    ctx.fillStyle = '#6b4028';
    rr(ctx, fx, fy, 60, 16, 4, '#6b4028');
    const fcols = ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8'];
    for (let j = 0; j < 4; j++) {
      ctx.fillStyle = fcols[j];
      circle(ctx, fx + 8 + j * 14, fy + 4, 5, fcols[j]);
    }
  }
  // stepping stones on path
  ctx.fillStyle = '#b8a88a';
  for (let i = 0; i < 9; i++) {
    const sx = 640 + (i % 3 - 1) * 40;
    const sy = 380 + i * 36;
    circle(ctx, sx, sy, 16 + (i % 2) * 4, '#b8a88a');
    ctx.fillStyle = '#9a8a6a';
    circle(ctx, sx - 4, sy - 3, 6, '#9a8a6a');
    ctx.fillStyle = '#b8a88a';
  }
  // extra bushes along bottom
  for (let i = 0; i < 10; i++) {
    const bx = 30 + i * 125;
    const by = 690;
    ctx.fillStyle = '#2d7a3e';
    circle(ctx, bx, by, 22, '#2d7a3e');
    circle(ctx, bx + 16, by - 8, 16, '#3fa34d');
    circle(ctx, bx - 14, by - 6, 14, '#3fa34d');
  }
  // fence detail (vertical slats already; add top rail)
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(0, 296, FIELD.width, 6);
  // awning (diff 0 colour)
  const awningColor = '#e05a4a';
  ctx.fillStyle = awningColor;
  ctx.fillRect(80, 120, 420, 70);
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(80 + i * 60, 120, 30, 70);
  }
  ctx.fillStyle = '#fff';
  text(ctx, 'CAFE', 290, 155, 30, '#fff', 'center');
  // building
  ctx.fillStyle = '#f2e6d0';
  ctx.fillRect(80, 190, 420, 200);
  // roof
  ctx.fillStyle = '#c94a4a';
  ctx.beginPath();
  ctx.moveTo(60, 190); ctx.lineTo(290, 120); ctx.lineTo(520, 190); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a03a3a';
  for (let i = 0; i < 8; i++) ctx.fillRect(70 + i * 55, 175, 40, 15);
  // windows with shutters
  ctx.fillStyle = '#a8d8ff';
  for (let i = 0; i < 4; i++) {
    const wx = 100 + i * 95;
    rr(ctx, wx, 210, 70, 90, 6, '#a8d8ff');
    ctx.fillStyle = '#5a4a3a';
    ctx.fillRect(wx - 8, 210, 8, 90);
    ctx.fillRect(wx + 70, 210, 8, 90);
    ctx.fillStyle = '#a8d8ff';
  }
  // trellis attached to ground (replaces floating window)
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(520, 290, 12, 100);
  ctx.fillRect(650, 290, 12, 100);
  ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(520, 300 + i * 16); ctx.lineTo(662, 300 + i * 16); ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(532 + i * 16, 290); ctx.lineTo(532 + i * 16, 390); ctx.stroke();
  }
  // vines
  ctx.fillStyle = '#3fa34d';
  for (let i = 0; i < 5; i++) circle(ctx, 540 + i * 28, 300 + (i % 3) * 20, 10, '#3fa34d');
  // door
  ctx.fillStyle = '#6b4a2a';
  rr(ctx, 560, 290, 80, 100, 6, '#6b4a2a');
  ctx.fillStyle = '#ffd166';
  circle(ctx, 625, 340, 5, '#ffd166');
  // planters under windows
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#8b5a3c';
    rr(ctx, 95 + i * 95, 300, 80, 18, 4, '#8b5a3c');
    ctx.fillStyle = '#3fa34d';
    for (let j = 0; j < 3; j++) circle(ctx, 110 + i * 95 + j * 24, 298, 7, '#3fa34d');
  }
  // string lights
  for (let i = 0; i < 12; i++) {
    const x = 120 + i * 40 + Math.sin(t * 0.5 + i) * 2;
    const y = 95 + Math.sin(t * 0.7 + i * 0.6) * 3;
    const lit = !(changed && i === 5); // diff: bulb 5 unlit on changed
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    if (i > 0) { ctx.beginPath(); ctx.moveTo(120 + (i - 1) * 40, 95); ctx.lineTo(x, y); ctx.stroke(); }
    circle(ctx, x, y, 5, lit ? '#ffd166' : '#555');
    if (lit) { ctx.fillStyle = 'rgba(255,209,102,0.35)'; circle(ctx, x, y, 11, 'rgba(255,209,102,0.35)'); }
  }
  // menu board
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(230, 175, 4, 40);
  ctx.fillStyle = '#fff';
  rr(ctx, 200, 140, 90, 50, 6, '#fff');
  text(ctx, 'MENU', 245, 155, 14, '#333', 'center', '800');
  text(ctx, '5', 245, 175, 12, '#e05a4a', 'center', '700');
  // bicycle
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  circle(ctx, 520, 380, 18, null);
  ctx.stroke();
  circle(ctx, 560, 380, 18, null);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(520, 380); ctx.lineTo(540, 350); ctx.lineTo(560, 380); ctx.stroke();
  ctx.fillStyle = '#e05a4a';
  ctx.fillRect(535, 345, 30, 8);
  // parasols over tables (bigger)
  for (let i = 0; i < 3; i++) {
    const px = 810 + i * 150;
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px, 430); ctx.lineTo(px, 370); ctx.stroke();
    ctx.fillStyle = i % 2 ? '#4a6fa5' : '#e05a4a';
    ctx.beginPath();
    ctx.moveTo(px - 75, 370); ctx.quadraticCurveTo(px, 320, px + 75, 370); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for (let k = 0; k < 4; k++) ctx.fillRect(px - 55 + k * 28, 345, 16, 24);
  }
  // tables (diff: changed has one fewer table)
  const tables = changed ? 2 : 3;
  for (let i = 0; i < tables; i++) drawTable(ctx, 750 + i * 150, 415, 130);
  // chairs
  for (let i = 0; i < tables; i++) {
    drawChair(ctx, 775 + i * 150, 405, '#4a6fa5');
    drawChair(ctx, 830 + i * 150, 405, '#4a6fa5');
  }
  // plants (diff: one pot moved)
  drawPlant(ctx, 700, 400, 70, '#3fa34d');
  drawPlant(ctx, changed ? 920 : 880, 395, 60, '#2d8a3c');
  drawPlant(ctx, 1080, 410, 80, '#4bb05a');
  // cat (diff colour) - sitting silhouette with ears, tail
  const catColor = changed ? '#9aa0a6' : '#e08a3c';
  ctx.fillStyle = catColor;
  // body
  ctx.beginPath();
  ctx.ellipse(995, 485, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // head
  circle(ctx, 1025, 468, 14, catColor);
  // ears
  ctx.beginPath(); ctx.moveTo(1013, 458); ctx.lineTo(1018, 442); ctx.lineTo(1026, 458); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1024, 458); ctx.lineTo(1030, 442); ctx.lineTo(1036, 458); ctx.fill();
  // inner ears
  ctx.fillStyle = changed ? '#c0c0c0' : '#f2a06a';
  ctx.beginPath(); ctx.moveTo(1016, 456); ctx.lineTo(1019, 446); ctx.lineTo(1023, 456); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1027, 456); ctx.lineTo(1030, 446); ctx.lineTo(1033, 456); ctx.fill();
  ctx.fillStyle = catColor;
  // legs
  ctx.fillRect(978, 495, 6, 14);
  ctx.fillRect(1000, 495, 6, 14);
  // tail curling up
  ctx.strokeStyle = catColor; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(970, 485);
  ctx.quadraticCurveTo(955, 470, 960, 450);
  ctx.quadraticCurveTo(965, 435, 980, 440);
  ctx.stroke();
  // eyes
  ctx.fillStyle = '#1a1a1a';
  circle(ctx, 1020, 466, 2, '#1a1a1a');
  circle(ctx, 1030, 466, 2, '#1a1a1a');
  // bird on roof (diff: present only original)
  if (!changed) {
    ctx.fillStyle = '#2b2b2b';
    circle(ctx, 470, 100, 8, '#2b2b2b');
    ctx.fillRect(462, 98, 16, 4);
  }
  // birds drifting (identical both)
  for (let i = 0; i < 4; i++) {
    const bx = 600 + i * 120 + Math.sin(t * 0.4 + i) * 40;
    const by = 60 + Math.cos(t * 0.6 + i) * 20;
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by);
    ctx.quadraticCurveTo(bx, by - 6, bx + 8, by);
    ctx.stroke();
  }
  // awning sign price tag (diff number/letter)
  ctx.fillStyle = '#fff';
  rr(ctx, 230, 175, 40, 26, 4, '#fff');
  text(ctx, changed ? '8' : '5', 250, 188, 18, '#e05a4a', 'center');
  // foreground props: cups
  for (let i = 0; i < tables; i++) {
    ctx.fillStyle = '#fff';
    circle(ctx, 785 + i * 150, 418, 7, '#fff');
    ctx.fillStyle = '#8b5a3c';
    circle(ctx, 785 + i * 150, 418, 4, '#8b5a3c');
    // chair people silhouettes
    ctx.fillStyle = 'rgba(40,30,20,0.7)';
    circle(ctx, 790 + i * 150, 395, 8, 'rgba(40,30,20,0.7)');
    ctx.fillRect(784 + i * 150, 395, 12, 18);
  }
  // extra planters along path
  for (let i = 0; i < 3; i++) {
    drawPlant(ctx, 600 + i * 120, 470, 60, '#3fa34d');
  }
  // midground: cafe window contents + curtains
  for (let i = 0; i < 4; i++) {
    const wx = 100 + i * 95;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(wx + 6, 216, 58, 84);
    ctx.fillStyle = 'rgba(200,80,80,0.5)';
    ctx.fillRect(wx + 6, 216, 14, 84);
    ctx.fillRect(wx + 50, 216, 14, 84);
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(wx + 20, 280, 40, 6);
    ctx.fillStyle = '#3fa34d';
    circle(ctx, wx + 30, 278, 8, '#3fa34d');
    circle(ctx, wx + 50, 276, 7, '#2d7a3e');
  }
  // fence flowers
  for (let i = 0; i < 40; i++) {
    if (i % 3 === 0) {
      const fx = 10 + i * 32 + 3;
      const fy = 296;
      ctx.fillStyle = ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8'][i % 4];
      circle(ctx, fx, fy - 6, 4, ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8'][i % 4]);
      ctx.fillStyle = '#2d7a3e';
      ctx.fillRect(fx - 1, fy - 4, 2, 4);
    }
  }
  // bottom grass density: bushes + grass tufts
  for (let i = 0; i < 16; i++) {
    const bx = 20 + i * 80;
    const by = 620 + (i % 3) * 20;
    ctx.fillStyle = '#2d7a3e';
    circle(ctx, bx, by, 16 + (i % 3) * 4, '#2d7a3e');
    ctx.fillStyle = '#3fa34d';
    circle(ctx, bx + 10, by - 6, 10, '#3fa34d');
  }
  for (let i = 0; i < 60; i++) {
    const gx = (i * 47) % FIELD.width;
    const gy = 380 + (i * 31) % 320;
    ctx.fillStyle = '#6b8e5a';
    ctx.fillRect(gx, gy, 2, 8);
    ctx.fillStyle = '#8fae7a';
    ctx.fillRect(gx + 2, gy + 2, 2, 6);
  }
  // flower beds bottom
  for (let i = 0; i < 8; i++) {
    const fx = 60 + i * 150;
    const fy = 600 + (i % 2) * 30;
    ctx.fillStyle = '#6b4028';
    rr(ctx, fx, fy, 90, 18, 4, '#6b4028');
    const fcols = ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8', '#6ee7a8'];
    for (let j = 0; j < 6; j++) {
      ctx.fillStyle = fcols[(i + j) % fcols.length];
      circle(ctx, fx + 8 + j * 14, fy + 5, 5, fcols[(i + j) % fcols.length]);
    }
  }
  // picnic blanket
  ctx.fillStyle = '#e05a4a';
  rr(ctx, 900, 620, 180, 90, 8, '#e05a4a');
  ctx.fillStyle = '#fff';
  ctx.fillRect(900, 660, 180, 6);
  ctx.fillRect(980, 620, 6, 90);
  // watering can
  ctx.fillStyle = '#4a6fa5';
  rr(ctx, 1120, 640, 40, 30, 6, '#4a6fa5');
  ctx.fillStyle = '#3a5a8a';
  ctx.fillRect(1155, 630, 6, 20);
  ctx.fillRect(1155, 628, 20, 6);
  // stepping stones extra
  ctx.fillStyle = '#b8a88a';
  for (let i = 0; i < 6; i++) {
    circle(ctx, 520 + i * 30, 420 + i * 40, 14, '#b8a88a');
  }
}

// ---------- scene: kitchen ----------
function drawKitchen(ctx, changed, t) {
  // wall with tiles (extended to top)
  ctx.fillStyle = grad(ctx, 0, -320, 0, 320, [[0, '#f7e9d3'], [1, '#e8d4b0']]);
  ctx.fillRect(0, -320, FIELD.width, 640);
  // tile pattern
  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  for (let y = -320; y < 320; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(FIELD.width, y); ctx.stroke();
  }
  for (let x = 0; x < FIELD.width; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, -320); ctx.lineTo(x, 320); ctx.stroke();
  }
  // wainscot
  ctx.fillStyle = '#d9c9a8';
  ctx.fillRect(0, 280, FIELD.width, 40);
  // floor (extended to bottom)
  ctx.fillStyle = '#c9a87a';
  ctx.fillRect(0, 320, FIELD.width, FIELD.height + 320);
  ctx.fillStyle = '#b8986a';
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(i * 128, 320, 2, FIELD.height + 320);
  }
  for (let j = 0; j < 8; j++) {
    ctx.fillRect(0, 320 + j * 80, FIELD.width, 2);
  }
  // baseboard
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(0, 316, FIELD.width, 6);
  // shelves
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(60, 120, 420, 14);
  ctx.fillRect(60, 200, 420, 14);
  // jars on shelf (diff colour one)
  const jars = ['#e88a6a', '#6aa8e8', '#e8d86a', '#a86ae8'];
  for (let i = 0; i < 4; i++) {
    const c = (changed && i === 1) ? '#6ae8a8' : jars[i];
    ctx.fillStyle = c;
    rr(ctx, 80 + i * 95, 92, 34, 28, 6, c);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(84 + i * 95, 92, 6, 28);
  }
  // extra jar (diff count)
  if (!changed) {
    ctx.fillStyle = '#e86a8a';
    rr(ctx, 470, 92, 34, 28, 6, '#e86a8a');
  }
  // hanging pans (diff: extra on changed)
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#444';
    circle(ctx, 600 + i * 60, 100, 22, '#444');
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(600 + i * 60, 78); ctx.lineTo(600 + i * 60, 60); ctx.stroke();
  }
  if (changed) {
    ctx.fillStyle = '#777';
    circle(ctx, 780, 100, 22, '#777');
    ctx.strokeStyle = '#222'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(780, 78); ctx.lineTo(780, 60); ctx.stroke();
  }
  // window with view
  ctx.fillStyle = '#a8d8ff';
  rr(ctx, 900, 90, 260, 180, 8, '#a8d8ff');
  // view: sky + tree
  ctx.fillStyle = grad(ctx, 900, 90, 900, 200, [[0, '#7ec8ff'], [1, '#cfeeff']]);
  ctx.fillRect(905, 95, 250, 90);
  ctx.fillStyle = '#6b8e5a';
  ctx.fillRect(905, 185, 250, 80);
  // tree in view
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(1010, 130, 8, 90);
  ctx.fillStyle = '#3fa34d';
  circle(ctx, 1014, 120, 30, '#3fa34d');
  circle(ctx, 995, 135, 22, '#2d7a3e');
  circle(ctx, 1035, 130, 24, '#2d7a3e');
  rr(ctx, 900, 90, 260, 180, 8, null, '#5a4a3a');
  // frame cross
  ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1030, 90); ctx.lineTo(1030, 270); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(900, 180); ctx.lineTo(1160, 180); ctx.stroke();
  // curtain pattern (diff)
  ctx.fillStyle = changed ? '#f08080' : '#80a0f0';
  for (let i = 0; i < 6; i++) ctx.fillRect(905 + i * 42, 95, 36, 170);
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  for (let i = 0; i < 6; i++) ctx.fillRect(905 + i * 42, 95, 4, 170);
  // stove
  ctx.fillStyle = '#d0d0d0';
  rr(ctx, 100, 360, 300, 180, 8, '#d0d0d0');
  ctx.fillStyle = '#333';
  ctx.fillRect(120, 380, 260, 12);
  // burners (diff lit/unlit on first burner only)
  for (let i = 0; i < 4; i++) {
    const lit = (i === 0) ? (changed ? true : false) : true;
    circle(ctx, 150 + i * 60, 420, 18, lit ? '#ff7a3c' : '#555');
    if (lit) { ctx.fillStyle = 'rgba(255,122,60,0.35)'; circle(ctx, 150 + i * 60, 420, 30, 'rgba(255,122,60,0.35)'); }
  }
  // fruit bowl (diff apple colour)
  ctx.fillStyle = '#f0e0c0';
  rr(ctx, 460, 380, 120, 60, 20, '#f0e0c0');
  circle(ctx, 490, 370, 14, changed ? '#6ee7a8' : '#e05a4a');
  circle(ctx, 525, 368, 14, '#f2c94c');
  circle(ctx, 510, 355, 14, '#a86ae8');
  // clock (diff number)
  ctx.fillStyle = '#fff';
  circle(ctx, 640, 230, 46, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(640, 230, 46, 0, Math.PI * 2); ctx.stroke();
  text(ctx, changed ? '9' : '3', 640, 230, 26, '#333', 'center');
  // cabinets above stove
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(100, 330, 300, 24);
  ctx.fillStyle = '#6b4a2a';
  for (let i = 0; i < 3; i++) ctx.fillRect(110 + i * 95, 334, 70, 16);
  // hanging utensils
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = '#444'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(120 + i * 50, 320); ctx.lineTo(120 + i * 50, 300); ctx.stroke();
    ctx.fillStyle = '#888';
    circle(ctx, 120 + i * 50, 300, 6, '#888');
  }
  // kitchen table + chairs (bigger)
  ctx.fillStyle = '#d9a066';
  rr(ctx, 440, 460, 320, 20, 8, '#d9a066');
  ctx.fillStyle = '#a06a3a';
  ctx.fillRect(455, 480, 10, 70);
  ctx.fillRect(735, 480, 10, 70);
  // chairs (4)
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#6b4a8a';
    rr(ctx, 450 + i * 78, 430, 34, 14, 4, '#6b4a8a');
    ctx.fillRect(450 + i * 78, 410, 4, 20);
    ctx.fillRect(480 + i * 78, 410, 4, 20);
  }
  // lower cabinets/counter along wall
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(460, 500, 260, 30);
  ctx.fillStyle = '#6b4a2a';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(470 + i * 62, 505, 52, 20);
    ctx.fillStyle = '#ffd166';
    circle(ctx, 496 + i * 62, 515, 3, '#ffd166');
    ctx.fillStyle = '#6b4a2a';
  }
  // stool
  ctx.fillStyle = '#a06a3a';
  ctx.beginPath(); ctx.ellipse(860, 520, 22, 10, 0, Math.PI * 2, 0); ctx.fill();
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(848, 520, 4, 40);
  ctx.fillRect(870, 520, 4, 40);
  // plant on counter
  drawPlant(ctx, 820, 380, 50, '#3fa34d');
  // steam (identical)
  for (let i = 0; i < 6; i++) {
    const sx = 180 + i * 20;
    const sy = 340 - ( (t * 40 + i * 12) % 60 );
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    circle(ctx, sx, sy, 6 + (i % 3), 'rgba(255,255,255,0.35)');
  }
  // shelf items second row
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ['#6ae8a8', '#e8d86a', '#e88a6a', '#6aa8e8', '#a86ae8'][i];
    ctx.fillRect(80 + i * 70, 172, 40, 28);
  }
  // rug pattern (diff)
  ctx.fillStyle = changed ? '#6a8ae8' : '#e86a8a';
  rr(ctx, 300, 560, 400, 100, 12, changed ? '#6a8ae8' : '#e86a8a');
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  for (let i = 0; i < 5; i++) ctx.fillRect(320 + i * 75, 580, 50, 60);
  // floorboards shading
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let i = 0; i < 12; i++) ctx.fillRect(i * 107, 320, 3, FIELD.height + 320);
  for (let j = 0; j < 10; j++) {
    ctx.fillStyle = 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, 320 + j * 70, FIELD.width, 2);
  }
  // midground: window curtains + cabinets
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(900, 90, 260, 20);
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(900, 270, 260, 12);
  // lower cabinets + cat basket + stool + crates + plant pots
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(100, 540, 320, 40);
  ctx.fillStyle = '#6b4a2a';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(110 + i * 62, 548, 52, 24);
    ctx.fillStyle = '#ffd166';
    circle(ctx, 136 + i * 62, 560, 3, '#ffd166');
    ctx.fillStyle = '#6b4a2a';
  }
  // cat basket
  ctx.fillStyle = '#c9a87a';
  rr(ctx, 880, 560, 70, 40, 12, '#c9a87a');
  ctx.fillStyle = '#a08060';
  rr(ctx, 885, 565, 60, 30, 10, '#a08060');
  ctx.fillStyle = '#e08a3c';
  circle(ctx, 915, 580, 12, '#e08a3c');
  // stool
  ctx.fillStyle = '#a06a3a';
  ctx.beginPath(); ctx.ellipse(1000, 580, 24, 10, 0, Math.PI * 2, 0); ctx.fill();
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(988, 580, 4, 40);
  ctx.fillRect(1010, 580, 4, 40);
  // crates
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#8b6a4a';
    rr(ctx, 1060 + i * 60, 560, 46, 40, 4, '#8b6a4a');
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2;
    ctx.strokeRect(1060 + i * 60, 560, 46, 40);
  }
  // plant pots
  drawPlant(ctx, 1180, 520, 50, '#3fa34d');
  drawPlant(ctx, 120, 520, 45, '#2d7a3e');
  // more jars on shelves (surround diff)
  const jarCols = ['#e88a6a', '#6aa8e8', '#e8d86a', '#a86ae8', '#6ae8a8', '#e86a8a'];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = jarCols[i];
    rr(ctx, 60 + i * 70, 172, 28, 22, 5, jarCols[i]);
  }
}

// ---------- scene: beach ----------
function drawBeach(ctx, changed, t) {
  // sky (extended to top)
  ctx.fillStyle = grad(ctx, 0, -320, 0, 320, [[0, '#5bb8ff'], [1, '#bfe3ff']]);
  ctx.fillRect(0, -320, FIELD.width, 640);
  // sun
  circle(ctx, 1080, 90, 46, '#ffd166');
  ctx.fillStyle = 'rgba(255,209,102,0.3)';
  circle(ctx, 1080, 90, 70, 'rgba(255,209,102,0.3)');
  // sea
  ctx.fillStyle = grad(ctx, 0, 320, 0, 470, [[0, '#2a86c4'], [1, '#1a5e90']]);
  ctx.fillRect(0, 320, FIELD.width, 150);
  // waves
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    for (let x = 0; x < FIELD.width; x += 20) {
      const y = 330 + i * 22 + Math.sin((x + t * 30) * 0.02 + i) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // clouds (extended to top)
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 9; i++) {
    const cx = 60 + i * 140;
    const cy = -120 + (i % 4) * 80;
    circle(ctx, cx, cy, 22, 'rgba(255,255,255,0.7)');
    circle(ctx, cx + 26, cy - 6, 28, 'rgba(255,255,255,0.7)');
    circle(ctx, cx + 56, cy, 22, 'rgba(255,255,255,0.7)');
  }
  // sand (extended to bottom)
  ctx.fillStyle = '#f2d39a';
  ctx.fillRect(0, 470, FIELD.width, FIELD.height + 320);
  // sand ripples
  ctx.fillStyle = '#e6c486';
  for (let i = 0; i < 60; i++) ctx.fillRect((i * 97) % FIELD.width, 480 + (i * 31) % 200, 40, 2);
  // rocks
  ctx.fillStyle = '#8a8a8a';
  for (let i = 0; i < 6; i++) {
    const rx = 50 + i * 200;
    const ry = 500 + (i % 3) * 40;
    circle(ctx, rx, ry, 12 + (i % 4) * 4, '#8a8a8a');
    ctx.fillStyle = '#6a6a6a';
    circle(ctx, rx - 4, ry - 4, 6, '#6a6a6a');
    ctx.fillStyle = '#8a8a8a';
  }
  // palm trees
  for (let i = 0; i < 2; i++) {
    const tx = 40 + i * 1180;
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(tx, 300, 14, 180);
    ctx.fillStyle = '#2d7a3e';
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(tx + 7, 300);
      ctx.quadraticCurveTo(tx + 7 + Math.cos(a) * 60, 260 + Math.sin(a) * 40, tx + 7 + Math.cos(a) * 90, 250 + Math.sin(a) * 60);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#2d7a3e';
      ctx.stroke();
    }
  }
  // towels
  const towelCols = ['#e05a4a', '#7dd3fc', '#f2c94c'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = towelCols[i];
    rr(ctx, 260 + i * 320, 520, 80, 50, 6, towelCols[i]);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(260 + i * 320, 540, 80, 6);
  }
  // umbrellas (diff colour one)
  const umbColors = ['#e05a4a', '#4a6fa5', '#6ee7a8'];
  for (let i = 0; i < 3; i++) {
    const c = (changed && i === 1) ? '#f2c94c' : umbColors[i];
    const ux = 180 + i * 320;
    // pole
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ux, 470); ctx.lineTo(ux, 360); ctx.stroke();
    // canopy
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(ux - 90, 360);
    ctx.quadraticCurveTo(ux, 300, ux + 90, 360);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    for (let k = 0; k < 4; k++) ctx.fillRect(ux - 70 + k * 35, 335, 18, 25);
  }
  // boat
  ctx.fillStyle = '#6b4a2a';
  ctx.beginPath();
  ctx.moveTo(700, 400); ctx.lineTo(820, 400); ctx.lineTo(800, 430); ctx.lineTo(720, 430); ctx.closePath(); ctx.fill();
  // mast
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(760, 400); ctx.lineTo(760, 320); ctx.stroke();
  // sail (diff stripe)
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(760, 325); ctx.lineTo(810, 360); ctx.lineTo(760, 395); ctx.closePath(); ctx.fill();
  if (!changed) {
    ctx.fillStyle = '#e05a4a';
    ctx.fillRect(768, 345, 30, 8);
  } else {
    ctx.fillStyle = '#2f6fdb';
    ctx.fillRect(768, 355, 30, 8);
  }
  // lighthouse
  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(980, 250, 60, 220);
  ctx.fillStyle = '#e05a4a';
  for (let i = 0; i < 4; i++) ctx.fillRect(980, 270 + i * 50, 60, 16);
  // light room
  const lit = !changed;
  ctx.fillStyle = lit ? '#ffd166' : '#555';
  rr(ctx, 970, 220, 80, 36, 6, lit ? '#ffd166' : '#555');
  if (lit) { ctx.fillStyle = 'rgba(255,209,102,0.4)'; circle(ctx, 1010, 238, 50, 'rgba(255,209,102,0.4)'); }
  // shells (diff count)
  const shells = changed ? 6 : 7;
  for (let i = 0; i < shells; i++) {
    circle(ctx, 500 + (i * 47) % 300, 500 + (i * 23) % 120, 8 + (i % 3) * 3, i % 2 ? '#f0d9a0' : '#e8b89a');
  }
  // crab (diff colour)
  const crabColor = changed ? '#4a6fa5' : '#e05a4a';
  ctx.fillStyle = crabColor;
  circle(ctx, 900, 520, 20, crabColor);
  ctx.fillRect(880, 510, 10, 6);
  ctx.fillRect(910, 510, 10, 6);
  // kites (diff tail)
  for (let i = 0; i < 2; i++) {
    const kx = 300 + i * 500 + Math.sin(t * 0.8 + i) * 30;
    const ky = 120 + Math.cos(t * 0.9 + i) * 20;
    ctx.fillStyle = i ? '#6ee7a8' : '#f2c94c';
    ctx.beginPath();
    ctx.moveTo(kx, ky - 20); ctx.lineTo(kx + 16, ky); ctx.lineTo(kx, ky + 20); ctx.lineTo(kx - 16, ky); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(kx, ky + 20);
    for (let j = 0; j < 5; j++) ctx.lineTo(kx + Math.sin(j) * 4, ky + 20 + j * 8);
    ctx.stroke();
    if (changed && i === 0) {
      // extra tail knot
      circle(ctx, kx + 2, ky + 50, 4, '#e05a4a');
    }
  }
  // cloud (diff moved)
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const cx = changed ? 420 : 360;
  circle(ctx, cx, 70, 24, 'rgba(255,255,255,0.85)');
  circle(ctx, cx + 26, 60, 30, 'rgba(255,255,255,0.85)');
  circle(ctx, cx + 56, 70, 24, 'rgba(255,255,255,0.85)');
  // birds
  for (let i = 0; i < 5; i++) {
    const bx = 100 + i * 200 + Math.sin(t * 0.3 + i) * 20;
    const by = 40 + Math.cos(t * 0.5 + i) * 12;
    ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx - 7, by); ctx.quadraticCurveTo(bx, by - 5, bx + 7, by); ctx.stroke();
  }
}

// ---------- scene: market ----------
function drawMarket(ctx, changed, t) {
  // night sky (extended to top)
  ctx.fillStyle = grad(ctx, 0, -320, 0, 260, [[0, '#1a2a5a'], [0.5, '#2a3a6a'], [1, '#3a4a7a']]);
  ctx.fillRect(0, -320, FIELD.width, 580);
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 40; i++) {
    circle(ctx, (i * 137) % FIELD.width, (i * 73) % 230, 1 + (i % 2), 'rgba(255,255,255,0.8)');
  }
  // moon
  const moonX = 1050;
  circle(ctx, moonX, 80, 40, '#f2f2c0');
  ctx.fillStyle = '#1a2a4a';
  circle(ctx, moonX + 8, 72, 32, '#1a2a4a');
  // ground/street (extended to bottom)
  ctx.fillStyle = '#3a3040';
  ctx.fillRect(0, 260, FIELD.width, FIELD.height + 320);
  // street reflections
  ctx.fillStyle = 'rgba(255,209,102,0.12)';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(100 + i * 200, 260, 80, 460);
  }
  ctx.fillStyle = '#4a4050';
  ctx.fillRect(0, 260, FIELD.width, 14);
  // cobblestone texture
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  for (let y = 280; y < 720; y += 24) {
    for (let x = 0; x < FIELD.width; x += 30) {
      ctx.fillRect(x + (y % 48 === 0 ? 0 : 15), y, 24, 3);
    }
  }
  // stalls (varied)
  const stallColors = ['#c94a4a', '#4a8ac9', '#c9a84a', '#6ac98a'];
  const stallWidths = [230, 260, 220, 250];
  for (let i = 0; i < 4; i++) {
    const sx = 70 + i * 305;
    const sw = stallWidths[i];
    const sc = stallColors[i];
    // awning
    ctx.fillStyle = sc;
    ctx.beginPath();
    ctx.moveTo(sx - 24, 260);
    ctx.lineTo(sx + sw / 2, 190 + (i % 2) * 10);
    ctx.lineTo(sx + sw + 24, 260);
    ctx.closePath(); ctx.fill();
    // awning stripes
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for (let k = 0; k < 5; k++) ctx.fillRect(sx + k * (sw / 5), 230, sw / 10, 30);
    // body
    ctx.fillStyle = '#d9c9a8';
    ctx.fillRect(sx, 260, sw, 200);
    // back wall detail
    ctx.fillStyle = '#c9b998';
    ctx.fillRect(sx + 8, 270, sw - 16, 120);
    // counter
    ctx.fillStyle = '#8b6a4a';
    ctx.fillRect(sx, 400, sw, 20);
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(sx, 420, sw, 6);
    // shelves
    ctx.fillStyle = '#8b6a4a';
    ctx.fillRect(sx + 10, 300, sw - 20, 6);
    ctx.fillRect(sx + 10, 340, sw - 20, 6);
    // goods (varied per stall; one extra in original at first stall)
    const goodsCounts = [5, 4, 6, 5];
    const goods = goodsCounts[i];
    const gcols = ['#e05a4a', '#f2c94c', '#6ee7a8', '#7dd3fc', '#a86ae8', '#ff9a6a'];
    for (let g = 0; g < goods; g++) {
      ctx.fillStyle = gcols[(i + g) % gcols.length];
      rr(ctx, sx + 12 + g * 36, 355 + (g % 2) * 6, 30, 36, 4, gcols[(i + g) % gcols.length]);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(sx + 14 + g * 36, 357 + (g % 2) * 6, 6, 32);
    }
    if (!changed && i === 0) {
      ctx.fillStyle = '#a86ae8';
      rr(ctx, sx + 12 + goods * 36, 355, 30, 36, 4, '#a86ae8');
    }
    // hanging sign with label
    ctx.fillStyle = '#fff';
    rr(ctx, sx + sw / 2 - 40, 210, 80, 26, 6, '#fff');
    const labels = ['NOODLES', 'TEA', 'TOYS', 'FRUIT'];
    ctx.fillStyle = '#333';
    text(ctx, labels[i], sx + sw / 2, 218, 11, '#333', 'center', '800');
  }
  // lanterns (diff colour one)
  for (let i = 0; i < 6; i++) {
    const lx = 140 + i * 200;
    const lc = (changed && i === 2) ? '#7dd3fc' : '#ffd166';
    drawLantern(ctx, lx, 190, lc, true, t);
  }
  // signs (diff letter)
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 4; i++) {
    rr(ctx, 90 + i * 300, 275, 120, 34, 6, '#fff');
    const letter = (changed && i === 1) ? 'B' : 'A';
    text(ctx, `Stall ${letter}${i + 1}`, 150 + i * 300, 286, 16, '#333', 'center');
  }
  // crowd silhouettes (diff count) varied
  const crowd = changed ? 9 : 10;
  for (let i = 0; i < crowd; i++) {
    const cx = 60 + i * 120 + (i % 3) * 10;
    const cy = 520 + (i % 4) * 20;
    const tint = ['#2a2a3a', '#3a2a3a', '#2a3a2a', '#3a3a2a'][i % 4];
    ctx.fillStyle = tint;
    // head
    circle(ctx, cx, cy - 32 - (i % 3) * 2, 9 + (i % 2) * 2, tint);
    // shoulders/body
    ctx.beginPath();
    ctx.moveTo(cx - 14 - (i % 2) * 3, cy - 20);
    ctx.lineTo(cx + 14 + (i % 2) * 3, cy - 20);
    ctx.lineTo(cx + 10, cy + 22);
    ctx.lineTo(cx - 10, cy + 22);
    ctx.closePath(); ctx.fill();
    // arms
    ctx.fillRect(cx - 18, cy - 12, 6, 26);
    ctx.fillRect(cx + 12, cy - 12, 6, 26);
  }
  // hanging flags (diff colour)
  for (let i = 0; i < 10; i++) {
    const fx = 100 + i * 110 + Math.sin(t * 0.6 + i) * 3;
    ctx.fillStyle = (changed && i === 4) ? '#6ee7a8' : (i % 2 ? '#e05a4a' : '#f2c94c');
    ctx.beginPath();
    ctx.moveTo(fx, 150);
    ctx.lineTo(fx + 14, 170);
    ctx.lineTo(fx - 14, 170);
    ctx.closePath(); ctx.fill();
  }
  // table with goods
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(500, 470, 280, 14);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#d9c9a8';
    ctx.fillRect(510 + i * 52, 440, 40, 30);
  }
  // arrow sign (diff direction)
  ctx.fillStyle = '#fff';
  rr(ctx, 600, 120, 80, 40, 6, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  ctx.beginPath();
  if (changed) {
    ctx.moveTo(650, 140); ctx.lineTo(620, 140); ctx.lineTo(632, 128);
  } else {
    ctx.moveTo(620, 140); ctx.lineTo(650, 140); ctx.lineTo(638, 128);
  }
  ctx.stroke();
  // midground: stall interiors
  for (let i = 0; i < 4; i++) {
    const sx = 70 + i * 305;
    const sw = [230, 260, 220, 250][i];
    ctx.fillStyle = '#b8a88a';
    ctx.fillRect(sx + 10, 275, sw - 20, 110);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let k = 0; k < 4; k++) ctx.fillRect(sx + 12 + k * 50, 280, 40, 6);
  }
  // ground density: crates, barrels, bunting, string lights across top
  ctx.fillStyle = '#8b6a4a';
  for (let i = 0; i < 8; i++) {
    const cx = 60 + i * 150;
    const cy = 560 + (i % 3) * 20;
    rr(ctx, cx, cy, 40, 34, 4, '#8b6a4a');
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2;
    ctx.strokeRect(cx, cy, 40, 34);
  }
  ctx.fillStyle = '#6b4a2a';
  for (let i = 0; i < 6; i++) {
    const bx = 120 + i * 200;
    const by = 580;
    ctx.beginPath(); ctx.ellipse(bx, by, 18, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8b6a4a';
    ctx.fillRect(bx - 18, by - 26, 36, 6);
    ctx.fillStyle = '#6b4a2a';
  }
  // bunting across top
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 160); ctx.lineTo(FIELD.width, 160); ctx.stroke();
  for (let i = 0; i < 18; i++) {
    const fx = i * 72;
    ctx.fillStyle = ['#e05a4a', '#f2c94c', '#6ee7a8', '#7dd3fc'][i % 4];
    ctx.beginPath();
    ctx.moveTo(fx, 160);
    ctx.lineTo(fx + 20, 185);
    ctx.lineTo(fx + 40, 160);
    ctx.closePath(); ctx.fill();
  }
  // string lights across top
  for (let i = 0; i < 14; i++) {
    const x = 60 + i * 90 + Math.sin(t * 0.5 + i) * 2;
    const y = 130 + Math.sin(t * 0.7 + i * 0.6) * 3;
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1;
    if (i > 0) { ctx.beginPath(); ctx.moveTo(60 + (i - 1) * 90, 130); ctx.lineTo(x, y); ctx.stroke(); }
    circle(ctx, x, y, 4, '#ffd166');
    ctx.fillStyle = 'rgba(255,209,102,0.3)';
    circle(ctx, x, y, 9, 'rgba(255,209,102,0.3)');
  }
  // ground reflections extra
  ctx.fillStyle = 'rgba(255,209,102,0.08)';
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(40 + i * 120, 260, 60, 460);
  }
  // varied stall goods piles
  for (let i = 0; i < 4; i++) {
    const sx = 70 + i * 305;
    const sw = [230, 260, 220, 250][i];
    const gcols = ['#e05a4a', '#f2c94c', '#6ee7a8', '#7dd3fc', '#a86ae8', '#ff9a6a'];
    for (let g = 0; g < 4; g++) {
      ctx.fillStyle = gcols[(i * 2 + g) % gcols.length];
      rr(ctx, sx + 12 + g * 40, 320 + (g % 2) * 4, 34, 24, 4, gcols[(i * 2 + g) % gcols.length]);
    }
  }
}

// ---------- scene: library ----------
function drawLibrary(ctx, changed, t) {
  // wall (extended to top)
  ctx.fillStyle = grad(ctx, 0, 0, 0, 300, [[0, '#d8c8a8'], [1, '#b8a888']]);
  ctx.fillRect(0, -320, FIELD.width, 620);
  // floor (extended to bottom)
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(0, 300, FIELD.width, FIELD.height + 320);
  ctx.fillStyle = '#7a5a3a';
  for (let i = 0; i < 10; i++) ctx.fillRect(i * 128, 300, 2, 420);
  // bookshelves (back)
  ctx.fillStyle = '#5a3a2a';
  ctx.fillRect(40, 60, 500, 240);
  // shelves
  for (let r = 0; r < 4; r++) {
    ctx.fillStyle = '#7a5a3a';
    ctx.fillRect(40, 60 + r * 60, 500, 8);
    // books (diff colour one)
    for (let c = 0; c < 9; c++) {
      const col = (changed && r === 1 && c === 3) ? '#6ee7a8' : ['#e05a4a', '#f2c94c', '#4a6fa5', '#6ee7a8', '#a86ae8'][ (r + c) % 5];
      ctx.fillStyle = col;
      const bh = 40 + (c % 3) * 6;
      ctx.fillRect(46 + c * 52, 68 + r * 60 - (bh - 40), 40, bh);
    }
  }
  // ladder (diff position)
  const ladderX = changed ? 560 : 520;
  ctx.fillStyle = '#8b6a3c';
  ctx.fillRect(ladderX, 120, 8, 260);
  ctx.fillRect(ladderX + 40, 120, 8, 260);
  for (let i = 0; i < 6; i++) ctx.fillRect(ladderX, 140 + i * 40, 48, 6);
  // lamp (diff lit/unlit)
  ctx.fillStyle = '#333';
  ctx.fillRect(700, 120, 6, 120);
  const lampLit = !changed;
  ctx.fillStyle = lampLit ? '#ffd166' : '#555';
  circle(ctx, 703, 110, 22, lampLit ? '#ffd166' : '#555');
  if (lampLit) { ctx.fillStyle = 'rgba(255,209,102,0.35)'; circle(ctx, 703, 110, 44, 'rgba(255,209,102,0.35)'); }
  // globe (diff colour)
  const globeColor = changed ? '#6ee7a8' : '#4a8ac9';
  circle(ctx, 860, 200, 50, globeColor);
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(860, 200, 50, 0, Math.PI * 2); ctx.stroke();
  // stand
  ctx.fillStyle = '#5a3a2a';
  ctx.fillRect(856, 250, 8, 40);
  ctx.fillRect(830, 290, 60, 8);
  // armchair (diff cushion)
  ctx.fillStyle = '#6b4a8a';
  rr(ctx, 980, 420, 200, 120, 16, '#6b4a8a');
  ctx.fillStyle = changed ? '#f2c94c' : '#e05a4a';
  rr(ctx, 1000, 440, 160, 70, 12, changed ? '#f2c94c' : '#e05a4a');
  // clock on wall (diff hands)
  ctx.fillStyle = '#fff';
  circle(ctx, 1100, 120, 40, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(1100, 120, 40, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1100, 120);
  if (changed) ctx.lineTo(1100, 95); else ctx.lineTo(1120, 120);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1100, 120);
  ctx.lineTo(1100, 145);
  ctx.stroke();
  // rug
  ctx.fillStyle = '#6b4a8a';
  rr(ctx, 940, 400, 260, 160, 20, '#6b4a8a');
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  rr(ctx, 960, 420, 220, 120, 16, 'rgba(255,255,255,0.15)');
  // plant
  drawPlant(ctx, 690, 480, 55, '#3fa34d');
  // reading table
  ctx.fillStyle = '#8b6a4a';
  rr(ctx, 700, 500, 180, 12, 4, '#8b6a4a');
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(710, 512, 8, 40);
  ctx.fillRect(862, 512, 8, 40);
  // desk
  ctx.fillStyle = '#8b6a4a';
  ctx.fillRect(720, 470, 260, 16);
  ctx.fillRect(730, 486, 8, 60);
  ctx.fillRect(972, 486, 8, 60);
  // books on desk
  ctx.fillStyle = '#e05a4a';
  ctx.fillRect(740, 450, 60, 20);
  ctx.fillStyle = '#4a6fa5';
  ctx.fillRect(810, 445, 50, 25);
  // steam from tea? small
  // floating dust (identical)
  for (let i = 0; i < 8; i++) {
    const dx = 200 + i * 130 + Math.sin(t * 0.5 + i) * 20;
    const dy = 100 + Math.cos(t * 0.7 + i) * 60;
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    circle(ctx, dx, dy, 2, 'rgba(255,255,255,0.25)');
  }
}

// ---------- scene: aquarium ----------
function drawAquarium(ctx, changed, t) {
  // wall (extended to top)
  ctx.fillStyle = grad(ctx, 0, 0, 0, 180, [[0, '#0a2a4a'], [1, '#1a3a5a']]);
  ctx.fillRect(0, -320, FIELD.width, 500);
  // tanks background (extended to bottom)
  ctx.fillStyle = '#0d4a6a';
  ctx.fillRect(0, 180, FIELD.width, FIELD.height + 320);
  // big tank glass
  ctx.fillStyle = 'rgba(120,200,230,0.25)';
  rr(ctx, 60, 200, 520, 420, 16, 'rgba(120,200,230,0.25)');
  ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 4;
  rr(ctx, 60, 200, 520, 420, 16, null, '#7dd3fc');
  // small tank
  rr(ctx, 640, 260, 300, 260, 12, 'rgba(120,200,230,0.25)');
  ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 3;
  rr(ctx, 640, 260, 300, 260, 12, null, '#7dd3fc');
  // coral (diff shape)
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = ['#ff7a9a', '#ff9a6a', '#c96aff', '#6affc9'][i];
    const cx = 120 + i * 110;
    const cy = 560;
    if (changed && i === 1) {
      // taller coral
      ctx.fillRect(cx - 6, cy - 120, 12, 120);
      circle(ctx, cx, cy - 120, 18, '#ff9a6a');
    } else {
      ctx.fillRect(cx - 6, cy - 70, 12, 70);
      circle(ctx, cx, cy - 70, 14, ['#ff7a9a', '#ff9a6a', '#c96aff', '#6affc9'][i]);
    }
  }
  // fish species (diff colour)
  for (let i = 0; i < 6; i++) {
    const fx = 120 + (i * 73 + t * 20 * (i % 2 ? 1 : -1)) % 400;
    const fy = 260 + (i * 41) % 280;
    const fc = ['#ff6b7a', '#7dd3fc', '#6ee7a8', '#f2c94c', '#a86ae8', '#ffffff'][i];
    ctx.fillStyle = fc;
    ctx.beginPath();
    ctx.ellipse(fx, fy, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    // tail
    ctx.beginPath();
    ctx.moveTo(fx - 18, fy);
    ctx.lineTo(fx - 28, fy - 8);
    ctx.lineTo(fx - 28, fy + 8);
    ctx.closePath(); ctx.fill();
    // eye
    circle(ctx, fx + 8, fy - 2, 2, '#000');
  }
  // second tank fish
  for (let i = 0; i < 4; i++) {
    const fx = 680 + (i * 50 + t * 15) % 220;
    const fy = 320 + (i * 37) % 160;
    ctx.fillStyle = ['#ff9a6a', '#7dd3fc', '#6ee7a8', '#f2c94c'][i];
    ctx.beginPath();
    ctx.ellipse(fx, fy, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // stationary fish (diff colour)
  ctx.fillStyle = changed ? '#ffd166' : '#ff6b7a';
  ctx.beginPath();
  ctx.ellipse(300, 350, 20, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(280, 350); ctx.lineTo(268, 342); ctx.lineTo(268, 358); ctx.closePath(); ctx.fill();
  circle(ctx, 312, 348, 2, '#000');
  // shell (present only original)
  if (!changed) {
    circle(ctx, 400, 500, 12, '#e8b89a');
    ctx.fillStyle = '#d0a080';
    ctx.fillRect(394, 496, 12, 8);
  }
  // bubbles (diff count)
  const bubbles = 12;
  for (let i = 0; i < bubbles; i++) {
    const bx = 100 + (i * 67) % 480;
    const by = 580 - ((t * 60 + i * 40) % 380);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2); ctx.stroke();
  }
  // diver silhouette (diff present only original)
  if (!changed) {
    ctx.fillStyle = 'rgba(20,30,50,0.8)';
    // head
    circle(ctx, 1000, 320, 18, 'rgba(20,30,50,0.8)');
    // body
    ctx.fillRect(988, 338, 24, 60);
    ctx.fillRect(978, 350, 10, 40);
    ctx.fillRect(1012, 350, 10, 40);
    // tank
    ctx.fillStyle = '#4a6fa5';
    ctx.fillRect(982, 345, 8, 40);
  }
  // sand bottom
  ctx.fillStyle = '#0a3a2a';
  ctx.fillRect(0, 580, FIELD.width, 140);
  ctx.fillStyle = '#0d4a3a';
  for (let i = 0; i < 40; i++) ctx.fillRect((i * 67) % FIELD.width, 585 + (i * 13) % 60, 3, 3);
  // seaweed
  for (let i = 0; i < 12; i++) {
    const sx = 50 + i * 100;
    ctx.strokeStyle = '#2d7a3e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, 620);
    for (let j = 0; j < 6; j++) {
      ctx.lineTo(sx + Math.sin(j * 0.8 + i) * 12, 620 - j * 18);
    }
    ctx.stroke();
  }
  // rocks
  ctx.fillStyle = '#4a4a5a';
  for (let i = 0; i < 8; i++) {
    circle(ctx, 90 + i * 150, 600 + (i % 3) * 20, 14 + (i % 4) * 4, '#4a4a5a');
  }
  // tank stand
  ctx.fillStyle = '#333';
  ctx.fillRect(40, 620, 560, 16);
  ctx.fillRect(620, 520, 340, 16);
  // sign (diff number)
  ctx.fillStyle = '#fff';
  rr(ctx, 1050, 560, 160, 60, 8, '#fff');
  text(ctx, changed ? 'Tank 2' : 'Tank 7', 1130, 590, 20, '#0a2a4a', 'center');
  // light (diff lit/unlit)
  const lightLit = !changed;
  ctx.fillStyle = lightLit ? '#ffd166' : '#555';
  circle(ctx, 320, 160, 14, lightLit ? '#ffd166' : '#555');
  if (lightLit) { ctx.fillStyle = 'rgba(255,209,102,0.4)'; circle(ctx, 320, 160, 40, 'rgba(255,209,102,0.4)'); }
  // plants in tank
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#2d7a3e';
    const px = 80 + i * 90;
    ctx.fillRect(px, 560, 4, -40 - (i % 3) * 20);
    circle(ctx, px, 520 - (i % 3) * 20, 10, '#3fa34d');
  }
}

export const SCENE_DRAW = {
  garden: drawGarden,
  kitchen: drawKitchen,
  beach: drawBeach,
  market: drawMarket,
  library: drawLibrary,
  aquarium: drawAquarium,
};

export function drawScene(ctx, sceneId, changed, t) {
  const fn = SCENE_DRAW[sceneId];
  if (fn) fn(ctx, changed, t);
}
