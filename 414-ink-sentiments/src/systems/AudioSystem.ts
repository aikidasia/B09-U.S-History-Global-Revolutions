import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'press_clack'
  | 'quill_rustle'
  | 'gavel_strike'
  | 'seal_stamp'
  | 'crowd_cheer'
  | 'crowd_murmur'
  | 'bell_chime'
  | 'storm_wind';

export class AudioSystem {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.55,
      muteStorageKey: 'ink_sentiments_muted',
      defaultSfxMinGapMs: 60
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm_parlor: 'assets/audio/bgm_parlor.mp3',
      press_clack: 'assets/audio/press_clack.wav',
      quill_rustle: 'assets/audio/quill_rustle.wav',
      gavel_strike: 'assets/audio/gavel_strike.wav',
      seal_stamp: 'assets/audio/seal_stamp.wav',
      crowd_cheer: 'assets/audio/crowd_cheer.wav',
      crowd_murmur: 'assets/audio/crowd_murmur.wav',
      bell_chime: 'assets/audio/bell_chime.wav',
      storm_wind: 'assets/audio/storm_wind.wav'
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm_parlor', { loop: true, volume: 0.28, fadeMs: 900 });
    }
  }

  public play(sfx: SfxName, volume = 0.6): void {
    this.manager.unlock();
    this.manager.playSfx(sfx, { volume, jitter: 0.05 });
  }

  public toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
