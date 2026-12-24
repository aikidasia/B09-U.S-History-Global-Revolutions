import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_1848.mp3',
  telegraph: 'assets/audio/telegraph_click.wav',
  spark_snap: 'assets/audio/spark_snap.wav',
  static_hum: 'assets/audio/static_hum.wav',
  connection_rip: 'assets/audio/connection_rip.wav',
  charter_sign: 'assets/audio/charter_sign.wav',
  courier_send: 'assets/audio/courier_send.wav',
  jam_counter: 'assets/audio/jam_counter.wav',
  ui_click: 'assets/audio/ui_click.wav',
};

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'wires_1848_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load(SFX_TRACKS);
    } catch {
      // Non-fatal in headless environments without audio device
    }
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public playTelegraph(): void {
    this.audio.playSfx('telegraph', { volume: 0.55, jitter: 0.08, minGapMs: 85 });
  }

  public playSparkSnap(): void {
    this.audio.playSfx('spark_snap', { volume: 0.85, jitter: 0.06, minGapMs: 180 });
  }

  public playStaticHum(): void {
    this.audio.playSfx('static_hum', { volume: 0.55, jitter: 0.04, minGapMs: 1400 });
  }

  public playConnectionRip(): void {
    this.audio.playSfx('connection_rip', { volume: 0.95, jitter: 0.03, minGapMs: 700 });
  }

  public playCharterSign(): void {
    this.audio.playSfx('charter_sign', { volume: 0.85, minGapMs: 300 });
  }

  public playCourierSend(): void {
    this.audio.playSfx('courier_send', { volume: 0.72, jitter: 0.05, minGapMs: 160 });
  }

  public playJamCounter(): void {
    this.audio.playSfx('jam_counter', { volume: 0.72, minGapMs: 200 });
  }

  public playUiClick(): void {
    this.audio.playSfx('ui_click', { volume: 0.48, jitter: 0.05, minGapMs: 60 });
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
