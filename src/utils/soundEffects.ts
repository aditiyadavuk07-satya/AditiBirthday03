// Web Audio API Sound Effects & Fallback Romantic Melody Synthesizer

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a delicate magical chime when the envelope opens
 */
export function playEnvelopeOpenSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
  notes.forEach((freq, index) => {
    setTimeout(() => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.3);
      } catch {
        // Audio might be blocked until user interacts
      }
    }, index * 90);
  });
}

/**
 * Play a gentle sparkle chime for interactive buttons & surprises
 */
export function playSparkleSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [880, 1174.66, 1396.91, 1760]; // A5, D6, F6, A6
  notes.forEach((freq, i) => {
    setTimeout(() => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      } catch {
        // Silently catch
      }
    }, i * 60);
  });
}

/**
 * Romantic Ambient Melody Generator (Lo-fi Harp / Celesta)
 * Used as a graceful fallback when /audio/birthday-song.mp3 is not loaded.
 */
class RomanticSynthPlayer {
  private isPlaying = false;
  private intervalId: number | null = null;
  private volume = 0.5;

  // Gentle romantic chord progression in D flat major / B flat minor
  // Db - Ab - Bbm - Gb
  private melodyNotes = [
    277.18, 349.23, 415.30, 554.37, // Db4, F4, Ab4, Db5
    261.63, 329.63, 392.00, 523.25, // C4, E4, G4, C5
    233.08, 277.18, 349.23, 466.16, // Bb3, Db4, F4, Bb4
    185.00, 233.08, 277.18, 369.99  // Gb3, Bb3, Db4, Gb4
  ];

  private currentStep = 0;

  public start() {
    if (this.isPlaying) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    this.isPlaying = true;
    this.currentStep = 0;

    this.intervalId = window.setInterval(() => {
      this.playNote();
    }, 450);
  }

  private playNote() {
    const ctx = getAudioContext();
    if (!ctx || !this.isPlaying) return;

    try {
      const freq = this.melodyNotes[this.currentStep % this.melodyNotes.length];
      this.currentStep++;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Low pass filter to make it sound warm and dreamlike
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);

      const targetGain = 0.05 * this.volume;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 1.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 2.0);
    } catch {
      // Ignored
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const romanticSynth = new RomanticSynthPlayer();
