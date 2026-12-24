import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class DeskAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;
  private lastClackMs = 0;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.72,
      muteStorageKey: 'stagflation_desk_muted',
      defaultSfxMinGapMs: 35,
    });
  }

  public async initOnGesture(): Promise<void> {
    await this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/bgm_dataroom.mp3',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 600 });
    }
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  private getCtx(): { ctx: AudioContext; out: GainNode } | null {
    if (this.audio.isMuted() || !this.audio.context || !this.audio.sfxGain) return null;
    if (this.audio.context.state === 'suspended') return null;
    return { ctx: this.audio.context, out: this.audio.sfxGain };
  }

  /** Crisp mechanical rotary dial click (Fed Interest Rate) */
  public playDialClick(pitchShift = 0): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620 + pitchShift * 18, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.032);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** Heavy 1970s guarded toggle switch clunk (Emergency Price Controls) */
  public playSwitchClunk(active: boolean): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(active ? 240 : 185, now);
    osc.frequency.exponentialRampToValueAtTime(active ? 95 : 70, now + 0.075);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);

    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /** 3-step detent selector snap (CAFE Mandates) */
  public playDetentSnap(step: number): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = 420 + step * 110;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 0.55, now + 0.045);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /** Pneumatic valve release hiss + brass clank (SPR Release) */
  public playValveRelease(): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    // White noise hiss burst
    const len = Math.floor(ctx.sampleRate * 0.28);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.42));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(1400, now);
    band.Q.setValueAtTime(1.4, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.28, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    noise.connect(band);
    band.connect(nGain);
    nGain.connect(out);
    noise.start(now);

    // Metallic clank
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);
    oGain.gain.setValueAtTime(0.24, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(oGain);
    oGain.connect(out);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Warm analog quarter-advance chime */
  public playQuarterChime(): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  /** Teletype mechanical clack (throttled) */
  public playTeletypeClack(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastClackMs < 75) return;
    this.lastClackMs = nowMs;

    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    const len = Math.floor(ctx.sampleRate * 0.018);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1800, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(out);
    src.start(now);
  }

  /** Urgent 1970s oil shock alert bell/klaxon */
  public playShockAlert(): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;

    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(780, t);
      osc.frequency.setValueAtTime(620, t + 0.07);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1800, t);

      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.14);
    }
  }

  /** End-of-term report card chord */
  public playReportChord(passed: boolean): void {
    const res = this.getCtx();
    if (!res) return;
    const { ctx, out } = res;
    const now = ctx.currentTime;
    const notes = passed ? [261.63, 329.63, 392.0, 523.25] : [220.0, 261.63, 311.13];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.06;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }
}
