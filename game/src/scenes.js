// Six handcrafted scenes. Dense, layered, shaded illustration filling the panel edge-to-edge.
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
function shadow(ctx, x, y, w, h, color = 'rgba(0,0,0,0.25)') {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, Math.max(w, h) / 1.6);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - w * 0.3, y - h * 0.3, w * 1.6, h * 1.6);
}
function drawPlant(ctx, x, y, size, hue) {
  ctx.fillStyle = '#8b5a3c';
  rr(ctx, x - size * 0.3, y, size * 0.6, size * 0.5, 6, '#8b5a3c');
  ctx.fillStyle = '#6b4028';
  rr(ctx, x - size * 0.35, y - 6, size * 0.7, 8, 4, '#6b4028');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.fillStyle = hue;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * size * 0.3, y - size * 0.2 + Math.sin(a) * size * 0.2, size * 0.25, size * 0.14, a, 0, Math.PI * 2);
    ctx.fill();
  }
  circle(ctx, x, y - size * 0.35, size * 0.16, '#2d7a3e');
}
function drawLantern(ctx, x, y, color, lit, t) {
  const sway = Math.sin(t * 1.2 + x * 0.01) * 2;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.lineTo(x + sway * 0.3, y); ctx.stroke();
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 3 + sway * 0.3, y - 2, 6, 4);
  if (lit) {
    const g = ctx.createRadialGradient(x + sway * 0.3, y + 8, 2, x + sway * 0.3, y + 8, 34);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 34, y - 26, 68, 68);
    circle(ctx, x + sway * 0.3, y + 8, 7, color);
  } else {
    circle(ctx, x + sway * 0.3, y + 8, 7, '#555');
  }
}

// ---------- scene: garden ----------
function drawGarden(ctx, changed, t) {
  // warm dusk sky (top <=15%)
  ctx.fillStyle = grad(ctx, 0, -320, 0, 120, [[0, '#ff6a4a'], [0.6, '#ffc3a0'], [1, '#ffe0c3']]);
  ctx.fillRect(0, -320, FIELD.width, 440);
  ctx.fillStyle = grad(ctx, 0, 120, 0, 720, [[0, '#8fbe6f'], [0.4, '#7aa85a'], [1, '#5a8a3a']]);
  ctx.fillRect(0, 120, FIELD.width, 600);
  // tree canopy across top
  ctx.fillStyle = '#3a7a3a';
  for (let i = 0; i < 8; i++) {
    const cx = 60 + i * 160; const cy = 90 + (i%3)*30;
    circle(ctx, cx, cy, 70, '#3a7a3a'); circle(ctx, cx+60, cy-20, 55, '#2d7a3e'); circle(ctx, cx+120, cy, 65, '#3fa34d');
  }
  // bunting
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0,130); ctx.lineTo(FIELD.width,130); ctx.stroke();
  for (let i=0;i<24;i++){const fx=i*54; ctx.fillStyle=['#e05a4a','#f2c94c','#6ee7a8','#7dd3fc'][i%4]; ctx.beginPath(); ctx.moveTo(fx,130); ctx.lineTo(fx+18,156); ctx.lineTo(fx+36,130); ctx.closePath(); ctx.fill();}
  // sun
  const sunX = 1080, sunY = 120;
  ctx.fillStyle = 'rgba(255,180,100,0.4)'; circle(ctx, sunX, sunY, 90, 'rgba(255,180,100,0.4)');
  ctx.fillStyle = '#ff9a6a'; circle(ctx, sunX, sunY, 44, '#ff9a6a');
  // clouds large
  for (let i = 0; i < 7; i++) {
    const cx = 80 + i * 180 + Math.sin(t * 0.08 + i) * 8;
    const cy = 60 + (i % 3) * 40;
    ctx.fillStyle = 'rgba(255,220,180,0.85)';
    circle(ctx, cx, cy, 22, 'rgba(255,220,180,0.85)');
    circle(ctx, cx + 24, cy - 6, 28, 'rgba(255,220,180,0.85)');
    circle(ctx, cx + 52, cy, 22, 'rgba(255,220,180,0.85)');
    ctx.fillStyle = 'rgba(255,200,150,0.5)';
    circle(ctx, cx + 14, cy + 14, 16, 'rgba(255,200,150,0.5)');
  }
  // distant trees top
  for (let i = 0; i < 5; i++) {
    const tx = 60 + i * 260;
    const ty = 260;
    ctx.fillStyle = '#4a8a4a';
    ctx.beginPath();
    ctx.moveTo(tx, ty); ctx.lineTo(tx + 60, ty - 120); ctx.lineTo(tx + 120, ty); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3a7a3a';
    ctx.beginPath();
    ctx.moveTo(tx + 30, ty); ctx.lineTo(tx + 90, ty - 150); ctx.lineTo(tx + 150, ty); ctx.closePath(); ctx.fill();
  }
  // ground base
  ctx.fillStyle = grad(ctx, 0, 300, 0, 720, [[0, '#8fbe6f'], [0.4, '#7aa85a'], [1, '#5a8a3a']]);
  ctx.fillRect(0, 300, FIELD.width, 720);
  // grass texture patches
  for (let i = 0; i < 80; i++) {
    const gx = (i * 97) % FIELD.width;
    const gy = 320 + (i * 41) % 680;
    ctx.fillStyle = i % 2 ? '#7cc87c' : '#4f8a4f';
    ctx.fillRect(gx, gy, 3, 10);
    ctx.fillRect(gx + 2, gy + 3, 3, 8);
  }
  // stone path
  ctx.fillStyle = '#c9b89a';
  ctx.beginPath();
  ctx.moveTo(500, 300); ctx.lineTo(780, 300); ctx.lineTo(980, 1020); ctx.lineTo(280, 1020); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  for (let i = 0; i < 14; i++) ctx.fillRect(420 + i * 34, 320 + i * 28, 40, 5);
  // stepping stones
  ctx.fillStyle = '#b8a88a';
  for (let i = 0; i < 10; i++) {
    circle(ctx, 640 + (i % 3 - 1) * 40, 330 + i * 36, 18, '#b8a88a');
    ctx.fillStyle = '#9a8a6a'; circle(ctx, 636 + (i % 3 - 1) * 40, 327 + i * 36, 6, '#9a8a6a'); ctx.fillStyle = '#b8a88a';
  }
  // fence back
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(0, 286, FIELD.width, 16);
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = i % 2 ? '#8b6a4a' : '#6b4a2a';
    ctx.fillRect(8 + i * 30, 230, 8, 56);
  }
  ctx.fillStyle = '#5a3a1a'; ctx.fillRect(0, 228, FIELD.width, 6);
  // fence flowers
  const fcolsFence = ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8'];
  for (let i = 0; i < 42; i++) {
    if (i % 2 === 0) {
      const fx = 12 + i * 30; const fy = 228;
      circle(ctx, fx, fy - 6, 5, fcolsFence[(i / 2) % 4]);
      ctx.fillStyle = '#2d7a3e'; ctx.fillRect(fx - 1, fy - 4, 2, 4);
    }
  }
  // cafe building large (bigger)
  ctx.fillStyle = '#f2e6d0';
  rr(ctx, 40, 90, 640, 300, 14, '#f2e6d0');
  // roof
  ctx.fillStyle = '#c94a4a';
  ctx.beginPath(); ctx.moveTo(10, 90); ctx.lineTo(360, 10); ctx.lineTo(710, 90); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a03a3a';
  for (let i = 0; i < 12; i++) ctx.fillRect(20 + i * 58, 70, 50, 22);
  // awning
  ctx.fillStyle = '#e05a4a'; ctx.fillRect(40, 100, 640, 80);
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(60 + i * 58, 110, 29, 70);
  }
  text(ctx, 'CAFE', 320, 145, 34, '#fff', 'center');
  // windows
  for (let i = 0; i < 4; i++) {
    const wx = 80 + i * 115;
    rr(ctx, wx, 200, 95, 120, 8, '#a8d8ff');
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(wx + 8, 208, 79, 104);
    // curtains
    ctx.fillStyle = 'rgba(200,80,80,0.55)'; ctx.fillRect(wx + 8, 208, 18, 104); ctx.fillRect(wx + 69, 208, 18, 104);
    // plant on sill
    ctx.fillStyle = '#3fa34d'; circle(ctx, wx + 30, 308, 9, '#3fa34d'); circle(ctx, wx + 65, 306, 8, '#2d7a3e');
    // shutters
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(wx - 10, 200, 10, 120); ctx.fillRect(wx + 95, 200, 10, 120);
  }
  // door
  ctx.fillStyle = '#6b4a2a'; rr(ctx, 500, 250, 90, 130, 8, '#6b4a2a');
  ctx.fillStyle = '#ffd166'; circle(ctx, 575, 315, 6, '#ffd166');
  // menu board
  ctx.fillStyle = '#fff'; rr(ctx, 200, 140, 90, 50, 6, '#fff');
  text(ctx, 'MENU', 245, 155, 14, '#333', 'center', '800');
  ctx.fillStyle = '#fff'; rr(ctx, 230, 175, 40, 26, 4, '#fff');
  text(ctx, changed ? '8' : '5', 250, 188, 18, '#e05a4a', 'center');
  // string lights (diff bulb)
  for (let i = 0; i < 14; i++) {
    const x = 100 + i * 42 + Math.sin(t * 0.5 + i) * 2;
    const y = 95 + Math.sin(t * 0.7 + i * 0.6) * 3;
    const lit = !(changed && i === 5);
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1;
    if (i > 0) { ctx.beginPath(); ctx.moveTo(100 + (i - 1) * 42, 95); ctx.lineTo(x, y); ctx.stroke(); }
    circle(ctx, x, y, 6, lit ? '#ffd166' : '#555');
    if (lit) { ctx.fillStyle = 'rgba(255,209,102,0.4)'; circle(ctx, x, y, 13, 'rgba(255,209,102,0.4)'); }
  }
  // bird on roof (diff)
  if (!changed) {
    ctx.fillStyle = '#2b2b2b'; circle(ctx, 470, 100, 9, '#2b2b2b'); ctx.fillRect(462, 98, 16, 4);
  }
  // parasols and tables
  for (let i = 0; i < 3; i++) {
    const px = 760 + i * 170;
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(px, 470); ctx.lineTo(px, 380); ctx.stroke();
    ctx.fillStyle = i % 2 ? '#4a6fa5' : '#e05a4a';
    ctx.beginPath(); ctx.moveTo(px - 90, 380); ctx.quadraticCurveTo(px, 320, px + 90, 380); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for (let k = 0; k < 5; k++) ctx.fillRect(px - 70 + k * 28, 350, 20, 30);
    // table
    ctx.fillStyle = '#d9a066'; rr(ctx, px - 70, 455, 140, 16, 6, '#d9a066');
    ctx.fillStyle = '#a06a3a'; ctx.fillRect(px - 60, 471, 8, 40); ctx.fillRect(px + 52, 471, 8, 40);
    // chairs
    ctx.fillStyle = '#4a6fa5';
    rr(ctx, px - 60, 440, 30, 14, 4, '#4a6fa5'); rr(ctx, px + 30, 440, 30, 14, 4, '#4a6fa5');
    // cups
    ctx.fillStyle = '#fff'; circle(ctx, px - 20, 455, 8, '#fff'); ctx.fillStyle = '#8b5a3c'; circle(ctx, px - 20, 455, 4, '#8b5a3c');
    ctx.fillStyle = 'rgba(40,30,20,0.7)'; circle(ctx, px - 10, 435, 9, 'rgba(40,30,20,0.7)'); ctx.fillRect(px - 16, 435, 12, 20);
  }
  // tables count diff: third table present only in original (handled by loop count)
  // planters
  drawPlant(ctx, 690, 420, 70, '#3fa34d');
  drawPlant(ctx, changed ? 920 : 880, 415, 60, '#2d8a3c');
  drawPlant(ctx, 1080, 430, 80, '#4bb05a');
  // cat (diff colour)
  const catColor = changed ? '#9aa0a6' : '#e08a3c';
  const catEar = changed ? '#c0c0c0' : '#f2a06a';
  ctx.fillStyle = catColor;
  ctx.beginPath(); ctx.ellipse(995, 485, 30, 20, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 1030, 465, 16, catColor);
  ctx.beginPath(); ctx.moveTo(1016, 452); ctx.lineTo(1022, 434); ctx.lineTo(1030, 452); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1028, 452); ctx.lineTo(1036, 434); ctx.lineTo(1042, 452); ctx.fill();
  ctx.fillStyle = catEar;
  ctx.beginPath(); ctx.moveTo(1019, 450); ctx.lineTo(1022, 440); ctx.lineTo(1027, 450); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1031, 450); ctx.lineTo(1036, 440); ctx.lineTo(1039, 450); ctx.fill();
  ctx.fillStyle = catColor;
  ctx.fillRect(976, 498, 7, 16); ctx.fillRect(1002, 498, 7, 16);
  ctx.strokeStyle = catColor; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(965, 485); ctx.quadraticCurveTo(948, 468, 955, 445); ctx.quadraticCurveTo(962, 428, 978, 435); ctx.stroke();
  ctx.fillStyle = '#1a1a1a'; circle(ctx, 1024, 463, 2.5, '#1a1a1a'); circle(ctx, 1036, 463, 2.5, '#1a1a1a');
  // bicycle
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  circle(ctx, 520, 380, 20, null); ctx.stroke();
  circle(ctx, 565, 380, 20, null); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(520, 380); ctx.lineTo(542, 345); ctx.lineTo(565, 380); ctx.stroke();
  ctx.fillStyle = '#e05a4a'; ctx.fillRect(537, 340, 34, 9);
  // foreground path stones textured
  ctx.fillStyle = '#b8a88a';
  for (let i = 0; i < 8; i++) circle(ctx, 520 + i * 40, 520 + (i % 3) * 20, 14, '#b8a88a');
  // watering can
  ctx.fillStyle = '#4a6fa5'; rr(ctx, 1120, 630, 46, 36, 7, '#4a6fa5');
  ctx.fillStyle = '#3a5a8a'; ctx.fillRect(1160, 618, 7, 24); ctx.fillRect(1160, 616, 24, 7);
  // birds
  for (let i = 0; i < 5; i++) {
    const bx = 580 + i * 130 + Math.sin(t * 0.4 + i) * 30;
    const by = 50 + Math.cos(t * 0.6 + i) * 15;
    ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx - 9, by); ctx.quadraticCurveTo(bx, by - 7, bx + 9, by); ctx.stroke();
  }
  // bench
  ctx.fillStyle = '#8b6a4a'; rr(ctx, 100, 520, 150, 18, 6, '#8b6a4a');
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(105, 538, 12, 40); ctx.fillRect(233, 538, 12, 40);
  // birdbath
  ctx.fillStyle = '#b8a88a'; circle(ctx, 1180, 520, 26, '#b8a88a'); ctx.fillStyle = '#8b6a4a'; ctx.fillRect(1174, 520, 12, 60);
  ctx.fillStyle = '#7dd3fc'; circle(ctx, 1180, 518, 18, '#7dd3fc');
  // varied bushes
  ctx.fillStyle = '#2d7a3e'; circle(ctx, 90, 600, 40, '#2d7a3e'); circle(ctx, 120, 585, 30, '#3fa34d');
  ctx.fillStyle = '#2d7a3e'; circle(ctx, 1080, 610, 46, '#2d7a3e'); circle(ctx, 1115, 592, 32, '#3fa34d');
  // stones
  ctx.fillStyle = '#b8a88a'; for (let i = 0; i < 6; i++) circle(ctx, 300 + i * 90, 640 + (i % 2) * 15, 10 + (i % 3) * 4, '#b8a88a');
  // trellis on ground
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(520, 290, 14, 100); ctx.fillRect(660, 290, 14, 100);
  ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(520, 300 + i * 14); ctx.lineTo(674, 300 + i * 14); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(534 + i * 16, 290); ctx.lineTo(534 + i * 16, 390); ctx.stroke(); }
  ctx.fillStyle = '#3fa34d';
  for (let i = 0; i < 6; i++) circle(ctx, 540 + i * 26, 300 + (i % 3) * 18, 11, '#3fa34d');
  // big people sitting at tables (jittered groups)
  const pcols = ['#e05a4a','#4a6fa5','#f2c94c','#6ee7a8','#a86ae8'];
  const rng2 = (n) => (Math.sin(n*7.13)*12345.6789 % 1 + 1) % 1;
  for (let i = 0; i < 12; i++) {
    const x = 740 + (i%4)*175 + rng2(i)*30 - 15;
    const y = 455 + (i>=4?130:0) + rng2(i+5)*20;
    const c = pcols[i%pcols.length];
    ctx.fillStyle = c; rr(ctx, x-16, y-62, 32, 62, 6, c);
    ctx.fillStyle = '#f2d3a8'; circle(ctx, x, y-74, 13, '#f2d3a8');
    ctx.fillStyle = i%2?'#3a2a1a':'#f2c94c';
    if (i%3===0) rr(ctx, x-16, y-86, 32, 12, 4, i%2?'#3a2a1a':'#f2c94c');
    else circle(ctx, x, y-82, 11, i%2?'#3a2a1a':'#f2c94c');
    // arms on table
    ctx.strokeStyle = '#f2d3a8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x-16, y-40); ctx.lineTo(x-28, y-20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+16, y-40); ctx.lineTo(x+28, y-20); ctx.stroke();
    ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x-9, y, 7, 20); ctx.fillRect(x+2, y, 7, 20);
    if (i%4===0) { ctx.fillStyle='#6b4a2a'; rr(ctx, x+18, y-46, 18, 24, 3, '#6b4a2a'); }
  }
  // flower beds dense
  ctx.fillStyle = '#6b4028'; rr(ctx, 60, 740, 300, 60, 8, '#6b4028');
  const fcols2 = ['#e05a4a','#f2c94c','#7dd3fc','#a86ae8','#6ee7a8'];
  for (let i = 0; i < 16; i++) { const fx = 70 + i*18; const fh = 30 + (i%4)*12; ctx.fillStyle='#2d7a3e'; ctx.fillRect(fx, 740-fh, 4, fh); circle(ctx, fx+2, 740-fh-4, 7+(i%3)*2, fcols2[i%fcols2.length]); }
  // extra diffs
  if (!changed) { ctx.fillStyle = '#b8a88a'; circle(ctx, 150, 600, 12, '#b8a88a'); }
  const bushR = changed ? 26 : 18; ctx.fillStyle = '#2d7a3e'; circle(ctx, 400, 500, bushR, '#2d7a3e'); ctx.fillStyle = '#3fa34d'; circle(ctx, 395, 495, bushR - 6, '#3fa34d');
  const potX = changed ? 820 : 780; ctx.fillStyle = '#c94a4a'; rr(ctx, potX, 290, 26, 22, 6, '#c94a4a'); ctx.fillStyle = '#3fa34d'; circle(ctx, potX + 13, 285, 10, '#3fa34d');
  if (changed) { ctx.save(); ctx.translate(1000, 700); ctx.scale(-1, 1); ctx.fillStyle = '#6ee7a8'; ctx.fillRect(-10, -8, 20, 16); ctx.restore(); } else { ctx.fillStyle = '#6ee7a8'; ctx.fillRect(990, 692, 20, 16); }
  ctx.fillStyle = changed ? '#7dd3fc' : '#2b2b2b'; circle(ctx, 1150, 400, 12, changed ? '#7dd3fc' : '#2b2b2b');
}

