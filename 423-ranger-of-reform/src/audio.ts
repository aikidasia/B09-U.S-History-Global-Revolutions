import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_reform.mp3',
  stamp: 'assets/audio/sfx_stamp.wav',
  paper: 'assets/audio/sfx_paper.wav',
  alert: 'assets/audio/sfx_alert.wav',
  timber: 'assets/audio/sfx_timber.wav',
  step: 'assets/audio/sfx_step.wav',
  success: 'assets/audio/sfx_success.wav',
  error: 'assets/audio/sfx_error.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'ranger_of_reform_mute',
      defaultSfxMinGapMs: 70,
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.mgr.load(TRACKS).then(() => {
        this.loaded = true;
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
        }
      });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 300 });
    }
  }

  public play(key: keyof typeof TRACKS, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, opts);
  }

  public toggleMute(): boolean {
    const next = this.mgr.toggleMute();
    return next;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
