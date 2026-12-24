// Procedural Web Audio festive synthesizer for ToysHub Christmas interactions.
// Lazily initializes AudioContext on user gesture so browsers never block or warn.

let ctx = null;
let enabled = true;

const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];

function getContext() {
  if (!enabled || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playTone(freq, { type = 'sine', start = 0, duration = 0.25, gain = 0.08, endFreq = null } = {}) {
  const audio = getContext();
  if (!audio) return;
  const now = audio.currentTime + start;
  const osc = audio.createOscillator();
  const vol = audio.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  vol.gain.setValueAtTime(0.0001, now);
  vol.gain.linearRampToValueAtTime(gain, now + 0.015);
  vol.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(vol);
  vol.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function isSoundOn() {
  return enabled;
}

export function setSoundOn(next) {
  enabled = Boolean(next);
  if (enabled) {
    playTone(880, { type: 'triangle', duration: 0.16, gain: 0.06 });
  }
}

export function playBellNote(index = 0) {
  const freq = NOTES[((index % NOTES.length) + NOTES.length) % NOTES.length];
  playTone(freq, { type: 'sine', duration: 0.48, gain: 0.09 });
  playTone(freq * 2, { type: 'triangle', duration: 0.22, gain: 0.03 });
}

export function playJingleCarol() {
  // Opening motif of Jingle Bells: E E E | E E E | E G C D E
  const melody = [
    [2, 0.0, 0.16],
    [2, 0.19, 0.16],
    [2, 0.38, 0.32],
    [2, 0.74, 0.16],
    [2, 0.93, 0.16],
    [2, 1.12, 0.32],
    [2, 1.48, 0.16],
    [4, 1.67, 0.16],
    [0, 1.86, 0.2],
    [1, 2.08, 0.15],
    [2, 2.26, 0.55],
  ];
  melody.forEach(([noteIdx, offset, dur]) => {
    const f = NOTES[noteIdx];
    playTone(f, { type: 'sine', start: offset, duration: dur + 0.15, gain: 0.08 });
    playTone(f * 2, { type: 'triangle', start: offset, duration: dur, gain: 0.025 });
  });
}

export function playGiftPop() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    playTone(freq, { type: 'triangle', start: i * 0.06, duration: 0.28, gain: 0.07 });
  });
}

export function playSquish() {
  playTone(260, { type: 'sine', duration: 0.18, gain: 0.09, endFreq: 490 });
  playTone(480, { type: 'sine', start: 0.1, duration: 0.16, gain: 0.05, endFreq: 310 });
}

export function playTrainWhistle() {
  playTone(587.33, { type: 'triangle', start: 0, duration: 0.22, gain: 0.07 });
  playTone(739.99, { type: 'triangle', start: 0, duration: 0.22, gain: 0.05 });
  playTone(587.33, { type: 'triangle', start: 0.26, duration: 0.36, gain: 0.075 });
  playTone(739.99, { type: 'triangle', start: 0.26, duration: 0.36, gain: 0.055 });
}

export function playSantaChime() {
  [659.25, 783.99, 987.77, 1318.5].forEach((freq, i) => {
    playTone(freq, { type: 'sine', start: i * 0.05, duration: 0.32, gain: 0.055 });
  });
}

export function playSwitchClick() {
  playTone(720, { type: 'triangle', duration: 0.07, gain: 0.055, endFreq: 420 });
}