// ---------- scene: kitchen ----------
function drawKitchen(ctx, changed, t) {
  // full wall gradient
  ctx.fillStyle = grad(ctx, 0, -320, 0, 1040, [[0, '#f7e9d3'], [0.5, '#e8d4b0'], [1, '#c9a87a']]);
  ctx.fillRect(0, -320, FIELD.width, FIELD.height + 640);
  // tile pattern
  ctx.strokeStyle = 'rgba(0,0,0,0.05)'; ctx.lineWidth = 1;
  for (let y = 0; y < 360; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(FIELD.width, y); ctx.stroke(); }
  for (let x = 0; x < FIELD.width; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 360); ctx.stroke(); }
  // wainscot
  ctx.fillStyle = '#d9c9a8'; ctx.fillRect(0, 320, FIELD.width, 50);
  // floor
  ctx.fillStyle = grad(ctx, 0, 360, 0, 720, [[0, '#c9a87a'], [1, '#8b6a4a']]);
  ctx.fillRect(0, 360, FIELD.width, 660);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let i = 0; i < 12; i++) ctx.fillRect(i * 107, 360, 3, 360);
  for (let j = 0; j < 6; j++) { ctx.fillRect(0, 360 + j * 60, FIELD.width, 2); }
  // upper cabinets
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(40, 60, 460, 200);
  for (let r = 0; r < 2; r++) {
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(40, 60 + r * 95, 460, 10);
    for (let c = 0; c < 5; c++) {
      const col = (changed && r === 0 && c === 1) ? '#6ae8a8' : ['#e88a6a', '#6aa8e8', '#e8d86a', '#a86ae8', '#e86a8a'][(r + c) % 5];
      ctx.fillStyle = col; rr(ctx, 55 + c * 88, 72 + r * 95, 70, 60, 8, col);
      // lid
      ctx.fillStyle = '#d9c9a8'; rr(ctx, 53 + c * 88, 68 + r * 95, 74, 10, 4, '#d9c9a8');
      ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(53 + c * 88, 76 + r * 95, 74, 2);
      // highlight
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(60 + c * 88, 76 + r * 95, 10, 48);
      // label
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; rr(ctx, 70 + c * 88, 96 + r * 95, 40, 22, 4, 'rgba(255,255,255,0.75)');
      text(ctx, ['S', 'P', 'T', 'M', 'K'][(r + c) % 5], 90 + c * 88, 107 + r * 95, 12, '#333', 'center', '800');
    }
  }
  // extra jar
  if (!changed) { ctx.fillStyle = '#e86a8a'; rr(ctx, 470, 72, 34, 28, 6, '#e86a8a'); }
  // hanging pans
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#444'; circle(ctx, 560 + i * 60, 110, 24, '#444');
    ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(560 + i * 60, 86); ctx.lineTo(560 + i * 60, 50); ctx.stroke();
  }
  if (changed) { ctx.fillStyle = '#777'; circle(ctx, 800, 110, 24, '#777'); ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(800, 86); ctx.lineTo(800, 50); ctx.stroke(); }
  // window with view
  ctx.fillStyle = '#a8d8ff'; rr(ctx, 880, 70, 320, 220, 10, '#a8d8ff');
  ctx.fillStyle = grad(ctx, 880, 70, 880, 180, [[0, '#7ec8ff'], [1, '#cfeeff']]); ctx.fillRect(888, 78, 304, 100);
  ctx.fillStyle = '#6b8e5a'; ctx.fillRect(888, 178, 304, 104);
  // tree view
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(1020, 120, 10, 100);
  ctx.fillStyle = '#3fa34d'; circle(ctx, 1025, 110, 34, '#3fa34d'); circle(ctx, 1000, 128, 26, '#2d7a3e'); circle(ctx, 1050, 124, 28, '#2d7a3e');
  // frame
  ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 4; rr(ctx, 880, 70, 320, 220, 10, null, '#5a4a3a');
  ctx.beginPath(); ctx.moveTo(1040, 70); ctx.lineTo(1040, 290); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(880, 180); ctx.lineTo(1200, 180); ctx.stroke();
  // curtains (diff)
  ctx.fillStyle = changed ? '#f08080' : '#80a0f0';
  for (let i = 0; i < 8; i++) ctx.fillRect(888 + i * 39, 78, 34, 204);
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; for (let i = 0; i < 8; i++) ctx.fillRect(888 + i * 39, 78, 4, 204);
  // stove
  ctx.fillStyle = '#d0d0d0'; rr(ctx, 80, 360, 340, 200, 10, '#d0d0d0');
  ctx.fillStyle = '#333'; ctx.fillRect(100, 385, 300, 14);
  for (let i = 0; i < 4; i++) {
    const lit = (i === 0) ? (changed ? true : false) : true;
    circle(ctx, 135 + i * 72, 430, 20, lit ? '#ff7a3c' : '#555');
    if (lit) { ctx.fillStyle = 'rgba(255,122,60,0.35)'; circle(ctx, 135 + i * 72, 430, 34, 'rgba(255,122,60,0.35)'); }
  }
  // cabinets above stove
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(80, 330, 340, 28);
  ctx.fillStyle = '#6b4a2a'; for (let i = 0; i < 4; i++) ctx.fillRect(90 + i * 80, 334, 66, 20);
  // fruit bowl
  ctx.fillStyle = '#f0e0c0'; rr(ctx, 460, 380, 130, 65, 22, '#f0e0c0');
  circle(ctx, 495, 370, 15, changed ? '#6ee7a8' : '#e05a4a');
  circle(ctx, 535, 368, 15, '#f2c94c'); circle(ctx, 518, 355, 15, '#a86ae8');
  // clock
  ctx.fillStyle = '#fff'; circle(ctx, 650, 220, 52, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(650, 220, 52, 0, Math.PI * 2); ctx.stroke();
  text(ctx, changed ? '9' : '3', 650, 220, 30, '#333', 'center');
  // kitchen table
  ctx.fillStyle = '#d9a066'; rr(ctx, 420, 470, 360, 22, 8, '#d9a066');
  ctx.fillStyle = '#a06a3a'; ctx.fillRect(435, 492, 12, 80); ctx.fillRect(753, 492, 12, 80);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#6b4a8a'; rr(ctx, 430 + i * 88, 440, 38, 16, 4, '#6b4a8a');
    ctx.fillRect(430 + i * 88, 420, 4, 20); ctx.fillRect(464 + i * 88, 420, 4, 20);
  }
  // open shelf with plates and jars
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(80, 560, 360, 60);
  ctx.fillStyle = '#d9c9a8'; ctx.fillRect(80, 560, 360, 8);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#fff'; circle(ctx, 110 + i * 68, 585, 18, '#fff');
    ctx.fillStyle = ['#e05a4a', '#4a6fa5', '#f2c94c', '#6ee7a8', '#a86ae8'][i];
    circle(ctx, 110 + i * 68, 585, 10, ['#e05a4a', '#4a6fa5', '#f2c94c', '#6ee7a8', '#a86ae8'][i]);
  }
  // cat basket
  ctx.fillStyle = '#c9a87a'; rr(ctx, 880, 560, 80, 46, 12, '#c9a87a');
  ctx.fillStyle = '#a08060'; rr(ctx, 886, 566, 68, 34, 10, '#a08060');
  ctx.fillStyle = '#e08a3c'; circle(ctx, 920, 582, 14, '#e08a3c');
  // stool
  ctx.fillStyle = '#a06a3a'; ctx.beginPath(); ctx.ellipse(1000, 575, 26, 12, 0, Math.PI * 2, 0); ctx.fill();
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(988, 575, 4, 46); ctx.fillRect(1010, 575, 4, 46);
  // crates
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#8b6a4a'; rr(ctx, 1060 + i * 62, 560, 50, 44, 5, '#8b6a4a');
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2; ctx.strokeRect(1060 + i * 62, 560, 50, 44);
  }
  // plants
  drawPlant(ctx, 1190, 520, 55, '#3fa34d'); drawPlant(ctx, 120, 520, 50, '#2d7a3e');
  // rug pattern (diff)
  ctx.fillStyle = changed ? '#6a8ae8' : '#e86a8a'; rr(ctx, 260, 590, 460, 110, 14, changed ? '#6a8ae8' : '#e86a8a');
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 6; i++) ctx.fillRect(285 + i * 72, 612, 56, 66);
  // steam
  for (let i = 0; i < 8; i++) {
    const sx = 160 + i * 22; const sy = 345 - (((t * 40 + i * 12) % 70));
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; circle(ctx, sx, sy, 7 + (i % 3), 'rgba(255,255,255,0.35)');
  }
  // shelf items second row
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = ['#6ae8a8', '#e8d86a', '#e88a6a', '#6aa8e8', '#a86ae8', '#e86a8a'][i];
    rr(ctx, 60 + i * 72, 172, 44, 30, 6, ['#6ae8a8', '#e8d86a', '#e88a6a', '#6aa8e8', '#a86ae8', '#e86a8a'][i]);
  }
  // floorboard shading
  ctx.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 107, 360, 3, 360);
  // extra diffs
  const basketX = changed ? 900 : 880; ctx.fillStyle = '#c9a87a'; rr(ctx, basketX, 560, 80, 46, 12, '#c9a87a'); ctx.fillStyle = '#e08a3c'; circle(ctx, basketX + 40, 582, 14, '#e08a3c');
  const crateW = changed ? 60 : 50; ctx.fillStyle = '#8b6a4a'; rr(ctx, 1060, 560, crateW, 44, 5, '#8b6a4a'); ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2; ctx.strokeRect(1060, 560, crateW, 44);
  // prop-shaped jar (diff position)
  const jarX = changed ? 230 : 250;
  ctx.fillStyle = '#e88a6a'; rr(ctx, jarX, 416, 22, 26, 6, '#e88a6a');
  ctx.fillStyle = '#d9c9a8'; rr(ctx, jarX - 2, 412, 26, 7, 3, '#d9c9a8');
}

