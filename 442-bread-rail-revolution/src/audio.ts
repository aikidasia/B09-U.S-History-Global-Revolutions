import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_constructivist.mp3',
  click: 'assets/audio/sfx_click.wav',
  stamp: 'assets/audio/sfx_stamp.wav',
  telegraph: 'assets/audio/sfx_telegraph.wav',
  train: 'assets/audio/sfx_train_whistle.wav',
  alarm: 'assets/audio/sfx_alarm.wav',
  militia: 'assets/audio/sfx_militia.wav',
  victory: 'assets/audio/sfx_victory.wav',
  collapse: 'assets/audio/sfx_collapse.wav',
};

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'brr_1917_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async unlockAndStartBgm(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public playClick(): void {
    this.manager.playSfx('click', { volume: 0.55, jitter: 0.06 });
  }

  public playStamp(): void {
    this.manager.playSfx('stamp', { volume: 0.8 });
  }

  public playTelegraph(): void {
    this.manager.playSfx('telegraph', { volume: 0.65 });
  }

  public playTrain(): void {
    this.manager.playSfx('train', { volume: 0.65 });
  }

  public playAlarm(): void {
    this.manager.playSfx('alarm', { volume: 0.72 });
  }

  public playMilitia(): void {
    this.manager.playSfx('militia', { volume: 0.75 });
  }

  public playVictory(): void {
    this.manager.playSfx('victory', { volume: 0.85 });
  }

  public playCollapse(): void {
    this.manager.playSfx('collapse', { volume: 0.85 });
  }
}
