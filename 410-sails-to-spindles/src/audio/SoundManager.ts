import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'coin'
  | 'bell'
  | 'wheel'
  | 'mill'
  | 'upgrade'
  | 'sabotage'
  | 'drought'
  | 'click';

const SFX_PATHS: Record<SfxKey, string> = {
  coin: 'assets/audio/coin_alloc.wav',
  bell: 'assets/audio/ship_bell.wav',
  wheel: 'assets/audio/water_wheel.wav',
  mill: 'assets/audio/mill_build.wav',
  upgrade: 'assets/audio/upgrade_chime.wav',
  sabotage: 'assets/audio/sabotage_alert.wav',
  drought: 'assets/audio/drought_wind.wav',
  click: 'assets/audio/ui_click.wav',
};

const BGM_KEY = 'harbor_bgm';
const BGM_PATH = 'assets/audio/bgm_harbor.mp3';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'sails_to_spindles_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    const tracks: Record<string, string> = {
      [BGM_KEY]: BGM_PATH,
      ...SFX_PATHS,
    };
    await this.audio.load(tracks);
    this.loaded = true;
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public play(key: SfxKey, volume = 0.7): void {
    this.audio.unlock();
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