// ---------- scene: beach ----------
function drawBeach(ctx, changed, t) {
  ctx.fillStyle = grad(ctx, 0, -320, 0, 1040, [[0, '#ff7a4a'], [0.35, '#ffb07a'], [0.7, '#ffd3a8'], [1, '#f2d39a']]);
  ctx.fillRect(0, -320, FIELD.width, FIELD.height + 640);
  // sun
  circle(ctx, 1080, 110, 60, '#ff6a3a'); ctx.fillStyle = 'rgba(255,120,60,0.35)'; circle(ctx, 1080, 110, 100, 'rgba(255,120,60,0.35)');
  // clouds
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 9; i++) {
    const cx = 60 + i * 140 + Math.sin(t * 0.1 + i) * 6; const cy = 30 + (i % 4) * 40;
    circle(ctx, cx, cy, 26, 'rgba(255,255,255,0.8)'); circle(ctx, cx + 30, cy - 8, 34, 'rgba(255,255,255,0.8)'); circle(ctx, cx + 64, cy, 26, 'rgba(255,255,255,0.8)');
  }
  // sea
  ctx.fillStyle = grad(ctx, 0, 300, 0, 440, [[0, '#ff7a4a'], [1, '#c45a6a']]); ctx.fillRect(0, 300, FIELD.width, 140);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    for (let x = 0; x < FIELD.width; x += 16) {
      const y = 310 + i * 18 + Math.sin((x + t * 30) * 0.02 + i) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // sand
  ctx.fillStyle = grad(ctx, 0, 440, 0, 720, [[0, '#f2d39a'], [1, '#e6c486']]); ctx.fillRect(0, 440, FIELD.width, 280);
  ctx.fillStyle = '#e6c486'; for (let i = 0; i < 60; i++) ctx.fillRect((i * 97) % FIELD.width, 450 + (i * 31) % 240, 44, 2);
  // distant hills
  ctx.fillStyle = '#6b8e5a'; ctx.beginPath(); ctx.moveTo(0, 300); ctx.quadraticCurveTo(300, 260, 640, 300); ctx.quadraticCurveTo(980, 260, FIELD.width, 300); ctx.lineTo(FIELD.width, 300); ctx.closePath(); ctx.fill();
  // palm trees
  for (let i = 0; i < 2; i++) {
    const tx = 60 + i * 1160;
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(tx, 260, 16, 200);
    ctx.fillStyle = '#2d7a3e';
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(tx + 8, 260);
      ctx.quadraticCurveTo(tx + 8 + Math.cos(a) * 70, 220 + Math.sin(a) * 50, tx + 8 + Math.cos(a) * 100, 210 + Math.sin(a) * 70);
      ctx.lineWidth = 10; ctx.strokeStyle = '#2d7a3e'; ctx.stroke();
    }
  }
  // umbrellas
  const umbColors = ['#e05a4a', '#4a6fa5', '#6ee7a8'];
  for (let i = 0; i < 3; i++) {
    const c = (changed && i === 1) ? '#f2c94c' : umbColors[i];
    const ux = 200 + i * 340;
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ux, 440); ctx.lineTo(ux, 320); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(ux - 100, 320); ctx.quadraticCurveTo(ux, 250, ux + 100, 320); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; for (let k = 0; k < 5; k++) ctx.fillRect(ux - 80 + k * 32, 290, 22, 30);
  }
  // towels
  const towelCols = ['#e05a4a', '#7dd3fc', '#f2c94c'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = towelCols[i]; rr(ctx, 260 + i * 340, 470, 90, 55, 6, towelCols[i]);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(260 + i * 340, 492, 90, 7);
  }
  // boat
  ctx.fillStyle = '#6b4a2a'; ctx.beginPath(); ctx.moveTo(700, 400); ctx.lineTo(840, 400); ctx.lineTo(815, 435); ctx.lineTo(725, 435); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(770, 400); ctx.lineTo(770, 300); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(770, 305); ctx.lineTo(830, 345); ctx.lineTo(770, 390); ctx.closePath(); ctx.fill();
  if (!changed) { ctx.fillStyle = '#e05a4a'; ctx.fillRect(778, 340, 36, 9); } else { ctx.fillStyle = '#2f6fdb'; ctx.fillRect(778, 352, 36, 9); }
  // lighthouse
  ctx.fillStyle = '#f2f2f2'; ctx.fillRect(980, 230, 70, 240);
  ctx.fillStyle = '#e05a4a'; for (let i = 0; i < 5; i++) ctx.fillRect(980, 250 + i * 46, 70, 18);
  const lit = !changed;
  ctx.fillStyle = lit ? '#ffd166' : '#555'; rr(ctx, 970, 195, 90, 40, 6, lit ? '#ffd166' : '#555');
  if (lit) { ctx.fillStyle = 'rgba(255,209,102,0.45)'; circle(ctx, 1015, 215, 60, 'rgba(255,209,102,0.45)'); }
  // rocks
  ctx.fillStyle = '#8a8a8a'; for (let i = 0; i < 8; i++) { circle(ctx, 60 + i * 160, 490 + (i % 3) * 30, 14 + (i % 4) * 5, '#8a8a8a'); ctx.fillStyle = '#6a6a6a'; circle(ctx, 56 + i * 160, 486 + (i % 3) * 30, 6, '#6a6a6a'); ctx.fillStyle = '#8a8a8a'; }
  // shells
  for (let i = 0; i < 6; i++) circle(ctx, 500 + (i * 47) % 300, 500 + (i * 23) % 120, 9 + (i % 3) * 3, i % 2 ? '#f0d9a0' : '#e8b89a');
  if (!changed) circle(ctx, 782, 518, 10, '#f0d9a0');
  // crab
  const crabColor = changed ? '#4a6fa5' : '#e05a4a'; ctx.fillStyle = crabColor; circle(ctx, 900, 520, 22, crabColor); ctx.fillRect(878, 508, 12, 7); ctx.fillRect(910, 508, 12, 7);
  // kites
  for (let i = 0; i < 2; i++) {
    const kx = 300 + i * 500 + Math.sin(t * 0.8 + i) * 30;
    const ky = 120 + Math.cos(t * 0.9 + i) * 20;
    ctx.fillStyle = i ? '#6ee7a8' : '#f2c94c';
    ctx.beginPath(); ctx.moveTo(kx, ky - 22); ctx.lineTo(kx + 18, ky); ctx.lineTo(kx, ky + 22); ctx.lineTo(kx - 18, ky); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(kx, ky + 22);
    for (let j = 0; j < 6; j++) ctx.lineTo(kx + Math.sin(j) * 5, ky + 22 + j * 9); ctx.stroke();
    if (changed && i === 0) circle(ctx, kx + 2, ky + 52, 5, '#e05a4a');
  }
  // cloud moved (diff)
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const cx = changed ? 420 : 360;
  circle(ctx, cx, 70, 28, 'rgba(255,255,255,0.85)'); circle(ctx, cx + 30, 60, 36, 'rgba(255,255,255,0.85)'); circle(ctx, cx + 66, 70, 28, 'rgba(255,255,255,0.85)');
  // birds
  for (let i = 0; i < 6; i++) {
    const bx = 100 + i * 200 + Math.sin(t * 0.3 + i) * 20; const by = 40 + Math.cos(t * 0.5 + i) * 12;
    ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 8, by); ctx.quadraticCurveTo(bx, by - 6, bx + 8, by); ctx.stroke();
  }
  // extra diffs
  if (!changed) { ctx.fillStyle = '#e05a4a'; rr(ctx, 80, 760, 120, 60, 8, '#e05a4a'); } else { ctx.fillStyle = '#e05a4a'; rr(ctx, 100, 760, 120, 60, 8, '#e05a4a'); }
  const shellR = changed ? 14 : 10; ctx.fillStyle = '#f0d9a0'; circle(ctx, 500, 790, shellR, '#f0d9a0');
  ctx.fillStyle = changed ? '#7dd3fc' : '#6ee7a8'; rr(ctx, 820, 770, 180, 60, 8, changed ? '#7dd3fc' : '#6ee7a8'); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(820, 790, 180, 8);
  if (changed) { ctx.fillStyle = '#e05a4a'; circle(ctx, 1098, 790, 18, '#e05a4a'); for (let i = 0; i < 5; i++) { const a = i * 1.256; ctx.fillRect(1098 + Math.cos(a) * 12, 790 + Math.sin(a) * 12, 6, 6); } }
}

