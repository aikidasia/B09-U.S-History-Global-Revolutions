import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'click'
  | 'press'
  | 'rail'
  | 'debate'
  | 'raid'
  | 'permit'
  | 'turn'
  | 'victory';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'ink_rail_republic_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load({
        bgm: 'assets/audio/bgm_republic.mp3',
        click: 'assets/audio/ink_click.wav',
        press: 'assets/audio/press_clack.wav',
        rail: 'assets/audio/train_whistle.wav',
        debate: 'assets/audio/debate_applause.wav',
        raid: 'assets/audio/raid_alert.wav',
        permit: 'assets/audio/permit_stamp.wav',
        turn: 'assets/audio/turn_bell.wav',
        victory: 'assets/audio/victory_chime.wav',
      });
    } catch {
      // Non-fatal in headless or audio-restricted contexts
    }
  }

  public unlockAndStartBgm(): void {
    try {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
      }
    } catch {
      // Ignore autoplay errors
    }
  }

  public play(name: SfxName): void {
    try {
      this.audio.unlock();
      this.audio.playSfx(name, { jitter: 0.05 });
    } catch {
      // Ignore audio errors
    }
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
