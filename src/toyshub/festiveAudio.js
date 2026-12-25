// Warm Music-Box Web Audio engine for ToysHub Christmas Toy Shop.
// Soft sine + harmonic overtone bell tones with gentle shimmer decay.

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

function playMusicBoxNote(freq, { start = 0, duration = 0.85, gain = 0.065 } = {}) {
  const audio = getContext();
  if (!audio) return;
  const now = audio.currentTime + start;

  // Fundamental warm chime
  const osc1 = audio.createOscillator();
  const vol1 = audio.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);
  vol1.gain.setValueAtTime(0.0001, now);
  vol1.gain.linearRampToValueAtTime(gain, now + 0.012);
  vol1.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc1.connect(vol1);
  vol1.connect(audio.destination);
  osc1.start(now);
  osc1.stop(now + duration + 0.03);

  // Subtle music-box tine overtone (2x & tiny 3x sparkle)
  const osc2 = audio.createOscillator();
  const vol2 = audio.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);
  vol2.gain.setValueAtTime(0.0001, now);
  vol2.gain.linearRampToValueAtTime(gain * 0.28, now + 0.008);
  vol2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);
  osc2.connect(vol2);
  vol2.connect(audio.destination);
  osc2.start(now);
  osc2.stop(now + duration * 0.5);
}

export function isSoundOn() {
  return enabled;
}

export function setSoundOn(next) {
  enabled = Boolean(next);
  if (enabled) {
    playMusicBoxNote(783.99, { duration: 0.45, gain: 0.05 });
    playMusicBoxNote(1046.5, { start: 0.07, duration: 0.6, gain: 0.045 });
  }
}

export function playBellNote(index = 0) {
  const freq = NOTES[((index % NOTES.length) + NOTES.length) % NOTES.length];
  playMusicBoxNote(freq, { duration: 0.9, gain: 0.068 });
}

export function playJingleCarol() {
  const melody = [
    [2, 0.0, 0.34],
    [2, 0.21, 0.34],
    [2, 0.42, 0.55],
    [2, 0.82, 0.34],
    [2, 1.03, 0.34],
    [2, 1.24, 0.55],
    [2, 1.64, 0.34],
    [4, 1.85, 0.34],
    [0, 2.06, 0.38],
    [1, 2.28, 0.34],
    [2, 2.49, 0.95],
  ];
  melody.forEach(([noteIdx, offset, dur]) => {
    playMusicBoxNote(NOTES[noteIdx], { start: offset, duration: dur + 0.35, gain: 0.06 });
  });
}

export function playGiftPop() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    playMusicBoxNote(freq, { start: i * 0.075, duration: 0.72, gain: 0.058 });
  });
}

export function playSquish() {
  const audio = getContext();
  if (!audio) return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const vol = audio.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(460, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(300, now + 0.26);
  vol.gain.setValueAtTime(0.0001, now);
  vol.gain.linearRampToValueAtTime(0.065, now + 0.02);
  vol.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
  osc.connect(vol);
  vol.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}

export function playTrainWhistle() {
  playMusicBoxNote(587.33, { duration: 0.42, gain: 0.05 });
  playMusicBoxNote(739.99, { duration: 0.42, gain: 0.038 });
  playMusicBoxNote(587.33, { start: 0.28, duration: 0.65, gain: 0.055 });
  playMusicBoxNote(739.99, { start: 0.28, duration: 0.65, gain: 0.042 });
}

export function playSantaChime() {
  [659.25, 783.99, 987.77, 1318.5].forEach((freq, i) => {
    playMusicBoxNote(freq, { start: i * 0.065, duration: 0.78, gain: 0.048 });
  });
}

export function playSwitchClick() {
  playMusicBoxNote(880, { duration: 0.22, gain: 0.038 });
}