// ---------- scene: market ----------
function drawMarket(ctx, changed, t) {
  ctx.fillStyle = grad(ctx, 0, -320, 0, 110, [[0, '#2a1a4a'], [0.5, '#6a2a5a'], [1, '#c94a6a']]);
  ctx.fillRect(0, -320, FIELD.width, 430);
  ctx.fillStyle = grad(ctx, 0, 110, 0, 720, [[0, '#f2a06a'], [0.3, '#8b6a3a'], [1, '#3a2a1a']]);
  ctx.fillRect(0, 110, FIELD.width, 610);
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 50; i++) circle(ctx, (i * 137) % FIELD.width, (i * 73) % 200, 1 + (i % 2), 'rgba(255,255,255,0.8)');
  // moon
  circle(ctx, 1050, 80, 44, '#f2f2c0'); ctx.fillStyle = '#1a2a4a'; circle(ctx, 1058, 72, 36, '#1a2a4a');
  // ground (warm amber-brown planks)
  ctx.fillStyle = '#a07a4a'; ctx.fillRect(0, 110, FIELD.width, 10);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  for (let y = 130; y < 720; y += 18) for (let x = 0; x < FIELD.width; x += 60) ctx.fillRect(x + (y%36===0?0:30), y, 52, 4);
  // reflections
  ctx.fillStyle = 'rgba(255,209,102,0.12)'; for (let i = 0; i < 8; i++) ctx.fillRect(80 + i * 150, 260, 90, 460);
  // stalls large
  const stallColors = ['#c94a4a', '#4a8ac9', '#c9a84a', '#6ac98a'];
  const stallWidths = [260, 290, 250, 280];
  for (let i = 0; i < 4; i++) {
    const sx = 60 + i * 310; const sw = stallWidths[i]; const sc = stallColors[i];
    // awning (bigger, sagging)
    ctx.fillStyle = sc; ctx.beginPath(); ctx.moveTo(sx - 40, 110); ctx.quadraticCurveTo(sx + sw/2, 60 + (i%2)*10, sx + sw + 40, 110); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; for (let k = 0; k < 7; k++) ctx.fillRect(sx + k * (sw / 7), 80, sw / 14, 30);
    // hanging sign
    ctx.fillStyle = '#fff'; rr(ctx, sx + sw / 2 - 50, 120, 100, 34, 6, '#fff');
    const labels = ['NOODLES', 'TEA', 'TOYS', 'FRUIT'];
    text(ctx, labels[i], sx + sw / 2, 137, 14, '#333', 'center', '800');
    // body (taller)
    ctx.fillStyle = '#d9c9a8'; ctx.fillRect(sx, 110, sw, 320);
    ctx.fillStyle = '#c9b998'; ctx.fillRect(sx + 10, 120, sw - 20, 230);
    // counter
    ctx.fillStyle = '#8b6a4a'; ctx.fillRect(sx, 430, sw, 28); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(sx, 458, sw, 8);
    // shelves
    ctx.fillStyle = '#8b6a4a'; ctx.fillRect(sx + 10, 180, sw - 20, 7); ctx.fillRect(sx + 10, 260, sw - 20, 7); ctx.fillRect(sx + 10, 340, sw - 20, 7);
    const gcols = ['#e05a4a', '#f2c94c', '#6ee7a8', '#7dd3fc', '#a86ae8', '#ff9a6a', '#ff9a6a'];
    // stall interior backdrop + warm glow
    ctx.fillStyle = '#b8a88a'; ctx.fillRect(sx + 10, 125, sw - 20, 220);
    const glow = ctx.createRadialGradient(sx+sw/2, 230, 20, sx+sw/2, 230, sw/2);
    glow.addColorStop(0, 'rgba(255,209,102,0.28)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(sx+10, 125, sw-20, 220);
    // packed shelves
    for (let sh = 0; sh < 3; sh++) {
      const sy = 150 + sh * 70;
      ctx.fillStyle = '#8b6a4a'; ctx.fillRect(sx + 12, sy, sw - 24, 6);
      for (let g = 0; g < 7; g++) {
        const gx = sx + 14 + g * ((sw - 28) / 6);
        ctx.fillStyle = gcols[(i + g + sh) % gcols.length];
        if (sh === 0) { rr(ctx, gx, sy - 22, 26, 22, 4, gcols[(i+g+sh)%gcols.length]); }
        else if (sh === 1) { circle(ctx, gx + 10, sy - 10, 11, gcols[(i+g+sh)%gcols.length]); }
        else { rr(ctx, gx, sy - 18, 20, 18, 3, gcols[(i+g+sh)%gcols.length]); ctx.fillStyle='rgba(255,255,255,0.3)'; ctx.fillRect(gx+2, sy-16, 6, 14); }
      }
    }
    // vendor figure behind counter
    ctx.fillStyle = '#6b4a2a'; rr(ctx, sx + sw/2 - 14, 360, 28, 70, 6, '#6b4a2a');
    ctx.fillStyle = '#f2d3a8'; circle(ctx, sx + sw/2, 350, 12, '#f2d3a8');
    ctx.fillStyle = '#3a2a1a'; circle(ctx, sx + sw/2, 342, 10, '#3a2a1a');
    // apron
    ctx.fillStyle = '#f2e6d0'; rr(ctx, sx + sw/2 - 12, 372, 24, 40, 4, '#f2e6d0');
    ctx.fillStyle = '#c94a4a'; ctx.fillRect(sx + sw/2 - 12, 372, 24, 6);
    // hanging lanterns inside
    for (let h = 0; h < 3; h++) {
      const hx = sx + 30 + h * (sw / 3);
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, 125); ctx.lineTo(hx, 140); ctx.stroke();
      ctx.fillStyle = '#ffd166'; circle(ctx, hx, 145, 7, '#ffd166'); ctx.fillStyle='rgba(255,209,102,0.35)'; circle(ctx, hx, 145, 14, 'rgba(255,209,102,0.35)');
    }
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; for (let k = 0; k < 4; k++) ctx.fillRect(sx + 12 + k * 52, 280, 44, 6);
    // goods: layered piles filling stall interior
    // back row bowls
    for (let g = 0; g < 5; g++) {
      const bx = sx + 16 + g * ((sw - 32) / 4); const by = 135;
      ctx.fillStyle = '#f0e0c0'; rr(ctx, bx, by, 40, 18, 9, '#f0e0c0');
      ctx.fillStyle = gcols[(i + g) % gcols.length];
      for (let k = 0; k < 4; k++) circle(ctx, bx + 6 + k * 8, by + 4, 5, gcols[(i + g + k) % gcols.length]);
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(bx + 2, by + 2, 8, 6);
    }
    // middle row produce
    for (let g = 0; g < 6; g++) {
      const bx = sx + 12 + g * 40; const by = 200 + (g % 2) * 8;
      ctx.fillStyle = gcols[(i + g + 2) % gcols.length];
      circle(ctx, bx + 14, by + 12, 13, gcols[(i + g + 2) % gcols.length]);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; circle(ctx, bx + 9, by + 7, 4, 'rgba(255,255,255,0.35)');
      ctx.fillStyle = 'rgba(0,0,0,0.15)'; circle(ctx, bx + 14, by + 16, 13, 'rgba(0,0,0,0.15)');
    }
    // front row boxes/toys
    for (let g = 0; g < 5; g++) {
      const bx = sx + 18 + g * 46; const by = 290 + (g % 2) * 6;
      ctx.fillStyle = gcols[(i + g + 4) % gcols.length];
      rr(ctx, bx, by, 34, 40, 6, gcols[(i + g + 4) % gcols.length]);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(bx + 2, by + 2, 8, 36);
      ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(bx + 26, by + 2, 6, 36);
    }
    if (!changed && i === 0) {
      ctx.fillStyle = '#a86ae8'; rr(ctx, sx + sw - 46, 360, 34, 40, 6, '#a86ae8');
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(sx + sw - 44, 362, 8, 36);
    }
  }
  // lanterns (diff colour)
  for (let i = 0; i < 6; i++) {
    const lx = 140 + i * 200 + (i === 2 ? 60 : 0);
    const lc = (changed && i === 2) ? '#7dd3fc' : '#ffd166';
    drawLantern(ctx, lx, 190, lc, true, t);
  }
  // signs with letter diff
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 4; i++) {
    rr(ctx, 90 + i * 300, 275, 130, 38, 6, '#fff');
    text(ctx, `Stall A${i + 1}`, 155 + i * 300, 285, 17, '#333', 'center');
    // small status dot (same colour; diff moved off-label)
    circle(ctx, 120 + i * 300, 294, 6, '#e05a4a');
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; circle(ctx, 203 + i * 300, 292, 2, 'rgba(255,255,255,0.6)');
  }
  // arrow sign diff
  ctx.fillStyle = '#fff'; rr(ctx, 600, 120, 90, 46, 6, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath();
  if (changed) { ctx.moveTo(660, 143); ctx.lineTo(625, 143); ctx.lineTo(638, 128); }
  else { ctx.moveTo(625, 143); ctx.lineTo(660, 143); ctx.lineTo(647, 128); }
  ctx.stroke();
  // bunting top
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(FIELD.width, 150); ctx.stroke();
  for (let i = 0; i < 20; i++) {
    const fx = i * 64; ctx.fillStyle = ['#e05a4a', '#f2c94c', '#6ee7a8', '#7dd3fc'][i % 4];
    ctx.beginPath(); ctx.moveTo(fx, 150); ctx.lineTo(fx + 22, 178); ctx.lineTo(fx + 44, 150); ctx.closePath(); ctx.fill();
  }
  // string lights top
  for (let i = 0; i < 16; i++) {
    const x = 50 + i * 78 + Math.sin(t * 0.5 + i) * 2; const y = 125 + Math.sin(t * 0.7 + i * 0.6) * 3;
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1; if (i > 0) { ctx.beginPath(); ctx.moveTo(50 + (i - 1) * 78, 125); ctx.lineTo(x, y); ctx.stroke(); }
    circle(ctx, x, y, 5, '#ffd166'); ctx.fillStyle = 'rgba(255,209,102,0.35)'; circle(ctx, x, y, 11, 'rgba(255,209,102,0.35)');
  }
  // hanging flags (diff colour)
  for (let i = 0; i < 12; i++) {
    const fx = 80 + i * 100 + Math.sin(t * 0.6 + i) * 3;
    ctx.fillStyle = (changed && i === 4) ? '#6ee7a8' : (i % 2 ? '#e05a4a' : '#f2c94c');
    ctx.beginPath(); ctx.moveTo(fx, 150); ctx.lineTo(fx + 16, 172); ctx.lineTo(fx - 16, 172); ctx.closePath(); ctx.fill();
  }
  // foreground market tables with goods
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(480, 520, 340, 20);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = '#d9c9a8'; ctx.fillRect(490 + i * 48, 490, 42, 30); }
  // food carts
  for (let i = 0; i < 2; i++) {
    const cx = 160 + i * 900;
    ctx.fillStyle = '#8b6a4a'; rr(ctx, cx, 500, 120, 90, 8, '#8b6a4a');
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(cx, 492, 120, 8);
    ctx.fillStyle = '#d9c9a8'; rr(ctx, cx + 10, 510, 100, 40, 6, '#d9c9a8');
    // steam
    for (let j = 0; j < 4; j++) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; circle(ctx, cx + 20 + j*22, 495 - ((t*30+j*10)%40), 8, 'rgba(255,255,255,0.35)'); }
  }
  // 3 sagging lantern strings across sky
  for (let row = 0; row < 3; row++) {
    const baseY = 55 + row * 35;
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= FIELD.width; x += 20) {
      const y = baseY + Math.sin(x * 0.008 + row) * 14;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const x = 40 + i * 92;
      const y = baseY + Math.sin(x * 0.008 + row) * 14 + 6;
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, baseY + Math.sin(x*0.008+row)*14); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = row%2 ? '#ffd166' : '#ff9a6a';
      circle(ctx, x, y + 8, 9, row%2 ? '#ffd166' : '#ff9a6a');
      ctx.fillStyle = row%2 ? 'rgba(255,209,102,0.45)' : 'rgba(255,154,106,0.45)';
      circle(ctx, x, y + 8, 22, row%2 ? 'rgba(255,209,102,0.45)' : 'rgba(255,154,106,0.45)');
    }
  }
  // warm ground base (no navy band)
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(0, 500, FIELD.width, 220);
  ctx.fillStyle = '#8b6a3a'; ctx.fillRect(0, 500, FIELD.width, 30);
  ctx.fillStyle = 'rgba(255,209,102,0.12)';
  for (let i = 0; i < 8; i++) { const x = 80 + i * 150; const gg = ctx.createRadialGradient(x, 520, 0, x, 520, 120); gg.addColorStop(0, 'rgba(255,209,102,0.25)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(x - 120, 400, 240, 240); }
  // big visitors in foreground (jittered, varied, overlapping groups)
  const vcols = ['#e05a4a','#4a6fa5','#f2c94c','#6ee7a8','#a86ae8','#ff9a6a','#fff','#3a2a1a'];
  const rng = (n) => (Math.sin(n*12.9898)*43758.5453 % 1 + 1) % 1;
  for (let i = 0; i < 18; i++) {
    const x = 20 + i * 72 + rng(i)*40 - 20;
    const y = 540 + rng(i+7)*90;
    const h = 85 + rng(i+3)*30;
    const c = vcols[i % vcols.length];
    const depth = rng(i+11);
    // body
    ctx.fillStyle = c; rr(ctx, x - 16, y - h + 20, 32, h - 20, 6, c);
    // head
    ctx.fillStyle = '#f2d3a8'; circle(ctx, x, y - h, 13, '#f2d3a8');
    // hair/hat
    ctx.fillStyle = i%2 ? '#3a2a1a' : '#f2c94c';
    if (i%4===0) { rr(ctx, x-15, y-h-12, 30, 14, 4, i%2?'#3a2a1a':'#f2c94c'); }
    else if (i%4===1) { circle(ctx, x, y-h-7, 12, i%2?'#3a2a1a':'#f2c94c'); }
    else { ctx.fillStyle='#3a2a1a'; circle(ctx, x, y-h-4, 10, '#3a2a1a'); }
    // arms
    ctx.strokeStyle = '#f2d3a8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x-16, y-h+30); ctx.lineTo(x-26, y-h+46); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+16, y-h+30); ctx.lineTo(x+26, y-h+46); ctx.stroke();
    // legs
    ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x-10, y-2, 8, 24); ctx.fillRect(x+2, y-2, 8, 24);
    // bags/umbrellas
    if (i%3===0) { ctx.fillStyle = '#6b4a2a'; rr(ctx, x+14, y-h+30, 16, 22, 3, '#6b4a2a'); }
    if (i%5===0) { ctx.strokeStyle = '#4a6fa5'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x, y-h); ctx.lineTo(x, y-h-40); ctx.stroke(); ctx.fillStyle='rgba(74,111,165,0.35)'; ctx.beginPath(); ctx.arc(x, y-h-40, 30, Math.PI, 0); ctx.fill(); }
  }
  // crates/barrels foreground
  for (let i = 0; i < 6; i++) { const cx = 80 + i * 200; ctx.fillStyle = '#6b4a2a'; circle(ctx, cx, 640, 22, '#6b4a2a'); ctx.fillStyle = '#8b6a4a'; circle(ctx, cx, 634, 15, '#8b6a4a'); }
  // light pools
  for (let i = 0; i < 6; i++) { const x = 120 + i*200; const gg = ctx.createRadialGradient(x, 520, 0, x, 520, 110); gg.addColorStop(0,'rgba(255,209,102,0.22)'); gg.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=gg; ctx.fillRect(x-110,410,220,220); }
  // extra diffs
  if (!changed) { ctx.fillStyle = '#fff'; rr(ctx, 300, 140, 40, 30, 4, '#fff'); text(ctx, 'SALE', 320, 155, 11, '#333', 'center', '800'); }
  if (changed) { ctx.fillStyle = '#6b4a2a'; circle(ctx, 500, 520, 20, '#6b4a2a'); ctx.fillStyle = '#8b6a4a'; circle(ctx, 500, 514, 14, '#8b6a4a'); }
  const crateX = changed ? 920 : 880; ctx.fillStyle = '#8b6a4a'; rr(ctx, crateX, 285, 40, 30, 4, '#8b6a4a'); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(crateX, 285, 40, 6);
  const barrelR = changed ? 26 : 18; ctx.fillStyle = '#6b4a2a'; circle(ctx, 1100, 500, barrelR, '#6b4a2a'); ctx.fillStyle = '#8b6a4a'; circle(ctx, 1100, 495, barrelR - 6, '#8b6a4a');
  if (changed) { ctx.fillStyle = '#6b4a2a'; circle(ctx, 350, 560, 20, '#6b4a2a'); ctx.fillStyle = '#8b6a4a'; circle(ctx, 350, 554, 14, '#8b6a4a'); }
  // prop-shaped jar (diff colour)
  if (changed) { ctx.fillStyle = '#4a8ac9'; rr(ctx, 740, 500, 40, 30, 4, '#4a8ac9'); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(742, 502, 8, 26); }
}

