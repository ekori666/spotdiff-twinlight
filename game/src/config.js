// Twinlight Atelier tuning: fixed 1280x720 logical field; renderer scales to the window.
export const FIELD = { width: 1280, height: 720 };
export const HUD_H = 64;
export const STEP = 1 / 60;
export const MAX_FRAME = 0.25;

// Panel geometry: two large panels side by side, filling almost the whole frame.
export const PANELS = {
  gap: 8,
  top: HUD_H + 4,
  get width() { return Math.floor((FIELD.width - this.gap * 3) / 2); },
  get height() { return FIELD.height - (HUD_H + 8); },
  get leftX() { return this.gap; },
  get rightX() { return this.gap * 2 + this.width; },
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

export const STORAGE_KEY = 'twinlight.progress';
export const BEST_KEY = 'twinlight.best';

export const PALETTE = {
  bg: '#0b1020',
  hud: '#121a33',
  panel: '#1a2340',
  divider: '#2a3558',
  text: '#f2f5ff',
  muted: '#9aa6c8',
  accent: '#ffd166',
  good: '#6ee7a8',
  bad: '#ff6b7a',
  ring: '#7dd3fc',
  hint: '#fbbf24',
};
