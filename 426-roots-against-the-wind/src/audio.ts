import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_plains.mp3',
  plow: 'assets/audio/sfx_plow.wav',
  plant: 'assets/audio/sfx_plant.wav',
  tree: 'assets/audio/sfx_tree.wav',
  mulch: 'assets/audio/sfx_mulch.wav',
  trade: 'assets/audio/sfx_trade.wav',
  click: 'assets/audio/sfx_click.wav',
  season: 'assets/audio/sfx_season.wav',
  wind: 'assets/audio/sfx_wind.wav',
  rain: 'assets/audio/sfx_rain.wav',
  locust: 'assets/audio/sfx_locust.wav',
  victory: 'assets/audio/sfx_victory.wav',
  defeat: 'assets/audio/sfx_defeat.wav',
};

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'roots_against_wind_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async unlockAndStart(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public play(key: keyof typeof TRACKS, volume = 0.7): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, { volume, jitter: 0.06 });
  }

  public toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public dispose(): void {
    this.manager.dispose();
  }
}