// ---------- scene: library ----------
function drawLibrary(ctx, changed, t) {
  ctx.fillStyle = grad(ctx, 0, -320, 0, 1040, [[0, '#d8c8a8'], [0.5, '#b8a888'], [1, '#6b4a2a']]);
  ctx.fillRect(0, -320, FIELD.width, FIELD.height + 640);
  // floor
  ctx.fillStyle = grad(ctx, 0, 300, 0, 720, [[0, '#7a5a3a'], [1, '#4a3020']]); ctx.fillRect(0, 300, FIELD.width, 420);
  ctx.fillStyle = 'rgba(0,0,0,0.1)'; for (let i = 0; i < 10; i++) ctx.fillRect(i * 128, 300, 2, 420);
  // bookshelves back wall
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(30, 40, 560, 280);
  for (let r = 0; r < 5; r++) {
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(30, 40 + r * 56, 560, 9);
    for (let c = 0; c < 11; c++) {
      const col = (changed && r === 1 && c === 3) ? '#6ee7a8' : ['#e05a4a', '#f2c94c', '#4a6fa5', '#6ee7a8', '#a86ae8'][(r + c) % 5];
      ctx.fillStyle = col; const bh = 38 + (c % 3) * 6; ctx.fillRect(38 + c * 50, 48 + r * 56 - (bh - 38), 42, bh);
    }
  }
  // ladder diff position
  const ladderX = changed ? 560 : 520;
  ctx.fillStyle = '#8b6a3c'; ctx.fillRect(ladderX, 100, 10, 280); ctx.fillRect(ladderX + 44, 100, 10, 280);
  for (let i = 0; i < 7; i++) ctx.fillRect(ladderX, 120 + i * 40, 54, 7);
  // lamp (diff lit)
  ctx.fillStyle = '#333'; ctx.fillRect(690, 100, 8, 150);
  const lampLit = !changed;
  ctx.fillStyle = lampLit ? '#ffd166' : '#555'; circle(ctx, 694, 90, 24, lampLit ? '#ffd166' : '#555');
  if (lampLit) { ctx.fillStyle = 'rgba(255,209,102,0.4)'; circle(ctx, 694, 90, 50, 'rgba(255,209,102,0.4)'); }
  // globe (diff colour)
  const globeColor = changed ? '#6ee7a8' : '#4a8ac9';
  circle(ctx, 870, 190, 58, globeColor); ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(870, 190, 58, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(866, 248, 8, 44); ctx.fillRect(840, 292, 60, 9);
  // armchair (diff cushion)
  ctx.fillStyle = '#6b4a8a'; rr(ctx, 980, 420, 220, 130, 18, '#6b4a8a');
  ctx.fillStyle = changed ? '#f2c94c' : '#e05a4a'; rr(ctx, 1000, 442, 180, 78, 14, changed ? '#f2c94c' : '#e05a4a');
  // clock wall (diff hands)
  ctx.fillStyle = '#fff'; circle(ctx, 1110, 110, 46, '#fff');
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1110, 110, 46, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1110, 110); if (changed) ctx.lineTo(1110, 80); else ctx.lineTo(1135, 110); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1110, 110); ctx.lineTo(1110, 140); ctx.stroke();
  // rug
  ctx.fillStyle = '#6b4a8a'; rr(ctx, 930, 395, 280, 170, 22, '#6b4a8a');
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; rr(ctx, 952, 418, 236, 124, 18, 'rgba(255,255,255,0.15)');
  // reading table + books
  ctx.fillStyle = '#8b6a4a'; rr(ctx, 680, 495, 200, 14, 5, '#8b6a4a');
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(692, 509, 9, 46); ctx.fillRect(861, 509, 9, 46);
  ctx.fillStyle = '#e05a4a'; ctx.fillRect(700, 472, 64, 23);
  ctx.fillStyle = '#4a6fa5'; ctx.fillRect(772, 466, 56, 29);
  // plant
  drawPlant(ctx, 640, 490, 60, '#3fa34d');
  // desk
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(700, 460, 280, 18); ctx.fillRect(712, 478, 9, 64); ctx.fillRect(971, 478, 9, 64);
  // floating dust
  for (let i = 0; i < 10; i++) {
    const dx = 180 + i * 120 + Math.sin(t * 0.5 + i) * 20;
    const dy = 90 + Math.cos(t * 0.7 + i) * 60;
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; circle(ctx, dx, dy, 2.5, 'rgba(255,255,255,0.25)');
  }
  // back wall upper detail
  ctx.fillStyle = '#8b6a4a'; ctx.fillRect(30, 320, 560, 12);
  // book stacks on floor
  ctx.fillStyle = '#e05a4a'; ctx.fillRect(600, 520, 40, 18); ctx.fillStyle = '#4a6fa5'; ctx.fillRect(600, 502, 36, 18);
  // extra diffs
  // prop-shaped cup (diff)
  if (!changed) { ctx.fillStyle = '#fff'; circle(ctx, 168, 285, 14, '#fff'); ctx.fillStyle = '#4a6fa5'; circle(ctx, 168, 283, 8, '#4a6fa5'); }
  if (!changed) { ctx.fillStyle = '#e05a4a'; ctx.fillRect(600, 520, 40, 18); } // duplicate? keep
  const rugW = changed ? 300 : 280; ctx.fillStyle = '#6b4a8a'; rr(ctx, 930, 760, rugW, 150, 22, '#6b4a8a'); ctx.fillStyle = 'rgba(255,255,255,0.15)'; rr(ctx, 952, 782, rugW - 22, 106, 18, 'rgba(255,255,255,0.15)');
  if (changed) { ctx.fillStyle = '#3fa34d'; circle(ctx, 658, 490, 18, '#3fa34d'); } else { ctx.fillStyle = '#3fa34d'; circle(ctx, 640, 490, 18, '#3fa34d'); }
  ctx.fillStyle = changed ? '#4a6fa5' : '#e05a4a'; ctx.fillRect(700, 472, 64, 23);
}

