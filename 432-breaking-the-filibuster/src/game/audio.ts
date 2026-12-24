import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'gavel'
  | 'tally'
  | 'press'
  | 'bargain'
  | 'crisis'
  | 'fanfare'
  | 'click';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.72,
      muteStorageKey: 'breaking_filibuster_mute',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/capitol_theme.mp3',
      gavel: 'assets/audio/gavel_strike.wav',
      tally: 'assets/audio/tally_chime.wav',
      press: 'assets/audio/press_flash.wav',
      bargain: 'assets/audio/bargain_stamp.wav',
      crisis: 'assets/audio/crisis_alert.wav',
      fanfare: 'assets/audio/cloture_fanfare.wav',
      click: 'assets/audio/ui_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    void this.manager.unlock().then(() => {
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm('bgm', { loop: true, volume: 0.26, fadeMs: 800 });
      }
    });
  }

  play(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.manager.playSfx(key, opts);
  }

  toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
