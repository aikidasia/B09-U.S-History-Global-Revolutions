import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'click' | 'build' | 'turn' | 'alert' | 'fanfare';

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'black_star_blueprint_muted',
      defaultSfxMinGapMs: 40,
    });
  }

  async initOnGesture(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load({
        bgm: 'assets/audio/highlife_theme.mp3',
        click: 'assets/audio/sfx_click.wav',
        build: 'assets/audio/sfx_build.wav',
        turn: 'assets/audio/sfx_turn.wav',
        alert: 'assets/audio/sfx_alert.wav',
        fanfare: 'assets/audio/sfx_fanfare.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: SfxKey): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, { jitter: 0.04 });
  }

  toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const gameAudio = new GameAudio();
