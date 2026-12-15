export function createAudio() {
  let ctx = null;
  let master = null;
  let musicTimer = null;
  let muted = false;

  function ensure() {
    if (ctx) return ctx;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.25;
      master.connect(ctx.destination);
    } catch { ctx = null; }
    return ctx;
  }

  function setMuted(m) {
    muted = m;
    if (master) master.gain.value = m ? 0 : 0.25;
  }

  function tone(freq, dur, type = 'sine', vol = 0.3, when = 0) {
    const c = ensure();
    if (!c || muted) return;
    const t = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function chime(combo) {
    const base = 523.25;
    const notes = [base, base * 1.25, base * 1.5, base * 2];
    const n = Math.min(notes.length, 1 + combo);
    for (let i = 0; i < n; i++) tone(notes[i], 0.18, 'triangle', 0.25, i * 0.08);
  }

  function wrong() {
    tone(180, 0.25, 'sawtooth', 0.3);
    tone(120, 0.3, 'sawtooth', 0.2, 0.1);
  }

  function hint() {
    tone(880, 0.12, 'sine', 0.2);
    tone(1320, 0.18, 'sine', 0.18, 0.1);
  }

  function win() {
    const notes = [523, 659, 784, 1046];
    for (let i = 0; i < notes.length; i++) tone(notes[i], 0.22, 'triangle', 0.28, i * 0.12);
  }

  function startMusic() {
    if (musicTimer) return;
    ensure();
    const seq = [262, 330, 392, 330, 294, 370, 440, 370];
    let step = 0;
    musicTimer = setInterval(() => {
      if (muted || !ctx) return;
      tone(seq[step % seq.length], 0.25, 'sine', 0.08);
      step++;
    }, 420);
  }

  function stopMusic() { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } }

  return { ensure, setMuted, chime, wrong, hint, win, startMusic, stopMusic, get muted() { return muted; } };
}
