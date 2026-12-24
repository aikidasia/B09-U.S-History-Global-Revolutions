import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_1930s.mp3',
  dial: 'assets/audio/sfx_dial_click.wav',
  snap: 'assets/audio/sfx_needle_snap.wav',
  stamp: 'assets/audio/sfx_enact_stamp.wav',
  telegraph: 'assets/audio/sfx_telegraph.wav',
  bankrun: 'assets/audio/sfx_bank_run.wav',
  power: 'assets/audio/sfx_power_on.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class CabinetAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.72,
      muteStorageKey: 'new_deal_cabinet_muted',
      defaultSfxMinGapMs: 35,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load(TRACKS);
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      void this.init().then(() => {
        this.mgr.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 600 });
      });
    }
  }

  toggleMute(): boolean {
    this.mgr.unlock();
    const muted = this.mgr.toggleMute();
    if (!muted && this.bgmStarted) {
      this.mgr.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 250 });
    }
    return muted;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }

  playDialClick(level: number): void {
    this.mgr.playSfx('dial', { volume: 0.65, rate: 0.92 + level * 0.06, jitter: 0.02 });
  }

  playNeedleSnap(): void {
    this.mgr.playSfx('snap', { volume: 0.72, rate: 1.0, jitter: 0.03 });
  }

  playEnactStamp(): void {
    this.mgr.playSfx('stamp', { volume: 0.78, rate: 1.0 });
  }

  playTelegraph(): void {
    this.mgr.playSfx('telegraph', { volume: 0.7, rate: 1.0 });
  }

  playBankRun(): void {
    this.mgr.playSfx('bankrun', { volume: 0.85, rate: 1.0 });
  }

  playPowerOn(): void {
    this.mgr.playSfx('power', { volume: 0.7, rate: 1.0 });
  }

  playVictory(): void {
    this.mgr.playSfx('victory', { volume: 0.8, rate: 1.0 });
  }
}
