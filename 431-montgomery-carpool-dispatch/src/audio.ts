import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'pin_click'
  | 'dispatch'
  | 'dropoff'
  | 'day_chime'
  | 'alert'
  | 'repair'
  | 'rally'
  | 'supply'
  | 'victory';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'montgomery_carpool_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/boycott_theme.mp3',
      pin_click: 'assets/audio/pin_click.wav',
      dispatch: 'assets/audio/dispatch.wav',
      dropoff: 'assets/audio/dropoff.wav',
      day_chime: 'assets/audio/day_chime.wav',
      alert: 'assets/audio/alert.wav',
      repair: 'assets/audio/repair.wav',
      rally: 'assets/audio/rally.wav',
      supply: 'assets/audio/supply.wav',
      victory: 'assets/audio/victory.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(name: SfxName, rate = 1.0): void {
    if (this.audio.isMuted()) return;
    this.audio.playSfx(name, { rate, jitter: 0.04 });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
