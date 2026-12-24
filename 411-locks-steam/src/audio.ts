import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'dig'
  | 'lock'
  | 'coin'
  | 'telegraph'
  | 'repair'
  | 'steamboat'
  | 'boom'
  | 'alert';

class SoundController {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'locks_and_steam_mute',
      defaultSfxMinGapMs: 65,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load({
        bgm: 'assets/audio/bgm_canal.mp3',
        dig: 'assets/audio/sfx_dig.wav',
        lock: 'assets/audio/sfx_lock_gate.wav',
        coin: 'assets/audio/sfx_coin.wav',
        telegraph: 'assets/audio/sfx_telegraph.wav',
        repair: 'assets/audio/sfx_repair.wav',
        steamboat: 'assets/audio/sfx_steamboat.wav',
        boom: 'assets/audio/sfx_boom.wav',
        alert: 'assets/audio/sfx_alert.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    }
  }

  play(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const sound = new SoundController();
