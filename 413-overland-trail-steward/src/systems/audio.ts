import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'creak'
  | 'splash'
  | 'hazard'
  | 'diplomacy'
  | 'repair'
  | 'camp'
  | 'victory';

const AUDIO_TRACKS: Record<string, string> = {
  bgm_frontier: 'assets/audio/bgm_frontier.mp3',
  click: 'assets/audio/sfx_click.wav',
  creak: 'assets/audio/sfx_wagon_creak.wav',
  splash: 'assets/audio/sfx_river_splash.wav',
  hazard: 'assets/audio/sfx_hazard.wav',
  diplomacy: 'assets/audio/sfx_diplomacy.wav',
  repair: 'assets/audio/sfx_repair.wav',
  camp: 'assets/audio/sfx_camp.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'overland_steward_muted',
      defaultSfxMinGapMs: 80,
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.audio
        .load(AUDIO_TRACKS)
        .then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm('bgm_frontier', { loop: true, volume: 0.34, fadeMs: 600 });
          }
        })
        .catch(() => {
          // Audio load failure should never block gameplay
        });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm_frontier', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  }

  public playSfx(key: SfxKey, volume = 0.65): void {
    if (!this.loaded) return;
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
