import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_roundtable.mp3',
  parchment: 'assets/audio/sfx_parchment.wav',
  stamp: 'assets/audio/sfx_seal_stamp.wav',
  chime: 'assets/audio/sfx_accord_chime.wav',
  gong: 'assets/audio/sfx_alert_gong.wav',
  click: 'assets/audio/sfx_click.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class RoundtableAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.65,
      muteStorageKey: 'delta_unity_roundtable_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async unlockAndStart(): Promise<void> {
    try {
      await this.manager.unlock();
      if (!this.loaded) {
        if (!this.loadingPromise) {
          this.loadingPromise = this.manager
            .load(TRACKS)
            .then(() => {
              this.loaded = true;
            })
            .catch(() => {
              this.loaded = true;
            });
        }
        await this.loadingPromise;
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 700 });
      }
    } catch {
      // Ignore autoplay errors before user gesture
    }
  }

  public playClick(): void {
    if (!this.loaded) return;
    this.manager.playSfx('click', { volume: 0.55, jitter: 0.05 });
  }

  public playParchment(): void {
    if (!this.loaded) return;
    this.manager.playSfx('parchment', { volume: 0.65, jitter: 0.04 });
  }

  public playStamp(): void {
    if (!this.loaded) return;
    this.manager.playSfx('stamp', { volume: 0.8 });
  }

  public playChime(): void {
    if (!this.loaded) return;
    this.manager.playSfx('chime', { volume: 0.65 });
  }

  public playGong(): void {
    if (!this.loaded) return;
    this.manager.playSfx('gong', { volume: 0.72 });
  }

  public playVictory(): void {
    if (!this.loaded) return;
    this.manager.playSfx('victory', { volume: 0.72 });
  }

  public toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