// ---------- scene: aquarium ----------
function drawAquarium(ctx, changed, t) {
  ctx.fillStyle = grad(ctx, 0, -320, 0, 1040, [[0, '#0a2a4a'], [0.4, '#1a3a5a'], [1, '#0d4a6a']]);
  ctx.fillRect(0, -320, FIELD.width, FIELD.height + 640);
  // big tank glass
  ctx.fillStyle = 'rgba(120,200,230,0.2)'; rr(ctx, 50, 160, 560, 460, 18, 'rgba(120,200,230,0.2)');
  ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 5; rr(ctx, 50, 160, 560, 460, 18, null, '#7dd3fc');
  // small tank
  ctx.fillStyle = 'rgba(120,200,230,0.2)'; rr(ctx, 650, 220, 320, 300, 14, 'rgba(120,200,230,0.2)');
  ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 4; rr(ctx, 650, 220, 320, 300, 14, null, '#7dd3fc');
  // coral (diff shape)
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = ['#ff7a9a', '#ff9a6a', '#c96aff', '#6affc9'][i];
    const cx = 120 + i * 120; const cy = 560;
    if (changed && i === 1) {
      ctx.fillRect(cx - 7, cy - 130, 14, 130); circle(ctx, cx, cy - 130, 20, '#ff9a6a');
    } else {
      ctx.fillRect(cx - 7, cy - 75, 14, 75); circle(ctx, cx, cy - 75, 16, ['#ff7a9a', '#ff9a6a', '#c96aff', '#6affc9'][i]);
    }
  }
  // fish big tank
  for (let i = 0; i < 7; i++) {
    const fx = 110 + (i * 73 + t * 22 * (i % 2 ? 1 : -1)) % 420;
    const fy = 250 + (i * 41) % 260;
    ctx.fillStyle = ['#ff6b7a', '#7dd3fc', '#6ee7a8', '#f2c94c', '#a86ae8', '#ffffff', '#ff9a6a'][i];
    ctx.beginPath(); ctx.ellipse(fx, fy, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx - 20, fy); ctx.lineTo(fx - 32, fy - 10); ctx.lineTo(fx - 32, fy + 10); ctx.closePath(); ctx.fill();
    circle(ctx, fx + 10, fy - 2, 2.5, '#000');
  }
  // stationary fish diff colour
  ctx.fillStyle = changed ? '#ffd166' : '#ff6b7a';
  ctx.beginPath(); ctx.ellipse(300, 350, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(278, 350); ctx.lineTo(264, 340); ctx.lineTo(264, 360); ctx.closePath(); ctx.fill();
  circle(ctx, 314, 348, 2.5, '#000');
  // second tank fish
  for (let i = 0; i < 5; i++) {
    const fx = 690 + (i * 50 + t * 16) % 240; const fy = 280 + (i * 37) % 180;
    ctx.fillStyle = ['#ff9a6a', '#7dd3fc', '#6ee7a8', '#f2c94c', '#a86ae8'][i];
    ctx.beginPath(); ctx.ellipse(fx, fy, 16, 8, 0, 0, Math.PI * 2); ctx.fill();
  }
  // shell present only original
  if (!changed) {
    circle(ctx, 400, 500, 13, '#e8b89a'); ctx.fillStyle = '#d0a080'; ctx.fillRect(393, 495, 14, 10);
  }
  // bubbles
  for (let i = 0; i < 16; i++) {
    const bx = 90 + (i * 67) % 500; const by = 590 - ((t * 60 + i * 40) % 400);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2); ctx.stroke();
  }
  // diver present only original
  if (!changed) {
    ctx.fillStyle = 'rgba(20,30,50,0.85)';
    circle(ctx, 1000, 320, 20, 'rgba(20,30,50,0.85)'); ctx.fillRect(986, 340, 28, 66);
    ctx.fillRect(974, 352, 12, 44); ctx.fillRect(1014, 352, 12, 44);
    ctx.fillStyle = '#4a6fa5'; ctx.fillRect(980, 348, 10, 46);
  }
  // sand bottom
  ctx.fillStyle = '#0a3a2a'; ctx.fillRect(0, 590, FIELD.width, 130);
  ctx.fillStyle = '#0d4a3a'; for (let i = 0; i < 40; i++) ctx.fillRect((i * 67) % FIELD.width, 595 + (i * 13) % 60, 4, 4);
  // seaweed
  for (let i = 0; i < 14; i++) {
    const sx = 40 + i * 90; ctx.strokeStyle = '#2d7a3e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, 620);
    for (let j = 0; j < 7; j++) ctx.lineTo(sx + Math.sin(j * 0.8 + i) * 14, 620 - j * 20); ctx.stroke();
  }
  // rocks
  ctx.fillStyle = '#4a4a5a'; for (let i = 0; i < 9; i++) circle(ctx, 80 + i * 140, 605 + (i % 3) * 18, 16 + (i % 4) * 5, '#4a4a5a');
  // tank stands
  ctx.fillStyle = '#333'; ctx.fillRect(40, 620, 580, 18); ctx.fillRect(640, 520, 340, 18);
  // sign (diff number)
  ctx.fillStyle = '#fff'; rr(ctx, 1040, 555, 180, 70, 9, '#fff');
  text(ctx, changed ? 'Tank 2' : 'Tank 7', 1130, 590, 22, '#0a2a4a', 'center');
  // light (diff lit)
  const lightLit = !changed;
  ctx.fillStyle = lightLit ? '#ffd166' : '#555'; circle(ctx, 320, 160, 16, lightLit ? '#ffd166' : '#555');
  if (lightLit) { ctx.fillStyle = 'rgba(255,209,102,0.45)'; circle(ctx, 320, 160, 46, 'rgba(255,209,102,0.45)'); }
  // plants in tank
  for (let i = 0; i < 6; i++) {
    const px = 70 + i * 90; ctx.fillStyle = '#2d7a3e'; ctx.fillRect(px, 565, 5, -45 - (i % 3) * 22);
    circle(ctx, px + 2, 520 - (i % 3) * 22, 11, '#3fa34d');
  }
  // water caustics
  ctx.fillStyle = 'rgba(120,200,230,0.12)';
  for (let i = 0; i < 20; i++) {
    const x = 60 + (i * 61) % 540; const y = 180 + (i * 37) % 380;
    ctx.fillRect(x, y, 40, 3);
  }
  // extra diffs
  if (changed) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(150, 300, 5, 0, Math.PI * 2); ctx.stroke(); }
  const fishX = changed ? 520 : 480; ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.ellipse(fishX, 250, 16, 8, 0, 0, Math.PI * 2); ctx.fill();
  if (changed) { ctx.fillStyle = '#ff9a6a'; ctx.beginPath(); ctx.ellipse(716, 280, 16, 8, 0, 0, Math.PI * 2); ctx.fill(); }
  const rockR = changed ? 22 : 16; ctx.fillStyle = '#4a4a5a'; circle(ctx, 900, 600, rockR, '#4a4a5a');
  ctx.fillStyle = '#fff'; rr(ctx, 1040, 555, 180, 70, 9, '#fff'); text(ctx, changed ? 'Tank 2' : 'Tank 7', 1130, 590, 22, '#0a2a4a', 'center');
}


