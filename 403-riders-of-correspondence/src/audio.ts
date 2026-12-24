import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'dispatch'
  | 'press'
  | 'seal'
  | 'warning'
  | 'repeal'
  | 'collapse';

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.72,
      muteStorageKey: 'riders_correspondence_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/colonial_theme.mp3',
      dispatch: 'assets/audio/dispatch_hooves.wav',
      press: 'assets/audio/press_clack.wav',
      seal: 'assets/audio/wax_seal.wav',
      warning: 'assets/audio/warning_bell.wav',
      repeal: 'assets/audio/tax_repeal.wav',
      collapse: 'assets/audio/collapse_thud.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  public playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.85,
      jitter: opts?.jitter ?? 0.05,
    });
  }

  public toggleMute(): boolean {
    const next = !this.mgr.isMuted();
    this.mgr.setMuted(next);
    return next;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const gameAudio = new GameAudio();
