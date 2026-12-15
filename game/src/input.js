export const ACTION_HINT = 1;
export const ACTION_MUTE = 2;
export const ACTION_RESTART = 4;
export const ACTION_PAUSE = 8;
export const ACTION_CONFIRM = 16;

const LEFT = new Set(['ArrowLeft', 'KeyA']);
const RIGHT = new Set(['ArrowRight', 'KeyD']);
const UP = new Set(['ArrowUp', 'KeyW']);
const DOWN = new Set(['ArrowDown', 'KeyS']);

export function createInput(target, canvas, view) {
  let actions = 0;
  let mouse = { x: 0, y: 0, inside: false, clicked: null };
  let crosshair = { panel: 0, x: 640, y: 360 };
  const keys = new Set();

  function canvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const cx = (e.clientX - rect.left) * (canvas.width / rect.width) / dpr; // not exactly; use view
    // Use view transform stored globally
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  target.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = (e.clientX - rect.left) / rect.width * (window.__fieldW || 1280);
    const sy = (e.clientY - rect.top) / rect.height * (window.__fieldH || 720);
    mouse.x = sx; mouse.y = sy; mouse.inside = true;
    window.__mouse = mouse;
  });
  target.addEventListener('pointerleave', () => { mouse.inside = false; });

  target.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = (e.clientX - rect.left) / rect.width * (window.__fieldW || 1280);
    const sy = (e.clientY - rect.top) / rect.height * (window.__fieldH || 720);
    mouse.clicked = { x: sx, y: sy, t: performance.now() };
    window.__clicked = mouse.clicked;
  });

  window.addEventListener('keydown', (e) => {
    if (LEFT.has(e.code)) { keys.add('left'); e.preventDefault(); }
    else if (RIGHT.has(e.code)) { keys.add('right'); e.preventDefault(); }
    else if (UP.has(e.code)) { keys.add('up'); e.preventDefault(); }
    else if (DOWN.has(e.code)) { keys.add('down'); e.preventDefault(); }
    else if (e.code === 'KeyH') { actions |= ACTION_HINT; e.preventDefault(); }
    else if (e.code === 'KeyM') { actions |= ACTION_MUTE; e.preventDefault(); }
    else if (e.code === 'KeyR') { actions |= ACTION_RESTART; e.preventDefault(); }
    else if (e.code === 'Escape' || e.code === 'KeyP') { actions |= ACTION_PAUSE; e.preventDefault(); }
    else if (e.code === 'Enter' || e.code === 'Space') { actions |= ACTION_CONFIRM; e.preventDefault(); }
    else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { window.__shift = true; }
  });
  window.addEventListener('keyup', (e) => {
    if (LEFT.has(e.code)) keys.delete('left');
    else if (RIGHT.has(e.code)) keys.delete('right');
    else if (UP.has(e.code)) keys.delete('up');
    else if (DOWN.has(e.code)) keys.delete('down');
    else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { window.__shift = false; }
  });
  window.addEventListener('blur', () => { keys.clear(); });

  function updateCrosshair() {
    const speed = 8;
    if (keys.has('left')) crosshair.x -= speed;
    if (keys.has('right')) crosshair.x += speed;
    if (keys.has('up')) crosshair.y -= speed;
    if (keys.has('down')) crosshair.y += speed;
    crosshair.x = Math.max(0, Math.min(1280, crosshair.x));
    crosshair.y = Math.max(0, Math.min(720, crosshair.y));
    // determine panel
    if (crosshair.x < 640) crosshair.panel = 0; else crosshair.panel = 1;
  }

  return {
    mouse, crosshair,
    updateCrosshair,
    takeActions() { const t = actions; actions = 0; return t; },
    consumeClick() { const c = mouse.clicked; mouse.clicked = null; window.__clicked = null; return c; },
    isShift() { return !!window.__shift; },
  };
}
