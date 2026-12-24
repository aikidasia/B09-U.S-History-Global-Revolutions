import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKind =
  | 'lantern'
  | 'rustle'
  | 'ferry'
  | 'patrol'
  | 'sanctuary'
  | 'supply'
  | 'decoy';

export class RelayAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.55,
      muteStorageKey: 'north_star_relay_muted',
      defaultSfxMinGapMs: 45
    });
  }

  public async unlockAndStartBgm(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      try {
        await this.manager.load({ bgm: 'assets/audio/twilight_theme.mp3' });
      } catch {
        // Fallback silently if audio fetch fails in offline test
      }
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public playSfx(kind: SfxKind): void {
    if (this.manager.isMuted()) return;
    const ctx = this.manager.context;
    const dest = this.manager.sfxGain;
    if (!ctx || !dest) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    switch (kind) {
      case 'lantern':
        this.synthLanternClick(ctx, dest, now);
        break;
      case 'rustle':
        this.synthMapRustle(ctx, dest, now);
        break;
      case 'ferry':
        this.synthFerryBell(ctx, dest, now);
        break;
      case 'patrol':
        this.synthPatrolAlert(ctx, dest, now);
        break;
      case 'sanctuary':
        this.synthSanctuaryChord(ctx, dest, now);
        break;
      case 'supply':
        this.synthSupplyChime(ctx, dest, now);
        break;
      case 'decoy':
        this.synthDecoyFlare(ctx, dest, now);
        break;
    }
  }

  private synthLanternClick(ctx: AudioContext, dest: GainNode, t: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.07);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  private synthMapRustle(ctx: AudioContext, dest: GainNode, t: number): void {
    const bufferSize = Math.floor(ctx.sampleRate * 0.11);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, t);
    filter.Q.setValueAtTime(1.2, t);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(t);
  }

  private synthFerryBell(ctx: AudioContext, dest: GainNode, t: number): void {
    const freqs = [523.25, 1046.5, 1568];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.16 / (idx + 1), t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65 / (idx + 1));
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  private synthPatrolAlert(ctx: AudioContext, dest: GainNode, t: number): void {
    [0, 0.16].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(196, t + offset);
      osc.frequency.exponentialRampToValueAtTime(146.8, t + offset + 0.12);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, t + offset);
      gain.gain.setValueAtTime(0.22, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.14);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      osc.start(t + offset);
      osc.stop(t + offset + 0.15);
    });
  }

  private synthSanctuaryChord(ctx: AudioContext, dest: GainNode, t: number): void {
    const notes = [293.66, 440, 587.33, 739.99]; // D major warm chord
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + i * 0.055);
      gain.gain.setValueAtTime(0.001, t + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.14, t + i * 0.055 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.055 + 1.05);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t + i * 0.055);
      osc.stop(t + i * 0.055 + 1.1);
    });
  }

  private synthSupplyChime(ctx: AudioContext, dest: GainNode, t: number): void {
    [440, 554.37].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.07);
      gain.gain.setValueAtTime(0.16, t + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.32);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t + i * 0.07);
      osc.stop(t + i * 0.07 + 0.35);
    });
  }

  private synthDecoyFlare(ctx: AudioContext, dest: GainNode, t: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.14);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.32);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t);
    osc.stop(t + 0.36);
  }
}
