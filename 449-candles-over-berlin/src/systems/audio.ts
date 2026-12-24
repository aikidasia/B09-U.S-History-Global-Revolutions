import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.65,
      muteStorageKey: 'candles_berlin_mute_v1',
      defaultSfxMinGapMs: 60,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    await this.audio.load({
      bgm: 'assets/audio/bgm_autumn89.mp3',
      click: 'assets/audio/sfx_click.wav',
      march: 'assets/audio/sfx_march.wav',
      diplomacy: 'assets/audio/sfx_diplomacy.wav',
      freeze: 'assets/audio/sfx_freeze.wav',
      open: 'assets/audio/sfx_open.wav',
      reroute: 'assets/audio/sfx_reroute.wav',
    });
    this.loaded = true;
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted && this.loaded) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 1200 });
    }
  }

  playClick(): void {
    this.audio.playSfx('click', { volume: 0.45, jitter: 0.05 });
  }

  playMarch(): void {
    this.audio.playSfx('march', { volume: 0.6, jitter: 0.04 });
  }

  playDiplomacy(): void {
    this.audio.playSfx('diplomacy', { volume: 0.72, jitter: 0.03 });
  }

  playFreeze(): void {
    this.audio.playSfx('freeze', { volume: 0.68, minGapMs: 350 });
  }

  playOpen(): void {
    this.audio.playSfx('open', { volume: 0.85, minGapMs: 300 });
  }

  playReroute(): void {
    this.audio.playSfx('reroute', { volume: 0.55, jitter: 0.05 });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
