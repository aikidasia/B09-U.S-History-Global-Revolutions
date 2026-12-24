import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'quill' | 'seal' | 'clink' | 'gavel' | 'drum' | 'paper';

class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'confederation_gridlock_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_chamber.mp3',
      quill: 'assets/audio/sfx_quill.wav',
      seal: 'assets/audio/sfx_seal.wav',
      clink: 'assets/audio/sfx_clink.wav',
      gavel: 'assets/audio/sfx_gavel.wav',
      drum: 'assets/audio/sfx_drum.wav',
      paper: 'assets/audio/sfx_paper.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, rate = 1): void {
    this.manager.playSfx(key, { rate, jitter: 0.05 });
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const gameAudio = new GameAudio();