function drawTopBand(ctx, sceneId, t) {
  if (sceneId === 'garden') {
    const clouds = [[120, -250, 30], [360, -270, 38], [700, -240, 32], [980, -260, 34], [1180, -230, 28]];
    ctx.fillStyle = 'rgba(255,220,180,0.85)';
    for (const [cx, cy, r] of clouds) {
      circle(ctx, cx, cy, r, 'rgba(255,220,180,0.85)');
      circle(ctx, cx + r * 0.9, cy - 6, r * 0.75, 'rgba(255,220,180,0.85)');
      circle(ctx, cx + 2 * r * 0.9, cy, r * 0.8, 'rgba(255,220,180,0.85)');
    }
  } else if (sceneId === 'kitchen') {
    ctx.fillStyle = 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, -320, FIELD.width, 120);
    // hanging utensils
    ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const x = 120 + i * 190;
      ctx.beginPath(); ctx.moveTo(x, -320); ctx.lineTo(x, -230); ctx.stroke();
      ctx.fillStyle = '#888'; circle(ctx, x, -225, 14, '#888');
      ctx.fillStyle = '#c0c0c0'; ctx.fillRect(x - 6, -215, 12, 28);
    }
  } else if (sceneId === 'beach') {
    const clouds = [[200, -240, 50], [520, -270, 65], [900, -220, 45]];
    ctx.fillStyle = 'rgba(255,200,170,0.8)';
    for (const [cx, cy, r] of clouds) {
      circle(ctx, cx, cy, r, 'rgba(255,200,170,0.8)');
      circle(ctx, cx + r * 0.9, cy - 10, r * 0.8, 'rgba(255,200,170,0.8)');
      circle(ctx, cx + 2 * r, cy, r * 0.85, 'rgba(255,200,170,0.8)');
    }
  } else if (sceneId === 'market') {
    // stars already in scene; add distant rooftops
    ctx.fillStyle = '#1a2030';
    ctx.beginPath();
    ctx.moveTo(0, -60); ctx.lineTo(120, -160); ctx.lineTo(260, -90); ctx.lineTo(400, -180); ctx.lineTo(560, -110); ctx.lineTo(720, -190); ctx.lineTo(900, -120); ctx.lineTo(1080, -170); ctx.lineTo(1280, -80); ctx.lineTo(1280, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a3040';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(80 + i * 210, -120 + (i % 3) * 30, 60, 80);
      // lit warm windows
      ctx.fillStyle = '#ffd166';
      for (let w = 0; w < 2; w++) ctx.fillRect(92 + i * 210, -100 + (i % 3) * 30 + w * 24, 14, 16);
      ctx.fillStyle = '#2a3040';
    }
  } else if (sceneId === 'library') {
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, -320, FIELD.width, 120);
  } else if (sceneId === 'aquarium') {
    // light rays
    ctx.fillStyle = 'rgba(120,200,230,0.08)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(200 + i * 220, -320);
      ctx.lineTo(160 + i * 220, 0);
      ctx.lineTo(260 + i * 220, 0);
      ctx.lineTo(300 + i * 220, -320);
      ctx.closePath(); ctx.fill();
    }
  }
}

