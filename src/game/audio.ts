import { loadMutedPref, saveMutedPref } from './storage';

class ColonialAudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = loadMutedPref();
  private lastStepTime = 0;

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    saveMutedPref(this.muted);
    if (!this.muted) {
      this.playClick();
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playFootstep(onStone: boolean): void {
    const now = performance.now();
    if (now - this.lastStepTime < 260) return;
    this.lastStepTime = now;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = onStone ? 'triangle' : 'sine';
    const baseFreq = onStone ? 165 + Math.random() * 28 : 95 + Math.random() * 20;
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.045);

    gain.gain.setValueAtTime(0.032, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  }

  playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.045);
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  }

  playParchment(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.25;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, t);
    filter.Q.setValueAtTime(1.1, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(t);
  }

  playNpcGreet(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Gentle baroque lute-like two-note pluck
    this.pluckNote(ctx, 392.0, ctx.currentTime, 0.08, 0.22); // G4
    this.pluckNote(ctx, 493.88, ctx.currentTime + 0.07, 0.075, 0.26); // B4
  }

  playWrongAnswer(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.pluckNote(ctx, 246.94, t, 0.08, 0.18); // B3
    this.pluckNote(ctx, 220.0, t + 0.1, 0.07, 0.24); // A3
  }

  playCorrectAnswer(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    // Warm D-major baroque arpeggio
    const notes = [293.66, 369.99, 440.0, 587.33];
    notes.forEach((freq, idx) => {
      this.pluckNote(ctx, freq, t + idx * 0.075, 0.085, 0.36);
    });
  }

  playAchievement(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      this.pluckNote(ctx, freq, t + idx * 0.09, 0.085, 0.45);
    });
  }

  playChapterVictory(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const chord = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
    chord.forEach((freq, idx) => {
      this.pluckNote(ctx, freq, t + idx * 0.08, 0.09, 0.65);
    });
  }

  private pluckNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    volume: number,
    duration: number
  ): void {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.22, startTime);

    osc.connect(gain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.02);
    osc2.stop(startTime + duration + 0.02);
  }
}

export const soundFX = new ColonialAudioEngine();
