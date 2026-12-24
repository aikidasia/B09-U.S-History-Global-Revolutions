import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.75,
      muteStorageKey: 'march_ratification_muted',
      defaultSfxMinGapMs: 50,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/bgm_suffrage_march.mp3',
        ribbon: 'assets/audio/sfx_ribbon_pin.wav',
        gavel: 'assets/audio/sfx_gavel.wav',
        train: 'assets/audio/sfx_train_whistle.wav',
        rally: 'assets/audio/sfx_rally_applause.wav',
        flyer: 'assets/audio/sfx_paper_flyer.wav',
        click: 'assets/audio/sfx_ui_click.wav',
        victory: 'assets/audio/sfx_victory_fanfare.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  playClick(): void {
    this.audio.playSfx('click', { volume: 0.45, jitter: 0.05 });
  }

  playRibbonPin(): void {
    this.audio.playSfx('ribbon', { volume: 0.85, jitter: 0.04 });
  }

  playGavel(): void {
    this.audio.playSfx('gavel', { volume: 0.72, jitter: 0.05 });
  }

  playTrainWhistle(): void {
    this.audio.playSfx('train', { volume: 0.65 });
  }

  playRally(): void {
    this.audio.playSfx('rally', { volume: 0.72, jitter: 0.03 });
  }

  playFlyer(): void {
    this.audio.playSfx('flyer', { volume: 0.65, jitter: 0.08 });
  }

  playVictory(): void {
    this.audio.playSfx('victory', { volume: 0.9 });
  }
}
