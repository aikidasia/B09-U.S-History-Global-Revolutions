import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class HarlemAudio {
  private manager: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'harlem_ink_brass_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async init(): Promise<void> {
    try {
      const res = await this.manager.load({
        bgm: 'assets/audio/harlem_jazz_bgm.mp3',
      });
      this.bgmLoaded = res.loaded.includes('bgm');
    } catch {
      this.bgmLoaded = false;
    }
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted && this.bgmLoaded) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  toggleMute(): boolean {
    this.manager.unlock();
    const muted = this.manager.toggleMute();
    if (!muted && !this.bgmStarted && this.bgmLoaded) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
    return muted;
  }

  private getSfxBus(): { ctx: AudioContext; out: GainNode } | null {
    if (this.manager.isMuted()) return null;
    this.manager.unlock();
    const ctx = this.manager.context;
    const out = this.manager.sfxGain;
    if (!ctx || !out) return null;
    return { ctx, out };
  }

  playClick(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playRailSwitch(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;

    [0, 0.075].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const freq = idx === 0 ? 190 : 280;
      osc.frequency.setValueAtTime(freq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + offset + 0.07);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.08);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now + offset);
      osc.stop(now + offset + 0.085);
    });
  }

  playTrainWhistle(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;

    // Two-chime vintage steam whistle (D5 + F#5)
    const freqs = [587.33, 739.99];
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * 0.96, now);
      osc.frequency.linearRampToValueAtTime(f, now + 0.08);
      osc.frequency.setValueAtTime(f, now + 0.34);
      osc.frequency.linearRampToValueAtTime(f * 0.94, now + 0.52);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(f * 1.4, now);
      filter.Q.setValueAtTime(3.2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.07);
      gain.gain.setValueAtTime(0.12, now + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.58);
    });
  }

  playPressClack(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;

    // Rhythmic typewriter + printing press carriage return
    const clicks = [0, 0.055, 0.11, 0.165, 0.24];
    clicks.forEach((t, i) => {
      const bufSize = Math.floor(ctx.sampleRate * 0.03);
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let s = 0; s < bufSize; s++) {
        data[s] = (Math.random() * 2 - 1) * Math.exp(-s / (bufSize * 0.22));
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(i === clicks.length - 1 ? 1200 : 2200, now + t);
      filter.Q.setValueAtTime(2.0, now + t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(i === clicks.length - 1 ? 0.32 : 0.22, now + t);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      src.start(now + t);
    });

    // Bell ding at end of line
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(1760, now + 0.26);
    bellGain.gain.setValueAtTime(0.14, now + 0.26);
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
    bell.connect(bellGain);
    bellGain.connect(out);
    bell.start(now + 0.26);
    bell.stop(now + 0.58);
  }

  playBrassChord(victory = false): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;

    // Warm 1920s Jazz Cmaj9 chord
    const notes = victory
      ? [261.63, 329.63, 392.0, 493.88, 587.33, 783.99]
      : [261.63, 329.63, 392.0, 493.88, 587.33];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.045;
      const dur = victory ? 1.05 : 0.72;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, start);
      filter.frequency.exponentialRampToValueAtTime(1850, start + 0.14);
      filter.frequency.exponentialRampToValueAtTime(900, start + dur);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.04);
    });
  }

  playGameOver(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, out } = bus;
    const now = ctx.currentTime;

    const notes = [311.13, 293.66, 261.63, 196.0];
    notes.forEach((freq, i) => {
      const t = now + i * 0.18;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, t);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }
}
