import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'dynamite'
  | 'shovel'
  | 'hammer'
  | 'wrench'
  | 'whistle'
  | 'dial'
  | 'golden_spike'
  | 'avalanche'
  | 'bonus'
  | 'ui';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/frontier_ragtime.mp3',
  dynamite: 'assets/audio/sfx_dynamite.wav',
  shovel: 'assets/audio/sfx_shovel.wav',
  hammer: 'assets/audio/sfx_hammer.wav',
  wrench: 'assets/audio/sfx_wrench.wav',
  whistle: 'assets/audio/sfx_whistle.wav',
  dial: 'assets/audio/sfx_dial_click.wav',
  golden_spike: 'assets/audio/sfx_golden_spike.wav',
  avalanche: 'assets/audio/sfx_avalanche.wav',
  bonus: 'assets/audio/sfx_bonus.wav',
  ui: 'assets/audio/sfx_ui.wav',
};

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'golden_spike_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load(TRACKS);
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.8,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.04,
    });
  }

  public toggleMute(): boolean {
    const muted = this.mgr.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
