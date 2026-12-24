import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS = {
  bgm: 'assets/audio/bgm_caribbean_strategy.mp3',
  click: 'assets/audio/sfx_click.wav',
  march: 'assets/audio/sfx_march.wav',
  seal: 'assets/audio/sfx_seal.wav',
  drums: 'assets/audio/sfx_drums.wav',
  harvest: 'assets/audio/sfx_harvest.wav',
  alert: 'assets/audio/sfx_alert.wav',
  fanfare: 'assets/audio/sfx_fanfare.wav',
} as const;

export class StrategyAudio {
  private audio: AudioManager;
  private loadingPromise: Promise<void> | null = null;
  private ready = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.72,
      muteStorageKey: 'sovereign_shores_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async unlockAndStart(): Promise<void> {
    await this.audio.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.audio.load(SFX_TRACKS).then(() => {
        this.ready = true;
      });
    }
    await this.loadingPromise;
    if (!this.bgmStarted && this.ready) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  private playSafe(key: Exclude<keyof typeof SFX_TRACKS, 'bgm'>, opts: { volume?: number; jitter?: number }): void {
    if (!this.ready) return;
    this.audio.playSfx(key, opts);
  }

  public playClick(): void {
    this.playSafe('click', { volume: 0.65, jitter: 0.06 });
  }

  public playMarch(): void {
    this.playSafe('march', { volume: 0.75, jitter: 0.04 });
  }

  public playSeal(): void {
    this.playSafe('seal', { volume: 0.75 });
  }

  public playDrums(): void {
    this.playSafe('drums', { volume: 0.8 });
  }

  public playHarvest(): void {
    this.playSafe('harvest', { volume: 0.72 });
  }

  public playAlert(): void {
    this.playSafe('alert', { volume: 0.75 });
  }

  public playFanfare(): void {
    this.playSafe('fanfare', { volume: 0.9 });
  }

  public toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
