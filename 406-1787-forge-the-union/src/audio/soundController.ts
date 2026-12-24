import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'gavel'
  | 'quill'
  | 'recess_bell'
  | 'murmur'
  | 'fanfare'
  | 'warning'
  | 'click';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'forge_union_1787_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm_hall: 'assets/audio/bgm_hall.mp3',
      gavel: 'assets/audio/sfx_gavel.wav',
      quill: 'assets/audio/sfx_quill.wav',
      recess_bell: 'assets/audio/sfx_recess_bell.wav',
      murmur: 'assets/audio/sfx_murmur.wav',
      fanfare: 'assets/audio/sfx_fanfare.wav',
      warning: 'assets/audio/sfx_warning.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm_hall', { loop: true, volume: 0.32, fadeMs: 900 });
    }
  }

  public play(key: SfxKey, volume = 0.72): void {
    this.audio.unlock();
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
