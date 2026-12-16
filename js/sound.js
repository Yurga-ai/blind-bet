// Лёгкий синтез звуков через Web Audio API (не требует внешних MP3)
const SoundFX = (() => {
  let ctx = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function beep(freq = 440, duration = 0.08, type = "triangle", gainVal = 0.08) {
    ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  return {
    unlock: ensureCtx,
    click: () => beep(520, 0.06, "triangle", 0.07),
    scan: () => {
      beep(340, 0.08, "sine", 0.07);
      setTimeout(() => beep(680, 0.1, "sine", 0.06), 70);
    },
    coin: () => {
      beep(880, 0.08, "sine", 0.08);
      setTimeout(() => beep(1320, 0.16, "sine", 0.08), 75);
    },
    alert: () => {
      beep(210, 0.14, "sawtooth", 0.07);
      setTimeout(() => beep(165, 0.18, "sawtooth", 0.07), 110);
    }
  };
})();