import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'gavel_seal'
  | 'parchment'
  | 'debate_bell'
  | 'crisis_alert'
  | 'bronze_chime'
  | 'terror_toll';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.78,
      muteStorageKey: 'decree_measure_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_assembly.mp3',
      gavel_seal: 'assets/audio/sfx_gavel_seal.wav',
      parchment: 'assets/audio/sfx_parchment.wav',
      debate_bell: 'assets/audio/sfx_debate_bell.wav',
      crisis_alert: 'assets/audio/sfx_crisis_alert.wav',
      bronze_chime: 'assets/audio/sfx_bronze_chime.wav',
      terror_toll: 'assets/audio/sfx_terror_toll.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  play(key: SfxKey, volume = 0.8): void {
    this.manager.unlock();
    this.manager.playSfx(key, { volume, jitter: 0.03 });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
