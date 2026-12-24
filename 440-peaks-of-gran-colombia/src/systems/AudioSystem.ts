import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class AudioSystem {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'peaks_gran_colombia_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load({
        bgm_andes: 'assets/audio/bgm_andes.mp3',
        march: 'assets/audio/sfx_march.wav',
        skirmish: 'assets/audio/sfx_skirmish.wav',
        liberate: 'assets/audio/sfx_liberate.wav',
        decree: 'assets/audio/sfx_decree.wav',
        hazard: 'assets/audio/sfx_hazard.wav',
        click: 'assets/audio/sfx_click.wav',
        victory: 'assets/audio/sfx_victory.wav',
      });
    } catch {
      // Ignore audio load errors in headless or restricted environments
    }
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm_andes', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(
    key: 'march' | 'skirmish' | 'liberate' | 'decree' | 'hazard' | 'click' | 'victory',
    opts?: { volume?: number; jitter?: number }
  ): void {
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.72,
      jitter: opts?.jitter ?? 0.05,
    });
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
