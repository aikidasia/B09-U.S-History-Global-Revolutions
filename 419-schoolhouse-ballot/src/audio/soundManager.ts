import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';
import { bus } from '../events';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'schoolhouse_ballot_muted',
      defaultSfxMinGapMs: 50,
    });

    bus.on('audio:unlock', () => {
      void this.unlockAndStartBgm();
    });

    bus.on('sfx:play', (key) => {
      this.playSfx(key);
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = this.audio
      .load({
        bgm: 'assets/audio/bgm_reconstruction.mp3',
        select: 'assets/audio/sfx_select.wav',
        fund: 'assets/audio/sfx_fund.wav',
        injunction: 'assets/audio/sfx_injunction.wav',
        volunteer: 'assets/audio/sfx_volunteer.wav',
        turn: 'assets/audio/sfx_turn.wav',
        alert: 'assets/audio/sfx_alert.wav',
      })
      .then(() => {
        this.loaded = true;
      })
      .catch(() => {
        // Ignore audio load errors in headless environments
      });

    return this.loadingPromise;
  }

  public async unlockAndStartBgm(): Promise<void> {
    try {
      await this.audio.unlock();
      await this.preload();
      if (!this.bgmStarted && !this.audio.isMuted()) {
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
        this.bgmStarted = true;
      }
    } catch {
      // Safe fallback when autoplay is blocked
    }
  }

  public playSfx(key: 'select' | 'fund' | 'injunction' | 'volunteer' | 'turn' | 'alert'): void {
    if (!this.loaded || this.audio.isMuted()) return;
    try {
      this.audio.playSfx(key, { volume: 0.65, jitter: 0.04 });
    } catch {
      // Ignore if context is not yet unlocked
    }
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted && !this.bgmStarted) {
      void this.unlockAndStartBgm();
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
