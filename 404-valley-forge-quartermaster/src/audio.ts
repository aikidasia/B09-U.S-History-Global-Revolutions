import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/valley_forge_bgm.mp3',
  ui_click: 'assets/audio/ui_click.wav',
  wagon_dispatch: 'assets/audio/wagon_dispatch.wav',
  wagon_arrive: 'assets/audio/wagon_arrive.wav',
  interception_alarm: 'assets/audio/interception_alarm.wav',
  drill_drum: 'assets/audio/drill_drum.wav',
  sanitation_sweep: 'assets/audio/sanitation_sweep.wav',
  envoy_seal: 'assets/audio/envoy_seal.wav',
  duel_shot: 'assets/audio/duel_shot.wav',
  victory_fanfare: 'assets/audio/victory_fanfare.wav',
  defeat_toll: 'assets/audio/defeat_toll.wav',
};

export class CampaignAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'valley_forge_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async unlockAndStartBgm(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  playSfx(key: keyof typeof TRACKS, volume?: number, jitter = 0.04): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, { volume, jitter });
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
