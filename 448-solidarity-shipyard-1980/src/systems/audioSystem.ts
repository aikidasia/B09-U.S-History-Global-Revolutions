import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'press'
  | 'wood'
  | 'applause'
  | 'alert'
  | 'stamp'
  | 'guitar'
  | 'smuggle'
  | 'victory';

class ShipyardAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'solidarity_shipyard_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load({
        bgm: 'assets/audio/bgm_shipyard.mp3',
        press: 'assets/audio/sfx_press.wav',
        wood: 'assets/audio/sfx_wood_click.wav',
        applause: 'assets/audio/sfx_applause.wav',
        alert: 'assets/audio/sfx_alert.wav',
        stamp: 'assets/audio/sfx_stamp.wav',
        guitar: 'assets/audio/sfx_guitar.wav',
        smuggle: 'assets/audio/sfx_smuggle.wav',
        victory: 'assets/audio/sfx_victory.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 700 });
    }
  }

  play(key: SfxKey, volume = 0.7): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, { volume, jitter: 0.04 });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const shipyardAudio = new ShipyardAudio();
