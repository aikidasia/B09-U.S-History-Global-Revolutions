import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'bell' | 'stamp' | 'coin' | 'alert' | 'badge' | 'click';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private unlocked = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.52,
      muteStorageKey: 'hearth_ward_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load({
        bgm: 'assets/audio/bgm_parlor.mp3',
        bell: 'assets/audio/sfx_bell.wav',
        stamp: 'assets/audio/sfx_stamp.wav',
        coin: 'assets/audio/sfx_coin.wav',
        alert: 'assets/audio/sfx_alert.wav',
        badge: 'assets/audio/sfx_badge.wav',
        click: 'assets/audio/sfx_click.wav',
      });
    } catch {
      // Audio decode failures are non-fatal in headless environments.
    }
  }

  public unlockAndStartBgm(): void {
    if (!this.unlocked) {
      this.unlocked = true;
      this.mgr.unlock();
      void this.preload().then(() => {
        this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      });
    }
  }

  public playSfx(key: SfxKey, volume = 0.65): void {
    if (!this.unlocked) return;
    this.mgr.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    if (!this.unlocked) {
      this.unlockAndStartBgm();
    }
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