function drawBottomBand(ctx, sceneId, changed, t) {
  if (sceneId === 'garden') {
    // one checkered picnic blanket bottom-right
    ctx.fillStyle = '#e05a4a'; rr(ctx, 860, 760, 260, 130, 12, '#e05a4a');
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) ctx.fillRect(860, 760 + i * 32 + 8, 260, 6);
    for (let i = 0; i < 4; i++) ctx.fillRect(860 + i * 65, 760, 6, 130);
    // basket
    ctx.fillStyle = '#8b6a3c'; rr(ctx, 900, 780, 70, 46, 8, '#8b6a3c');
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(900, 772, 70, 8);
    // plates
    ctx.fillStyle = '#fff'; circle(ctx, 990, 820, 24, '#fff'); circle(ctx, 1040, 815, 20, '#fff');
    // teapot
    ctx.fillStyle = '#4a6fa5'; circle(ctx, 1080, 810, 22, '#4a6fa5'); ctx.fillRect(1060, 800, 8, 22);
    // cake
    ctx.fillStyle = '#f2c94c'; rr(ctx, 920, 840, 60, 30, 6, '#f2c94c');
    ctx.fillStyle = '#e05a4a'; circle(ctx, 950, 832, 8, '#e05a4a');
    // book
    ctx.fillStyle = '#a86ae8'; ctx.fillRect(1000, 845, 50, 30); ctx.fillStyle = '#fff'; ctx.fillRect(1000, 845, 50, 4);
    // large flower bed bottom-left
    ctx.fillStyle = '#6b4028'; rr(ctx, 60, 760, 260, 50, 8, '#6b4028');
    const fcols = ['#e05a4a', '#f2c94c', '#7dd3fc', '#a86ae8', '#6ee7a8'];
    for (let i = 0; i < 11; i++) {
      const fx = 70 + i * 22; const fh = 30 + (i % 4) * 12;
      ctx.fillStyle = '#2d7a3e'; ctx.fillRect(fx, 760 - fh, 4, fh);
      circle(ctx, fx + 2, 760 - fh - 4, 7 + (i % 3) * 2, fcols[i % fcols.length]);
    }
    // watering can
    ctx.fillStyle = '#4a6fa5'; rr(ctx, 340, 780, 50, 40, 7, '#4a6fa5');
    ctx.fillStyle = '#3a5a8a'; ctx.fillRect(385, 765, 8, 28); ctx.fillRect(385, 763, 26, 8);
    // butterfly
    ctx.fillStyle = '#a86ae8'; circle(ctx, 300, 740, 6, '#a86ae8'); ctx.fillStyle = '#7dd3fc'; circle(ctx, 292, 736, 5, '#7dd3fc'); circle(ctx, 308, 736, 5, '#7dd3fc');
    // varied bushes at edges
    ctx.fillStyle = '#2d7a3e'; circle(ctx, 50, 900, 60, '#2d7a3e'); circle(ctx, 140, 880, 45, '#3fa34d'); circle(ctx, 1200, 890, 70, '#2d7a3e'); circle(ctx, 1100, 870, 50, '#3fa34d');
  } else if (sceneId === 'kitchen') {
    // foreground table edge
    ctx.fillStyle = '#d9a066'; rr(ctx, 0, 760, FIELD.width, 40, 8, '#d9a066');
    ctx.fillStyle = '#a06a3a'; ctx.fillRect(0, 800, FIELD.width, 6);
    // chairs
    ctx.fillStyle = '#6b4a8a';
    rr(ctx, 180, 780, 60, 30, 6, '#6b4a8a'); rr(ctx, 1040, 780, 60, 30, 6, '#6b4a8a');
    // cat basket
    ctx.fillStyle = '#c9a87a'; rr(ctx, 880, 800, 90, 50, 12, '#c9a87a');
    ctx.fillStyle = '#a08060'; rr(ctx, 888, 808, 74, 34, 10, '#a08060');
    ctx.fillStyle = '#e08a3c'; circle(ctx, 925, 825, 16, '#e08a3c');
    // vegetable crates
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#8b6a4a'; rr(ctx, 60 + i * 120, 820, 80, 50, 6, '#8b6a4a');
      ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2; ctx.strokeRect(60 + i * 120, 820, 80, 50);
      ctx.fillStyle = '#6ee7a8'; for (let k = 0; k < 4; k++) circle(ctx, 75 + i * 120 + k * 16, 835, 8, '#6ee7a8');
    }
    // plant pots
    ctx.fillStyle = '#c94a4a'; rr(ctx, 1180, 790, 40, 50, 6, '#c94a4a');
    ctx.fillStyle = '#3fa34d'; circle(ctx, 1200, 780, 22, '#3fa34d');
  } else if (sceneId === 'beach') {
    // foreground sand toys
    ctx.fillStyle = '#e05a4a'; rr(ctx, 80, 760, 120, 60, 8, '#e05a4a');
    ctx.fillStyle = '#f2c94c'; circle(ctx, 260, 790, 28, '#f2c94c');
    ctx.fillStyle = '#7dd3fc'; rr(ctx, 320, 770, 90, 40, 6, '#7dd3fc');
    // shells
    for (let i = 0; i < 6; i++) circle(ctx, 500 + i * 40, 790 + (i % 2) * 12, 10, i % 2 ? '#f0d9a0' : '#e8b89a');
    // bucket
    ctx.fillStyle = '#4a6fa5'; rr(ctx, 700, 760, 60, 70, 6, '#4a6fa5');
    ctx.fillStyle = '#3a5a8a'; ctx.fillRect(700, 760, 60, 10);
    // towel
    ctx.fillStyle = '#6ee7a8'; rr(ctx, 820, 770, 180, 60, 8, '#6ee7a8');
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(820, 790, 180, 8);
    // starfish
    ctx.fillStyle = '#e05a4a'; circle(ctx, 1080, 790, 18, '#e05a4a');
    for (let i = 0; i < 5; i++) { const a = i * 1.256; ctx.fillRect(1080 + Math.cos(a) * 12, 790 + Math.sin(a) * 12, 6, 6); }
} else if (sceneId === 'market') {
    // warm ground fill (no navy band)
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(0, 720, FIELD.width, 320);
    ctx.fillStyle = '#8b6a3a'; ctx.fillRect(0, 720, FIELD.width, 40);
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    for (let y = 740; y < 1040; y += 18) for (let x = 0; x < FIELD.width; x += 60) ctx.fillRect(x + (y%36===0?0:30), y, 52, 4);
    // light pools
    for (let i = 0; i < 8; i++) { const x = 80 + i * 150; const gg = ctx.createRadialGradient(x, 760, 0, x, 760, 130); gg.addColorStop(0, 'rgba(255,209,102,0.28)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(x - 130, 630, 260, 260); }
    // big foreground visitors (varied, overlapping, cropped at bottom)
    const vcols2 = ['#e05a4a','#4a6fa5','#f2c94c','#6ee7a8','#a86ae8','#ff9a6a','#fff'];
    const rng3 = (n) => (Math.sin(n*9.7)*12345.6 % 1 + 1) % 1;
    for (let i = 0; i < 16; i++) {
      const x = 30 + i * 82 + rng3(i)*30 - 15;
      const y = 780 + rng3(i+3)*60;
      const h = 90 + rng3(i+7)*20;
      const c = vcols2[i % vcols2.length];
      ctx.fillStyle = c; rr(ctx, x - 18, y - h + 20, 36, h - 20, 6, c);
      ctx.fillStyle = '#f2d3a8'; circle(ctx, x, y - h, 14, '#f2d3a8');
      ctx.fillStyle = i%2 ? '#3a2a1a' : '#f2c94c';
      if (i%3===0) rr(ctx, x-16, y-h-12, 32, 12, 4, i%2?'#3a2a1a':'#f2c94c');
      else circle(ctx, x, y-h-7, 12, i%2?'#3a2a1a':'#f2c94c');
      ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x-12, y-2, 9, 26); ctx.fillRect(x+3, y-2, 9, 26);
      if (i%4===0) { ctx.fillStyle = '#6b4a2a'; rr(ctx, x+16, y-h+30, 18, 24, 3, '#6b4a2a'); }
      if (i%5===0) { ctx.strokeStyle = '#4a6fa5'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y-h); ctx.lineTo(x, y-h-45); ctx.stroke(); ctx.fillStyle = 'rgba(74,111,165,0.35)'; ctx.beginPath(); ctx.arc(x, y-h-45, 32, Math.PI, 0); ctx.fill(); }
    }
    // 2 food carts with steam
    for (let i = 0; i < 2; i++) {
      const cx = 260 + i * 700;
      ctx.fillStyle = '#c94a4a'; rr(ctx, cx, 800, 180, 120, 10, '#c94a4a');
      ctx.fillStyle = '#a03a3a'; ctx.fillRect(cx, 800, 180, 18);
      ctx.fillStyle = '#fff'; text(ctx, 'NOODLES', cx + 90, 850, 18, '#fff', 'center', '800');
      ctx.fillStyle = '#ffd166'; circle(ctx, cx + 90, 815, 12, '#ffd166');
      ctx.fillStyle = '#6b4a2a'; rr(ctx, cx + 15, 900, 20, 20, 4, '#6b4a2a'); rr(ctx, cx + 145, 900, 20, 20, 4, '#6b4a2a');
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let j = 0; j < 4; j++) circle(ctx, cx + 20 + j * 35, 825, 4, 'rgba(255,255,255,0.5)');
      for (let j = 0; j < 5; j++) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; circle(ctx, cx + 30 + j * 28, 795 - (j*7 % 25), 6, 'rgba(255,255,255,0.4)'); }
    }
    // crates/barrels/baskets
    for (let i = 0; i < 8; i++) { const cx = 60 + i * 150; ctx.fillStyle = '#6b4a2a'; circle(ctx, cx, 900, 20, '#6b4a2a'); ctx.fillStyle = '#8b6a4a'; circle(ctx, cx, 894, 13, '#8b6a4a'); }
    ctx.fillStyle = '#8b6a4a'; for (let i = 0; i < 4; i++) rr(ctx, 120 + i * 260, 860, 60, 45, 5, '#8b6a4a');
    if (!changed) { ctx.fillStyle = '#8b6a4a'; rr(ctx, 260, 810, 50, 40, 4, '#8b6a4a'); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(260, 810, 50, 8); }

  } else if (sceneId === 'library') {
    // foreground rug
    const rugW2 = changed ? 300 : 280;
    ctx.fillStyle = '#6b4a8a'; rr(ctx, 930, 760, rugW2, 150, 22, '#6b4a8a');
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; rr(ctx, 952, 782, rugW2 - 22, 106, 18, 'rgba(255,255,255,0.15)');
    // cat on rug
    ctx.fillStyle = '#e08a3c'; circle(ctx, 1050, 820, 20, '#e08a3c');
    ctx.fillStyle = '#f2a06a'; circle(ctx, 1065, 805, 10, '#f2a06a');
    // book stacks
    ctx.fillStyle = '#e05a4a'; ctx.fillRect(60, 800, 50, 20); ctx.fillStyle = '#4a6fa5'; ctx.fillRect(60, 780, 46, 20);
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(140, 810, 44, 18);
    // reading lamp foreground
    ctx.fillStyle = '#333'; ctx.fillRect(300, 760, 8, 120); ctx.fillStyle = '#ffd166'; circle(ctx, 304, 750, 26, '#ffd166');
  } else if (sceneId === 'aquarium') {
    // foreground rocks
    ctx.fillStyle = '#4a4a5a';
    for (let i = 0; i < 5; i++) { circle(ctx, 80 + i * 250, 860 + (i % 2) * 20, 30 + (i % 3) * 10, '#4a4a5a'); }
    // anemone
    ctx.fillStyle = '#ff7a9a';
    for (let i = 0; i < 3; i++) {
      const ax = 200 + i * 350;
      for (let j = 0; j < 7; j++) {
        const a = (j / 7) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(ax, 820); ctx.quadraticCurveTo(ax + Math.cos(a) * 20, 790, ax + Math.cos(a) * 30, 770 + Math.sin(a) * 10); ctx.lineWidth = 4; ctx.strokeStyle = '#ff7a9a'; ctx.stroke();
      }
    }
    // bubbles
    ctx.fillStyle = 'rgba(120,200,230,0.5)';
    for (let i = 0; i < 12; i++) circle(ctx, 60 + (i * 97) % 1200, 760 + (i * 41) % 200, 3 + (i % 3), 'rgba(120,200,230,0.5)');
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

function decorateScene(ctx, sceneId, t) {
  // warm glow overlay
  const g = ctx.createRadialGradient(FIELD.width/2, FIELD.height*0.45, 40, FIELD.width/2, FIELD.height*0.45, FIELD.width*0.85);
  g.addColorStop(0, 'rgba(255,180,90,0.16)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, -320, FIELD.width, FIELD.height + 640);
  // hanging lantern string across top
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, 135); ctx.lineTo(FIELD.width, 135); ctx.stroke();
  for (let i = 0; i < 18; i++) {
    const x = 40 + i * 70 + Math.sin(t*0.4+i)*2;
    const y = 135 + Math.sin(t*0.6+i*0.5)*3;
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, 135); ctx.lineTo(x, y+8); ctx.stroke();
    ctx.fillStyle = i%2 ? '#ffd166' : '#ff9a6a'; circle(ctx, x, y+8, 6, i%2 ? '#ffd166' : '#ff9a6a');
    ctx.fillStyle = i%2 ? 'rgba(255,209,102,0.3)' : 'rgba(255,154,106,0.3)'; circle(ctx, x, y+8, 13, i%2 ? 'rgba(255,209,102,0.3)' : 'rgba(255,154,106,0.3)');
  }
  // scene-specific big props (fill empty bands)
  if (sceneId === 'kitchen') {
    // island counter
    ctx.fillStyle = '#8b6a4a'; rr(ctx, 420, 470, 420, 30, 8, '#8b6a4a');
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(420, 500, 420, 8);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#a06a3a'; ctx.beginPath(); ctx.ellipse(470 + i * 78, 500, 22, 10, 0, Math.PI * 2, 0); ctx.fill(); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(460 + i * 78, 500, 4, 40); ctx.fillRect(482 + i * 78, 500, 4, 40); }
    // hanging pans
    for (let i = 0; i < 6; i++) { const x = 120 + i * 190; ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, -320); ctx.lineTo(x, -230); ctx.stroke(); ctx.fillStyle = '#888'; circle(ctx, x, -225, 14, '#888'); ctx.fillStyle = '#c0c0c0'; ctx.fillRect(x - 6, -215, 12, 28); }
    // fridge
    ctx.fillStyle = '#d0d0d0'; rr(ctx, 1080, 360, 120, 260, 10, '#d0d0d0'); ctx.fillStyle = '#b0b0b0'; ctx.fillRect(1090, 370, 100, 240);
  }
  if (sceneId === 'library') {
    // full-height shelves right
    ctx.fillStyle = '#5a3a2a'; ctx.fillRect(980, 40, 260, 540);
    for (let r = 0; r < 9; r++) { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(980, 40 + r * 60, 260, 8); }
    // reading table
    ctx.fillStyle = '#8b6a4a'; rr(ctx, 680, 495, 260, 16, 6, '#8b6a4a'); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(695, 511, 10, 50); ctx.fillRect(920, 511, 10, 50);
    // armchair
    ctx.fillStyle = '#6b4a8a'; rr(ctx, 980, 420, 200, 120, 16, '#6b4a8a'); ctx.fillStyle = '#f2c94c'; rr(ctx, 1000, 440, 160, 70, 12, '#f2c94c');
    // lamp
    ctx.fillStyle = '#333'; ctx.fillRect(690, 100, 8, 150); ctx.fillStyle = '#ffd166'; circle(ctx, 694, 90, 26, '#ffd166'); ctx.fillStyle = 'rgba(255,209,102,0.4)'; circle(ctx, 694, 90, 55, 'rgba(255,209,102,0.4)');
    // rug
    ctx.fillStyle = '#6b4a8a'; rr(ctx, 920, 600, 300, 100, 20, '#6b4a8a');
  }
  if (sceneId === 'aquarium') {
    // bigger second tank
    ctx.fillStyle = 'rgba(120,200,230,0.2)'; rr(ctx, 640, 200, 360, 360, 16, 'rgba(120,200,230,0.2)'); ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 4; rr(ctx, 640, 200, 360, 360, 16, null, '#7dd3fc');
    // dense coral
    for (let i = 0; i < 8; i++) { ctx.fillStyle = ['#ff7a9a','#ff9a6a','#c96aff','#6affc9'][i%4]; circle(ctx, 100 + i*150, 560, 18 + (i%3)*6, ['#ff7a9a','#ff9a6a','#c96aff','#6affc9'][i%4]); }
    // big visitor silhouettes
    for (let i = 0; i < 6; i++) { const x = 80 + i*200; ctx.fillStyle = 'rgba(20,30,50,0.7)'; circle(ctx, x, 320, 22, 'rgba(20,30,50,0.7)'); ctx.fillRect(x-10, 342, 20, 60); }
  }
  if (sceneId === 'beach') {
    // big umbrellas
    for (let i = 0; i < 4; i++) { const ux = 180 + i*280; ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ux, 440); ctx.lineTo(ux, 300); ctx.stroke(); ctx.fillStyle = ['#e05a4a','#4a6fa5','#6ee7a8','#f2c94c'][i]; ctx.beginPath(); ctx.moveTo(ux-110, 300); ctx.quadraticCurveTo(ux, 230, ux+110, 300); ctx.closePath(); ctx.fill(); }
    // towels + people
    for (let i = 0; i < 5; i++) { const tx = 220 + i*230; ctx.fillStyle = ['#e05a4a','#7dd3fc','#f2c94c','#6ee7a8','#a86ae8'][i]; rr(ctx, tx, 470, 100, 60, 6, ['#e05a4a','#7dd3fc','#f2c94c','#6ee7a8','#a86ae8'][i]); ctx.fillStyle = '#f2d3a8'; circle(ctx, tx+50, 455, 12, '#f2d3a8'); }
    // boat
    ctx.fillStyle = '#6b4a2a'; ctx.beginPath(); ctx.moveTo(700, 400); ctx.lineTo(860, 400); ctx.lineTo(830, 440); ctx.lineTo(730, 440); ctx.closePath(); ctx.fill();
    // palms
    for (let i = 0; i < 3; i++) { const tx = 100 + i*560; ctx.fillStyle = '#6b4a2a'; ctx.fillRect(tx, 250, 18, 210); ctx.fillStyle = '#2d7a3e'; for (let k = 0; k < 7; k++) { const a = k/7*Math.PI*2; ctx.beginPath(); ctx.moveTo(tx+9, 250); ctx.quadraticCurveTo(tx+9+Math.cos(a)*80, 210+Math.sin(a)*50, tx+9+Math.cos(a)*120, 200+Math.sin(a)*70); ctx.lineWidth = 12; ctx.strokeStyle = '#2d7a3e'; ctx.stroke(); } }
  }
  // ground light pools
  ctx.fillStyle = 'rgba(255,209,102,0.10)';
  for (let i = 0; i < 6; i++) {
    const x = 120 + i*200; const y = 640;
    const gg = ctx.createRadialGradient(x, y, 0, x, y, 90);
    gg.addColorStop(0, 'rgba(255,209,102,0.18)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gg; ctx.fillRect(x-90, y-90, 180, 180);
  }
}
export function drawScene(ctx, sceneId, changed, t) {
  const fn = SCENE_DRAW[sceneId];
  if (fn) fn(ctx, changed, t);
  drawTopBand(ctx, sceneId, t);
  drawBottomBand(ctx, sceneId, changed, t);
  decorateScene(ctx, sceneId, t);
}
