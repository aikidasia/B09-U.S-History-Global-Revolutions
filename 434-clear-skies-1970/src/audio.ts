import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'stamp'
  | 'fine'
  | 'alarm'
  | 'splash'
  | 'shutdown'
  | 'click'
  | 'victory';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'clear_skies_1970_muted',
      defaultSfxMinGapMs: 50,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_1970.mp3',
      stamp: 'assets/audio/sfx_stamp.wav',
      fine: 'assets/audio/sfx_fine.wav',
      alarm: 'assets/audio/sfx_alarm.wav',
      splash: 'assets/audio/sfx_splash.wav',
      shutdown: 'assets/audio/sfx_shutdown.wav',
      click: 'assets/audio/sfx_click.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  play(key: SfxKey, rate = 1.0): void {
    this.audio.playSfx(key, { rate, jitter: 0.04 });
  }

  toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
