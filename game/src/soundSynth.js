// soundSynth.js - tiny WebAudio bleeps, no audio files needed.
let audioCtx = null;
let muted = false;

function ensureContext() {
  if (muted) return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq, startOffset, duration, type, gainValue) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  osc.type = type || "square";
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(gainValue || 0.05, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function sweep(fromFreq, toFreq, duration, type) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sawtooth";
  osc.frequency.setValueAtTime(fromFreq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(toFreq, ctx.currentTime + duration);
  gain.gain.setValueAtTime(0.045, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration + 0.02);
}

export const sfx = {
  click() { tone(660, 0, 0.07, "square", 0.035); },
  deal() { sweep(300, 900, 0.14, "triangle"); },
  playCard() { tone(523, 0, 0.09, "square", 0.05); tone(784, 0.07, 0.11, "square", 0.05); },
  combo() {
    [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.08, 0.16, "square", 0.055));
  },
  bank() {
    [880, 1174, 1568].forEach((freq, i) => tone(freq, i * 0.07, 0.2, "triangle", 0.06));
  },
  push() { sweep(220, 880, 0.32, "sawtooth"); },
  bust() { sweep(700, 90, 0.55, "sawtooth"); },
  hurt() { tone(160, 0, 0.22, "sawtooth", 0.07); },
  counter() { tone(988, 0, 0.12, "square", 0.05); tone(1318, 0.09, 0.16, "square", 0.05); },
  win() {
    [523, 659, 784, 1046, 1318, 1568].forEach(
      (freq, i) => tone(freq, i * 0.11, 0.3, "triangle", 0.065),
    );
  },
  lose() {
    [392, 330, 262, 196].forEach((freq, i) => tone(freq, i * 0.18, 0.34, "triangle", 0.06));
  },
};

export function setMuted(value) {
  muted = Boolean(value);
}

export function isMuted() {
  return muted;
}

// Procedural neon bassline: a minor-key loop under the duel, started on
// the first user gesture so browsers allow the AudioContext.
const BASSLINE = [110, 110, 130.8, 110, 98, 98, 146.8, 164.8];
const SPARKLE = [440, 523.3, 659.3, 784, 659.3, 523.3, 587.3, 880];
let musicTimer = null;
let musicStep = 0;

export function startMusic() {
  if (musicTimer !== null || muted) return;
  musicTimer = window.setInterval(() => {
    if (muted) return;
    const step = musicStep % BASSLINE.length;
    tone(BASSLINE[step], 0, 0.34, "triangle", 0.035);
    if (step % 2 === 0) tone(SPARKLE[step], 0.05, 0.22, "sine", 0.018);
    musicStep += 1;
  }, 360);
}

export function stopMusic() {
  if (musicTimer !== null) window.clearInterval(musicTimer);
  musicTimer = null;
}
