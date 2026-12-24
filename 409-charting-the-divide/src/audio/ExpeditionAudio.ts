import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class ExpeditionAudio {
  private audio: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.55,
      muteStorageKey: 'charting_the_divide_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    try {
      const result = await this.audio.load({
        wilderness: 'assets/audio/wilderness_bgm.mp3',
      });
      this.bgmLoaded = result.loaded.includes('wilderness');
    } catch {
      this.bgmLoaded = false;
    }
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('wilderness', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  toggleMute(): boolean {
    this.audio.unlock();
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  private getCtx(): { ctx: AudioContext; out: GainNode } | null {
    if (this.audio.isMuted()) return null;
    this.audio.unlock();
    if (!this.audio.context || !this.audio.sfxGain) return null;
    return { ctx: this.audio.context, out: this.audio.sfxGain };
  }

  /** Crisp parchment page turn */
  playPageTurn(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.16);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * 0.45;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.14);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    src.connect(filter).connect(gain).connect(out);
    src.start(now);
  }

  /** Dry quill nib scratching across linen parchment */
  playQuillSketch(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    for (let stroke = 0; stroke < 2; stroke++) {
      const start = now + stroke * 0.085;
      const len = Math.floor(ctx.sampleRate * 0.07);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.38;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(2400 + stroke * 400, start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.24, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.07);

      src.connect(filter).connect(gain).connect(out);
      src.start(start);
    }
  }

  /** Gentle wooden canoe paddle dip & splash */
  playPaddleSplash(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.24);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 1.5) * 0.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.22);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    src.connect(filter).connect(gain).connect(out);
    src.start(now);
  }

  /** Warm campfire crackle & hearth chord */
  playCampfire(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;

    // Soft embers crackle pops
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.065 + Math.random() * 0.03;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(750 + Math.random() * 900, t);
      osc.frequency.exponentialRampToValueAtTime(180, t + 0.03);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.04);
    }

    // Warm acoustic fifth
    [293.66, 440.0].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + idx * 0.05);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.05 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain).connect(out);
      osc.start(now + idx * 0.05);
      osc.stop(now + 0.58);
    });
  }

  /** Warm discovery or peaceful trade chime */
  playDiscoveryChime(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const t = now + i * 0.075;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  /** Brass compass / sextant click */
  playCompassClick(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  /** Caution / setback tone */
  playSetback(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    [246.94, 196.0].forEach((freq, i) => {
      const t = now + i * 0.11;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 600;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(filter).connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  /** Pacific victory fanfare */
  playVictoryFanfare(): void {
    const g = this.getCtx();
    if (!g) return;
    const { ctx, out } = g;
    const now = ctx.currentTime;
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, i) => {
      const t = now + i * 0.11;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }

  dispose(): void {
    this.audio.dispose();
  }
}
