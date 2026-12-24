import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_chamber.mp3',
  gavel: 'assets/audio/sfx_gavel.wav',
  click: 'assets/audio/sfx_click.wav',
  paper: 'assets/audio/sfx_paper.wav',
  tension: 'assets/audio/sfx_tension.wav',
  crack: 'assets/audio/sfx_crack.wav',
  tally: 'assets/audio/sfx_tally.wav',
};

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.24,
      sfxVolume: 0.55,
      muteStorageKey: 'compromise_line_muted',
      defaultSfxMinGapMs: 40,
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.mgr.load(TRACKS).then(() => {
        this.loaded = true;
        if (!this.bgmStarted && !this.mgr.isMuted()) {
          this.bgmStarted = true;
          this.mgr.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 900 });
        }
      }).catch(() => {
        // Ignore audio load failures in restricted headless environments
      });
    } else if (this.loaded && !this.bgmStarted && !this.mgr.isMuted()) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 600 });
    }
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }

  public toggleMute(): boolean {
    this.mgr.unlock();
    const muted = this.mgr.toggleMute();
    if (!muted && this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 500 });
    }
    return muted;
  }

  public playClick(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('click', { volume: 0.45, jitter: 0.05 });
  }

  public playGavel(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('gavel', { volume: 0.65 });
  }

  public playPaper(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('paper', { volume: 0.5 });
  }

  public playTension(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('tension', { volume: 0.42 });
  }

  public playCrack(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('crack', { volume: 0.55 });
  }

  public playTally(): void {
    if (!this.loaded) return;
    this.mgr.playSfx('tally', { volume: 0.35, jitter: 0.08 });
  }
}

export const gameAudio = new GameAudio();
