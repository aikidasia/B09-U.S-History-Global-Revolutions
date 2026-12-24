import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'whistle'
  | 'click'
  | 'switch'
  | 'sluice'
  | 'treaty'
  | 'alert'
  | 'deploy'
  | 'arrival';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_atlas.mp3',
  whistle: 'assets/audio/train_whistle.wav',
  click: 'assets/audio/dispatch_click.wav',
  switch: 'assets/audio/switch_clack.wav',
  sluice: 'assets/audio/sluice_flow.wav',
  treaty: 'assets/audio/treaty_stamp.wav',
  alert: 'assets/audio/alert_chime.wav',
  deploy: 'assets/audio/deploy_unit.wav',
  arrival: 'assets/audio/train_arrival.wav',
};

export class CorridorAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.55,
      muteStorageKey: 'corridor1947_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load(TRACKS);
    } catch {
      // Audio decode failures are non-fatal in headless environments.
    }
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 600 });
    }
  }

  play(key: SfxKey): void {
    this.audio.unlock();
    const volumeMap: Record<SfxKey, number> = {
      whistle: 0.42,
      click: 0.5,
      switch: 0.55,
      sluice: 0.48,
      treaty: 0.6,
      alert: 0.48,
      deploy: 0.5,
      arrival: 0.36,
    };
    this.audio.playSfx(key, {
      volume: volumeMap[key] ?? 0.5,
      jitter: key === 'click' || key === 'switch' ? 0.05 : 0.02,
    });
  }

  toggleMute(): boolean {
    const next = !this.audio.isMuted();
    this.audio.setMuted(next);
    return next;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
