/**
 * Sound Effects Module
 * Uses Web Audio API for zero-latency, dependency-free sound effects
 * Perfect for children's apps — no external audio files needed
 */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

/**
 * Play a bubble pop sound
 * Creates a short, satisfying "pop" using oscillator synthesis
 */
export function playPopSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Main pop oscillator
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Randomize pitch slightly for variety
    const baseFreq = 600 + Math.random() * 400;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.15);
    osc.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.start(now);
    osc.stop(now + 0.15);

    // Noise burst for "pop" texture
    const bufferSize = ctx.sampleRate * 0.05;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.2;
    }

    const noise = ctx.createBufferSource();
    const noiseGain = ctx.createGain();
    noise.buffer = noiseBuffer;
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    noise.start(now);
    noise.stop(now + 0.05);
  } catch (e) {
    // Silently fail if audio not available
  }
}

/**
 * Background music — simple, cheerful melody loop
 */
let bgMusicInterval = null;
let bgMusicPlaying = false;

export function playBgMusic() {
  if (bgMusicPlaying) return;
  bgMusicPlaying = true;

  const melody = [
    { freq: 523.25, dur: 0.3 },  // C5
    { freq: 587.33, dur: 0.3 },  // D5
    { freq: 659.25, dur: 0.3 },  // E5
    { freq: 523.25, dur: 0.3 },  // C5
    { freq: 659.25, dur: 0.3 },  // E5
    { freq: 783.99, dur: 0.6 },  // G5
    { freq: 783.99, dur: 0.6 },  // G5
  ];

  let noteIndex = 0;

  const playNote = () => {
    if (!bgMusicPlaying) return;

    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      const note = melody[noteIndex % melody.length];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.value = note.freq;
      osc.type = 'triangle';

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.dur * 0.9);

      osc.start(now);
      osc.stop(now + note.dur);

      noteIndex++;
    } catch (e) {
      // Silently fail
    }
  };

  // Play first note immediately, then loop
  playNote();
  bgMusicInterval = setInterval(playNote, 500);
}

export function stopBgMusic() {
  bgMusicPlaying = false;
  if (bgMusicInterval) {
    clearInterval(bgMusicInterval);
    bgMusicInterval = null;
  }
}
