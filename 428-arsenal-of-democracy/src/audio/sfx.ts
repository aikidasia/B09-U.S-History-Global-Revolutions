import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class IndustrialAudio {
  public readonly manager: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;
  private lastRivetAt = 0;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'arsenal_democracy_mute',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    try {
      const res = await this.manager.load({
        bgm_arsenal: 'assets/audio/bgm_arsenal.mp3',
      });
      this.bgmLoaded = res.loaded.includes('bgm_arsenal');
    } catch {
      this.bgmLoaded = false;
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm_arsenal', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  private getNodes(): { ctx: AudioContext; out: GainNode } | null {
    if (this.manager.isMuted()) return null;
    const ctx = this.manager.context;
    const out = this.manager.sfxGain;
    if (!ctx || !out || ctx.state !== 'running') return null;
    return { ctx, out };
  }

  public playUiClick(): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playRivet(): void {
    const n = this.getNodes();
    if (!n) return;
    const nowMs = performance.now();
    if (nowMs - this.lastRivetAt < 220) return;
    this.lastRivetAt = nowMs;

    const { ctx, out } = n;
    const base = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const t = base + i * 0.052;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(920 + i * 60, t);
      osc.frequency.exponentialRampToValueAtTime(240, t + 0.032);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.04);
    }
  }

  public playRetoolClank(): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;

    // Metallic industrial anvil clank
    const freqs = [210, 345, 580];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.65, now + 0.24);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.28);
    }
  }

  public playShipHorn(): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;

    // Deep Liberty ship brass foghorn (two-tone fifth)
    const tones = [130.81, 196.0];
    for (const f of tones) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
      gain.gain.setValueAtTime(0.16, now + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
      osc.connect(filter).connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.98);
    }
  }

  public playInspectionStamp(passed: boolean): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;

    // Heavy ink-stamp thud
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(160, now);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.12);
    thudGain.gain.setValueAtTime(0.32, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    thud.connect(thudGain).connect(out);
    thud.start(now);
    thud.stop(now + 0.15);

    // Verification chime or warning buzz
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = passed ? 'triangle' : 'sawtooth';
    chime.frequency.setValueAtTime(passed ? 587.33 : 220, now + 0.08);
    chime.frequency.setValueAtTime(passed ? 880 : 165, now + 0.19);
    chimeGain.gain.setValueAtTime(0.16, now + 0.08);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    chime.connect(chimeGain).connect(out);
    chime.start(now + 0.08);
    chime.stop(now + 0.38);
  }

  public playConvoyBell(success: boolean): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;

    const hits = success ? [0, 0.18, 0.36] : [0, 0.25];
    const baseFreq = success ? 1046.5 : 311.13;
    for (const offset of hits) {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.45);
    }
  }

  public playScrapDrive(): void {
    const n = this.getNodes();
    if (!n) return;
    const { ctx, out } = n;
    const now = ctx.currentTime;
    const notes = [392.0, 493.88, 587.33];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.17, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  }
}
