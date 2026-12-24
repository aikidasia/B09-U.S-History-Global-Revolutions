import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_colony.mp3',
  quill: 'assets/audio/sfx_quill.wav',
  hammer: 'assets/audio/sfx_hammer.wav',
  coin: 'assets/audio/sfx_coin.wav',
  wind: 'assets/audio/sfx_wind.wav',
  inkblot: 'assets/audio/sfx_inkblot.wav',
  chime: 'assets/audio/sfx_chime.wav',
  alert: 'assets/audio/sfx_alert.wav',
};

export class ColonyAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'winter_colony_ledger_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async unlockAndStart(): Promise<void> {
    try {
      await this.manager.unlock();
      if (!this.loaded) {
        if (!this.loadingPromise) {
          this.loadingPromise = this.manager.load(TRACKS).then(() => {
            this.loaded = true;
          });
        }
        await this.loadingPromise;
      }
      if (!this.bgmStarted && this.loaded) {
        this.bgmStarted = true;
        this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
      }
    } catch {
      // Ignore autoplay errors in headless contexts
    }
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  private playKey(key: keyof typeof TRACKS, opts?: { volume?: number; jitter?: number }): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, opts);
  }

  playQuill(): void {
    this.playKey('quill', { volume: 0.65, jitter: 0.08 });
  }

  playHammer(): void {
    this.playKey('hammer', { volume: 0.62, jitter: 0.06 });
  }

  playCoin(): void {
    this.playKey('coin', { volume: 0.58, jitter: 0.06 });
  }

  playWind(): void {
    this.playKey('wind', { volume: 0.68, jitter: 0.04 });
  }

  playInkBlot(): void {
    this.playKey('inkblot', { volume: 0.8, jitter: 0.05 });
  }

  playChime(): void {
    this.playKey('chime', { volume: 0.62, jitter: 0.03 });
  }

  playAlert(): void {
    this.playKey('alert', { volume: 0.7, jitter: 0.04 });
  }

  dispose(): void {
    this.manager.dispose();
  }
}
