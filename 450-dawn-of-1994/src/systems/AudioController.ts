import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'deploy'
  | 'alert'
  | 'resolve'
  | 'dial_up'
  | 'dial_down'
  | 'click'
  | 'victory';

export class AudioController {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'dawn1994_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load({
        bgm: 'assets/audio/bgm_dawn1994.mp3',
        deploy: 'assets/audio/sfx_deploy.wav',
        alert: 'assets/audio/sfx_alert.wav',
        resolve: 'assets/audio/sfx_resolve.wav',
        dial_up: 'assets/audio/sfx_dial_up.wav',
        dial_down: 'assets/audio/sfx_dial_down.wav',
        click: 'assets/audio/sfx_click.wav',
        victory: 'assets/audio/sfx_victory.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  playSfx(name: SfxName): void {
    if (!this.loaded) return;
    const jitter = name === 'click' || name === 'deploy' ? 0.05 : 0.02;
    this.manager.playSfx(name, { jitter });
  }

  toggleMute(): boolean {
    this.manager.unlock();
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
